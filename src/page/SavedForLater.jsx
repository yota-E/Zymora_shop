import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function SavedForLater() {
  const { state, dispatch, addNotification } = useApp()

  const moveToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', payload: item })
    dispatch({ type: 'REMOVE_FROM_SAVED_FOR_LATER', payload: item.id })
    addNotification(`${item.title} déplacé vers le panier`, 'success')
  }

  const removeFromSaved = (id, title) => {
    dispatch({ type: 'REMOVE_FROM_SAVED_FOR_LATER', payload: id })
    addNotification(`${title} retiré de la liste`, 'info')
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star" style={{ color: '#ffd700' }}></i>)
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt" style={{ color: '#ffd700' }}></i>)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star" style={{ color: '#ffd700' }}></i>)
    }

    return stars
  }

  if (state.savedForLater.length === 0) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          padding: '80px 20px',
          background: 'white',
          borderRadius: '12px'
        }}>
          <i className="fas fa-bookmark" style={{ fontSize: '80px', color: '#ccc', marginBottom: '30px' }}></i>
          <h2 style={{ marginBottom: '15px', color: '#666' }}>Aucun article sauvegardé</h2>
          <p style={{ color: '#999', marginBottom: '30px' }}>
            Les articles que vous sauvegardez pour plus tard apparaîtront ici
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1a365d' }}>Sauvegardé pour plus tard</h1>
        <div style={{ color: '#666' }}>
          {state.savedForLater.length} article{state.savedForLater.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
        <div style={{ display: 'grid', gap: '20px' }}>
          {state.savedForLater.map(item => (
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

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#e74c3c' }}>
                    {item.price.toFixed(2)}€
                  </div>
                  {item.originalPrice && (
                    <div style={{ 
                      fontSize: '14px', 
                      color: '#999', 
                      textDecoration: 'line-through' 
                    }}>
                      {item.originalPrice.toFixed(2)}€
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                  <div className="stars">
                    {renderStars(item.rating)}
                  </div>
                  <span style={{ color: '#666', fontSize: '14px' }}>({item.reviewCount})</span>
                </div>

                <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
                  Vendu par {item.seller}
                </p>

                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <button 
                    onClick={() => moveToCart(item)}
                    className="btn"
                    style={{ fontSize: '14px', padding: '8px 16px' }}
                  >
                    <i className="fas fa-shopping-cart" style={{ marginRight: '8px' }}></i>
                    Ajouter au panier
                  </button>
                  
                  <button 
                    onClick={() => removeFromSaved(item.id, item.title)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: '#dc3545', 
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ 
                  color: item.inStock ? '#28a745' : '#dc3545',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  {item.inStock ? 'En stock' : 'Rupture de stock'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #eee'
        }}>
          <div style={{ color: '#666' }}>
            Total: {state.savedForLater.reduce((total, item) => total + item.price, 0).toFixed(2)}€
          </div>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              onClick={() => {
                state.savedForLater.forEach(item => {
                  dispatch({ type: 'ADD_TO_CART', payload: item })
                  dispatch({ type: 'REMOVE_FROM_SAVED_FOR_LATER', payload: item.id })
                })
                addNotification('Tous les articles ont été ajoutés au panier', 'success')
              }}
              className="btn"
            >
              Tout ajouter au panier
            </button>
            
            <button 
              onClick={() => {
                state.savedForLater.forEach(item => {
                  dispatch({ type: 'REMOVE_FROM_SAVED_FOR_LATER', payload: item.id })
                })
                addNotification('Liste vidée', 'info')
              }}
              className="btn btn-secondary"
            >
              Vider la liste
            </button>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <section style={{ marginTop: '60px' }}>
        <h2 style={{ marginBottom: '30px', color: '#1a365d' }}>
          Vous pourriez aussi aimer
        </h2>
        <div className="products-grid">
          {state.products.slice(0, 4).map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} className="product-image" />
              </Link>
              <div className="product-info">
                <h3 className="product-title">
                  <Link to={`/product/${product.id}`} style={{ color: '#333', textDecoration: 'none' }}>
                    {product.title}
                  </Link>
                </h3>
                <div className="product-price">{product.price.toFixed(2)}€</div>
                <div className="product-rating">
                  <div className="stars">{renderStars(product.rating)}</div>
                  <span className="rating-count">({product.reviewCount})</span>
                </div>
                <button 
                  onClick={() => {
                    dispatch({ type: 'ADD_TO_SAVED_FOR_LATER', payload: product })
                    addNotification(`${product.title} sauvegardé pour plus tard`, 'success')
                  }}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: '2px solid #1a365d',
                    color: '#1a365d',
                    padding: '10px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  <i className="fas fa-bookmark" style={{ marginRight: '8px' }}></i>
                  Sauvegarder
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default SavedForLater
