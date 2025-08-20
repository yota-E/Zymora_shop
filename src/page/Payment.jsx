import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Payment() {
  const { addNotification } = useApp()
  const navigate = useNavigate()
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  })

  const handleInputChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate payment processing
    addNotification('Paiement en cours...', 'info')
    
    setTimeout(() => {
      addNotification('Paiement confirmé !', 'success')
      navigate('/order-confirmation')
    }, 2000)
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Paiement sécurisé</h1>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '20px' }}>Informations de paiement</h3>
          
          <div className="form-group">
            <label>Numéro de carte</label>
            <input
              type="text"
              name="cardNumber"
              value={paymentData.cardNumber}
              onChange={handleInputChange}
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Date d'expiration</label>
              <input
                type="text"
                name="expiryDate"
                value={paymentData.expiryDate}
                onChange={handleInputChange}
                placeholder="MM/AA"
                required
              />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                name="cvv"
                value={paymentData.cvv}
                onChange={handleInputChange}
                placeholder="123"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Nom sur la carte</label>
            <input
              type="text"
              name="cardName"
              value={paymentData.cardName}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', fontSize: '18px', padding: '15px' }}>
            Confirmer le paiement
          </button>
        </form>
      </div>
    </div>
  )
}

export default Payment
