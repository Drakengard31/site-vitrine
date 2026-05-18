import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <div className="contact-page">
      <div className="contact-inner">
        <div className="contact-info">
          <h1>Nous contacter</h1>
          <p>Une question, une commande spéciale ? On vous répond rapidement.</p>

          <div className="info-blocks">
            <div className="info-block">
              <span className="info-icon">📍</span>
              <div>
                <strong>Adresse</strong>
                <p>12 rue de la Victoire<br />55200 Commercy</p>
              </div>
            </div>
            <div className="info-block">
              <span className="info-icon">📞</span>
              <div>
                <strong>Téléphone</strong>
                <p>03 29 XX XX XX</p>
              </div>
            </div>
            <div className="info-block">
              <span className="info-icon">⏰</span>
              <div>
                <strong>Horaires</strong>
                <p>Lun–Mar, Jeu–Sam : 7h–19h30<br />Dimanche : 7h–13h<br />Mercredi : Fermé</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="success-msg">
              <span>✅</span>
              <h3>Message envoyé !</h3>
              <p>Nous vous répondrons dans les plus brefs délais.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Envoyer un message</h2>
              <div className="form-group">
                <label>Nom</label>
                <input
                  type="text"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="votre@email.fr"
                  required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Votre message..."
                  rows={5}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Envoyer le message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
