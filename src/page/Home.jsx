import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

function Home() {
  const { state } = useApp()

  const featuredProducts = state.products.slice(0, 8)
  const categories = state.categories.slice(0, 8)

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Bienvenue sur Zymora</h1>
        <p>Découvrez des millions de produits au meilleur prix</p>
        <Link to="/categories" className="cta-button">
          Explorer nos catégories
        </Link>
      </section>

      {/* Categories */}
      <section>
        <h2 style={{ marginBottom: '30px', textAlign: 'center', fontSize: '2.5rem', color: '#1a365d' }}>
          Nos catégories populaires
        </h2>
        <div className="categories-grid">
          {categories.map(category => (
            <Link key={category.id} to={`/search?category=${category.name}`} className="category-card">
              <div className="category-icon">
                <i className={category.icon}></i>
              </div>
              <div className="category-name">{category.name}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                {category.count} produits
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section style={{ margin: '60px 0' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <h2 style={{ fontSize: '2.5rem', color: '#1a365d' }}>
            <i className="fas fa-bolt" style={{ color: '#ffd700', marginRight: '10px' }}></i>
            Ventes flash
          </h2>
          <Link to="/flash-deals" className="btn">
            Voir toutes les offres
          </Link>
        </div>
        <div className="products-grid">
          {featuredProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ margin: '60px 0' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <h2 style={{ fontSize: '2.5rem', color: '#1a365d' }}>
            Produits recommandés
          </h2>
          <Link to="/search" className="btn">
            Voir plus de produits
          </Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section style={{ 
        background: 'white', 
        padding: '60px 40px', 
        borderRadius: '15px',
        margin: '60px 0'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2.5rem', color: '#1a365d' }}>
          Pourquoi choisir Zymora ?
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
              <i className="fas fa-shipping-fast"></i>
            </div>
            <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Livraison rapide</h3>
            <p style={{ color: '#666' }}>Livraison gratuite dès 50€ et livraison express disponible</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Paiement sécurisé</h3>
            <p style={{ color: '#666' }}>Vos données sont protégées avec le cryptage SSL</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
              <i className="fas fa-undo"></i>
            </div>
            <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Retours faciles</h3>
            <p style={{ color: '#666' }}>30 jours pour changer d'avis, retours gratuits</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
              <i className="fas fa-headset"></i>
            </div>
            <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Support 24/7</h3>
            <p style={{ color: '#666' }}>Notre équipe est là pour vous aider à tout moment</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
