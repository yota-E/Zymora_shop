import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Product() {
  const { id } = useParams()
  const { state, dispatch, addNotification } = useApp()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState('')

  useEffect(() => {
    const foundProduct = state.products.find(p => p.id === parseInt(id))
    if (foundProduct) {
      // Add mock additional data for product page
      const enhancedProduct = {
        ...foundProduct,
        images: [
          foundProduct.image,
          foundProduct.image,
          foundProduct.image,
          foundProduct.image
        ],
        variants: ['Noir', 'Blanc', 'Bleu'],
        specifications: {
          'Marque': foundProduct.brand,
          'Modèle': foundProduct.title,
          'Poids': foundProduct.weight || '500g',
          'Dimensions': foundProduct.dimensions || '20 x 15 x 5 cm',
          'Garantie': '2 ans',
          'Origine': 'Europe'
        },
        reviews: [
          {
            id: 1,
            user: 'Marie L.',
            rating: 5,
            date: '2024-01-15',
            comment: 'Excellent produit, très satisfaite de mon achat. Livraison rapide.',
            verified: true
          },
          {
            id: 2,
            user: 'Pierre M.',
            rating: 4,
            date: '2024-01-10',
            comment: 'Bon rapport qualité-prix, conforme à la description.',
            verified: true
          },
          {
            id: 3,
            user: 'Sophie D.',
            rating: 5,
            date: '2024-01-08',
            comment: 'Je recommande vivement ! Produit de qualité.',
            verified: false
          }
        ]
      }
      setProduct(enhancedProduct)
      setSelectedVariant(enhancedProduct.variants[0])
    }
  }, [id, state.products])

  const handleAddToCart = () => {
    if (product) {
      const cartItem = {
        ...product,
        quantity: quantity,
        variant: selectedVariant
      }
      dispatch({ type: 'ADD_TO_CART', payload: cartItem })
      addNotification(`${product.title} ajouté au panier`, 'success')
    }
  }

  const handleAddToWishlist = () => {
    if (product) {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
      addNotification(`${product.title} ajouté aux favoris`, 'success')
    }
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

  if (!product) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '30px', fontSize: '14px' }}>
        <Link to="/" style={{ color: '#1a365d' }}>Accueil</Link>
        <span style={{ margin: '0 8px', color: '#666' }}>/</span>
        <Link to="/categories" style={{ color: '#1a365d' }}>{product.category}</Link>
        <span style={{ margin: '0 8px', color: '#666' }}>/</span>
        <span style={{ color: '#666' }}>{product.title}</span>
      </nav>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
        {/* Product Images */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <img 
              src={product.images[selectedImage]} 
              alt={product.title}
              style={{ 
                width: '100%', 
                height: '400px', 
                objectFit: 'cover', 
                borderRadius: '12px',
                border: '1px solid #eee'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  border: selectedImage === index ? '2px solid #1a365d' : '1px solid #eee'
                }}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '15px', color: '#333' }}>
            {product.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              {renderStars(product.rating)}
              <span style={{ marginLeft: '8px', color: '#666' }}>
                {product.rating} ({product.reviewCount} avis)
              </span>
            </div>
            <Link to={`/product/${product.id}/reviews`} style={{ color: '#1a365d' }}>
              Voir tous les avis
            </Link>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
              {product.originalPrice && (
                <span style={{ 
                  textDecoration: 'line-through', 
                  color: '#999', 
                  fontSize: '20px'
                }}>
                  {product.originalPrice.toFixed(2)}€
                </span>
              )}
              <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e74c3c' }}>
                {product.price.toFixed(2)}€
              </span>
              {product.originalPrice && (
                <span style={{ 
                  background: '#e74c3c', 
                  color: 'white', 
                  padding: '4px 8px', 
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>
            <p style={{ color: '#28a745', fontWeight: '600' }}>
              <i className="fas fa-truck" style={{ marginRight: '8px' }}></i>
              {product.shipping}
            </p>
          </div>

          {/* Variants */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
              Couleur: {selectedVariant}
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {product.variants.map(variant => (
                <button
                  key={variant}
                  onClick={() => setSelectedVariant(variant)}
                  style={{
                    padding: '8px 16px',
                    border: selectedVariant === variant ? '2px solid #1a365d' : '1px solid #ddd',
                    borderRadius: '6px',
                    background: selectedVariant === variant ? '#f0f8ff' : 'white',
                    cursor: 'pointer'
                  }}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
              Quantité
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                -
              </button>
              <span style={{ 
                padding: '8px 16px', 
                border: '1px solid #ddd', 
                borderRadius: '6px',
                minWidth: '60px',
                textAlign: 'center'
              }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
            <button 
              onClick={handleAddToCart}
              className="btn"
              style={{ flex: 1, fontSize: '18px', padding: '15px' }}
            >
              <i className="fas fa-shopping-cart" style={{ marginRight: '10px' }}></i>
              Ajouter au panier
            </button>
            <button 
              onClick={handleAddToWishlist}
              className="btn btn-secondary"
              style={{ padding: '15px 20px' }}
            >
              <i className="fas fa-heart"></i>
            </button>
          </div>

          {/* Seller Info */}
          <div style={{ 
            background: '#f8f9fa', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h4 style={{ marginBottom: '10px' }}>Vendu par {product.seller}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px' }}>
              <span style={{ color: '#28a745' }}>
                <i className="fas fa-check-circle" style={{ marginRight: '5px' }}></i>
                Vendeur vérifié
              </span>
              <span>
                <i className="fas fa-star" style={{ color: '#ffd700', marginRight: '5px' }}></i>
                4.8/5 (1,234 avis)
              </span>
            </div>
          </div>

          {/* Stock Status */}
          <div style={{ marginBottom: '20px' }}>
            {product.inStock ? (
              <span style={{ color: '#28a745', fontWeight: '600' }}>
                <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
                En stock
              </span>
            ) : (
              <span style={{ color: '#dc3545', fontWeight: '600' }}>
                <i className="fas fa-times-circle" style={{ marginRight: '8px' }}></i>
                Rupture de stock
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '30px', marginBottom: '40px' }}>
        <div style={{ borderBottom: '1px solid #eee', marginBottom: '30px' }}>
          <h3 style={{ color: '#1a365d', marginBottom: '20px' }}>Description du produit</h3>
        </div>
        <p style={{ lineHeight: '1.8', color: '#666', marginBottom: '30px' }}>
          {product.description}
        </p>

        <h4 style={{ color: '#1a365d', marginBottom: '15px' }}>Caractéristiques principales</h4>
        <ul style={{ marginBottom: '30px' }}>
          {product.features.map((feature, index) => (
            <li key={index} style={{ marginBottom: '8px', color: '#666' }}>
              <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
              {feature}
            </li>
          ))}
        </ul>

        <h4 style={{ color: '#1a365d', marginBottom: '15px' }}>Spécifications techniques</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
              <span style={{ fontWeight: '600' }}>{key}:</span>
              <span style={{ color: '#666' }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h3 style={{ color: '#1a365d' }}>Avis clients</h3>
          <Link to={`/product/${product.id}/reviews`} className="btn">
            Voir tous les avis
          </Link>
        </div>

        <div style={{ display: 'grid', gap: '20px' }}>
          {product.reviews.slice(0, 3).map(review => (
            <div key={review.id} style={{ 
              padding: '20px', 
              border: '1px solid #eee', 
              borderRadius: '8px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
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
                <span style={{ color: '#666', fontSize: '14px' }}>{review.date}</span>
              </div>
              <div style={{ marginBottom: '10px' }}>
                {renderStars(review.rating)}
              </div>
              <p style={{ color: '#666', lineHeight: '1.6' }}>{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Product
