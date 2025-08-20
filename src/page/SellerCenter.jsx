import React from 'react'
import { Link } from 'react-router-dom'

function SellerCenter() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Centre Vendeur Zymora</h1>

      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
        borderRadius: '15px',
        padding: '40px',
        color: 'white',
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
          Vendez sur Zymora
        </h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
          Rejoignez plus de 50 000 vendeurs qui font confiance à Zymora pour développer leur business
        </p>
        <Link to="/seller/dashboard" className="btn" style={{ 
          background: 'white', 
          color: '#28a745', 
          fontSize: '18px', 
          padding: '15px 30px',
          textDecoration: 'none'
        }}>
          Commencer à vendre
        </Link>
      </div>

      {/* Benefits */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#28a745', marginBottom: '20px' }}>
            <i className="fas fa-users"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>2M+ Clients</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Accédez à notre base de plus de 2 millions de clients actifs 
            à la recherche de vos produits.
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#17a2b8', marginBottom: '20px' }}>
            <i className="fas fa-chart-line"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Outils Avancés</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Tableau de bord complet avec analytics, gestion des stocks 
            et outils marketing intégrés.
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#ffc107', marginBottom: '20px' }}>
            <i className="fas fa-shipping-fast"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Logistique Simplifiée</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Service de fulfillment Zymora disponible pour gérer 
            automatiquement vos expéditions.
          </p>
        </div>
      </div>

      {/* Getting Started */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Comment commencer à vendre
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#e3f2fd',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: '#1976d2'
            }}>
              <i className="fas fa-user-plus"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>1. Créez votre compte</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Inscription gratuite en quelques minutes avec vérification d'identité.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#f3e5f5',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: '#7b1fa2'
            }}>
              <i className="fas fa-store"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>2. Configurez votre boutique</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Personnalisez votre profil vendeur et définissez vos conditions de vente.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#e8f5e8',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: '#388e3c'
            }}>
              <i className="fas fa-plus-circle"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>3. Ajoutez vos produits</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Créez vos fiches produits avec photos, descriptions et prix.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#fff3e0',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              color: '#f57c00'
            }}>
              <i className="fas fa-rocket"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>4. Commencez à vendre</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Vos produits sont maintenant visibles par millions d'acheteurs !
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Tarification transparente
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div style={{ 
            border: '2px solid #e9ecef', 
            borderRadius: '12px', 
            padding: '30px', 
            textAlign: 'center'
          }}>
            <h4 style={{ marginBottom: '20px', color: '#1a365d' }}>Plan Starter</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#28a745', marginBottom: '10px' }}>
              Gratuit
            </div>
            <p style={{ color: '#666', marginBottom: '25px' }}>Pour commencer</p>
            <ul style={{ textAlign: 'left', marginBottom: '25px', listStyle: 'none' }}>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Commission 8% par vente
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Jusqu'à 100 produits
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Support email
              </li>
            </ul>
            <Link to="/seller/dashboard" className="btn" style={{ width: '100%', textAlign: 'center' }}>
              Commencer
            </Link>
          </div>

          <div style={{ 
            border: '2px solid #1a365d', 
            borderRadius: '12px', 
            padding: '30px', 
            textAlign: 'center',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#1a365d',
              color: 'white',
              padding: '5px 15px',
              borderRadius: '15px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              POPULAIRE
            </div>
            <h4 style={{ marginBottom: '20px', color: '#1a365d' }}>Plan Pro</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              29€<span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/mois</span>
            </div>
            <p style={{ color: '#666', marginBottom: '25px' }}>Pour les professionnels</p>
            <ul style={{ textAlign: 'left', marginBottom: '25px', listStyle: 'none' }}>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Commission 5% par vente
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Produits illimités
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Analytics avancés
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Support prioritaire
              </li>
            </ul>
            <Link to="/seller/dashboard" className="btn" style={{ width: '100%', textAlign: 'center' }}>
              Choisir Pro
            </Link>
          </div>

          <div style={{ 
            border: '2px solid #e9ecef', 
            borderRadius: '12px', 
            padding: '30px', 
            textAlign: 'center'
          }}>
            <h4 style={{ marginBottom: '20px', color: '#1a365d' }}>Plan Enterprise</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#6c757d', marginBottom: '10px' }}>
              Sur mesure
            </div>
            <p style={{ color: '#666', marginBottom: '25px' }}>Pour les grandes entreprises</p>
            <ul style={{ textAlign: 'left', marginBottom: '25px', listStyle: 'none' }}>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Commission négociée
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                API dédiée
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Account manager
              </li>
              <li style={{ marginBottom: '10px' }}>
                <i className="fas fa-check" style={{ color: '#28a745', marginRight: '10px' }}></i>
                Support 24/7
              </li>
            </ul>
            <Link to="/contact" className="btn btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
              Nous contacter
            </Link>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Témoignages de nos vendeurs
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div style={{ padding: '25px', border: '1px solid #e9ecef', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                background: '#f0f8ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                <i className="fas fa-user" style={{ color: '#1a365d' }}></i>
              </div>
              <div>
                <h5>Marie L.</h5>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>Boutique Mode</p>
              </div>
            </div>
            <p style={{ color: '#666', fontSize: '14px', fontStyle: 'italic' }}>
              "Grâce à Zymora, j'ai multiplié mes ventes par 5 en seulement 6 mois. 
              La plateforme est intuitive et le support client excellent !"
            </p>
          </div>

          <div style={{ padding: '25px', border: '1px solid #e9ecef', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                background: '#f0f8ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                <i className="fas fa-user" style={{ color: '#1a365d' }}></i>
              </div>
              <div>
                <h5>Pierre M.</h5>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>Électronique</p>
              </div>
            </div>
            <p style={{ color: '#666', fontSize: '14px', fontStyle: 'italic' }}>
              "Les outils d'analyse sont fantastiques. Je peux suivre mes performances 
              en temps réel et optimiser mes stratégies de vente."
            </p>
          </div>

          <div style={{ padding: '25px', border: '1px solid #e9ecef', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                background: '#f0f8ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '15px'
              }}>
                <i className="fas fa-user" style={{ color: '#1a365d' }}></i>
              </div>
              <div>
                <h5>Sophie D.</h5>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>Artisanat</p>
              </div>
            </div>
            <p style={{ color: '#666', fontSize: '14px', fontStyle: 'italic' }}>
              "En tant qu'artisan, Zymora m'a permis de toucher une clientèle 
              que je n'aurais jamais pu atteindre seule. Merci !"
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1a365d 0%, #2d5a87 100%)',
        borderRadius: '15px',
        padding: '40px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h3 style={{ marginBottom: '20px' }}>Prêt à développer votre business ?</h3>
        <p style={{ marginBottom: '30px', opacity: 0.9 }}>
          Rejoignez des milliers de vendeurs qui font confiance à Zymora
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/seller/dashboard" className="btn" style={{ 
            background: 'white', 
            color: '#1a365d',
            textDecoration: 'none'
          }}>
            Commencer maintenant
          </Link>
          <Link to="/contact" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
            Poser une question
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SellerCenter
