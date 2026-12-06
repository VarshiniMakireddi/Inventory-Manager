import { getTotal, qty, inr, LOW_STOCK_LIMIT } from "../utils";

const CATEGORIES = ["Gold", "Silver", "Diamond"];

export default function Dashboard({ items, rates, onRatesChange, ratesUpdated, goToInventory }) {
  // ----- Numbers (reduce / filter / sort / slice) -----
  const totalValue = items.reduce((s, i) => s + getTotal(i, rates), 0);
  const totalPieces = items.reduce((s, i) => s + qty(i), 0);
  const countOf = (c) => items.filter((i) => i.category === c).reduce((s, i) => s + qty(i), 0);
  const valueOf = (c) => items.filter((i) => i.category === c).reduce((s, i) => s + getTotal(i, rates), 0);

  const lowStock = items.filter((i) => qty(i) < LOW_STOCK_LIMIT);
  const recent = [...items].reverse().slice(0, 5);
  const top = [...items].sort((a, b) => getTotal(b, rates) - getTotal(a, rates)).slice(0, 3);

  return (
    <>
      <h1 className="page-title">Dashboard</h1>

      {/* ===== Rates ===== */}
      <section className="rates">
        <div className="rate-card gold">
          <h3>Gold Rate (24K)</h3>
          <div className="rate-input">
            <span>₹</span>
            <input type="number" value={rates.Gold}
              onChange={(e) => onRatesChange({ ...rates, Gold: e.target.value })} placeholder="6000" />
            <span className="unit">/ gram</span>
          </div>
        </div>
        <div className="rate-card silver">
          <h3>Silver Rate (999)</h3>
          <div className="rate-input">
            <span>₹</span>
            <input type="number" value={rates.Silver}
              onChange={(e) => onRatesChange({ ...rates, Silver: e.target.value })} placeholder="80" />
            <span className="unit">/ gram</span>
          </div>
        </div>
      </section>
      <p className="hint">
        Enter today's rates. 22K/18K gold and 925/800 silver are calculated from these. Diamond is priced per piece.
        {ratesUpdated && <strong> Rates last updated: {ratesUpdated}</strong>}
      </p>

      {/* ===== Summary cards ===== */}
      <section className="summary">
        <div className="stat"><span>Total Pieces</span><strong>{totalPieces}</strong></div>
        <div className="stat"><span>Total Value</span><strong>{inr(totalValue)}</strong></div>
        <div className="stat"><span>Gold</span><strong>{countOf("Gold")}</strong></div>
        <div className="stat"><span>Silver</span><strong>{countOf("Silver")}</strong></div>
        <div className="stat"><span>Diamond</span><strong>{countOf("Diamond")}</strong></div>
        <div className={lowStock.length ? "stat alert" : "stat"}>
          <span>Low Stock Items</span><strong>{lowStock.length}</strong>
        </div>
      </section>

      {/* ===== Value by category + Top 3 ===== */}
      <section className="two-col">
        <div className="panel">
          <h2>Value by Category</h2>
          {CATEGORIES.map((c) => {
            const v = valueOf(c);
            const pct = totalValue > 0 ? (v / totalValue) * 100 : 0;
            return (
              <div className="bar-row" key={c}>
                <div className="bar-label"><span>{c}</span><span>{inr(v)}</span></div>
                <div className="bar-track">
                  <div className={`bar-fill ${c}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <h2>Top 3 Highest Value Items</h2>
          {top.length === 0 && <p className="muted">No items yet.</p>}
          <ol className="top-list">
            {top.map((i) => (
              <li key={i.id}>
                <span>{i.name}</span>
                <strong>{inr(getTotal(i, rates))}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Low stock list ===== */}
      {lowStock.length > 0 && (
        <section className="panel low-panel">
          <h2>Low Stock Alert (less than {LOW_STOCK_LIMIT} pieces)</h2>
          <div className="low-chips">
            {lowStock.map((i) => (
              <span key={i.id}>{i.name} ({qty(i)} left)</span>
            ))}
          </div>
        </section>
      )}

      {/* ===== Recently added ===== */}
      <section className="panel">
        <div className="list-head">
          <h2>Recently Added</h2>
          <button className="btn sm" onClick={goToInventory}>View all</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Category</th><th>Weight</th><th>Qty</th><th>Price</th></tr>
            </thead>
            <tbody>
              {recent.map((i) => (
                <tr key={i.id}>
                  <td className="name">{i.name}</td>
                  <td><span className={`badge ${i.category}`}>{i.category}</span></td>
                  <td>{i.weight} g</td>
                  <td>{qty(i)}</td>
                  <td className="price">{inr(getTotal(i, rates))}</td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr><td colSpan="5" className="empty">No items yet. Add some in Inventory.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
