import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Header() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: searchQuery })
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const toggleMobileMenu = () => {
    dispatch({ type: 'TOGGLE_MOBILE_MENU' })
  }

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
            <div>
              <span>Livraison gratuite dès 50€ | </span>
              <Link to="/customer-service" style={{ color: 'white' }}>Service client 24/7</Link>
            </div>
            <div>
              {state.user ? (
                <span>Bonjour, {state.user.firstName}</span>
              ) : (
                <>
                  <Link to="/login" style={{ color: 'white', marginRight: '15px' }}>Se connecter</Link>
                  <Link to="/register" style={{ color: 'white' }}>S'inscrire</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <nav className="header-nav">
            <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
              <i className="fas fa-bars"></i>
            </button>

            <Link to="/" className="logo">
              <i className="fas fa-gem"></i>
              Zymora
            </Link>

            <div className="search-container">
              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  className="search-bar"
                  placeholder="Rechercher des produits, marques..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-btn">
                  <i className="fas fa-search"></i>
                </button>
              </form>
            </div>

            <div className="header-actions">
              <Link to="/account" className="header-link">
                <i className="fas fa-user"></i>
                <span>Compte</span>
              </Link>

              <Link to="/wishlist" className="header-link">
                <i className="fas fa-heart"></i>
                <span>Favoris</span>
                {state.wishlist.length > 0 && (
                  <span className="cart-badge">{state.wishlist.length}</span>
                )}
              </Link>

              <Link to="/cart" className="header-link" style={{ position: 'relative' }}>
                <i className="fas fa-shopping-cart"></i>
                <span>Panier</span>
                {cartItemsCount > 0 && (
                  <span className="cart-badge">{cartItemsCount}</span>
                )}
              </Link>
            </div>
          </nav>
        </div>
      </div>

      <div className="nav-menu">
        <div className="container">
          <ul className="nav-menu-list">
            <li className="nav-menu-item"><Link to="/categories">Toutes les catégories</Link></li>
            <li className="nav-menu-item"><Link to="/deals">Offres du jour</Link></li>
            <li className="nav-menu-item"><Link to="/flash-deals">Ventes flash</Link></li>
            <li className="nav-menu-item"><Link to="/seller-center">Vendre sur Zymora</Link></li>
            <li className="nav-menu-item"><Link to="/customer-service">Service client</Link></li>
            <li className="nav-menu-item"><Link to="/help">Aide</Link></li>
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Header
