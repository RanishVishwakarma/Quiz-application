import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    const res = await fetch(
      `${import.meta.env.VITE_SERVER_HOSTNAME}/api/admin/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      }
    );

    if (!res.ok) {
      alert("Wrong admin password");
      return;
    }

    // ✅ session-only admin access
    sessionStorage.setItem("admin", "true");
    navigate("/create");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-white text-center mb-6">
          Admin Login
        </h2>

        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 rounded-xl bg-primary/40 text-white border border-white/30 outline-none mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full py-2 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
}
