// frontend/src/components/Logout.js
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Logout.css";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // DÉCONNEXION ICI
    localStorage.clear();

    // Redirection après 3s
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="logout-master">
      {/* TON ANIMATION ICI (livre qui se ferme, glitch, etc.) */}
      <div className="logout-container">
        <div className="book-closing">
          <div className="book-cover left-cover"></div>
          <div className="book-cover right-cover"></div>
          <div className="book-spine"></div>
        </div>

        <div className="logout-message">
          <h1 className="glitch-text" data-text="À BIENTÔT !">
            À BIENTÔT !
          </h1>
          <p className="subtext animate-fade">
            Vous êtes déconnecté en toute sécurité.
          </p>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>

        <div className="farewell-particles">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
    </div>
  );
}

export default Logout;