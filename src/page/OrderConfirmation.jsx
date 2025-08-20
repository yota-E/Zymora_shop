import React from 'react'
import { Link } from 'react-router-dom'

function OrderConfirmation() {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontSize: '80px', color: '#28a745', marginBottom: '30px' }}>
          <i className="fas fa-check-circle"></i>
        </div>
        <h1 style={{ color: '#1a365d', marginBottom: '20px' }}>Commande confirmée !</h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
          Merci pour votre commande. Vous recevrez un email de confirmation sous peu.
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <Link to="/order-history" className="btn">
            Voir mes commandes
          </Link>
          <Link to="/" className="btn btn-secondary">
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation
