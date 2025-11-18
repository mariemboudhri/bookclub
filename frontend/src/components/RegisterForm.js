import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Form.css";

function RegisterForm() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        // Stockage du token si ton backend renvoie un token
        if (data.token) localStorage.setItem("token", data.token);

        // Stockage optionnel : userId / role si ton backend les renvoie
        if (data.user?._id) localStorage.setItem("userId", data.user._id);
        if (data.user?.role) localStorage.setItem("role", data.user.role);

        alert("Inscription réussie ! 🎉");
        navigate("/welcome");
      } else {
        alert(data.message || "Erreur lors de l'inscription");
      }
    } catch (err) {
      alert("Serveur injoignable");
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nom d'utilisateur"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">S'inscrire</button>
      </form>
      <p>
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}

export default RegisterForm;
