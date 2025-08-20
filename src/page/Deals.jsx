import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

function Deals() {
  const { state } = useApp()
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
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

  // Mock deals data
  const dealsProducts = state.products.map(product => ({
    ...product,
    originalPrice: product.price * 1.3,
    discount: Math.floor(Math.random() * 40) + 10
  }))

  const flashDeals = dealsProducts.slice(0, 4)
  const dailyDeals = dealsProducts.slice(4, 8)
  const weeklyDeals = dealsProducts.slice(8, 12)

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Offres & Promotions</h1>

      {/* Flash Deals */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
          borderRadius: '15px',
          padding: '30px',
          color: 'white',
          marginBottom: '30px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
                <i className="fas fa-bolt" style={{ marginRight: '15px' }}></i>
                Ventes Flash
              </h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
                Offres limitées - Dépêchez-vous !
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  borderRadius: '8px', 
                  padding: '10px 15px',
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  minWidth: '60px'
                }}>
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <div style={{ fontSize: '14px', marginTop: '5px' }}>Heures</div>
              </div>
              <div style={{ fontSize: '2rem' }}>:</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  borderRadius: '8px', 
                  padding: '10px 15px',
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  minWidth: '60px'
                }}>
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <div style={{ fontSize: '14px', marginTop: '5px' }}>Minutes</div>
              </div>
              <div style={{ fontSize: '2rem' }}>:</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  borderRadius: '8px', 
                  padding: '10px 15px',
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  minWidth: '60px'
                }}>
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <div style={{ fontSize: '14px', marginTop: '5px' }}>Secondes</div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-grid">
          {flashDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Daily Deals */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <h2 style={{ fontSize: '2.5rem', color: '#1a365d' }}>
            <i className="fas fa-calendar-day" style={{ color: '#ffd700', marginRight: '10px' }}></i>
            Offres du jour
          </h2>
          <div style={{ 
            background: '#28a745', 
            color: 'white', 
            padding: '8px 16px', 
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            Jusqu'à -50%
          </div>
        </div>
        <div className="products-grid">
          {dailyDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Weekly Deals */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <h2 style={{ fontSize: '2.5rem', color: '#1a365d' }}>
            <i className="fas fa-calendar-week" style={{ color: '#17a2b8', marginRight: '10px' }}></i>
            Offres de la semaine
          </h2>
          <div style={{ 
            background: '#17a2b8', 
            color: 'white', 
            padding: '8px 16px', 
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            Valable 7 jours
          </div>
        </div>
        <div className="products-grid">
          {weeklyDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section style={{ 
        background: 'white', 
        borderRadius: '15px', 
        padding: '40px', 
        textAlign: 'center'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>
          Ne ratez aucune offre !
        </h3>
        <p style={{ color: '#666', marginBottom: '25px' }}>
          Inscrivez-vous à notre newsletter pour être informé en avant-première de nos meilleures promotions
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
            S'inscrire
          </button>
        </div>
      </section>
    </div>
  )
}

export default Deals
