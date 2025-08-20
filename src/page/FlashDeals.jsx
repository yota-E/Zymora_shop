import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

function FlashDeals() {
  const { state } = useApp()
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 23,
    seconds: 45
  })

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else {
          return { hours: 23, minutes: 59, seconds: 59 }
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Mock flash deals with higher discounts
  const flashDealsProducts = state.products.map(product => ({
    ...product,
    originalPrice: product.price * 1.5,
    discount: Math.floor(Math.random() * 50) + 30, // 30-80% discount
    flashDeal: true,
    quantityLeft: Math.floor(Math.random() * 20) + 5
  }))

  return (
    <div className="container">
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #ff4757 0%, #ff3742 100%)',
        borderRadius: '15px',
        padding: '40px',
        color: 'white',
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>
          <i className="fas fa-bolt" style={{ marginRight: '15px', animation: 'pulse 1s infinite' }}></i>
          VENTES FLASH
        </h1>
        <p style={{ fontSize: '1.3rem', marginBottom: '30px', opacity: 0.9 }}>
          Offres exceptionnelles à durée limitée - Jusqu'à 80% de réduction !
        </p>
        
        {/* Countdown */}
        <div style={{ 
          background: 'rgba(255,255,255,0.2)', 
          borderRadius: '15px', 
          padding: '20px',
          display: 'inline-block'
        }}>
          <div style={{ marginBottom: '10px', fontSize: '18px', fontWeight: 'bold' }}>
            ⏰ Fin de l'offre dans :
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.3)', 
                borderRadius: '10px', 
                padding: '15px 20px',
                fontSize: '2.5rem',
                fontWeight: 'bold',
                minWidth: '80px'
              }}>
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div style={{ fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>HEURES</div>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>:</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.3)', 
                borderRadius: '10px', 
                padding: '15px 20px',
                fontSize: '2.5rem',
                fontWeight: 'bold',
                minWidth: '80px'
              }}>
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div style={{ fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>MINUTES</div>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>:</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.3)', 
                borderRadius: '10px', 
                padding: '15px 20px',
                fontSize: '2.5rem',
                fontWeight: 'bold',
                minWidth: '80px'
              }}>
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div style={{ fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>SECONDES</div>
            </div>
          </div>
        </div>
      </div>

      {/* Flash Deals Grid */}
      <div className="products-grid">
        {flashDealsProducts.map(product => (
          <div key={product.id} style={{ position: 'relative' }}>
            <ProductCard product={product} />
            
            {/* Flash Deal Badge */}
            <div style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: 'linear-gradient(45deg, #ff4757, #ff3742)',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 'bold',
              zIndex: 2,
              boxShadow: '0 2px 10px rgba(255, 71, 87, 0.3)',
              animation: 'pulse 2s infinite'
            }}>
              <i className="fas fa-bolt" style={{ marginRight: '4px' }}></i>
              FLASH -{product.discount}%
            </div>

            {/* Quantity Left */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.95)',
              padding: '10px',
              borderRadius: '8px',
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 'bold',
              color: product.quantityLeft < 10 ? '#dc3545' : '#28a745'
            }}>
              {product.quantityLeft < 10 ? (
                <>
                  <i className="fas fa-fire" style={{ marginRight: '5px' }}></i>
                  Plus que {product.quantityLeft} en stock !
                </>
              ) : (
                <>
                  <i className="fas fa-check-circle" style={{ marginRight: '5px' }}></i>
                  {product.quantityLeft} disponibles
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter Signup */}
      <section style={{ 
        background: 'white', 
        borderRadius: '15px', 
        padding: '40px', 
        textAlign: 'center',
        marginTop: '60px'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>
          Ne ratez plus jamais nos ventes flash !
        </h3>
        <p style={{ color: '#666', marginBottom: '25px' }}>
          Soyez alerté en avant-première de nos meilleures offres flash
        </p>
        <div style={{ 
          display: 'flex', 
          maxWidth: '400px', 
          margin: '0 auto',
          gap: '10px'
        }}>
          <input
            type="email"
            placeholder="Votre adresse email"
            style={{
              flex: 1,
              padding: '12px',
              border: '2px solid #e1e5e9',
              borderRadius: '25px',
              fontSize: '16px'
            }}
          />
          <button className="btn" style={{ borderRadius: '25px', padding: '12px 24px' }}>
            S'abonner
          </button>
        </div>
      </section>
    </div>
  )
}

export default FlashDeals
