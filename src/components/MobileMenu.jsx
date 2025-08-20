import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function MobileMenu() {
  const { state, dispatch } = useApp()

  const closeMobileMenu = () => {
    dispatch({ type: 'CLOSE_MOBILE_MENU' })
  }

  return (
    <>
      <div 
        className={`mobile-menu-overlay ${state.mobileMenuOpen ? 'open' : ''}`}
        onClick={closeMobileMenu}
      ></div>
      
      <div className={`mobile-menu ${state.mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <Link to="/" className="logo" onClick={closeMobileMenu}>
            <i className="fas fa-gem"></i>
            Zymora
          </Link>
          <button className="mobile-menu-close" onClick={closeMobileMenu}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="mobile-menu-content">
          <div className="mobile-menu-section">
            <h3>Navigation</h3>
            <Link to="/" className="mobile-menu-link" onClick={closeMobileMenu}>Accueil</Link>
            <Link to="/categories" className="mobile-menu-link" onClick={closeMobileMenu}>Catégories</Link>
            <Link to="/deals" className="mobile-menu-link" onClick={closeMobileMenu}>Offres du jour</Link>
            <Link to="/flash-deals" className="mobile-menu-link" onClick={closeMobileMenu}>Ventes flash</Link>
          </div>

          <div className="mobile-menu-section">
            <h3>Mon compte</h3>
            {state.user ? (
              <>
                <Link to="/account" className="mobile-menu-link" onClick={closeMobileMenu}>Mon profil</Link>
                <Link to="/order-history" className="mobile-menu-link" onClick={closeMobileMenu}>Mes commandes</Link>
                <Link to="/wishlist" className="mobile-menu-link" onClick={closeMobileMenu}>Mes favoris</Link>
                <Link to="/account/addresses" className="mobile-menu-link" onClick={closeMobileMenu}>Mes adresses</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-menu-link" onClick={closeMobileMenu}>Se connecter</Link>
                <Link to="/register" className="mobile-menu-link" onClick={closeMobileMenu}>S'inscrire</Link>
              </>
            )}
          </div>

          <div className="mobile-menu-section">
            <h3>Vendeurs</h3>
            <Link to="/seller-center" className="mobile-menu-link" onClick={closeMobileMenu}>Centre vendeur</Link>
            <Link to="/seller/dashboard" className="mobile-menu-link" onClick={closeMobileMenu}>Tableau de bord</Link>
            <Link to="/seller/add-product" className="mobile-menu-link" onClick={closeMobileMenu}>Ajouter un produit</Link>
          </div>

          <div className="mobile-menu-section">
            <h3>Aide & Support</h3>
            <Link to="/help" className="mobile-menu-link" onClick={closeMobileMenu}>Centre d'aide</Link>
            <Link to="/customer-service" className="mobile-menu-link" onClick={closeMobileMenu}>Service client</Link>
            <Link to="/returns" className="mobile-menu-link" onClick={closeMobileMenu}>Retours</Link>
            <Link to="/contact" className="mobile-menu-link" onClick={closeMobileMenu}>Contact</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default MobileMenu
