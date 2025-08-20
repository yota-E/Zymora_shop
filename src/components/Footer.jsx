import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>À propos de Zymora</h3>
            <ul>
              <li><Link to="/about">Qui sommes-nous</Link></li>
              <li><Link to="/contact">Nous contacter</Link></li>
              <li><Link to="/affiliates">Programme d'affiliation</Link></li>
              <li><Link to="/seller-center">Vendre sur Zymora</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Service client</h3>
            <ul>
              <li><Link to="/help">Centre d'aide</Link></li>
              <li><Link to="/customer-service">Nous contacter</Link></li>
              <li><Link to="/returns">Retours et remboursements</Link></li>
              <li><Link to="/order-tracking/123">Suivre ma commande</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Mon compte</h3>
            <ul>
              <li><Link to="/account">Mon profil</Link></li>
              <li><Link to="/order-history">Mes commandes</Link></li>
              <li><Link to="/wishlist">Ma liste de souhaits</Link></li>
              <li><Link to="/account/addresses">Mes adresses</Link></li>
              <li><Link to="/account/payment-methods">Mes moyens de paiement</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Informations légales</h3>
            <ul>
              <li><Link to="/terms">Conditions générales</Link></li>
              <li><Link to="/privacy-policy">Politique de confidentialité</Link></li>
              <li><Link to="/cookies">Politique des cookies</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Suivez-nous</h3>
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <a href="#" style={{ color: 'white', fontSize: '24px' }}>
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" style={{ color: 'white', fontSize: '24px' }}>
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" style={{ color: 'white', fontSize: '24px' }}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" style={{ color: 'white', fontSize: '24px' }}>
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Zymora. Tous droits réservés. | Votre marketplace de confiance</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
