import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function ProductCard({ product }) {
  const { dispatch, addNotification } = useApp()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch({ type: 'ADD_TO_CART', payload: product })
    addNotification(`${product.title} ajouté au panier`, 'success')
  }

  const handleAddToWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
    addNotification(`${product.title} ajouté aux favoris`, 'success')
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star"></i>)
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>)
    }

    return stars
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div style={{ position: 'relative' }}>
        <img src={product.image} alt={product.title} className="product-image" />
        <button 
          className="wishlist-btn"
          onClick={handleAddToWishlist}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50%',
            width: '35px',
            height: '35px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            color: '#666'
          }}
        >
          <i className="far fa-heart"></i>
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
        <h3 className="product-title">{product.title}</h3>
        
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

        <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
          <div>Vendu par {product.seller}</div>
          <div style={{ color: '#28a745', fontWeight: '600' }}>{product.shipping}</div>
        </div>

        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <i className="fas fa-shopping-cart" style={{ marginRight: '8px' }}></i>
          Ajouter au panier
        </button>
      </div>
    </Link>
  )
}

export default ProductCard
