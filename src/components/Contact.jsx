import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.message) {
      setError('Veuillez remplir tous les champs.')
      return
    }
    setError('')
    setSent(true)
  }

  if (sent) {
    return (
      <div className="contact">
        <h2 className="section-title">Contact</h2>
        <div className="success-msg">
          <span>✅</span>
          <p>Merci <strong>{form.nom}</strong> ! Votre message a bien été envoyé. Nous vous répondrons rapidement.</p>
          <button className="btn-primary" onClick={() => { setSent(false); setForm({ nom: '', email: '', message: '' }) }}>
            Envoyer un autre message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="contact">
      <h2 className="section-title">Nous contacter</h2>
      <p className="section-sub">Pour une commande spéciale ou toute question</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <label htmlFor="nom">Nom</label>
          <input
            id="nom"
            name="nom"
            type="text"
            placeholder="Votre nom"
            value={form.nom}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="votre@email.fr"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Votre message..."
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary">Envoyer le message</button>
      </form>
    </div>
  )
}
