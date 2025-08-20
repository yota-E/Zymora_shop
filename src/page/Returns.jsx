import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function Returns() {
  const { state, addNotification } = useApp()
  const [selectedOrder, setSelectedOrder] = useState('')
  const [selectedItems, setSelectedItems] = useState([])
  const [returnReason, setReturnReason] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Demande de retour envoyée', 'success')
    setSelectedOrder('')
    setSelectedItems([])
    setReturnReason('')
    setDescription('')
  }

  const handleItemToggle = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const selectedOrderData = state.orders.find(order => order.id.toString() === selectedOrder)

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Retours et remboursements</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div>
          <div className="form-container">
            <h3 style={{ marginBottom: '20px' }}>Demander un retour</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Sélectionner une commande</label>
                <select
                  value={selectedOrder}
                  onChange={(e) => setSelectedOrder(e.target.value)}
                  required
                >
                  <option value="">Choisir une commande</option>
                  {state.orders.map(order => (
                    <option key={order.id} value={order.id}>
                      Commande #{order.id} - {new Date(order.date).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              {selectedOrderData && (
                <div className="form-group">
                  <label>Articles à retourner</label>
                  <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
                    {selectedOrderData.items.map(item => (
                      <label key={item.id} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        marginBottom: '10px',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => handleItemToggle(item.id)}
                        />
                        <img src={item.image} alt={item.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div>
                          <div>{item.title}</div>
                          <div style={{ fontSize: '14px', color: '#666' }}>Quantité: {item.quantity}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Raison du retour</label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  required
                >
                  <option value="">Sélectionner une raison</option>
                  <option value="defective">Produit défectueux</option>
                  <option value="wrong-item">Mauvais article reçu</option>
                  <option value="not-as-described">Non conforme à la description</option>
                  <option value="changed-mind">J'ai changé d'avis</option>
                  <option value="damaged">Endommagé pendant le transport</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description (optionnel)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  placeholder="Décrivez le problème ou la raison du retour..."
                ></textarea>
              </div>

              <button type="submit" className="btn" style={{ width: '100%' }}>
                Demander le retour
              </button>
            </form>
          </div>
        </div>

        <div>
          <div style={{ background: 'white', borderRadius: '12px', padding: '25px' }}>
            <h3 style={{ marginBottom: '20px' }}>Politique de retour</h3>
            
            <div style={{ fontSize: '14px', lineHeight: '1.6', color: '#666' }}>
              <h4 style={{ color: '#1a365d', marginBottom: '10px' }}>Délai de retour</h4>
              <p style={{ marginBottom: '15px' }}>
                Vous avez 30 jours à compter de la réception pour retourner un article.
              </p>

              <h4 style={{ color: '#1a365d', marginBottom: '10px' }}>Conditions</h4>
              <ul style={{ marginBottom: '15px', paddingLeft: '20px' }}>
                <li>L'article doit être dans son état d'origine</li>
                <li>Emballage d'origine requis</li>
                <li>Étiquettes et accessoires inclus</li>
              </ul>

              <h4 style={{ color: '#1a365d', marginBottom: '10px' }}>Remboursement</h4>
              <p style={{ marginBottom: '15px' }}>
                Le remboursement sera effectué sous 5-7 jours ouvrés après réception du retour.
              </p>

              <h4 style={{ color: '#1a365d', marginBottom: '10px' }}>Frais de retour</h4>
              <p>
                Les frais de retour sont gratuits pour les articles défectueux ou les erreurs de notre part.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Returns
