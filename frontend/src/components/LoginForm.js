// frontend/src/components/LoginForm.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("role", data.role);
        navigate("/welcome");
      } else {
        setError(data.message || "Identifiants incorrects");
      }
    } catch (err) {
      setError("Erreur réseau");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-master">
      {/* === FOND ANIMÉ === */}
      <div className="bg-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* === CARTE DE CONNEXION === */}
      <div className="auth-card animate-float">
        <div className="card-glow"></div>

        <h1 className="auth-title glitch" data-text="CONNEXION">
          CONNEXION
        </h1>

        {error && (
          <div className="error-message animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="auth-input"
            />
            <span className="input-icon">Email</span>
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Mot de passe"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="auth-input"
            />
            <span className="input-icon">Lock</span>
          </div>

          <button
            type="submit"
            className={`btn-login ${loading ? "loading" : ""}`}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner"></span>
            ) : (
              "SE CONNECTER"
            )}
          </button>
        </form>

        <p className="auth-switch">
          Pas de compte ?{" "}
          <Link to="/register" className="switch-link">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;