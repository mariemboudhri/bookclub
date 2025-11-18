// frontend/src/components/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-master">
      {/* === FOND ANIMÉ === */}
      <div className="bg-animation"></div>

      {/* === CONTENU === */}
      <div className="home-content">
        <h1 className="home-title">
          <span className="glitch-text" data-text="BOOK CLUB">BOOK CLUB</span>
        </h1>
        <p className="home-subtitle">
          Rejoignez la communauté des passionnés de lecture
        </p>

        <div className="home-buttons">
          <Link to="/login" className="btn-primary">
            Se connecter
          </Link>
          <Link to="/register" className="btn-secondary">
            S'inscrire
          </Link>
        </div>

        <div className="home-features">
          <div className="feature">
            <div className="icon">Search</div>
            <p>Recherchez des livres</p>
          </div>
          <div className="feature">
            <div className="icon">MenuBook</div>
            <p>Partagez vos lectures</p>
          </div>
          <div className="feature">
            <div className="icon">People</div>
            <p>Connectez-vous avec d'autres lecteurs</p>
          </div>
        </div>
      </div>

      {/* === LIVRE QUI FLOTTE === */}
      <div className="floating-book">
        <div className="book-cover"></div>
        <div className="book-pages"></div>
      </div>
    </div>
  );
}

export default Home;