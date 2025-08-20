import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function OrderHistory() {
  const { state } = useApp()

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Historique des commandes</h1>

      {state.orders.length > 0 ? (
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
          {state.orders.map(order => (
            <div key={order.id} style={{ 
              padding: '20px', 
              border: '1px solid #eee', 
              borderRadius: '8px', marginBottom: '20px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <h3>Commande #{order.id}</h3>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Passée le {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{order.total.toFixed(2)}€</div>
                  <div style={{ 
                    color: order.status === 'confirmed' ? '#28a745' : '#ffc107',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {order.status === 'confirmed' ? 'Confirmée' : 'En cours'}
                  </div>
                </div>
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                {order.items.slice(0, 3).map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <img src={item.image} alt={item.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    <span style={{ fontSize: '14px' }}>{item.title} x{item.quantity}</span>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <p style={{ fontSize: '14px', color: '#666' }}>
                    +{order.items.length - 3} autre{order.items.length - 3 > 1 ? 's' : ''} produit{order.items.length - 3 > 1 ? 's' : ''}
                  </p>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/order-tracking/${order.id}`} className="btn btn-secondary">
                  Suivre la commande
                </Link>
                <Link to="/returns" className="btn btn-secondary">
                  Retourner un article
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '12px' }}>
          <i className="fas fa-box" style={{ fontSize: '64px', color: '#ccc', marginBottom: '20px' }}></i>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Aucune commande</h3>
          <p style={{ color: '#999', marginBottom: '30px' }}>
            Vous n'avez pas encore passé de commande
          </p>
          <Link to="/" className="btn">
            Découvrir nos produits
          </Link>
        </div>
      )}
    </div>
  )
}

export default OrderHistory
