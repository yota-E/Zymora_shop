import React from 'react'

function About() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>À propos de Zymora</h1>

      {/* Hero Section */}
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '40px', 
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#1a365d' }}>
          Votre marketplace de confiance depuis 2020
        </h2>
        <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
          Zymora est née de la volonté de créer une plateforme e-commerce qui place la satisfaction client 
          au cœur de ses préoccupations. Nous connectons des millions d'acheteurs avec des vendeurs de qualité 
          du monde entier, en garantissant une expérience d'achat sécurisée et agréable.
        </p>
      </div>

      {/* Mission & Values */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
            <i className="fas fa-heart"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Notre Mission</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Démocratiser l'accès aux meilleurs produits du monde entier en offrant une expérience 
            d'achat simple, sécurisée et personnalisée.
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
            <i className="fas fa-users"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Nos Valeurs</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Transparence, qualité, innovation et respect de nos clients et partenaires. 
            Ces valeurs guident chacune de nos décisions.
          </p>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', color: '#1a365d', marginBottom: '20px' }}>
            <i className="fas fa-globe"></i>
          </div>
          <h3 style={{ marginBottom: '15px', color: '#1a365d' }}>Notre Vision</h3>
          <p style={{ color: '#666', lineHeight: '1.6' }}>
            Devenir la marketplace de référence en Europe en créant un écosystème 
            durable et équitable pour tous nos utilisateurs.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Zymora en chiffres
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              2M+
            </div>
            <p style={{ color: '#666' }}>Clients satisfaits</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              50K+
            </div>
            <p style={{ color: '#666' }}>Vendeurs partenaires</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              10M+
            </div>
            <p style={{ color: '#666' }}>Produits disponibles</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
              25
            </div>
            <p style={{ color: '#666' }}>Pays desservis</p>
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Notre équipe dirigeante
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              background: '#f0f8ff',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              color: '#1a365d'
            }}>
              <i className="fas fa-user"></i>
            </div>
            <h4 style={{ marginBottom: '10px' }}>Marie Dubois</h4>
            <p style={{ color: '#1a365d', fontWeight: '600', marginBottom: '10px' }}>CEO & Fondatrice</p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              15 ans d'expérience dans l'e-commerce et la tech
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              background: '#f0f8ff',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              color: '#1a365d'
            }}>
              <i className="fas fa-user"></i>
            </div>
            <h4 style={{ marginBottom: '10px' }}>Pierre Martin</h4>
            <p style={{ color: '#1a365d', fontWeight: '600', marginBottom: '10px' }}>CTO</p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Expert en architecture cloud et intelligence artificielle
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              background: '#f0f8ff',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              color: '#1a365d'
            }}>
              <i className="fas fa-user"></i>
            </div>
            <h4 style={{ marginBottom: '10px' }}>Sophie Laurent</h4>
            <p style={{ color: '#1a365d', fontWeight: '600', marginBottom: '10px' }}>Directrice Marketing</p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Spécialiste du marketing digital et de l'expérience client
            </p>
          </div>
        </div>
      </div>

      {/* History */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Notre histoire
        </h3>
        <div style={{ display: 'grid', gap: '30px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ 
              minWidth: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#1a365d',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              2020
            </div>
            <div>
              <h4 style={{ marginBottom: '10px', color: '#1a365d' }}>Création de Zymora</h4>
              <p style={{ color: '#666' }}>
                Lancement de la plateforme avec une équipe de 5 personnes et 100 produits.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ 
              minWidth: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#1a365d',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              2021
            </div>
            <div>
              <h4 style={{ marginBottom: '10px', color: '#1a365d' }}>Expansion européenne</h4>
              <p style={{ color: '#666' }}>
                Ouverture aux marchés européens et partenariat avec 1000 vendeurs.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ 
              minWidth: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#1a365d',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              2022
            </div>
            <div>
              <h4 style={{ marginBottom: '10px', color: '#1a365d' }}>Innovation technologique</h4>
              <p style={{ color: '#666' }}>
                Lancement de l'IA pour les recommandations personnalisées.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ 
              minWidth: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: '#1a365d',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              2023
            </div>
            <div>
              <h4 style={{ marginBottom: '10px', color: '#1a365d' }}>Croissance accélérée</h4>
              <p style={{ color: '#666' }}>
                Atteinte de 2 millions de clients et 50 000 vendeurs partenaires.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values in Action */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '40px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Nos engagements
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#28a745', marginBottom: '20px' }}>
              <i className="fas fa-leaf"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Développement durable</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Nous nous engageons à réduire notre empreinte carbone et à promouvoir 
              des pratiques commerciales responsables.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#17a2b8', marginBottom: '20px' }}>
              <i className="fas fa-handshake"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Commerce équitable</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Nous soutenons les petites entreprises et garantissons des conditions 
              équitables pour tous nos partenaires.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', color: '#ffc107', marginBottom: '20px' }}>
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Formation continue</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Nous investissons dans la formation de nos équipes et le développement 
              des compétences de nos vendeurs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
