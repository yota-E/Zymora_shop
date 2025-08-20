import React, { useState } from 'react'

function Cookies() {
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false
  })

  const handlePreferenceChange = (type) => {
    if (type === 'necessary') return // Cannot disable necessary cookies
    
    setCookiePreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }))
  }

  const savePreferences = () => {
    // In a real app, this would save to localStorage and update cookie consent
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences))
    alert('Préférences sauvegardées !')
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Politique des Cookies</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '40px', lineHeight: '1.8' }}>
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Qu'est-ce qu'un cookie ?</h2>
            <p>
              Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, tablette, smartphone) 
              lors de la visite d'un site web. Il permet au site de reconnaître votre terminal et de stocker 
              certaines informations sur vos préférences ou actions passées.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Types de cookies utilisés</h2>
            
            <h3 style={{ color: '#1a365d', marginBottom: '15px' }}>1. Cookies nécessaires</h3>
            <p>
              Ces cookies sont indispensables au fonctionnement du site. Ils permettent notamment :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>La navigation sur le site</li>
              <li>L'utilisation du panier d'achat</li>
              <li>L'accès aux espaces sécurisés</li>
              <li>La mémorisation de vos préférences de cookies</li>
            </ul>

            <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>2. Cookies analytiques</h3>
            <p>
              Ces cookies nous permettent d'analyser l'utilisation du site pour améliorer nos services :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Mesure d'audience</li>
              <li>Statistiques de visite</li>
              <li>Analyse du comportement des utilisateurs</li>
              <li>Optimisation de l'expérience utilisateur</li>
            </ul>

            <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>3. Cookies marketing</h3>
            <p>
              Ces cookies permettent de personnaliser la publicité et le contenu :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Publicité ciblée</li>
              <li>Recommandations personnalisées</li>
              <li>Suivi des conversions</li>
              <li>Remarketing</li>
            </ul>

            <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>4. Cookies fonctionnels</h3>
            <p>
              Ces cookies améliorent votre expérience de navigation :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Mémorisation des préférences</li>
              <li>Personnalisation de l'interface</li>
              <li>Fonctionnalités de partage social</li>
              <li>Chat en ligne</li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Durée de conservation</h2>
            <p>
              La durée de conservation des cookies varie selon leur type :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li><strong>Cookies de session :</strong> supprimés à la fermeture du navigateur</li>
              <li><strong>Cookies persistants :</strong> conservés jusqu'à 13 mois maximum</li>
              <li><strong>Cookies tiers :</strong> durée définie par le tiers concerné</li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Gestion des cookies</h2>
            <p>
              Vous pouvez gérer vos préférences de cookies de plusieurs façons :
            </p>
            
            <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>Via notre outil de gestion</h3>
            <p>
              Utilisez le panneau de préférences ci-contre pour activer ou désactiver les différents 
              types de cookies.
            </p>

            <h3 style={{ color: '#1a365d', marginBottom: '15px', marginTop: '25px' }}>Via votre navigateur</h3>
            <p>
              Vous pouvez configurer votre navigateur pour :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Accepter ou refuser tous les cookies</li>
              <li>Être averti avant l'acceptation d'un cookie</li>
              <li>Supprimer les cookies existants</li>
            </ul>

            <div style={{ background: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: '8px', padding: '15px', marginTop: '20px' }}>
              <p style={{ margin: 0, fontSize: '14px', color: '#856404' }}>
                <i className="fas fa-exclamation-triangle" style={{ marginRight: '8px' }}></i>
                <strong>Attention :</strong> La désactivation de certains cookies peut affecter 
                le fonctionnement du site et votre expérience de navigation.
              </p>
            </div>
          </section>

          <section>
            <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Cookies tiers</h2>
            <p>
              Notre site peut contenir des cookies provenant de services tiers :
            </p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li><strong>Google Analytics :</strong> analyse d'audience</li>
              <li><strong>Facebook Pixel :</strong> publicité ciblée</li>
              <li><strong>PayPal :</strong> traitement des paiements</li>
              <li><strong>Réseaux sociaux :</strong> boutons de partage</li>
            </ul>
            <p style={{ marginTop: '15px' }}>
              Ces cookies sont soumis aux politiques de confidentialité respectives de ces services.
            </p>
          </section>
        </div>

        {/* Cookie Preferences Panel */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', position: 'sticky', top: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Gérer mes préférences</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '15px',
                border: '1px solid #eee',
                borderRadius: '8px',
                marginBottom: '10px'
              }}>
                <div>
                  <strong>Cookies nécessaires</strong>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Indispensables au fonctionnement
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePreferences.necessary}
                  disabled
                  style={{ marginLeft: '10px' }}
                />
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '15px',
                border: '1px solid #eee',
                borderRadius: '8px',
                marginBottom: '10px',
                cursor: 'pointer'
              }}>
                <div>
                  <strong>Cookies analytiques</strong>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Statistiques et amélioration
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePreferences.analytics}
                  onChange={() => handlePreferenceChange('analytics')}
                  style={{ marginLeft: '10px' }}
                />
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '15px',
                border: '1px solid #eee',
                borderRadius: '8px',
                marginBottom: '10px',
                cursor: 'pointer'
              }}>
                <div>
                  <strong>Cookies marketing</strong>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Publicité personnalisée
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePreferences.marketing}
                  onChange={() => handlePreferenceChange('marketing')}
                  style={{ marginLeft: '10px' }}
                />
              </label>

              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '15px',
                border: '1px solid #eee',
                borderRadius: '8px',
                marginBottom: '20px',
                cursor: 'pointer'
              }}>
                <div>
                  <strong>Cookies fonctionnels</strong>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    Fonctionnalités avancées
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={cookiePreferences.functional}
                  onChange={() => handlePreferenceChange('functional')}
                  style={{ marginLeft: '10px' }}
                />
              </label>
            </div>

            <button 
              onClick={savePreferences}
              className="btn" 
              style={{ width: '100%', marginBottom: '15px' }}
            >
              Sauvegarder mes préférences
            </button>

            <div style={{ textAlign: 'center', fontSize: '14px', color: '#666' }}>
              <p>
                Vous pouvez modifier vos préférences à tout moment en revenant sur cette page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cookies
