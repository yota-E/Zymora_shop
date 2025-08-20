import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Wishlist() {
  const { state, dispatch, addNotification } = useApp()

  const removeFromWishlist = (id, title) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: id })
    addNotification(`${title} retiré des favoris`, 'info')
  }

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
    addNotification(`${product.title} ajouté au panier`, 'success')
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

  if (state.wishlist.length === 0) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          padding: '80px 20px',
          background: 'white',
          borderRadius: '12px'
        }}>
          <i className="fas fa-heart" style={{ fontSize: '80px', color: '#ccc', marginBottom: '30px' }}></i>
          <h2 style={{ marginBottom: '15px', color: '#666' }}>Votre liste de souhaits est vide</h2>
          <p style={{ color: '#999', marginBottom: '30px' }}>
            Découvrez nos produits et ajoutez vos favoris à votre liste de souhaits
          </p>
          <Link to="/" className="btn" style={{ fontSize: '18px', padding: '15px 30px' }}>
            Découvrir nos produits
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1a365d' }}>Ma liste de souhaits</h1>
        <div style={{ color: '#666' }}>
          {state.wishlist.length} produit{state.wishlist.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="products-grid">
        {state.wishlist.map(product => (
          <div key={product.id} className="product-card" style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} className="product-image" />
              </Link>
              <button 
                onClick={() => removeFromWishlist(product.id, product.title)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(220, 53, 69, 0.9)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '35px',
                  height: '35px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  color: 'white'
                }}
              >
                <i className="fas fa-times"></i>
              </button>
              {product.originalPrice && (
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  background: '#e74c3c',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </div>
              )}
            </div>
            
            <div className="product-info">
              <h3 className="product-title">
                <Link to={`/product/${product.id}`} style={{ color: '#333', textDecoration: 'none' }}>
                  {product.title}
                </Link>
              </h3>
              
              <div className="product-price">
                {product.originalPrice && (
                  <span style={{ 
                    textDecoration: 'line-through', 
                    color: '#999', 
                    fontSize: '16px',
                    marginRight: '8px'
                  }}>
                    {product.originalPrice.toFixed(2)}€
                  </span>
                )}
                {product.price.toFixed(2)}€
              </div>

              <div className="product-rating">
                <div className="stars">
                  {renderStars(product.rating)}
                </div>
                <span className="rating-count">({product.reviewCount})</span>
              </div>

              <div style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
                <div>Vendu par {product.seller}</div>
                <div style={{ color: product.inStock ? '#28a745' : '#dc3545', fontWeight: '600' }}>
                  {product.inStock ? 'En stock' : 'Rupture de stock'}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => addToCart(product)}
                  className="btn"
                  style={{ flex: 1, fontSize: '14px', padding: '10px' }}
                  disabled={!product.inStock}
                >
                  <i className="fas fa-shopping-cart" style={{ marginRight: '8px' }}></i>
                  {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
                </button>
              </div>
            </div>
          </div>
        ))}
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
                    dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
                    addNotification(`${product.title} ajouté aux favoris`, 'success')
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
                  <i className="far fa-heart" style={{ marginRight: '8px' }}></i>
                  Ajouter aux favoris
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Wishlist
