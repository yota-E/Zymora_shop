import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Account() {
  const { state, dispatch, addNotification } = useApp()

  const handleLogout = () => {
    dispatch({ type: 'SET_USER', payload: null })
    addNotification('Déconnexion réussie', 'info')
  }

  if (!state.user) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Vous devez être connecté pour accéder à cette page</h2>
          <Link to="/login" className="btn">Se connecter</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Mon compte</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Sidebar */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', height: 'fit-content' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3>Bonjour, {state.user.firstName}</h3>
            <p style={{ color: '#666' }}>{state.user.email}</p>
          </div>

          <nav>
            <Link to="/order-history" style={{ display: 'block', padding: '10px 0', color: '#1a365d', textDecoration: 'none', borderBottom: '1px solid #eee' }}>
              <i className="fas fa-box" style={{ marginRight: '10px' }}></i>
              Mes commandes
            </Link>
            <Link to="/account/addresses" style={{ display: 'block', padding: '10px 0', color: '#1a365d', textDecoration: 'none', borderBottom: '1px solid #eee' }}>
              <i className="fas fa-map-marker-alt" style={{ marginRight: '10px' }}></i>
              Mes adresses
            </Link>
            <Link to="/account/payment-methods" style={{ display: 'block', padding: '10px 0', color: '#1a365d', textDecoration: 'none', borderBottom: '1px solid #eee' }}>
              <i className="fas fa-credit-card" style={{ marginRight: '10px' }}></i>
              Moyens de paiement
            </Link>
            <Link to="/wishlist" style={{ display: 'block', padding: '10px 0', color: '#1a365d', textDecoration: 'none', borderBottom: '1px solid #eee' }}>
              <i className="fas fa-heart" style={{ marginRight: '10px' }}></i>
              Ma liste de souhaits
            </Link>
            <Link to="/account/preferences" style={{ display: 'block', padding: '10px 0', color: '#1a365d', textDecoration: 'none', borderBottom: '1px solid #eee' }}>
              <i className="fas fa-cog" style={{ marginRight: '10px' }}></i>
              Préférences
            </Link>
            <button onClick={handleLogout} style={{ display: 'block', width: '100%', padding: '10px 0', color: '#dc3545', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
              <i className="fas fa-sign-out-alt" style={{ marginRight: '10px' }}></i>
              Se déconnecter
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px' }}>Aperçu du compte</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                <i className="fas fa-box" style={{ fontSize: '32px', color: '#1a365d', marginBottom: '10px' }}></i>
                <h4>{state.orders.length}</h4>
                <p>Commandes</p>
              </div>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                <i className="fas fa-heart" style={{ fontSize: '32px', color: '#1a365d', marginBottom: '10px' }}></i>
                <h4>{state.wishlist.length}</h4>
                <p>Favoris</p>
              </div>
              <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                <i className="fas fa-map-marker-alt" style={{ fontSize: '32px', color: '#1a365d', marginBottom: '10px' }}></i>
                <h4>{state.addresses.length}</h4>
                <p>Adresses</p>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px' }}>Commandes récentes</h3>
            {state.orders.length > 0 ? (
              <div>
                {state.orders.slice(0, 3).map(order => (
                  <div key={order.id} style={{ padding: '15px', border: '1px solid #eee', borderRadius: '8px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>Commande #{order.id}</strong>
                        <p style={{ color: '#666', fontSize: '14px' }}>{new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 'bold' }}>{order.total.toFixed(2)}€</div>
                        <div style={{ color: '#28a745', fontSize: '14px' }}>{order.status}</div>
                      </div>
                    </div>
                  </div>
                ))}
                <Link to="/order-history" className="btn">Voir toutes les commandes</Link>
              </div>
            ) : (
              <p style={{ color: '#666' }}>Aucune commande pour le moment</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Account
