/* ---------- Reset ---------- */
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; width: 100%; min-height: 100vh; }
body { font-family: "Segoe UI", Roboto, Arial, sans-serif; color: #2b2b2b; background: #faf6ea; }
#root {
  width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important;
  border: none !important; display: block !important; text-align: left !important; min-height: 100vh;
}
h1, h2, h3, p { margin: 0; }

/* ---------- Buttons ---------- */
.btn {
  padding: 10px 18px; border: 1px solid #b8860b; border-radius: 8px;
  background: #b8860b; color: #fff; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: background 0.2s;
}
.btn:hover { background: #8a6508; border-color: #8a6508; }
.btn.sm { padding: 6px 12px; font-size: 13px; }
.btn.full { width: 100%; padding: 12px; font-size: 15px; }
.btn.danger { background: #c0392b; border-color: #c0392b; }
.btn.danger:hover { background: #962d22; border-color: #962d22; }
.btn.outline { background: transparent; border-color: #fff; color: #fff; }
.btn.outline:hover { background: rgba(255, 255, 255, 0.18); }
.btn.outline-dark { background: #fff; color: #5c4400; }
.btn.outline-dark:hover { background: #fff3d1; }

/* ---------- Fields ---------- */
.field { display: flex; flex-direction: column; gap: 6px; text-align: left; }
.field label { font-size: 13px; font-weight: 600; color: #5c4400; }
input, select {
  width: 100%; padding: 10px 12px; font-size: 14px; color: #222; background: #fff;
  border: 1px solid #cdbf94; border-radius: 8px;
}
input:focus, select:focus { outline: none; border-color: #b8860b; box-shadow: 0 0 0 3px rgba(184, 134, 11, 0.2); }
.error { color: #c0392b; font-size: 14px; margin-top: 10px; }
.muted { color: #999; font-size: 14px; }

/* ---------- Login ---------- */
.login-page {
  width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px;
  background:
    radial-gradient(circle at 20% 20%, #ffe9a8 0, transparent 45%),
    radial-gradient(circle at 80% 80%, #f0c75e 0, transparent 45%),
    linear-gradient(135deg, #5c4400, #2b2000);
}
.login-card {
  width: 100%; max-width: 400px; margin: 0 auto; padding: 32px 28px; border-radius: 20px;
  background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.6); box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
  display: flex; flex-direction: column; gap: 16px;
}
.login-brand { text-align: center; }
.login-brand .logo { font-size: 40px; line-height: 1; }
.login-brand h2 { font-size: 26px; color: #5c4400; margin-top: 8px; }
.login-brand p { font-size: 14px; color: #8a7a55; margin-top: 4px; }
.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.chips span { font-size: 12px; font-weight: 600; color: #7a5600; background: #fff3bf; padding: 5px 10px; border-radius: 20px; }
.demo-note { text-align: center; font-size: 13px; color: #5c4400; background: #fff8e1; border: 1px dashed #d4a017; padding: 8px; border-radius: 8px; }

/* ---------- Navbar ---------- */
.navbar { width: 100%; background: #5c4400; color: #fff; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2); }
.nav-inner { max-width: 1100px; margin: 0 auto; padding: 12px 20px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
.brand { font-size: 20px; font-weight: 700; letter-spacing: 0.4px; }
.tabs { display: flex; gap: 6px; }
.tab { background: transparent; border: none; color: #f3e3b0; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; }
.tab:hover { background: rgba(255, 255, 255, 0.12); }
.tab.active { background: #b8860b; color: #fff; }
.nav-right { display: flex; align-items: center; gap: 14px; }
.user { font-size: 14px; opacity: 0.9; }

/* ---------- Page layout ---------- */
.container { width: 100%; max-width: 1100px; margin: 0 auto; padding: 24px 20px 48px; display: flex; flex-direction: column; gap: 20px; }
.page-title { font-size: 26px; color: #5c4400; }

.rates { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.rate-card { padding: 18px 20px; border-radius: 14px; box-shadow: 0 2px 10px rgba(92, 68, 0, 0.1); }
.rate-card h3 { font-size: 13px; letter-spacing: 0.6px; text-transform: uppercase; margin-bottom: 10px; }
.rate-card.gold { background: linear-gradient(135deg, #fff3bf, #ffe08a); color: #7a5600; }
.rate-card.silver { background: linear-gradient(135deg, #f1f3f5, #d9dde1); color: #495057; }
.rate-input { display: flex; align-items: center; gap: 8px; font-size: 22px; font-weight: 700; }
.rate-input input { font-size: 20px; font-weight: 700; padding: 8px 10px; }
.rate-input .unit { font-size: 13px; font-weight: 500; white-space: nowrap; }
.hint { font-size: 13px; color: #8a7a55; margin-top: -8px; line-height: 1.5; }
.hint strong { color: #5c4400; }

.summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
.stat { background: #fff; padding: 16px 18px; border-radius: 14px; border-top: 4px solid #d4a017; box-shadow: 0 2px 10px rgba(92, 68, 0, 0.1); }
.stat span { display: block; font-size: 13px; color: #8a7a55; margin-bottom: 4px; }
.stat strong { font-size: 24px; color: #5c4400; }
.stat.alert { border-top-color: #c0392b; background: #fff5f4; }
.stat.alert strong { color: #c0392b; }

.two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }

.panel { background: #fff; padding: 22px; border-radius: 14px; box-shadow: 0 2px 10px rgba(92, 68, 0, 0.1); }
.panel h2 { font-size: 18px; color: #5c4400; margin-bottom: 16px; }
.panel h2 small { font-size: 13px; font-weight: 400; color: #8a7a55; }

/* Value by category bars */
.bar-row { margin-bottom: 14px; }
.bar-label { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 6px; color: #5c4400; font-weight: 600; }
.bar-track { height: 12px; background: #f4ecd2; border-radius: 20px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 20px; transition: width 0.4s; }
.bar-fill.Gold { background: #d4a017; }
.bar-fill.Silver { background: #9aa5b1; }
.bar-fill.Diamond { background: #4dabf7; }

/* Top 3 list */
.top-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; }
.top-list li span { display: inline-block; min-width: 140px; }
.top-list li strong { color: #5c4400; }

/* Low stock */
.low-panel { border-left: 5px solid #c0392b; background: #fff8f7; }
.low-panel h2 { color: #c0392b; }
.low-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.low-chips span { background: #fdeceb; color: #c0392b; font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 20px; }

.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 16px; }
.form-actions { display: flex; gap: 10px; margin-top: 18px; }

.list-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px; }
.list-head h2 { margin-bottom: 0; }
.toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.toolbar input { width: 220px; }
.toolbar select { width: 120px; }

/* ---------- Table ---------- */
.table-wrap { overflow-x: auto; border: 1px solid #f1e8cf; border-radius: 10px; }
table { width: 100%; border-collapse: collapse; min-width: 560px; }
th { background: #b8860b; color: #fff; text-align: left; padding: 12px 14px; font-size: 14px; white-space: nowrap; }
th.sortable { cursor: pointer; user-select: none; }
th.sortable:hover { background: #8a6508; }
td { padding: 12px 14px; border-bottom: 1px solid #f1e8cf; font-size: 14px; text-align: left; }
td.name { font-weight: 600; }
td.price { font-weight: 600; color: #5c4400; }
.actions { display: flex; gap: 6px; white-space: nowrap; }
tbody tr:hover td { background: #fff8e1; }
tbody tr:last-child td { border-bottom: none; }
tr.low-row td { background: #fff5f4; }
.empty { text-align: center; color: #999; padding: 28px; }

.badge { padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
.badge.Gold { background: #fff3bf; color: #946c00; }
.badge.Silver { background: #e9ecef; color: #495057; }
.badge.Diamond { background: #d0ebff; color: #1864ab; }
.badge.low { background: #fdeceb; color: #c0392b; margin-left: 6px; }

/* ---------- Mobile ---------- */
@media (max-width: 600px) {
  .toolbar, .toolbar input, .toolbar select { width: 100%; }
  .nav-inner { padding: 12px 14px; }
  .container { padding: 16px 14px 40px; }
  .panel { padding: 16px; }
}
