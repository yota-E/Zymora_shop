import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Help() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const faqCategories = [
    { id: 'all', name: 'Toutes les catégories' },
    { id: 'orders', name: 'Commandes' },
    { id: 'shipping', name: 'Livraison' },
    { id: 'returns', name: 'Retours' },
    { id: 'payment', name: 'Paiement' },
    { id: 'account', name: 'Compte' }
  ]

  const faqs = [
    {
      id: 1,
      category: 'orders',
      question: 'Comment passer une commande ?',
      answer: 'Pour passer une commande, ajoutez les produits souhaités à votre panier, puis cliquez sur "Finaliser ma commande". Suivez ensuite les étapes pour saisir vos informations de livraison et de paiement.'
    },
    {
      id: 2,
      category: 'orders',
      question: 'Puis-je modifier ma commande après validation ?',
      answer: 'Vous pouvez modifier votre commande dans les 30 minutes suivant la validation, à condition qu\'elle ne soit pas encore en préparation. Contactez notre service client pour toute modification.'
    },
    {
      id: 3,
      category: 'shipping',
      question: 'Quels sont les délais de livraison ?',
      answer: 'Les délais de livraison varient selon le mode choisi : 24-48h pour la livraison express, 3-5 jours ouvrés pour la livraison standard, et 5-7 jours pour la livraison économique.'
    },
    {
      id: 4,
      category: 'shipping',
      question: 'La livraison est-elle gratuite ?',
      answer: 'La livraison est gratuite pour toute commande supérieure à 50€. En dessous de ce montant, des frais de livraison de 5,99€ s\'appliquent.'
    },
    {
      id: 5,
      category: 'returns',
      question: 'Comment retourner un produit ?',
      answer: 'Vous avez 30 jours pour retourner un produit. Rendez-vous dans votre espace client, section "Retours", sélectionnez les articles à retourner et suivez les instructions.'
    },
    {
      id: 6,
      category: 'returns',
      question: 'Qui paie les frais de retour ?',
      answer: 'Les frais de retour sont gratuits pour les articles défectueux ou en cas d\'erreur de notre part. Pour les autres cas, les frais sont à votre charge.'
    },
    {
      id: 7,
      category: 'payment',
      question: 'Quels moyens de paiement acceptez-vous ?',
      answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard, American Express), PayPal, et les virements bancaires pour les commandes professionnelles.'
    },
    {
      id: 8,
      category: 'payment',
      question: 'Mes données de paiement sont-elles sécurisées ?',
      answer: 'Oui, toutes les transactions sont sécurisées par cryptage SSL. Nous ne stockons jamais vos données bancaires complètes sur nos serveurs.'
    },
    {
      id: 9,
      category: 'account',
      question: 'Comment créer un compte ?',
      answer: 'Cliquez sur "S\'inscrire" en haut de la page, remplissez le formulaire avec vos informations personnelles et validez votre email pour activer votre compte.'
    },
    {
      id: 10,
      category: 'account',
      question: 'J\'ai oublié mon mot de passe, que faire ?',
      answer: 'Sur la page de connexion, cliquez sur "Mot de passe oublié", saisissez votre email et suivez les instructions reçues par email pour réinitialiser votre mot de passe.'
    }
  ]

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Centre d'aide</h1>

      {/* Search */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
          <input
            type="text"
            placeholder="Rechercher dans l'aide..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '15px 50px 15px 20px',
              border: '2px solid #e1e5e9',
              borderRadius: '25px',
              fontSize: '16px'
            }}
          />
          <i className="fas fa-search" style={{
            position: 'absolute',
            right: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#666'
          }}></i>
        </div>
      </div>

      {/* Quick Links */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>Liens rapides</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <Link to="/order-tracking/123" style={{ 
            display: 'block', 
            padding: '20px', 
            background: 'white', 
            borderRadius: '12px', 
            textAlign: 'center',
            textDecoration: 'none',
            color: '#1a365d',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s'
          }}>
            <i className="fas fa-truck" style={{ fontSize: '32px', marginBottom: '10px' }}></i>
            <div>Suivre ma commande</div>
          </Link>
          <Link to="/returns" style={{ 
            display: 'block', 
            padding: '20px', 
            background: 'white', 
            borderRadius: '12px', 
            textAlign: 'center',
            textDecoration: 'none',
            color: '#1a365d',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s'
          }}>
            <i className="fas fa-undo" style={{ fontSize: '32px', marginBottom: '10px' }}></i>
            <div>Retourner un article</div>
          </Link>
          <Link to="/customer-service" style={{ 
            display: 'block', 
            padding: '20px', 
            background: 'white', 
            borderRadius: '12px', 
            textAlign: 'center',
            textDecoration: 'none',
            color: '#1a365d',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s'
          }}>
            <i className="fas fa-headset" style={{ fontSize: '32px', marginBottom: '10px' }}></i>
            <div>Contacter le support</div>
          </Link>
          <Link to="/account" style={{ 
            display: 'block', 
            padding: '20px', 
            background: 'white', 
            borderRadius: '12px', 
            textAlign: 'center',
            textDecoration: 'none',
            color: '#1a365d',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s'
          }}>
            <i className="fas fa-user" style={{ fontSize: '32px', marginBottom: '10px' }}></i>
            <div>Mon compte</div>
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '30px' }}>
        <h3 style={{ marginBottom: '30px' }}>Questions fréquentes</h3>

        {/* Category Filter */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {faqCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '8px 16px',
                  border: selectedCategory === category.id ? '2px solid #1a365d' : '1px solid #ddd',
                  borderRadius: '20px',
                  background: selectedCategory === category.id ? '#f0f8ff' : 'white',
                  color: selectedCategory === category.id ? '#1a365d' : '#666',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div style={{ display: 'grid', gap: '20px' }}>
          {filteredFaqs.map(faq => (
            <details key={faq.id} style={{ 
              border: '1px solid #eee', 
              borderRadius: '8px', 
              padding: '20px'
            }}>
              <summary style={{ 
                cursor: 'pointer', 
                fontWeight: '600', 
                color: '#1a365d',
                marginBottom: '10px'
              }}>
                {faq.question}
              </summary>
              <p style={{ color: '#666', lineHeight: '1.6', marginTop: '15px' }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <i className="fas fa-search" style={{ fontSize: '48px', marginBottom: '20px' }}></i>
            <p>Aucune question trouvée pour votre recherche.</p>
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '30px', 
        marginTop: '30px',
        textAlign: 'center'
      }}>
        <h3 style={{ marginBottom: '15px' }}>Vous ne trouvez pas votre réponse ?</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          Notre équipe de support est là pour vous aider
        </p>
        <Link to="/customer-service" className="btn">
          Contacter le support
        </Link>
      </div>
    </div>
  )
}

export default Help
