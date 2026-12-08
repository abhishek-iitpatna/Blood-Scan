import os
import json
import numpy as np
import matplotlib
matplotlib.use("Agg")  # Headless server mode ke liye
import matplotlib.pyplot as plt
import seaborn as sns
import tensorflow as tf
import keras.backend as k
from keras import layers, models, callbacks
from sklearn.metrics import classification_report, confusion_matrix
from PIL import Image, ImageDraw

# ==================== CONFIGURATION ====================
IMG_SIZE = (128, 128)
BATCH_SIZE = 32
EPOCHS = 20
CLASSES = ["Normal", "ALL", "AML", "CLL", "CML"]
DATASET_DIR = "dataset"
MODEL_DIR = "models"
PLOTS_DIR = os.path.join("static", "plots")

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(PLOTS_DIR, exist_ok=True)


def generate_bootstrap_dataset_if_empty():
    """
    Agar 'dataset/' folder khali hai to Kaggle/C-NMC jaisa
    morphological synthetic smear dataset bana kar pipeline test karta hai.
    Real Kaggle/C-NMC dataset hone par ye step skip ho jayega.
    """
    has_images = False
    for cls in CLASSES:
        cls_path = os.path.join(DATASET_DIR, cls)
        if os.path.exists(cls_path) and len(os.listdir(cls_path)) > 5:
            has_images = True
            break

    if has_images:
        print("[INFO] Real dataset detected in 'dataset/' directory.")
        return

    print("[INFO] 'dataset/' empty. Generating morphological sample cohort for training...")
    rng = np.random.default_rng(42)
    palette = {
        "Normal": ((145, 195, 250), (60, 15, 110), 22),
        "ALL": ((195, 130, 252), (90, 25, 145), 36),
        "AML": ((235, 120, 180), (115, 20, 95), 40),
        "CLL": ((165, 150, 245), (50, 30, 125), 28),
        "CML": ((245, 165, 75), (120, 55, 20), 34),
    }

    for cls in CLASSES:
        cls_dir = os.path.join(DATASET_DIR, cls)
        os.makedirs(cls_dir, exist_ok=True)
        cyto_col, nuc_col, base_r = palette[cls]

        for i in range(60):  # 60 images per class = 300 total demo slides
            img = Image.new("RGB", IMG_SIZE, (248, 234, 242))
            draw = ImageDraw.Draw(img)

            # Background RBCs
            for _ in range(12):
                rx, ry = rng.integers(10, 118, size=2)
                draw.ellipse([rx - 10, ry - 10, rx + 10, ry + 10], fill=(235, 155, 175))

            # Target Leukocyte / Blast Cell
            cx, cy = 64 + int(rng.integers(-8, 9)), 64 + int(rng.integers(-8, 9))
            r = base_r + int(rng.integers(-3, 4))
            draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=cyto_col)
            nr = int(r * (0.62 if cls == "Normal" else 0.84))
            draw.ellipse([cx - nr, cy - nr, cx + nr, cy + nr], fill=nuc_col)

            img.save(os.path.join(cls_dir, f"{cls.lower()}_{i:03d}.png"))


def build_hematology_cnn(num_classes=5):
    """4-Block Conv2D + BatchNorm + GlobalAveragePooling2D Architecture"""
    inputs = layers.Input(shape=(IMG_SIZE[0], IMG_SIZE[1], 3))

    # Data Augmentation Layer
    x = layers.RandomFlip("horizontal_and_vertical")(inputs)
    x = layers.RandomRotation(0.15)(x)
    x = layers.Rescaling(1.0 / 255.0)(x)

    # Block 1
    x = layers.Conv2D(32, (3, 3), padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D((2, 2))(x)

    # Block 2
    x = layers.Conv2D(64, (3, 3), padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D((2, 2))(x)

    # Block 3
    x = layers.Conv2D(128, (3, 3), padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.MaxPooling2D((2, 2))(x)

    # Block 4
    x = layers.Conv2D(256, (3, 3), padding="same", activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.GlobalAveragePooling2D()(x)

    x = layers.Dropout(0.35)(x)
    x = layers.Dense(128, activation="relu")(x)
    outputs = layers.Dense(num_classes, activation="softmax")(x)

    model = models.Model(inputs, outputs, name="BloodScan_CNN_v1")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"]
    )
    return model


def save_training_visualizations(history, y_true, y_pred):
    """Accuracy/Loss curves aur Confusion Matrix plots generate karta hai"""
    # 1. Training History Plot
    fig, axes = plt.subplots(1, 2, figsize=(12, 4.5))
    axes[0].plot(history.history["accuracy"], label="Train Accuracy", linewidth=2, color="#2563eb")
    axes[0].plot(history.history["val_accuracy"], label="Val Accuracy", linewidth=2, color="#0d9488")
    axes[0].set_title("BloodScan CNN Accuracy")
    axes[0].set_xlabel("Epoch")
    axes[0].set_ylabel("Accuracy")
    axes[0].legend()
    axes[0].grid(alpha=0.3)

    axes[1].plot(history.history["loss"], label="Train Loss", linewidth=2, color="#e11d48")
    axes[1].plot(history.history["val_loss"], label="Val Loss", linewidth=2, color="#f59e0b")
    axes[1].set_title("BloodScan CNN Loss")
    axes[1].set_xlabel("Epoch")
    axes[1].set_ylabel("Loss")
    axes[1].legend()
    axes[1].grid(alpha=0.3)

    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "training_history.png"), dpi=160)
    plt.close()

    # 2. Confusion Matrix Plot
    cm = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(6.5, 5.2))
    sns.heatmap(
        cm,
        annot=True,
        fmt="d",
        cmap="Blues",
        xticklabels=CLASSES,
        yticklabels=CLASSES
    )
    plt.title("Validation Confusion Matrix (5-Class Hematology)")
    plt.xlabel("Predicted Class")
    plt.ylabel("Actual Class")
    plt.tight_layout()
    plt.savefig(os.path.join(PLOTS_DIR, "confusion_matrix.png"), dpi=160)
    plt.close()
    print(f"[INFO] Plots saved to '{PLOTS_DIR}/training_history.png' and 'confusion_matrix.png'.")


def main():
    generate_bootstrap_dataset_if_empty()

    train_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        labels="inferred",
        label_mode="int",
        class_names=CLASSES,
        validation_split=0.2,
        subset="training",
        seed=123,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE
    )

    val_ds = tf.keras.utils.image_dataset_from_directory(
        DATASET_DIR,
        labels="inferred",
        label_mode="int",
        class_names=CLASSES,
        validation_split=0.2,
        subset="validation",
        seed=123,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE
    )

    AUTOTUNE = tf.data.AUTOTUNE
    train_ds = train_ds.prefetch(buffer_size=AUTOTUNE)
    val_ds = val_ds.prefetch(buffer_size=AUTOTUNE)

    model = build_hematology_cnn(len(CLASSES))
    model.summary()

    early_stop = callbacks.EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True)
    history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=EPOCHS,
        callbacks=[early_stop]
    )

    # Evaluate & collect predictions
    y_true, y_pred = [], []
    for images, labels in val_ds:
        preds = model.predict(images, verbose=0)
        y_true.extend(labels.numpy())
        y_pred.extend(np.argmax(preds, axis=1))

    report = classification_report(y_true, y_pred, target_names=CLASSES, output_dict=True)
    print("\n[CLASSIFICATION REPORT]")
    print(classification_report(y_true, y_pred, target_names=CLASSES))

    # Save trained model & metadata
    model_path = os.path.join(MODEL_DIR, "bloodscan_cnn.keras")
    model.save(model_path)
    with open(os.path.join(MODEL_DIR, "metrics.json"), "w") as f:
        json.dump(report, f, indent=2)

    save_training_visualizations(history, y_true, y_pred)
    print(f"[SUCCESS] Model saved at: {model_path}")


if __name__ == "__main__":
    main()