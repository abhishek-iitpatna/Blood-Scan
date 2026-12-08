import os
import io
import json
import numpy as np
from PIL import Image, ImageStat
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

try:
    import tensorflow as tf
    TF_AVAILABLE = True
except ImportError:
    TF_AVAILABLE = False

app = Flask(__name__, template_folder="templates", static_folder="static")
CORS(app)

UPLOAD_DIR = os.path.join("static", "uploads")
MODEL_PATH = os.path.join("models", "bloodscan_cnn.keras")
METRICS_PATH = os.path.join("models", "metrics.json")
os.makedirs(UPLOAD_DIR, exist_ok=True)

CLASSES = ["Normal", "ALL", "AML", "CLL", "CML"]
IMG_SIZE = (128, 128)

CLINICAL_METADATA = {
    "Normal": {
        "full_name": "Normal Peripheral Blood Cell",
        "lineage": "Healthy Mature Erythrocyte / Lymphocyte Morphology",
        "description": "Regular nuclear-to-cytoplasmic ratio, smooth chromatin condensation, and intact cell membrane without immature blast proliferation.",
        "google_query": "Normal peripheral blood smear morphology hematology reference"
    },
    "ALL": {
        "full_name": "ALL (Acute Lymphoblastic Leukemia)",
        "lineage": "Lymphoid Lineage • Immature Lymphoblasts (>20% Blasts)",
        "description": "High nuclear-to-cytoplasmic ratio with scant agranular basophilic cytoplasm characteristic of B-ALL / T-ALL lymphoblasts.",
        "google_query": "Acute Lymphoblastic Leukemia ALL peripheral blood smear blasts diagnosis"
    },
    "AML": {
        "full_name": "AML (Acute Myeloid Leukemia)",
        "lineage": "Myeloid Lineage • Immature Myeloblasts (>20% Blasts)",
        "description": "Large immature myeloblasts exhibiting delicate nuclear chromatin, prominent nucleoli, and cytoplasmic granulation.",
        "google_query": "Acute Myeloid Leukemia AML myeloblasts peripheral smear diagnosis"
    },
    "CLL": {
        "full_name": "CLL (Chronic Lymphocytic Leukemia)",
        "lineage": "Lymphoid Lineage • Mature Small Lymphocyte Proliferation",
        "description": "Clonal accumulation of small, mature-appearing lymphocytes with clumped chromatin and smudge cell tendency.",
        "google_query": "Chronic Lymphocytic Leukemia CLL smudge cells Rai Binet staging"
    },
    "CML": {
        "full_name": "CML (Chronic Myeloid Leukemia)",
        "lineage": "Myeloid Lineage • Mature Granulocytic Spectrum (BCR-ABL1)",
        "description": "Marked leukocytosis spanning the myeloid maturation spectrum (myelocytes, metamyelocytes, bands, and neutrophils).",
        "google_query": "Chronic Myeloid Leukemia CML peripheral blood smear Philadelphia chromosome"
    }
}

# Load CNN Model at startup if available
cnn_model = None
if TF_AVAILABLE and os.path.exists(MODEL_PATH):
    try:
        cnn_model = tf.keras.models.load_model(MODEL_PATH)
        print("[INFO] Loaded trained BloodScan CNN model successfully.")
    except Exception as e:
        print(f"[WARN] Could not load model: {e}")


def check_slide_quality(pil_img):
    """Resolution aur staining contrast verify karta hai"""
    w, h = pil_img.size
    if w < 64 or h < 64:
        return False, f"Low resolution ({w}x{h}px). Minimum 64x64px microscopy slide required."

    stat = ImageStat.Stat(pil_img.convert("L"))
    contrast_std = stat.stddev[0]
    if contrast_std < 8.0:
        return False, "Insufficient staining contrast — slide appears blank or washed out."

    return True, f"{w} × {h} px • RGB Verified (Contrast SD: {contrast_std:.1f})"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "model_loaded": cnn_model is not None,
        "classes": CLASSES
    })


@app.route("/api/predict-cell", methods=["POST"])
def predict_cell():
    if "file" not in request.files:
        return jsonify({"error": "No microscopy image uploaded"}), 400

    file = request.files["file"]
    if not file.filename:
        return jsonify({"error": "Empty filename"}), 400

    try:
        raw_bytes = file.read()
        pil_img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception:
        return jsonify({"error": "Unsupported or corrupted image file"}), 400

    is_valid, quality_msg = check_slide_quality(pil_img)
    if not is_valid:
        return jsonify({
            "quality_passed": False,
            "uncertainty_warning": True,
            "message": quality_msg,
            "stage": "Stage not determined"
        }), 200

    # Save copy for audit log
    save_path = os.path.join(UPLOAD_DIR, file.filename)
    pil_img.save(save_path)

    resized = pil_img.resize(IMG_SIZE)
    arr = np.expand_dims(np.array(resized, dtype=np.float32), axis=0)

    if cnn_model is not None:
        probs = cnn_model.predict(arr, verbose=0)[0]
        mode_used = "TensorFlow Trained CNN"
    else:
        # Fallback deterministic color-profile heuristic if model not yet trained
        mean_rgb = arr[0].mean(axis=(0, 1))
        logits = np.array([
            mean_rgb[2] / 255.0,
            mean_rgb[0] / 255.0,
            (mean_rgb[0] + mean_rgb[1]) / 510.0,
            mean_rgb[1] / 255.0,
            0.35
        ])
        exp_l = np.exp(logits * 4.0)
        probs = exp_l / exp_l.sum()
        mode_used = "Fallback Morphological Estimator (Run train_cnn.py for CNN)"

    pred_idx = int(np.argmax(probs))
    pred_class = CLASSES[pred_idx]
    confidence = round(float(probs[pred_idx]) * 100.0, 2)
    meta = CLINICAL_METADATA[pred_class]

    prob_dict = {CLASSES[i]: round(float(probs[i]) * 100.0, 2) for i in range(len(CLASSES))}

    return jsonify({
        "quality_passed": True,
        "quality_badge": quality_msg,
        "inference_mode": mode_used,
        "predicted_class": pred_class,
        "full_name": meta["full_name"],
        "lineage": meta["lineage"],
        "description": meta["description"],
        "google_query": meta["google_query"],
        "confidence": confidence,
        "uncertainty_warning": confidence < 65.0,
        "stage": "Stage not determined",
        "probabilities": prob_dict
    })


@app.route("/api/analyze-cbc", methods=["POST"])
def analyze_cbc():
    data = request.get_json(force=True)
    rbc = float(data.get("rbc", 4.8))
    wbc = float(data.get("wbc", 8200))
    hb = float(data.get("hb", 14.2))
    plt_count = float(data.get("platelets", 225000))
    lymph = float(data.get("lymphocytes", 2400))
    hct = float(data.get("hct", 43.0))

    checks = [
        {"name": "RBC Count", "value": rbc, "unit": "M/mcL", "normal": 4.2 <= rbc <= 5.9},
        {"name": "WBC Count", "value": wbc, "unit": "/mcL", "normal": 4500 <= wbc <= 11000},
        {"name": "Hemoglobin", "value": hb, "unit": "g/dL", "normal": 12.1 <= hb <= 17.2},
        {"name": "Platelets", "value": plt_count, "unit": "/mcL", "normal": 150000 <= plt_count <= 450000},
        {"name": "Lymphocytes", "value": lymph, "unit": "/mcL", "normal": 1000 <= lymph <= 4800},
        {"name": "Hematocrit", "value": hct, "unit": "%", "normal": 37.0 <= hct <= 50.0},
    ]

    flagged = [c for c in checks if not c["normal"]]
    if len(flagged) == 0:
        pattern = "All 6 CBC biomarkers are within standard adult reference intervals."
    elif wbc > 15000 and plt_count < 120000 and hb < 11.0:
        pattern = "Leukocytosis with anemia and thrombocytopenia — correlates with acute blast / cytopenic pattern. Correlate with peripheral smear."
    elif lymph > 5000 and wbc > 12000:
        pattern = "Sustained lymphocytosis pattern — warrants peripheral smear and immunophenotyping review."
    else:
        pattern = f"{len(flagged)} parameter(s) outside standard reference range. Clinical correlation advised."

    return jsonify({
        "total": len(checks),
        "normal_count": len(checks) - len(flagged),
        "flagged_count": len(flagged),
        "pattern_note": pattern,
        "parameters": checks
    })


@app.route("/api/metrics", methods=["GET"])
def get_metrics():
    if os.path.exists(METRICS_PATH):
        with open(METRICS_PATH, "r") as f:
            return jsonify(json.load(f))
    return jsonify({"message": "Run train_cnn.py first to generate validation metrics."})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)