import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function CustomerService() {
  const { addNotification } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: '',
    orderNumber: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Votre message a été envoyé. Nous vous répondrons sous 24h.', 'success')
    setFormData({
      name: '',
      email: '',
      subject: '',
      category: '',
      message: '',
      orderNumber: ''
    })
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Service client</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Contact Form */}
        <div className="form-container">
          <h3 style={{ marginBottom: '20px' }}>Nous contacter</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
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
              <label>Catégorie</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="order">Question sur une commande</option>
                <option value="product">Question sur un produit</option>
                <option value="shipping">Problème de livraison</option>
                <option value="return">Retour/Remboursement</option>
                <option value="account">Problème de compte</option>
                <option value="technical">Problème technique</option>
                <option value="other">Autre</option>
              </select>
            </div>

            <div className="form-group">
              <label>Numéro de commande (optionnel)</label>
              <input
                type="text"
                name="orderNumber"
                value={formData.orderNumber}
                onChange={handleInputChange}
                placeholder="Ex: 123456789"
              />
            </div>

            <div className="form-group">
              <label>Sujet</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="6"
                required
                placeholder="Décrivez votre demande en détail..."
              ></textarea>
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }}>
              Envoyer le message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Nos coordonnées</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fas fa-phone"></i>
                Téléphone
              </h4>
              <p style={{ color: '#666' }}>
                <strong>Service client:</strong> 01 23 45 67 89<br />
                <small>Lundi-Vendredi: 9h-18h<br />Samedi: 9h-12h</small>
              </p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fas fa-envelope"></i>
                Email
              </h4>
              <p style={{ color: '#666' }}>
                support@zymora.com<br />
                <small>Réponse sous 24h</small>
              </p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fas fa-comments"></i>
                Chat en direct
              </h4>
              <p style={{ color: '#666' }}>
                Disponible 24h/24<br />
                <button className="btn btn-secondary" style={{ marginTop: '10px', fontSize: '14px', padding: '8px 16px' }}>
                  Démarrer le chat
                </button>
              </p>
            </div>

            <div>
              <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fas fa-map-marker-alt"></i>
                Adresse
              </h4>
              <p style={{ color: '#666' }}>
                Zymora SAS<br />
                123 Avenue des Champs-Élysées<br />
                75008 Paris, France
              </p>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Temps de réponse</h3>
            
            <div style={{ fontSize: '14px', color: '#666' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Email:</span>
                <strong>24h</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Téléphone:</span>
                <strong>Immédiat</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Chat:</span>
                <strong>2-5 min</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Réseaux sociaux:</span>
                <strong>2-4h</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerService
