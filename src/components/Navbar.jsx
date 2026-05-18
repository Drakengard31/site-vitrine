import './Navbar.css'

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">🥖 Au Bon Pain</div>
      <ul className="navbar-links">
        <li><button onClick={() => scrollTo('accueil')}>Accueil</button></li>
        <li><button onClick={() => scrollTo('produits')}>Produits</button></li>
        <li><button onClick={() => scrollTo('infos')}>Infos</button></li>
        <li><button onClick={() => scrollTo('contact')}>Contact</button></li>
      </ul>
    </nav>
  )
}
