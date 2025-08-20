import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function PaymentMethods() {
  const { state, dispatch, addNotification } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'card',
    cardNumber: '',
    expiryDate: '',
    cardName: '',
    isDefault: false
  })

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newPaymentMethod = {
      ...formData,
      id: Date.now(),
      lastFour: formData.cardNumber.slice(-4),
      cardType: getCardType(formData.cardNumber)
    }

    dispatch({ type: 'ADD_PAYMENT_METHOD', payload: newPaymentMethod })
    addNotification('Moyen de paiement ajouté', 'success')
    
    setShowForm(false)
    setFormData({
      type: 'card',
      cardNumber: '',
      expiryDate: '',
      cardName: '',
      isDefault: false
    })
  }

  const getCardType = (cardNumber) => {
    const firstDigit = cardNumber.charAt(0)
    if (firstDigit === '4') return 'Visa'
    if (firstDigit === '5') return 'Mastercard'
    if (firstDigit === '3') return 'American Express'
    return 'Carte bancaire'
  }

  const deletePaymentMethod = (id) => {
    dispatch({ type: 'DELETE_PAYMENT_METHOD', payload: id })
    addNotification('Moyen de paiement supprimé', 'info')
  }

  const formatCardNumber = (number) => {
    return '**** **** **** ' + number
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Mes moyens de paiement</h1>

      <div style={{ marginBottom: '30px' }}>
        <button 
          onClick={() => setShowForm(true)} 
          className="btn"
        >
          <i className="fas fa-plus" style={{ marginRight: '8px' }}></i>
          Ajouter un moyen de paiement
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Nouveau moyen de paiement</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Type de paiement</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                required
              >
                <option value="card">Carte bancaire</option>
                <option value="paypal">PayPal</option>
              </select>
            </div>

            {formData.type === 'card' && (
              <>
                <div className="form-group">
                  <label>Numéro de carte</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div className="form-group">
                    <label>Date d'expiration</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/AA"
                      maxLength="5"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Nom sur la carte</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                />
                <span>Définir comme moyen de paiement par défaut</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn">
                Ajouter
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setShowForm(false)
                  setFormData({
                    type: 'card',
                    cardNumber: '',
                    expiryDate: '',
                    cardName: '',
                    isDefault: false
                  })
                }}
                className="btn btn-secondary"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '20px' }}>
        {state.paymentMethods.map(method => (
          <div key={method.id} style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '25px',
            border: method.isDefault ? '2px solid #1a365d' : '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ 
                width: '60px', 
                height: '40px', 
                background: '#f8f9fa',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                color: '#1a365d'
              }}>
                {method.type === 'card' ? (
                  <i className="fas fa-credit-card"></i>
                ) : (
                  <i className="fab fa-paypal"></i>
                )}
              </div>
              
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                  <h4>{method.cardType || 'PayPal'}</h4>
                  {method.isDefault && (
                    <span style={{ 
                      background: '#1a365d', 
                      color: 'white', 
                      padding: '2px 8px', 
                      borderRadius: '4px', 
                      fontSize: '12px' 
                    }}>
                      Par défaut
                    </span>
                  )}
                </div>
                {method.type === 'card' ? (
                  <>
                    <p style={{ color: '#666', marginBottom: '5px' }}>
                      {formatCardNumber(method.lastFour)}
                    </p>
                    <p style={{ color: '#666', fontSize: '14px' }}>
                      Expire le {method.expiryDate} • {method.cardName}
                    </p>
                  </>
                ) : (
                  <p style={{ color: '#666' }}>
                    Compte PayPal vérifié
                  </p>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => deletePaymentMethod(method.id)}
                className="btn btn-danger"
                style={{ padding: '8px 12px' }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {state.paymentMethods.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '12px' }}>
          <i className="fas fa-credit-card" style={{ fontSize: '64px', color: '#ccc', marginBottom: '20px' }}></i>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Aucun moyen de paiement enregistré</h3>
          <p style={{ color: '#999' }}>
            Ajoutez un moyen de paiement pour faciliter vos achats
          </p>
        </div>
      )}

      {/* Security Info */}
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '25px', 
        marginTop: '30px'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>
          <i className="fas fa-shield-alt" style={{ marginRight: '10px' }}></i>
          Sécurité
        </h3>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Vos informations de paiement sont protégées par un cryptage SSL de niveau bancaire. 
          Nous ne stockons jamais vos données bancaires complètes sur nos serveurs. 
          Toutes les transactions sont traitées par nos partenaires de paiement certifiés PCI DSS.
        </p>
      </div>
    </div>
  )
}

export default PaymentMethods
