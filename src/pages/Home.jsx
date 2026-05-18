import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <span className="badge">🟢 Ouvert aujourd'hui</span>
          <h1>Boulangerie Au Bon Pain</h1>
          <p>
            Artisan boulanger depuis 1987 à Commercy. Pains au levain, viennoiseries
            maison et spécialités lorraines fabriqués chaque matin avec des farines locales.
          </p>
          <div className="hero-btns">
            <Link to="/menu" className="btn-primary">Voir nos produits</Link>
            <Link to="/contact" className="btn-secondary">Nous contacter</Link>
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="features">
        <div className="features-inner">
          <div className="feature-card">
            <span className="feature-icon">🌾</span>
            <h3>Farines locales</h3>
            <p>Approvisionnement auprès de moulins de la Meuse pour une qualité irréprochable.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⏰</span>
            <h3>Frais chaque matin</h3>
            <p>Tous nos produits sont fabriqués la nuit et disponibles dès 7h du matin.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🏅</span>
            <h3>Spécialités lorraines</h3>
            <p>Madeleines de Commercy, quiche lorraine et tarte aux mirabelles maison.</p>
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="horaires-section">
        <div className="horaires-inner">
          <h2>Horaires d'ouverture</h2>
          <div className="horaires-grid">
            <div className="horaire-row"><span>Lundi – Mardi</span><span>7h – 19h30</span></div>
            <div className="horaire-row closed"><span>Mercredi</span><span>Fermé</span></div>
            <div className="horaire-row"><span>Jeudi – Samedi</span><span>7h – 19h30</span></div>
            <div className="horaire-row"><span>Dimanche</span><span>7h – 13h</span></div>
          </div>
          <p className="adresse">📍 12 rue de la Victoire, 55200 Commercy</p>
        </div>
      </section>
    </div>
  )
}
