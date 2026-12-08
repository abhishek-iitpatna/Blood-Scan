let aiEngineActive = true;
let currentLang = "en";
const API_BASE = window.location.protocol === "file:" ? "http://127.0.0.1:5000" : "";

const LANGUAGE_GUIDES = {
  en: {
    name: "English",
    text: "Blood cancers (ALL, AML, CLL, CML, Lymphoma) affect bone marrow and immune cells. This CNN & CBC model screens suspicious blood patterns for academic research. Always consult a certified hematologist."
  },
  hi: {
    name: "हिन्दी (Hindi)",
    text: "ब्लड कैंसर (ALL, AML, CLL, CML, लिम्फोमा) अस्थि मज्जा और प्रतिरक्षा कोशिकाओं को प्रभावित करता है। यह AI मॉडल शोध के लिए रक्त कोशिकाओं और CBC रिपोर्ट की जांच करता है। सटीक निदान के लिए डॉक्टर से परामर्श लें।"
  },
  bn: {
    name: "বাংলা (Bengali)",
    text: "ব্লাড ক্যান্সার (ALL, AML, CLL, CML) অস্থিমজ্জা এবং রোগ প্রতিরোধক কোষকে প্রভাবিত করে। এই AI সিস্টেম গবেষণার উদ্দেশ্যে রক্তের কোষ ও CBC রিপোর্ট বিশ্লেষণ করে।"
  },
  te: {
    name: "తెలుగు (Telugu)",
    text: "బ్లడ్ క్యాన్సర్ (ALL, AML, CLL, CML) ఎముక మజ్జ మరియు రోగనిరోధక కణాలను ప్రభావితం చేస్తుంది. ఈ AI సాధనం పరిశోధన కోసం రక్త కణాలు మరియు CBC నివేదికలను విశ్లేషిస్తుంది."
  },
  mr: {
    name: "मराठी (Marathi)",
    text: "रक्ताचा कर्करोग (ALL, AML, CLL, CML) अस्थिमज्जा आणि रोगप्रतिकारक पेशींवर परिणाम करतो. हे AI मॉडेल संशोधनासाठी रक्तपेशी आणि CBC अहवालाची तपासणी करते."
  },
  ta: {
    name: "தமிழ் (Tamil)",
    text: "இரத்தப் புற்றுநோய் (ALL, AML, CLL, CML) எலும்பு மஜ்ஜை மற்றும் நோய் எதிர்ப்பு செல்களை பாதிக்கிறது. இந்த AI கருவி ஆராய்ச்சிக்காக இரத்த அணுக்கள் மற்றும் CBC அறிக்கையை பகுப்பாய்வு செய்கிறது."
  },
  ur: {
    name: "اردو (Urdu)",
    text: "بلڈ کینسر (ALL, AML, CLL, CML) ہڈیوں کے گودے اور مدافعتی خلیات کو متاثر کرتا ہے۔ یہ AI نظام تحقیق کے لیے خون کے خلیات اور CBC رپورٹ کا تجزیہ کرتا ہے۔"
  },
  gu: {
    name: "ગુજરાતી (Gujarati)",
    text: "બ્લડ કેન્સર (ALL, AML, CLL, CML) અસ્થિમજ્જા અને રોગપ્રતિકારક કોષોને અસર કરે છે. આ AI મોડેલ સંશોધન માટે રક્તકણો અને CBC રિપોર્ટની તપાસ કરે છે."
  },
  kn: {
    name: "ಕನ್ನಡ (Kannada)",
    text: "ರಕ್ತದ ಕ್ಯಾನ್ಸರ್ (ALL, AML, CLL, CML) ಮೂಳೆ ಮಜ್ಜೆ ಮತ್ತು ರೋಗನಿರೋಧಕ ಕೋಶಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ. ಈ AI ಉಪಕರಣವು ಸಂಶೋಧನೆಗಾಗಿ ರಕ್ತ ಕಣಗಳು ಮತ್ತು CBC ವರದಿಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ."
  },
  or: {
    name: "ଓଡ଼ିଆ (Odia)",
    text: "ବ୍ଲଡ୍ କ୍ୟାନସର (ALL, AML, CLL, CML) ଅସ୍ଥିମଜ୍ଜା ଏବଂ ରୋଗ ପ୍ରତିରୋଧକ କୋଷକୁ ପ୍ରଭାବିତ କରେ। ଏହି AI ମଡେଲ୍ ଗବେଷଣା ପାଇଁ ରକ୍ତ କୋଷ ଏବଂ CBC ରିପୋର୍ଟ ଯାଞ୍ଚ କରେ।"
  },
  ml: {
    name: "മലയാളം (Malayalam)",
    text: "രക്താർബുദം (ALL, AML, CLL, CML) അസ്ഥിമജ്ജയെയും പ്രതിരോധ കോശങ്ങളെയും ബാധിക്കുന്നു. ഗവേഷണ ആവശ്യങ്ങൾക്കായി ഈ AI മോഡൽ രക്തകോശങ്ങളെയും CBC റിപ്പോർട്ടിനെയും വിശകലനം ചെയ്യുന്നു."
  },
  pa: {
    name: "ਪੰਜਾਬੀ (Punjabi)",
    text: "ਬਲੱਡ ਕੈਂਸਰ (ALL, AML, CLL, CML) ਬੋਨ ਮੈਰੋ ਅਤੇ ਇਮਿਊਨ ਸੈੱਲਾਂ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦਾ ਹੈ। ਇਹ AI ਮਾਡਲ ਖੋਜ ਲਈ ਖੂਨ ਦੇ ਸੈੱਲਾਂ ਅਤੇ CBC ਰਿਪੋਰਟ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।"
  },
  as: {
    name: "অসমীয়া (Assamese)",
    text: "ব্লাড কেন্সাৰে (ALL, AML, CLL, CML) অস্থিমজ্জা আৰু ৰোগ প্ৰতিৰোধক কোষত প্ৰভাৱ পেলায়। এই AI সঁজুলিটোৱে গৱেষণাৰ বাবে তেজৰ কোষ আৰু CBC ৰিপৰ্ট পৰীক্ষা কৰে।"
  },
  mai: {
    name: "मैथिली (Maithili)",
    text: "ब्लड कैंसर (ALL, AML, CLL, CML) अस्थि मज्जा आ प्रतिरक्षा कोशिका केँ प्रभावित करैत अछि। ई AI मॉडल शोध लेल रक्त कोशिका आ CBC रिपोर्टक जाँच करैत अछि।"
  },
  sat: {
    name: "ᱥᱟᱱᱛᱟᱲᱤ (Santali)",
    text: "ᱵᱞᱟᱰ ᱠᱮᱱᱥᱟᱨ (ALL, AML, CLL, CML) ᱫᱚ ᱡᱟᱝ ᱨᱮᱱᱟᱜ ᱢᱚᱡᱽᱡᱟ ᱟᱨ ᱢᱟᱭᱟᱢ ᱠᱚᱥᱤᱠᱟ ᱠᱚᱭ ᱮᱥᱮᱫᱟ ᱾ ᱱᱚᱣᱟ AI ᱢᱚᱰᱮᱞ ᱫᱚ ᱠᱷᱚᱸᱫᱽᱨᱚᱸᱫᱽ ᱞᱟᱹᱜᱤᱫ CBC ᱨᱤᱯᱚᱨᱴ ᱮ ᱧᱮᱞᱟ ᱾"
  },
  ks: {
    name: "کٲشُر (Kashmiri)",
    text: "بلڈ کینسر (ALL, AML, CLL, CML) چھُ ہڈین ہٕنٛدِس گودَس تہٕ خوٗنٕکؠن خلیاتن متٲثر کران۔ یہِ AI ماڈل چھُ تحقیق خٲطرٕ CBC رپورٹُک تجزیہ کران۔"
  },
  ne: {
    name: "नेपाली (Nepali)",
    text: "रक्त क्यान्सर (ALL, AML, CLL, CML) ले बोन म्यारो र प्रतिरक्षा कोषहरूलाई असर गर्छ। यो AI मोडेलले अनुसन्धानका लागि रक्त कोष र CBC रिपोर्टको विश्लेषण गर्दछ।"
  },
  kok: {
    name: "कोंकणी (Konkani)",
    text: "रगताचो कॅन्सर (ALL, AML, CLL, CML) अस्थिमज्जा आनी रोगप्रतिकारक पेशींचेर परिणाम करता. हें AI मॉडेल संशोधनाखातीर CBC अहवालाची तपासणी करता."
  },
  sd: {
    name: "سنڌي (Sindhi)",
    text: "بلڊ ڪينسر (ALL, AML, CLL, CML) هڏن جي گودي ۽ رت جي گهرڙن کي متاثر ڪري ٿو. هي AI ماڊل تحقيق لاءِ CBC رپورٽ جو تجزيو ڪري ٿو."
  },
  doi: {
    name: "डोगरी (Dogri)",
    text: "ब्लड कैंसर (ALL, AML, CLL, CML) बोन मैरो ते प्रतिरक्षा कोशिकाएं गी प्रभावित करदा ऐ। एह् AI मॉडल शोध लेई CBC रिपोर्ट दी जांच करदा ऐ।"
  },
  mni: {
    name: "ꯃꯩꯇꯩꯂꯣꯟ (Manipuri)",
    text: "ꯕ꯭ꯂꯗ ꯀꯦꯟꯁꯔ (ALL, AML, CLL, CML) ꯅꯥ ꯕꯣꯟ ꯃꯦꯔꯣ ꯑꯃꯁꯨꯡ ꯏꯝꯃ꯭ꯌꯨꯟ ꯁꯦꯂꯁꯤꯡꯗꯥ ꯑꯀꯥꯌꯕꯥ ꯄꯤ꯫ AI ꯃꯣꯗꯦꯜ ꯑꯁꯤꯅꯥ ꯔꯤꯁꯔꯆꯀꯤꯗꯃꯛ CBC ꯔꯤꯄꯣꯔꯠ ꯌꯦꯡꯁꯤꯜꯂꯤ꯫"
  },
  brx: {
    name: "बड़ो (Bodo)",
    text: "ब्लाड केन्सार (ALL, AML, CLL, CML) आ बोन मेरो आरो थैनि सेलफोरखौ खहा खालामो। बे AI मडेलआ बिजिरनायनि थाखाय CBC रिपर्टखौ नायबिजिरो।"
  },
  sa: {
    name: "संस्कृतम् (Sanskrit)",
    text: "रक्तार्बुदः (ALL, AML, CLL, CML) अस्थिमज्जां प्रतिरक्षाकोशिकाश्च प्रभावयति। इदम् AI तन्त्रम् अनुसन्धानार्थं रक्तकोशिकानां CBC-विवरणस्य च परीक्षणं करोति।"
  }
};

// --- Helper for Local Fallback User Store ---
function getLocalUsers() {
  return JSON.parse(localStorage.getItem("bloodscan_local_users") || '{"admin":{"fullname":"Abhishek Kumar","password":"1234"}}');
}

function saveLocalUser(userid, fullname, password) {
  const users = getLocalUsers();
  users[userid] = { fullname, password };
  localStorage.setItem("bloodscan_local_users", JSON.stringify(users));
}

// --- Authentication Logic (Server + Local Fallback) ---
function switchAuthTab(mode) {
  document.getElementById("tabLogin").classList.toggle("active", mode === "login");
  document.getElementById("tabRegister").classList.toggle("active", mode === "register");
  document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
  document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
  document.getElementById("authMessage").textContent = "";
}

async function handleRegister(e) {
  e.preventDefault();
  const fullname = document.getElementById("regFullName").value.trim();
  const userid = document.getElementById("regUserId").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value.trim();
  const msgEl = document.getElementById("authMessage");

  if (password.length < 4) {
    msgEl.style.color = "#f43f5e";
    msgEl.textContent = "Password kam se kam 4 characters ka rakhein.";
    return;
  }

  // Local storage mein bhi backup save kar lein
  saveLocalUser(userid, fullname, password);

  try {
    const res = await fetch(`${API_BASE}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, userid, password })
    });
    const data = await res.json();
    msgEl.style.color = data.status === "success" ? "#10b981" : "#f43f5e";
    msgEl.textContent = data.message;

    if (data.status === "success") {
      document.getElementById("loginUserId").value = userid;
      setTimeout(() => switchAuthTab("login"), 900);
    }
  } catch (err) {
    // Agar Python server abhi band hai toh local mode se account bana dein
    msgEl.style.color = "#10b981";
    msgEl.textContent = "Account created (Local Mode)! Ab Login karein.";
    document.getElementById("loginUserId").value = userid;
    setTimeout(() => switchAuthTab("login"), 900);
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const userid = document.getElementById("loginUserId").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value.trim();
  const msgEl = document.getElementById("authMessage");

  msgEl.style.color = "#38bdf8";
  msgEl.textContent = "Verifying credentials...";

  try {
    const res = await fetch(`${API_BASE}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userid, password })
    });
    const data = await res.json();

    if (data.status === "success") {
      localStorage.setItem("bloodscan_active_user", JSON.stringify(data));
      unlockDashboard(data);
    } else {
      msgEl.style.color = "#f43f5e";
      msgEl.textContent = data.message;
    }
  } catch (err) {
    // Fallback agar Python server offline ho
    const localUsers = getLocalUsers();
    if (localUsers[userid] && localUsers[userid].password === password) {
      const userObj = { userid, fullname: localUsers[userid].fullname };
      localStorage.setItem("bloodscan_active_user", JSON.stringify(userObj));
      unlockDashboard(userObj);
    } else {
      msgEl.style.color = "#f43f5e";
      msgEl.textContent = "Server offline hai ya galat ID/Password hai. Pehle 'First-Time Sign Up' karein.";
    }
  }
}

function unlockDashboard(user) {
  document.getElementById("authMessage").textContent = "";
  document.getElementById("authOverlay").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  document.getElementById("displayUserName").textContent = `${user.fullname} (${user.userid})`;
}

function handleLogout() {
  localStorage.removeItem("bloodscan_active_user");
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("authOverlay").classList.remove("hidden");
  document.getElementById("loginPassword").value = "";
}

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("bloodscan_active_user");
  if (saved) unlockDashboard(JSON.parse(saved));
  initBackgroundAnimation();
});

// --- AI Engine ON / STOP Control ---
function toggleAI() {
  aiEngineActive = !aiEngineActive;
  const dot = document.getElementById("aiStatusDot");
  const label = document.getElementById("aiStatusLabel");
  const btn = document.getElementById("aiToggleBtn");
  const analyzeBtn = document.getElementById("analyzeBtn");

  if (aiEngineActive) {
    dot.className = "status-dot on";
    label.textContent = "AI Engine: ON";
    btn.textContent = "STOP AI";
    btn.className = "btn-toggle on";
    analyzeBtn.disabled = false;
    analyzeBtn.style.opacity = "1";
  } else {
    dot.className = "status-dot off";
    label.textContent = "AI Engine: STOPPED";
    btn.textContent = "START AI";
    btn.className = "btn-toggle off";
    analyzeBtn.disabled = true;
    analyzeBtn.style.opacity = "0.5";
  }
}

// --- 22 Indian Languages Switcher ---
function changeLanguage(langCode) {
  currentLang = langCode;
  const guide = LANGUAGE_GUIDES[langCode] || LANGUAGE_GUIDES.en;
  document.getElementById("langGuideTitle").textContent = `Disease & Screening Guide (${guide.name}):`;
  document.getElementById("langGuideText").textContent = guide.text;
}

// --- Image Preview & Screening API ---
function previewSmear(event) {
  const file = event.target.files[0];
  if (!file) return;
  const img = document.getElementById("smearPreview");
  img.src = URL.createObjectURL(file);
  img.classList.remove("hidden");
  document.getElementById("uploadPlaceholder").classList.add("hidden");
}

async function runScreening(e) {
  e.preventDefault();
  if (!aiEngineActive) {
    alert("AI Engine is STOPPED. Please turn ON the AI switch in the top bar.");
    return;
  }

  const formData = new FormData();
  formData.append("ai_active", aiEngineActive);
  formData.append("hb", document.getElementById("hbVal").value);
  formData.append("wbc", document.getElementById("wbcVal").value);
  formData.append("lymph", document.getElementById("lymphVal").value);
  formData.append("platelets", document.getElementById("pltVal").value);

  const fileInput = document.getElementById("smearInput");
  if (fileInput.files.length > 0) {
    formData.append("smear_image", fileInput.files[0]);
  }

  try {
    const res = await fetch(`${API_BASE}/api/analyze`, { method: "POST", body: formData });
    const data = await res.json();

    if (data.status !== "success") {
      alert(data.message);
      return;
    }

    document.getElementById("resClass").textContent = data.predicted_class;
    document.getElementById("resConf").textContent = `Model Confidence: ${data.confidence}%`;
    document.getElementById("confidenceFill").style.width = `${data.confidence}%`;
    document.getElementById("resStage").textContent = data.stage_status;

    const list = document.getElementById("cbcFlagsList");
    list.innerHTML = "";
    data.cbc_flags.forEach(flag => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });

    if (data.chart_base64) {
      const chartImg = document.getElementById("cbcChartImg");
      chartImg.src = `data:image/png;base64,${data.chart_base64}`;
      document.getElementById("chartWrapper").classList.remove("hidden");
    }
  } catch (err) {
    alert("Python backend server connect nahi ho paya. Terminal mein 'python app.py' run karein.");
  }
}

function exportSummary() {
  const pred = document.getElementById("resClass").textContent;
  const conf = document.getElementById("resConf").textContent;
  const stage = document.getElementById("resStage").textContent;
  const reportText = `BLOOD SCAN AI - RESEARCH SCREENING SUMMARY\nIIT Patna Capstone Project\n-----------------------------------------\nClassification: ${pred}\n${conf}\nStaging Status: ${stage}\nNote: Educational prototype only. Not a clinical diagnosis.`;

  const blob = new Blob([reportText], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "BloodScan_Research_Summary.txt";
  a.click();
}

// --- Animated Cellular Background ---
function initBackgroundAnimation() {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      dx: (Math.random() - 0.5) * 0.6,
      dy: (Math.random() - 0.5) * 0.6,
      isLeukocyte: i % 4 === 0
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, idx) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isLeukocyte ? "rgba(56, 189, 248, 0.35)" : "rgba(244, 63, 94, 0.25)";
      ctx.fill();

      for (let j = idx + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 110)})`;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
}