import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function Preferences() {
  const { addNotification } = useApp()
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    promotionalEmails: true,
    orderUpdates: true,
    newsletter: true,
    language: 'fr',
    currency: 'EUR'
  })

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setPreferences({
      ...preferences,
      [e.target.name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Préférences mises à jour', 'success')
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Mes préférences</h1>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '20px' }}>Notifications</h3>
          
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="emailNotifications"
                checked={preferences.emailNotifications}
                onChange={handleChange}
              />
              <span>Notifications par email</span>
            </label>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="smsNotifications"
                checked={preferences.smsNotifications}
                onChange={handleChange}
              />
              <span>Notifications par SMS</span>
            </label>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="promotionalEmails"
                checked={preferences.promotionalEmails}
                onChange={handleChange}
              />
              <span>Emails promotionnels</span>
            </label>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="orderUpdates"
                checked={preferences.orderUpdates}
                onChange={handleChange}
              />
              <span>Mises à jour de commandes</span>
            </label>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                name="newsletter"
                checked={preferences.newsletter}
                onChange={handleChange}
              />
              <span>Newsletter</span>
            </label>
          </div>

          <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Paramètres régionaux</h3>

          <div className="form-group">
            <label>Langue</label>
            <select
              name="language"
              value={preferences.language}
              onChange={handleChange}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          <div className="form-group">
            <label>Devise</label>
            <select
              name="currency"
              value={preferences.currency}
              onChange={handleChange}
            >
              <option value="EUR">Euro (€)</option>
              <option value="USD">Dollar ($)</option>
              <option value="GBP">Livre (£)</option>
            </select>
          </div>

          <button type="submit" className="btn" style={{ width: '100%' }}>
            Sauvegarder les préférences
          </button>
        </form>
      </div>
    </div>
  )
}

export default Preferences
