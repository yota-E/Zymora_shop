import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function Contact() {
  const { addNotification } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Votre message a été envoyé avec succès !', 'success')
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Nous contacter</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
        {/* Contact Form */}
        <div className="form-container">
          <h3 style={{ marginBottom: '20px' }}>Envoyez-nous un message</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Nom complet *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="01 23 45 67 89"
              />
            </div>

            <div className="form-group">
              <label>Sujet *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="6"
                required
                placeholder="Décrivez votre demande..."
              ></textarea>
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }}>
              Envoyer le message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Informations de contact</h3>
            
            <div style={{ marginBottom: '25px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#1a365d' }}></i>
                Adresse
              </h4>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Zymora SAS<br />
                123 Avenue des Champs-Élysées<br />
                75008 Paris, France
              </p>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <i className="fas fa-phone" style={{ color: '#1a365d' }}></i>
                Téléphone
              </h4>
              <p style={{ color: '#666' }}>
                <strong>Service client :</strong> 01 23 45 67 89<br />
                <strong>Commercial :</strong> 01 23 45 67 90<br />
                <small>Lundi-Vendredi : 9h-18h<br />Samedi : 9h-12h</small>
              </p>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <i className="fas fa-envelope" style={{ color: '#1a365d' }}></i>
                Email
              </h4>
              <p style={{ color: '#666' }}>
                <strong>Contact général :</strong> contact@zymora.com<br />
                <strong>Support :</strong> support@zymora.com<br />
                <strong>Partenariats :</strong> partenaires@zymora.com
              </p>
            </div>

            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <i className="fas fa-clock" style={{ color: '#1a365d' }}></i>
                Horaires d'ouverture
              </h4>
              <p style={{ color: '#666', fontSize: '14px' }}>
                <strong>Lundi - Vendredi :</strong> 9h00 - 18h00<br />
                <strong>Samedi :</strong> 9h00 - 12h00<br />
                <strong>Dimanche :</strong> Fermé
              </p>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Suivez-nous</h3>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="#" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: '40px', 
                height: '40px', 
                background: '#1a365d', 
                color: 'white', 
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '18px'
              }}>
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: '40px', 
                height: '40px', 
                background: '#1a365d', 
                color: 'white', 
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '18px'
              }}>
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: '40px', 
                height: '40px', 
                background: '#1a365d', 
                color: 'white', 
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '18px'
              }}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                width: '40px', 
                height: '40px', 
                background: '#1a365d', 
                color: 'white', 
                borderRadius: '50%',
                textDecoration: 'none',
                fontSize: '18px'
              }}>
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
