// styles/globalStyles.js
export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap');

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-20px); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(0.95); opacity: 1; }
    50%  { transform: scale(1);    opacity: 0.7; }
    100% { transform: scale(0.95); opacity: 1; }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(0,217,181,.4), 0 0 40px rgba(0,217,181,.2); }
    50%       { box-shadow: 0 0 30px rgba(0,217,181,.6), 0 0 60px rgba(0,217,181,.3); }
  }

  .slide-up   { animation: slideUp   0.8s ease forwards; }
  .fade-in    { animation: fadeIn    1s   ease forwards; }
  .float      { animation: float     6s   ease-in-out infinite; }
  .pulse-ring { animation: pulse-ring 2s cubic-bezier(.4,0,.6,1) infinite; }
  .glow       { animation: glow      3s   ease-in-out infinite; }

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  body { overflow-x: hidden; }

  /* ── Tablet (≤1024px) ── */
  @media (max-width: 1024px) {
    .solutions-grid  { grid-template-columns: 1fr; }
    .features-grid   { grid-template-columns: repeat(2, 1fr); }
    .benefits-grid   { grid-template-columns: repeat(2, 1fr); }
    .use-cases-grid  { grid-template-columns: repeat(2, 1fr); }
    .hero-stat-bar   { max-width: 100%; }
    .tab-list        { flex-direction: column; align-items: stretch; }
    .tab-btn         { justify-content: center; }
  }

  /* ── Mobile (≤640px) ── */
  @media (max-width: 640px) {
    .features-grid   { grid-template-columns: 1fr; }
    .benefits-grid   { grid-template-columns: 1fr; }
    .use-cases-grid  { grid-template-columns: 1fr; }
    .cta-banner      { flex-direction: column; padding: 32px 20px; }
    .cta-buttons     { width: 100%; }
    .cta-primary-btn,
    .cta-secondary-btn { width: 100%; justify-content: center; }
    .tab-content-box { padding: 24px 16px; }
    .stats-bar       { flex-direction: column; gap: 16px; max-width: 100%; }
    .stat-divider    { width: 100%; height: 1px; margin: 0; }
    .hero-buttons    { flex-direction: column; }
    .hero-btn        { width: 100%; justify-content: center; }
  }
`;