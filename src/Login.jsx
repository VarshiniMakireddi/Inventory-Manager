import { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (user.trim().toLowerCase() === "admin" && pass === "Admin2407") {
      localStorage.setItem("auth", "true");
      onLogin();
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="logo">💎</div>
          <h2>Inventory Manager</h2>
          <p>Back office stock management</p>
        </div>

        <div className="chips">
          <span>Gold & Silver Rates</span>
          <span>Stock Tracking</span>
          <span>Export to CSV</span>
        </div>

        <p className="demo-note">Demo login: Admin / Admin2407</p>

        <div className="field">
          <label>Username</label>
          <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="Enter username" />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Enter password"
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
        </div>

        {error && <p className="error">{error}</p>}
        <button className="btn full" onClick={submit}>Login</button>
      </div>
    </div>
  );
}
