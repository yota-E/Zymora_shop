import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Cart() {
  const { state, dispatch, addNotification } = useApp()

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: id })
      addNotification('Produit retiré du panier', 'info')
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity: newQuantity } })
    }
  }

  const removeFromCart = (id, title) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id })
    addNotification(`${title} retiré du panier`, 'info')
  }

  const saveForLater = (item) => {
    dispatch({ type: 'ADD_TO_SAVED_FOR_LATER', payload: item })
    dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })
    addNotification(`${item.title} sauvegardé pour plus tard`, 'success')
  }

  const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.2 // 20% TVA
  const total = subtotal + shipping + tax

  if (state.cart.length === 0) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          padding: '80px 20px',
          background: 'white',
          borderRadius: '12px'
        }}>
          <i className="fas fa-shopping-cart" style={{ fontSize: '80px', color: '#ccc', marginBottom: '30px' }}></i>
          <h2 style={{ marginBottom: '15px', color: '#666' }}>Votre panier est vide</h2>
          <p style={{ color: '#999', marginBottom: '30px' }}>
            Découvrez nos produits et ajoutez-les à votre panier
          </p>
          <Link to="/" className="btn" style={{ fontSize: '18px', padding: '15px 30px' }}>
            Continuer mes achats
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Mon panier</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Cart Items */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '25px', color: '#1a365d' }}>
              Articles ({state.cart.reduce((total, item) => total + item.quantity, 0)})
            </h3>

            {state.cart.map(item => (
              <div key={`${item.id}-${item.variant || ''}`} style={{ 
                display: 'flex', 
                gap: '20px', 
                padding: '20px 0', 
                borderBottom: '1px solid #eee'
              }}>
                <img 
                  src={item.image} 
                  alt={item.title}
                  style={{ 
                    width: '120px', 
                    height: '120px', 
                    objectFit: 'cover', 
                    borderRadius: '8px'
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '8px' }}>
                    <Link to={`/product/${item.id}`} style={{ color: '#1a365d', textDecoration: 'none' }}>
                      {item.title}
                    </Link>
                  </h4>
                  
                  {item.variant && (
                    <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                      Couleur: {item.variant}
                    </p>
                  )}

                  <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
                    Vendu par {item.seller}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* Quantity Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          background: 'white',
                          cursor: 'pointer'
                        }}
                      >
                        -
                      </button>
                      <span style={{ 
                        padding: '6px 12px', 
                        border: '1px solid #ddd', 
                        borderRadius: '4px',
                        minWidth: '50px',
                        textAlign: 'center'
                      }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                          background: 'white',
                          cursor: 'pointer'
                        }}
                      >
                        +
                      </button>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '15px', fontSize: '14px' }}>
                      <button 
                        onClick={() => removeFromCart(item.id, item.title)}
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          color: '#dc3545', 
                          cursor: 'pointer' 
                        }}
                      >
                        Supprimer
                      </button>
                      <button 
                        onClick={() => saveForLater(item)}
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          color: '#1a365d', 
                          cursor: 'pointer' 
                        }}
                      >
                        Sauvegarder pour plus tard
                      </button>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#e74c3c' }}>
                    {(item.price * item.quantity).toFixed(2)}€
                  </div>
                  {item.originalPrice && (
                    <div style={{ 
                      fontSize: '14px', 
                      color: '#999', 
                      textDecoration: 'line-through' 
                    }}>
                      {(item.originalPrice * item.quantity).toFixed(2)}€
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', position: 'sticky', top: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Récapitulatif</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Sous-total ({state.cart.reduce((total, item) => total + item.quantity, 0)} articles)</span>
              <span>{subtotal.toFixed(2)}€</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Livraison</span>
              <span style={{ color: shipping === 0 ? '#28a745' : '#333' }}>
                {shipping === 0 ? 'GRATUITE' : `${shipping.toFixed(2)}€`}
              </span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span>TVA</span>
              <span>{tax.toFixed(2)}€</span>
            </div>

            <hr style={{ margin: '15px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
              <span>Total</span>
              <span style={{ color: '#e74c3c' }}>{total.toFixed(2)}€</span>
            </div>

            {subtotal < 50 && (
              <div style={{ 
                background: '#fff3cd', 
                border: '1px solid #ffeaa7', 
                borderRadius: '6px', 
                padding: '10px', 
                marginBottom: '20px',
                fontSize: '14px',
                color: '#856404'
              }}>
                <i className="fas fa-info-circle" style={{ marginRight: '8px' }}></i>
                Ajoutez {(50 - subtotal).toFixed(2)}€ pour bénéficier de la livraison gratuite
              </div>
            )}

            <Link to="/checkout" className="btn" style={{ width: '100%', fontSize: '18px', padding: '15px', textAlign: 'center' }}>
              Passer la commande
            </Link>

            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <Link to="/" style={{ color: '#1a365d', fontSize: '14px' }}>
                Continuer mes achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
