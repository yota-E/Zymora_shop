import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function Affiliates() {
  const { addNotification } = useApp()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    website: '',
    socialMedia: '',
    experience: '',
    motivation: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Votre candidature a été envoyée avec succès !', 'success')
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      website: '',
      socialMedia: '',
      experience: '',
      motivation: ''
    })
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Programme d'Affiliation Zymora</h1>

      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1a365d 0%, #2d5a87 100%)',
        borderRadius: '15px',
        padding: '40px',
        color: 'white',
        marginBottom: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
          Gagnez de l'argent avec Zymora
        </h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
          Rejoignez notre programme d'affiliation et percevez jusqu'à 10% de commission 
          sur chaque vente générée
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>10%</div>
            <div>Commission max</div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>30j</div>
            <div>Durée du cookie</div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '5px' }}>24h</div>
            <div>Paiement rapide</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
        {/* Application Form */}
        <div>
          <div className="form-container">
            <h3 style={{ marginBottom: '20px' }}>Candidature d'affiliation</h3>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="form-group">
                  <label>Prénom *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nom *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Site web / Blog</label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="https://monsite.com"
                />
              </div>

              <div className="form-group">
                <label>Réseaux sociaux principaux</label>
                <input
                  type="text"
                  name="socialMedia"
                  value={formData.socialMedia}
                  onChange={handleInputChange}
                  placeholder="Instagram, YouTube, TikTok..."
                />
              </div>

              <div className="form-group">
                <label>Expérience en affiliation</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionner</option>
                  <option value="debutant">Débutant</option>
                  <option value="intermediaire">Intermédiaire (1-3 ans)</option>
                  <option value="expert">Expert (3+ ans)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Pourquoi souhaitez-vous rejoindre notre programme ?</label>
                <textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Décrivez votre motivation et votre stratégie de promotion..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn" style={{ width: '100%' }}>
                Envoyer ma candidature
              </button>
            </form>
          </div>

          {/* How it Works */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '30px', marginTop: '30px' }}>
            <h3 style={{ marginBottom: '25px', color: '#1a365d' }}>Comment ça marche ?</h3>
            
            <div style={{ display: 'grid', gap: '25px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                <div style={{ 
                  minWidth: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#1a365d',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  1
                </div>
                <div>
                  <h4 style={{ marginBottom: '8px', color: '#1a365d' }}>Inscription</h4>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Remplissez le formulaire de candidature et attendez notre validation (24-48h).
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                <div style={{ 
                  minWidth: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#1a365d',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  2
                </div>
                <div>
                  <h4 style={{ marginBottom: '8px', color: '#1a365d' }}>Liens personnalisés</h4>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Recevez vos liens d'affiliation uniques et accédez à votre tableau de bord.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                <div style={{ 
                  minWidth: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#1a365d',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  3
                </div>
                <div>
                  <h4 style={{ marginBottom: '8px', color: '#1a365d' }}>Promotion</h4>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Partagez vos liens sur vos canaux (site, réseaux sociaux, newsletter...).
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '20px', alignItems: 'start' }}>
                <div style={{ 
                  minWidth: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: '#28a745',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  4
                </div>
                <div>
                  <h4 style={{ marginBottom: '8px', color: '#1a365d' }}>Gains</h4>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Percevez vos commissions chaque mois directement sur votre compte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits & Info */}
        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Avantages du programme</h3>
            
            <div style={{ display: 'grid', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Commission jusqu'à 10%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Cookie de 30 jours</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Paiement mensuel</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Support dédié</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Matériel promotionnel</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fas fa-check-circle" style={{ color: '#28a745' }}></i>
                <span style={{ fontSize: '14px' }}>Statistiques en temps réel</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Taux de commission</h3>
            
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
                <span style={{ fontSize: '14px' }}>Électronique</span>
                <strong style={{ color: '#1a365d' }}>5%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
                <span style={{ fontSize: '14px' }}>Mode</span>
                <strong style={{ color: '#1a365d' }}>8%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
                <span style={{ fontSize: '14px' }}>Maison</span>
                <strong style={{ color: '#1a365d' }}>7%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
                <span style={{ fontSize: '14px' }}>Beauté</span>
                <strong style={{ color: '#1a365d' }}>10%</strong>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Conditions</h3>
            
            <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              <p style={{ marginBottom: '10px' }}>
                • Paiement minimum : 50€
              </p>
              <p style={{ marginBottom: '10px' }}>
                • Paiement le 15 de chaque mois
              </p>
              <p style={{ marginBottom: '10px' }}>
                • Interdiction du spam et publicité trompeuse
              </p>
              <p style={{ marginBottom: '10px' }}>
                • Respect des conditions générales
              </p>
              <p>
                • Validation des ventes sous 30 jours
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Affiliates
