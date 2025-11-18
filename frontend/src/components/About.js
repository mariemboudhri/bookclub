// frontend/src/components/About.js
import React from "react";
import Navbar from "./Navbar";
import "../styles/About.css";

function About() {
  return (
    <div className="about-master">
      <Navbar />
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-title">
            <span className="gradient-text">À PROPOS</span> DE NOUS
          </h1>
          <p className="about-subtitle">Une passion pour les livres, une vision pour la communauté</p>
        </div>
        <div className="about-hero-image">
          <div className="open-book"></div>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <h2 className="section-title">Notre Histoire</h2>
          <p className="story-text">
            Book Club est né d'une simple idée : <strong>connecter les lecteurs du monde entier</strong>.
            En 2025, nous avons créé une plateforme où chaque livre compte, chaque avis est précieux,
            et chaque utilisateur fait partie d'une grande famille littéraire.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <h2 className="section-title">Notre Mission</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="icon">Globe</div>
              <h3>Connecter</h3>
              <p>Les lecteurs du monde entier autour de leurs passions communes.</p>
            </div>
            <div className="mission-card">
              <div className="icon">Lightbulb</div>
              <h3>Inspirer</h3>
              <p>Découvrir de nouveaux auteurs, genres et perspectives.</p>
            </div>
            <div className="mission-card">
              <div className="icon">Lock</div>
              <h3>Protéger</h3>
              <p>Une communauté sécurisée, respectueuse et bienveillante.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="about-footer">
        <p>© 2025 Book Club • Fait avec passion et café</p>
      </footer>
    </div>
  );
}

export default About;