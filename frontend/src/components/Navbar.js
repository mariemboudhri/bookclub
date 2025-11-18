// frontend/src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const navigate = useNavigate();
  const location = useLocation();

  // Met à jour le rôle si localStorage change
  useEffect(() => {
    const handleStorageChange = () => {
      setRole(localStorage.getItem("role"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Déconnexion avec animation
  const logout = () => {
    localStorage.clear();
    setRole(null);
    navigate("/logout"); // Page animée
  };

  // Liens selon le rôle
  const navLinks = [
    { to:"/", icon: "Home" },
    { to: "/welcome", icon: "MenuBook", auth: true },
    { to: "/profile", icon: "Person", auth: true },
    ...(role === "admin" ? [{ to: "/admin", icon: "Admin Settings", auth: true }] : []),
  ];

  return (
    <nav className="navbar-master">
      <div className="navbar-container">
        {/* === LOGO === */}
        <Link to="/" className="navbar-logo">
        
          <span className="logo-text">Book Club</span>
        </Link>

        {/* === LIENS DANS LA BARRE (DESKTOP) === */}
        <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
          {navLinks.map((link) => {
            if (link.auth && !localStorage.getItem("token")) return null;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="nav-icon">{link.icon}</span>
                  <span className="nav-label">{link.label}</span>
                </Link>
              </li>
            );
          })}

          {/* === DÉCONNEXION === */}
          {localStorage.getItem("token") && (
            <li>
              <button onClick={logout} className="nav-link logout-btn">
                <span className="nav-icon">Logout</span>
               
              </button>
            </li>
          )}
        </ul>

        {/* === BOUTON CONNEXION (SI NON CONNECTÉ) === */}
        {!localStorage.getItem("token") && (
          <div className="auth-buttons">
            <Link to="/login" className="btn-login">
              Se connecter
            </Link>
            <Link to="/register" className="btn-register">
              S'inscrire
            </Link>
          </div>
        )}

        {/* === MENU BURGER (MOBILE) === */}
        <button
          className={`burger-menu ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;