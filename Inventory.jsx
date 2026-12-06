import { useState } from "react";
import {
  defaultPurity, purityLabel, purityText, qty, getTotal, inr, LOW_STOCK_LIMIT,
} from "../utils";

const emptyForm = { name: "", category: "Gold", purity: "22K", weight: "", quantity: "1", price: "" };

// ===== One table row =====
function StockRow({ item, total, onEdit, onDelete }) {
  const low = qty(item) < LOW_STOCK_LIMIT;
  return (
    <tr className={low ? "low-row" : ""}>
      <td className="name">{item.name}</td>
      <td><span className={`badge ${item.category}`}>{item.category}</span></td>
      <td>{purityLabel(item)}</td>
      <td>{item.weight} g</td>
      <td>
        {qty(item)} {low && <span className="badge low">Low stock</span>}
      </td>
      <td className="price">{inr(total)}</td>
      <td>
        <div className="actions">
          <button className="btn sm" onClick={() => onEdit(item)}>Edit</button>
          <button className="btn sm danger" onClick={() => onDelete(item.id)}>Delete</button>
        </div>
      </td>
    </tr>
  );
}

export default function Inventory({ items, setItems, rates }) {
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  // ----- Form handling (controlled inputs) -----
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      setForm({ ...form, category: value, purity: defaultPurity(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // ----- Add / Update with validation -----
  const handleSubmit = () => {
    if (!form.name.trim()) return setError("Name is required");
    if (Number(form.weight) <= 0) return setError("Weight must be greater than 0");
    if (Number(form.quantity) < 1) return setError("Quantity must be at least 1");
    if (form.category === "Diamond") {
      if (Number(form.price) <= 0) return setError("Price must be greater than 0");
    } else if (!(Number(rates[form.category]) > 0)) {
      return setError(`Enter today's ${form.category} rate on the Dashboard first`);
    }
    setError("");

    if (editId) {
      setItems(items.map((i) => (i.id === editId ? { ...form, id: editId } : i)));
      setEditId(null);
    } else {
      setItems([...items, { ...form, id: Date.now() }]);
    }
    setForm(emptyForm);
  };

  // ----- Edit / Cancel / Delete -----
  const handleEdit = (item) => {
    const p = purityLabel(item);
    setForm({ ...emptyForm, ...item, purity: p === "-" ? defaultPurity(item.category) : p });
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
    setError("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setItems(items.filter((i) => i.id !== id));
    }
  };

  // ----- Sort -----
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };
  const arrow = (key) => (sortKey === key ? (sortDir === "asc" ? " ▲" : " ▼") : "");

  // ----- Search + filter -----
  const visible = items.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || i.category === category)
  );

  const sorted = [...visible].sort((a, b) => {
    let x, y;
    if (sortKey === "price") {
      x = getTotal(a, rates);
      y = getTotal(b, rates);
    } else if (sortKey === "weight" || sortKey === "quantity") {
      x = Number(a[sortKey]) || 0;
      y = Number(b[sortKey]) || 0;
    } else {
      x = String(a[sortKey] || "").toLowerCase();
      y = String(b[sortKey] || "").toLowerCase();
    }
    if (x < y) return sortDir === "asc" ? -1 : 1;
    if (x > y) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  // ----- Export CSV (filtered or all) -----
  const downloadCSV = (list, filename) => {
    const rows = [
      ["Name", "Category", "Purity", "Weight (g)", "Quantity", "Total Price"],
      ...list.map((i) => [i.name, i.category, purityText(i), i.weight, qty(i), getTotal(i, rates)]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <h1 className="page-title">Inventory</h1>

      {/* ===== Add / Edit form ===== */}
      <section className="panel">
        <h2>{editId ? "Edit Item" : "Add New Item"}</h2>
        <div className="form-grid">
          <div className="field">
            <label>Item name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Gold Ring" />
          </div>
          <div className="field">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option>Gold</option>
              <option>Silver</option>
              <option>Diamond</option>
            </select>
          </div>
          {form.category === "Gold" && (
            <div className="field">
              <label>Purity (karat)</label>
              <select name="purity" value={form.purity} onChange={handleChange}>
                <option>24K</option>
                <option>22K</option>
                <option>18K</option>
              </select>
            </div>
          )}
          {form.category === "Silver" && (
            <div className="field">
              <label>Purity (fineness)</label>
              <select name="purity" value={form.purity} onChange={handleChange}>
                <option>999</option>
                <option>925</option>
                <option>800</option>
              </select>
            </div>
          )}
          {form.category === "Diamond" && (
            <div className="field">
              <label>Quality (clarity)</label>
              <select name="purity" value={form.purity} onChange={handleChange}>
                <option>VVS</option>
                <option>VS</option>
                <option>SI</option>
              </select>
            </div>
          )}
          <div className="field">
            <label>Weight (g)</label>
            <input name="weight" type="number" value={form.weight} onChange={handleChange} placeholder="0" />
          </div>
          <div className="field">
            <label>Quantity</label>
            <input name="quantity" type="number" value={form.quantity} onChange={handleChange} placeholder="1" />
          </div>
          {form.category === "Diamond" && (
            <div className="field">
              <label>Price per piece (₹)</label>
              <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="0" />
            </div>
          )}
        </div>
        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <button className="btn" onClick={handleSubmit}>{editId ? "Update Item" : "Add Item"}</button>
          {editId && <button className="btn outline-dark" onClick={handleCancel}>Cancel</button>}
        </div>
      </section>

      {/* ===== Stock list ===== */}
      <section className="panel">
        <div className="list-head">
          <h2>Stock List <small>({sorted.length} of {items.length} items)</small></h2>
          <div className="toolbar">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name..." />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All</option>
              <option>Gold</option>
              <option>Silver</option>
              <option>Diamond</option>
            </select>
            <button className="btn" onClick={() => downloadCSV(sorted, "inventory-filtered.csv")}>Export Filtered</button>
            <button className="btn outline-dark" onClick={() => downloadCSV(items, "inventory-all.csv")}>Export All</button>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort("name")}>Name{arrow("name")}</th>
                <th className="sortable" onClick={() => handleSort("category")}>Category{arrow("category")}</th>
                <th>Purity</th>
                <th className="sortable" onClick={() => handleSort("weight")}>Weight{arrow("weight")}</th>
                <th className="sortable" onClick={() => handleSort("quantity")}>Qty{arrow("quantity")}</th>
                <th className="sortable" onClick={() => handleSort("price")}>Price{arrow("price")}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((item) => (
                <StockRow key={item.id} item={item} total={getTotal(item, rates)} onEdit={handleEdit} onDelete={handleDelete} />
              ))}
              {sorted.length === 0 && (
                <tr><td colSpan="7" className="empty">No items found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}