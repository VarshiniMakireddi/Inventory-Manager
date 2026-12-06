import { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Inventory from "./components/Inventory";

// ===== Shared state lives here and is passed to pages as props =====
function Shell({ onLogout }) {
  const [page, setPage] = useState("dashboard");
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("items");
    return saved ? JSON.parse(saved) : [];
  });
  const [rates, setRates] = useState(() => {
    const saved = localStorage.getItem("rates");
    return saved ? JSON.parse(saved) : { Gold: "", Silver: "" };
  });
  const [ratesUpdated, setRatesUpdated] = useState(() => localStorage.getItem("ratesUpdated") || "");

  // Save to localStorage whenever data changes
  useEffect(() => { localStorage.setItem("items", JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem("rates", JSON.stringify(rates)); }, [rates]);
  useEffect(() => { localStorage.setItem("ratesUpdated", ratesUpdated); }, [ratesUpdated]);

  // Change a rate and remember when it was changed
  const updateRates = (newRates) => {
    setRates(newRates);
    setRatesUpdated(new Date().toLocaleString("en-IN"));
  };

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <div className="brand"><span>💎</span> Inventory Manager</div>
          <nav className="tabs">
            <button className={page === "dashboard" ? "tab active" : "tab"} onClick={() => setPage("dashboard")}>
              Dashboard
            </button>
            <button className={page === "inventory" ? "tab active" : "tab"} onClick={() => setPage("inventory")}>
              Inventory
            </button>
          </nav>
          <div className="nav-right">
            <span className="user">Admin</span>
            <button className="btn sm outline" onClick={onLogout}>Logout</button>
          </div>
        </div>
      </header>

      <main className="container">
        {page === "dashboard" && (
          <Dashboard
            items={items}
            rates={rates}
            onRatesChange={updateRates}
            ratesUpdated={ratesUpdated}
            goToInventory={() => setPage("inventory")}
          />
        )}
        {page === "inventory" && <Inventory items={items} setItems={setItems} rates={rates} />}
      </main>
    </>
  );
}

// ===== Root: Login or the app =====
export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem("auth") === "true");

  const logout = () => {
    localStorage.removeItem("auth");
    setLoggedIn(false);
  };

  return loggedIn ? <Shell onLogout={logout} /> : <Login onLogin={() => setLoggedIn(true)} />;
}
