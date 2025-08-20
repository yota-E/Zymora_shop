import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Checkout() {
  const { state, dispatch, addNotification } = useApp()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    paymentMethod: 'card'
  })

  const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.2
  const total = subtotal + shipping + tax

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create order
    const order = {
      id: Date.now(),
      items: state.cart,
      total: total,
      status: 'confirmed',
      date: new Date().toISOString(),
      shippingAddress: formData
    }

    dispatch({ type: 'ADD_ORDER', payload: order })
    dispatch({ type: 'CLEAR_CART' })
    addNotification('Commande confirmée !', 'success')
    navigate('/order-confirmation')
  }

  if (state.cart.length === 0) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Votre panier est vide</h2>
          <Link to="/" className="btn">Continuer mes achats</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Finaliser ma commande</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div>
          <form onSubmit={handleSubmit} className="form-container">
            <h3 style={{ marginBottom: '20px' }}>Informations de livraison</h3>
            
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Prénom</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Nom</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Adresse</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Ville</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Code postal</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Mode de paiement</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleInputChange}
                />
                <span>Carte bancaire</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={formData.paymentMethod === 'paypal'}
                  onChange={handleInputChange}
                />
                <span>PayPal</span>
              </label>
            </div>

            <button type="submit" className="btn" style={{ width: '100%', fontSize: '18px', padding: '15px' }}>
              Confirmer ma commande
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Récapitulatif</h3>
            
            {state.cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>{item.title} x{item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(2)}€</span>
              </div>
            ))}

            <hr style={{ margin: '20px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Sous-total</span>
              <span>{subtotal.toFixed(2)}€</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Livraison</span>
              <span>{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)}€`}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>TVA</span>
              <span>{tax.toFixed(2)}€</span>
            </div>

            <hr style={{ margin: '20px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
              <span>Total</span>
              <span>{total.toFixed(2)}€</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
