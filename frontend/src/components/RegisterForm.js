import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Form.css";

function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    secretKey: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérification clé admin
    if (form.role === "admin" && form.secretKey !== "ADMIN123") {
      alert("Clé admin incorrecte ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role      // <-- IMPORTANT
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Compte créé avec succès 🎉");

        // Sauvegarde du rôle
        localStorage.setItem("role", form.role);

        // Redirections
        if (form.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/welcome");
        }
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
      <h2>Créer un compte</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nom complet"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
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

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="select-role"
        >
          <option value="user">Utilisateur</option>
          <option value="admin">Admin</option>
        </select>

        {form.role === "admin" && (
          <input
            type="password"
            placeholder="Clé secrète Admin"
            value={form.secretKey}
            onChange={(e) => setForm({ ...form, secretKey: e.target.value })}
            required
          />
        )}

        <button type="submit">Créer le compte</button>
      </form>

      <p>
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}

export default RegisterForm;
