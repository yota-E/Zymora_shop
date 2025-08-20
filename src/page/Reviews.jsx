import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Reviews() {
  const { id } = useParams()
  const { state } = useApp()
  const [product, setProduct] = useState(null)
  const [sortBy, setSortBy] = useState('recent')

  useEffect(() => {
    const foundProduct = state.products.find(p => p.id === parseInt(id))
    if (foundProduct) {
      // Add mock reviews
      const enhancedProduct = {
        ...foundProduct,
        reviews: [
          {
            id: 1,
            user: 'Marie L.',
            rating: 5,
            date: '2024-01-15',
            comment: 'Excellent produit, très satisfaite de mon achat. Livraison rapide et emballage soigné.',
            verified: true,
            helpful: 12
          },
          {
            id: 2,
            user: 'Pierre M.',
            rating: 4,
            date: '2024-01-10',
            comment: 'Bon rapport qualité-prix, conforme à la description. Petit bémol sur la notice en français.',
            verified: true,
            helpful: 8
          },
          {
            id: 3,
            user: 'Sophie D.',
            rating: 5,
            date: '2024-01-08',
            comment: 'Je recommande vivement ! Produit de qualité, exactement ce que j\'attendais.',
            verified: false,
            helpful: 15
          },
          {
            id: 4,
            user: 'Thomas R.',
            rating: 3,
            date: '2024-01-05',
            comment: 'Produit correct mais j\'ai eu quelques difficultés avec l\'installation. Le SAV a été réactif.',
            verified: true,
            helpful: 5
          },
          {
            id: 5,
            user: 'Julie B.',
            rating: 5,
            date: '2024-01-03',
            comment: 'Parfait ! Livré rapidement et fonctionne parfaitement. Je recommande ce vendeur.',
            verified: true,
            helpful: 9
          }
        ]
      }
      setProduct(enhancedProduct)
    }
  }, [id, state.products])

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

  const sortedReviews = product?.reviews.sort((a, b) => {
    switch (sortBy) {
      case 'rating-high':
        return b.rating - a.rating
      case 'rating-low':
        return a.rating - b.rating
      case 'helpful':
        return b.helpful - a.helpful
      default:
        return new Date(b.date) - new Date(a.date)
    }
  })

  if (!product) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: product.reviews.filter(r => r.rating === rating).length,
    percentage: (product.reviews.filter(r => r.rating === rating).length / product.reviews.length) * 100
  }))

  return (
    <div className="container">
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '30px', fontSize: '14px' }}>
        <Link to="/" style={{ color: '#1a365d' }}>Accueil</Link>
        <span style={{ margin: '0 8px', color: '#666' }}>/</span>
        <Link to={`/product/${product.id}`} style={{ color: '#1a365d' }}>{product.title}</Link>
        <span style={{ margin: '0 8px', color: '#666' }}>/</span>
        <span style={{ color: '#666' }}>Avis clients</span>
      </nav>

      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>
        Avis clients - {product.title}
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Rating Summary */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', height: 'fit-content' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              {product.rating}
            </div>
            <div style={{ marginBottom: '10px' }}>
              {renderStars(product.rating)}
            </div>
            <div style={{ color: '#666' }}>
              Basé sur {product.reviewCount} avis
            </div>
          </div>

          <div>
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ minWidth: '20px' }}>{rating}</span>
                <i className="fas fa-star" style={{ color: '#ffd700' }}></i>
                <div style={{ 
                  flex: 1, 
                  height: '8px', 
                  background: '#e9ecef', 
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    width: `${percentage}%`, 
                    height: '100%', 
                    background: '#ffd700' 
                  }}></div>
                </div>
                <span style={{ minWidth: '30px', fontSize: '14px', color: '#666' }}>
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>Tous les avis ({product.reviews.length})</h3>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}
            >
              <option value="recent">Plus récents</option>
              <option value="rating-high">Note décroissante</option>
              <option value="rating-low">Note croissante</option>
              <option value="helpful">Plus utiles</option>
            </select>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            {sortedReviews.map(review => (
              <div key={review.id} style={{ 
                background: 'white', 
                borderRadius: '12px', 
                padding: '25px',
                border: '1px solid #eee'
              }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <strong>{review.user}</strong>
                    {review.verified && (
                      <span style={{ 
                        background: '#28a745', 
                        color: 'white', 
                        padding: '2px 6px', 
                        borderRadius: '4px', 
                        fontSize: '12px' 
                      }}>
                        Achat vérifié
                      </span>
                    )}
                  </div>
                  <span style={{ color: '#666', fontSize: '14px' }}>
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                </div>
                
                <div style={{ marginBottom: '15px' }}>
                  {renderStars(review.rating)}
                </div>
                
                <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '15px' }}>
                  {review.comment}
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px', color: '#666' }}>
                  <button style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#666', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <i className="fas fa-thumbs-up"></i>
                    Utile ({review.helpful})
                  </button>
                  <button style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#666', 
                    cursor: 'pointer'
                  }}>
                    Signaler
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reviews
