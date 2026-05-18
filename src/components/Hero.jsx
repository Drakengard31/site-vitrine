import './Hero.css'

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-badge">🟢 Ouvert aujourd'hui</div>
      <h1 className="hero-title">Boulangerie Au Bon Pain</h1>
      <p className="hero-subtitle">Artisan boulanger depuis 1987 à Commercy</p>
      <p className="hero-desc">
        Pains au levain, viennoiseries maison et spécialités lorraines fabriqués chaque matin
        avec des farines locales. Venez nous rendre visite !
      </p>
      <div className="hero-btns">
        <button className="btn-primary" onClick={() => document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' })}>
          Voir nos produits
        </button>
        <button className="btn-secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
          Nous contacter
        </button>
      </div>
    </div>
  )
}
