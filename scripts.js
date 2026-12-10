:root {
  --bg-page: #f8fafc;
  --surface: #ffffff;
  --surface-subtle: #f1f5f9;
  --navy-900: #0f172a;
  --navy-800: #1e293b;
  --text-main: #0f172a;
  --text-muted: #475569;
  --text-light: #64748b;
  --border: #e2e8f0;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --primary-soft: #eff6ff;
  --teal: #0d9488;
  --teal-soft: #f0fdfa;
  --crimson: #e11d48;
  --crimson-soft: #fff1f2;
  --amber: #d97706;
  --amber-soft: #fffbeb;
  --radius-lg: 16px;
  --radius-md: 12px;
  --radius-sm: 8px;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 8px 24px -4px rgba(15, 23, 42, 0.07);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  position: relative;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg-page);
  color: var(--text-main);
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

#bioBgCanvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.top-notice, .navbar, .hero, .main-content, .footer {
  position: relative;
  z-index: 2;
}

.container {
  max-width: 1260px;
  margin: 0 auto;
  padding: 0 24px;
}

.hidden { display: none !important; }
.mt-12 { margin-top: 12px; }
.mt-16 { margin-top: 16px; }
.mb-10 { margin-bottom: 10px; }
.muted-text { font-size: 13px; color: var(--text-light); }

/* --- Fullscreen Login / Recovery Overlay --- */
.auth-screen-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: radial-gradient(circle at 20% 25%, rgba(15, 23, 42, 0.92), rgba(5, 8, 17, 0.97));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow-y: auto;
}

.auth-modal-card {
  width: 100%;
  max-width: 450px;
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 18px;
  padding: 28px;
  color: #f8fafc;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
}

.auth-brand-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.auth-secure-tag {
  font-size: 0.75rem;
  color: #94a3b8;
}

.auth-pill {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.22);
  color: #60a5fa;
  border: 1px solid rgba(96, 165, 250, 0.35);
}

.auth-modal-card h2 {
  font-size: 1.55rem;
  font-weight: 800;
  margin-bottom: 4px;
  color: #ffffff;
}

.auth-sub {
  font-size: 0.86rem;
  color: #94a3b8;
  margin-bottom: 18px;
}

.auth-mode-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  background: rgba(30, 41, 59, 0.85);
  padding: 5px;
  border-radius: 10px;
  margin-bottom: 18px;
}

.auth-tab-btn {
  background: transparent;
  border: none;
  color: #94a3b8;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 8px 6px;
  border-radius: 7px;
  cursor: pointer;
  transition: 0.2s;
}

.auth-tab-btn.active {
  background: #2563eb;
  color: #ffffff;
}

.auth-field {
  margin-bottom: 13px;
}

.auth-field label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 5px;
}

.auth-field input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid #334155;
  background: rgba(2, 6, 23, 0.8);
  color: #f8fafc;
  font-size: 0.9rem;
  outline: none;
}

.auth-field input:focus {
  border-color: #38bdf8;
}

.otp-row {
  display: flex;
  gap: 8px;
}

.otp-row input { flex: 1; }

.btn-otp {
  background: rgba(14, 165, 233, 0.2);
  border: 1px solid #0ea5e9;
  color: #7dd3fc;
  border-radius: 9px;
  padding: 0 12px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.auth-links-row {
  display: flex;
  justify-content: space-between;
  margin: 10px 0 16px;
  font-size: 0.79rem;
}

.auth-links-row.center-link {
  justify-content: center;
  margin-bottom: 0;
}

.auth-text-link {
  background: none;
  border: none;
  color: #38bdf8;
  cursor: pointer;
  text-decoration: underline;
  font-size: 0.79rem;
}

.auth-submit-btn {
  width: 100%;
  padding: 11px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
}

.auth-feedback {
  margin-top: 12px;
  font-size: 0.82rem;
  text-align: center;
  min-height: 18px;
}

/* --- Welcome Splash Screen --- */
.welcome-splash {
  position: fixed;
  inset: 0;
  z-index: 10050;
  background: radial-gradient(circle at center, #0f172a 0%, #020617 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  text-align: center;
  padding: 20px;
  animation: fadeInSplash 0.4s ease;
}

.welcome-pulse-ring {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #f43f5e);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  box-shadow: 0 0 40px rgba(56, 189, 248, 0.55);
  animation: pulseBeat 1.2s infinite;
}

.welcome-splash h1 {
  font-size: 2.3rem;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(90deg, #ffffff, #38bdf8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.welcome-splash p {
  color: #94a3b8;
  font-size: 1rem;
  margin-bottom: 18px;
}

.btn-splash-stop {
  background: rgba(239, 68, 68, 0.22);
  border: 1px solid #ef4444;
  color: #fca5a5;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

@keyframes pulseBeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}

@keyframes fadeInSplash {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* --- Top Notice & Navbar --- */
.top-notice {
  background: var(--navy-900);
  color: #cbd5e1;
  font-size: 12px;
  padding: 8px 0;
}

.top-notice-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.navbar {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-inner {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #0d9488);
  color: #fff;
  display: grid;
  place-items: center;
}

.brand-title {
  display: block;
  font-weight: 800;
  font-size: 18px;
  color: var(--navy-900);
}

.badge-pro {
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 6px;
}

.brand-sub {
  display: block;
  font-size: 11.5px;
  color: var(--text-light);
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-muted);
}

.nav-link:hover, .nav-link.active {
  color: var(--primary);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.lang-picker-wrap select {
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--navy-900);
}

.user-session-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
}

.btn-logout-nav {
  background: #ef4444;
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 0.73rem;
  font-weight: 600;
  cursor: pointer;
}

/* --- Buttons --- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 14px;
  padding: 10px 18px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.18s ease;
  text-decoration: none;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}

.btn-primary:hover {
  background: var(--primary-hover);
}

.btn-outline {
  background: var(--surface);
  border-color: var(--border);
  color: var(--navy-800);
}

.btn-outline:hover {
  border-color: var(--primary);
  color: var(--primary);
  background: var(--primary-soft);
}

.btn-ghost {
  background: transparent;
  color: #cbd5e1;
}

.btn-sm { padding: 8px 14px; font-size: 13px; }
.btn-xs { padding: 5px 10px; font-size: 12px; }
.btn-full { width: 100%; }

.btn-stop-audio-inline {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

/* --- Hero Section --- */
.hero {
  background: radial-gradient(circle at top right, #e0f2fe 0%, rgba(248, 250, 252, 0.9) 55%);
  border-bottom: 1px solid var(--border);
  padding: 40px 0;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 32px;
  align-items: center;
}

.pill-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 14px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--teal);
}

.hero h1 {
  font-size: 32px;
  line-height: 1.22;
  font-weight: 800;
  margin-bottom: 12px;
}

.hero p {
  color: var(--text-muted);
  font-size: 15px;
  margin-bottom: 22px;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 14px;
}

.stat-val {
  display: block;
  font-size: 18px;
  font-weight: 800;
  color: var(--primary);
}

.stat-lbl {
  font-size: 12px;
  color: var(--text-light);
}

.hero-guardrail-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 22px;
  box-shadow: var(--shadow-md);
}

.hero-guardrail-card h3 {
  font-size: 16px;
  margin-bottom: 14px;
}

.guardrail-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.guardrail-list li {
  display: flex;
  gap: 12px;
}

.guardrail-list p {
  font-size: 12.5px;
  color: var(--text-muted);
  margin: 2px 0 0;
}

.g-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.g-blue { background: var(--primary-soft); color: var(--primary); }
.g-amber { background: var(--amber-soft); color: var(--amber); }
.g-teal { background: var(--teal-soft); color: var(--teal); }

/* --- Workspace & Cards --- */
.main-content { padding: 36px 24px 60px; }
.workspace-section { margin-bottom: 48px; }

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

.section-kicker {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--primary);
  margin-bottom: 4px;
}

.section-header h2 {
  font-size: 22px;
  font-weight: 700;
}

.preset-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.preset-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-light);
}

.two-col-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.card-header h3 {
  font-size: 16px;
  font-weight: 700;
}

.header-btn-group {
  display: flex;
  gap: 6px;
  align-items: center;
}

.badge-neutral, .badge-info, .badge-success {
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.badge-neutral { background: var(--surface-subtle); color: var(--text-muted); }
.badge-info { background: var(--primary-soft); color: var(--primary); }
.badge-success { background: var(--teal-soft); color: var(--teal); }

/* --- Drop Zone, Validation Alerts & Preview --- */
.drop-zone {
  border: 2px dashed #cbd5e1;
  border-radius: var(--radius-md);
  padding: 28px 20px;
  text-align: center;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.2s;
}

.drop-zone:hover, .drop-zone.dragover {
  border-color: var(--primary);
  background: var(--primary-soft);
}

.drop-title { font-weight: 600; font-size: 14px; }
.link-text { color: var(--primary); text-decoration: underline; }
.drop-hint { font-size: 12px; color: var(--text-light); margin-top: 6px; }

.alert-banner {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  margin-bottom: 14px;
}

.alert-warning {
  background: var(--amber-soft);
  border: 1px solid #fde68a;
  color: #92400e;
}

.alert-danger {
  background: var(--crimson-soft);
  border: 1.5px solid #fda4af;
  color: #9f1239;
}

.alert-danger-title {
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 4px;
}

.alert-danger-desc {
  font-size: 12.5px;
  line-height: 1.45;
}

.preview-box {
  margin-top: 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 12px;
  background: #0f172a;
  color: #fff;
}

.preview-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.preview-canvas-wrap {
  display: flex;
  justify-content: center;
  max-height: 220px;
  overflow: hidden;
  border-radius: 8px;
}

.preview-canvas-wrap img {
  max-height: 210px;
  width: auto;
  border-radius: 6px;
}

/* --- CNN Result Display --- */
.empty-state {
  padding: 36px 20px;
  text-align: center;
  background: var(--surface-subtle);
  border-radius: var(--radius-md);
  color: var(--text-muted);
  font-size: 14px;
}

.result-highlight {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, #eff6ff 0%, #f0fdfa 100%);
  border: 1px solid #bfdbfe;
  margin-bottom: 14px;
}

.result-label {
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 700;
  color: var(--primary);
}

.result-title { font-size: 18px; font-weight: 800; margin: 2px 0; }
.result-sub { font-size: 12.5px; color: var(--text-muted); }

.conf-badge {
  background: var(--navy-900);
  color: #fff;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  text-align: center;
  min-width: 84px;
}

.conf-badge span { display: block; font-size: 18px; font-weight: 800; }
.conf-badge small { font-size: 11px; color: #94a3b8; }

.stage-lock-box {
  background: #f8fafc;
  border-left: 4px solid var(--amber);
  border: 1px solid var(--border);
  border-left-width: 4px;
  border-left-color: var(--amber);
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 12px;
}

.stage-lock-title { font-size: 12.5px; color: var(--text-muted); }
.stage-lock-val { color: #b45309; font-size: 13.5px; margin-left: 4px; }
.stage-lock-note { font-size: 12px; color: var(--text-light); margin-top: 4px; }
.result-desc { font-size: 13.5px; color: var(--text-muted); margin-bottom: 12px; }
.prob-section h5 { font-size: 13px; margin-bottom: 10px; }
.prob-bars { display: flex; flex-direction: column; gap: 8px; }

/* --- CBC Analyzer --- */
.cbc-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-group label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  margin-bottom: 4px;
}

.form-group label small { color: var(--text-light); font-weight: 400; }

.form-group input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 600;
}

.form-actions-full { grid-column: span 2; margin-top: 4px; }

.chart-box {
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 12px;
}

.chart-box h5 { font-size: 12.5px; margin-bottom: 8px; color: var(--text-muted); }
#cbcChartCanvas { width: 100%; height: auto; display: block; }

.kpi-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}

.kpi-mini {
  background: var(--surface-subtle);
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  text-align: center;
}

.kpi-mini span { display: block; font-size: 11.5px; color: var(--text-light); }
.kpi-mini strong { font-size: 20px; font-weight: 800; }
.text-teal { color: var(--teal); }
.text-crimson { color: var(--crimson); }

.profile-banner {
  background: var(--primary-soft);
  border: 1px solid #bfdbfe;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  margin-bottom: 14px;
}

.param-cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 14px;
}

.insights-box, .doctor-box {
  border-top: 1px solid var(--border);
  padding-top: 12px;
  margin-top: 12px;
}

.insights-box h5, .doctor-box h5 { font-size: 13px; margin-bottom: 6px; }
.insights-box ul, .doctor-box ul { padding-left: 18px; font-size: 12.5px; color: var(--text-muted); }

/* --- 22 Languages & Q&A --- */
.lang-pills-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}

.chip-btn {
  background: var(--primary-soft);
  color: var(--primary);
  border: 1px solid #bfdbfe;
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.chip-btn.active-lang-pill {
  background: var(--navy-900);
  color: #ffffff;
  border-color: var(--navy-900);
}

.localized-guide-box {
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px;
}

.guide-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.guide-header h3 { font-size: 16px; color: var(--primary); }
.localized-para { font-size: 14px; margin-bottom: 14px; }
.localized-cards { display: flex; flex-direction: column; gap: 10px; }

.loc-mini-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
}

.loc-mini-card strong { display: block; font-size: 12.5px; color: var(--teal); margin-bottom: 4px; }
.loc-mini-card p { font-size: 13px; color: var(--text-muted); }

.qa-assistant-box {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px;
}

.qa-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.qa-hint { font-size: 12.5px; color: var(--text-light); margin-bottom: 10px; }
.quick-prompts { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }

.qa-chat-log {
  flex: 1;
  min-height: 210px;
  max-height: 270px;
  overflow-y: auto;
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 12px;
  margin-bottom: 10px;
  font-size: 13px;
}

.qa-input-row { display: flex; gap: 8px; }
.qa-input-row input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 13.5px;
}

.mic-listening-active {
  background: #dc2626 !important;
  color: #ffffff !important;
  border-color: #ef4444 !important;
  animation: pulseBeat 1s infinite;
}

.mic-live-banner {
  background: #eff6ff;
  border: 1px solid #93c5fd;
  color: #1e40af;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.google-med-link, .google-med-link-light {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-decoration: none;
}

.google-med-link {
  background: rgba(37, 99, 235, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.35);
  color: #38bdf8;
}

.google-med-link-light {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
}

/* --- Kaggle Metrics & Tables --- */
.kaggle-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
  margin: 12px 0;
}

.kaggle-stat-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 10px 12px;
}

.kaggle-stat-box span { display: block; font-size: 0.72rem; color: #64748b; font-weight: 600; }
.kaggle-stat-box strong { font-size: 1.02rem; color: #0f172a; }

.table-responsive { overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.data-table th, .data-table td { text-align: left; padding: 11px 12px; border-bottom: 1px solid var(--border); }
.data-table th { background: var(--surface-subtle); font-weight: 700; }

.eval-plot-img {
  width: 100%;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  margin-top: 10px;
}

/* --- Floating Voice AI --- */
.voice-ai-fab {
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: 9000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.voice-ai-panel {
  width: 360px;
  max-width: calc(100vw - 32px);
  background: #0f172a;
  color: #f8fafc;
  border: 1px solid #38bdf8;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.45);
}

.voice-panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  border-bottom: 1px solid #1e293b;
  padding-bottom: 8px;
}

.voice-status-badge { font-size: 0.74rem; color: #38bdf8; font-weight: 600; }

.voice-transcript-box {
  background: #1e293b;
  border-radius: 10px;
  padding: 10px;
  font-size: 0.82rem;
  min-height: 85px;
  max-height: 190px;
  overflow-y: auto;
  margin-bottom: 10px;
  line-height: 1.45;
}

.voice-controls-row { display: flex; gap: 8px; }

.btn-mic-action {
  flex: 1;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: #fff;
  border: none;
  border-radius: 9px;
  padding: 9px;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
}

.btn-mic-secondary { background: #0ea5e9; }

.btn-mic-action.listening {
  background: linear-gradient(135deg, #dc2626, #f43f5e);
  animation: pulseBeat 1s infinite;
}

.btn-stop-speak {
  background: #dc2626;
  color: #ffffff;
  border: none;
  border-radius: 9px;
  padding: 9px 12px;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
}

.voice-fab-trigger {
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 12px 18px;
  font-weight: 700;
  font-size: 0.86rem;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.45);
  display: flex;
  align-items: center;
  gap: 8px;
}

/* --- Footer --- */
.footer {
  background: var(--navy-900);
  color: #94a3b8;
  padding: 28px 0;
  font-size: 13px;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.footer strong { color: #fff; }

@media (max-width: 960px) {
  .hero-grid, .two-col-grid { grid-template-columns: 1fr; }
  .nav-links { display: none; }
}
