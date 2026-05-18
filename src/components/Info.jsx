import './Info.css'

export default function Info() {
  return (
    <div className="info">
      <h2 className="section-title">Infos pratiques</h2>
      <div className="info-grid">
        <div className="info-card">
          <div className="info-icon">🕐</div>
          <h3>Horaires</h3>
          <ul>
            <li>Lundi : 7h – 19h30</li>
            <li>Mardi : 7h – 19h30</li>
            <li><strong>Mercredi : Fermé</strong></li>
            <li>Jeudi : 7h – 19h30</li>
            <li>Vendredi : 7h – 19h30</li>
            <li>Samedi : 7h – 19h30</li>
            <li>Dimanche : 7h – 13h00</li>
          </ul>
        </div>

        <div className="info-card">
          <div className="info-icon">📍</div>
          <h3>Adresse</h3>
          <p>12 rue de la Victoire</p>
          <p>55200 Commercy</p>
          <p>Meuse, Grand Est</p>
          <a
            href="https://maps.google.com/?q=Commercy,55200"
            target="_blank"
            rel="noopener noreferrer"
            className="map-link"
          >
            Voir sur Google Maps →
          </a>
        </div>

        <div className="info-card">
          <div className="info-icon">📞</div>
          <h3>Contact</h3>
          <p>Téléphone :</p>
          <p><strong>03 29 XX XX XX</strong></p>
          <br />
          <p>Email :</p>
          <p><strong>contact@aubonpain-commercy.fr</strong></p>
        </div>
      </div>
    </div>
  )
}
