// frontend/src/components/Profile.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {
  const [user, setUser] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [passwordForm, setPasswordForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await fetch("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setUser(data);
    setForm({ firstName: data.firstName, lastName: data.lastName, email: data.email });
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      setEditMode(false);
      setMessage("Profil mis à jour !");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage("Les mots de passe ne correspondent pas");
      return;
    }
    const res = await fetch("http://localhost:5000/api/auth/change-password", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword
      })
    });
    const data = await res.json();
    if (res.ok) {
      setPasswordMode(false);
      setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      setMessage("Mot de passe changé !");
      setTimeout(() => setMessage(""), 3000);
    } else {
      setMessage(data.message);
    }
  };

  // === AJOUTER PHOTO ===
  const uploadPhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "bookclub_profile"); // Crée ce preset sur Cloudinary

    setUploading(true);
    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/dxxxx/image/upload", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      const photoUrl = data.secure_url;

      // Envoie au backend
      const updateRes = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ photo: photoUrl })
      });

      if (updateRes.ok) {
        const updated = await updateRes.json();
        setUser(updated.user);
        setMessage("Photo mise à jour !");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (err) {
      setMessage("Erreur upload");
    } finally {
      setUploading(false);
    }
  };

  // === SUPPRIMER PHOTO ===
  const deletePhoto = async () => {
    if (!user.photo) return;

    const res = await fetch("http://localhost:5000/api/auth/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ photo: null })
    });

    if (res.ok) {
      const updated = await res.json();
      setUser(updated.user);
      setMessage("Photo supprimée !");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card animate-fade-in">
        <div className="profile-header">
          <div className="avatar">
            {user.photo ? (
              <img src={user.photo} alt="Profile" className="avatar-photo" />
            ) : (
              <div className="avatar-circle">
                {user.firstName?.[0]}{user.lastName?.[0]}
              </div>
            )}
            {uploading && <div className="uploading">Upload...</div>}
          </div>

          {/* === BOUTONS PHOTO === */}
          <div className="photo-actions">
            <label className="btn-upload">
              Changer photo
              <input type="file" accept="image/*" onChange={uploadPhoto} hidden />
            </label>
            {user.photo && (
              <button onClick={deletePhoto} className="btn-delete">
                Supprimer
              </button>
            )}
          </div>

          <h1>Mon Profil</h1>
          <p className="role-badge">{user.role === "admin" ? "Administrateur" : "Membre"}</p>
        </div>

        {message && (
          <div className="success-message animate-slide-down">
            {message}
          </div>
        )}

        {/* === INFORMATIONS PERSONNELLES === */}
        <div className="info-section">
          <h2>Informations personnelles</h2>
          {!editMode ? (
            <div className="info-display">
              <p><strong>Prénom :</strong> {user.firstName}</p>
              <p><strong>Nom :</strong> {user.lastName}</p>
              <p><strong>Email :</strong> {user.email}</p>
              <button onClick={() => setEditMode(true)} className="btn-edit">
                Mettre à jour
              </button>
            </div>
          ) : (
            <form onSubmit={updateProfile} className="edit-form animate-fade-in">
              <input
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                placeholder="Prénom"
                required
              />
              <input
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                placeholder="Nom"
                required
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                required
              />
              <div className="form-actions">
                <button type="submit" className="btn-save">Sauvegarder</button>
                <button type="button" onClick={() => setEditMode(false)} className="btn-cancel">Annuler</button>
              </div>
            </form>
          )}
        </div>

        {/* === CHANGER MOT DE PASSE === */}
        <div className="info-section">
          <h2>Changer mot de passe</h2>
          {!passwordMode ? (
            <button onClick={() => setPasswordMode(true)} className="btn-password">
              Changer mot de passe
            </button>
          ) : (
            <form onSubmit={changePassword} className="password-form animate-fade-in">
              <input
                type="password"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                placeholder="Ancien mot de passe"
                required
              />
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                placeholder="Nouveau mot de passe"
                required
              />
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                placeholder="Confirmer"
                required
              />
              <div className="form-actions">
                <button type="submit" className="btn-save">Changer</button>
                <button type="button" onClick={() => setPasswordMode(false)} className="btn-cancel">Annuler</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;