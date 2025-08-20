import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function Addresses() {
  const { state, dispatch, addNotification } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    isDefault: false
  })

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingAddress) {
      dispatch({ type: 'UPDATE_ADDRESS', payload: { ...formData, id: editingAddress.id } })
      addNotification('Adresse mise à jour', 'success')
    } else {
      dispatch({ type: 'ADD_ADDRESS', payload: { ...formData, id: Date.now() } })
      addNotification('Adresse ajoutée', 'success')
    }
    
    setShowForm(false)
    setEditingAddress(null)
    setFormData({
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'France',
      isDefault: false
    })
  }

  const handleEdit = (address) => {
    setEditingAddress(address)
    setFormData(address)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_ADDRESS', payload: id })
    addNotification('Adresse supprimée', 'info')
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Mes adresses</h1>

      <div style={{ marginBottom: '30px' }}>
        <button 
          onClick={() => setShowForm(true)} 
          className="btn"
        >
          <i className="fas fa-plus" style={{ marginRight: '8px' }}></i>
          Ajouter une adresse
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>
            {editingAddress ? 'Modifier l\'adresse' : 'Nouvelle adresse'}
          </h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Prénom</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Nom</label>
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
              <label>Adresse</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>Ville</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Code postal</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                />
                <span>Définir comme adresse par défaut</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn">
                {editingAddress ? 'Mettre à jour' : 'Ajouter'}
              </button>
              <button 
                type="button" 
                onClick={() => {
                  setShowForm(false)
                  setEditingAddress(null)
                  setFormData({
                    firstName: '',
                    lastName: '',
                    address: '',
                    city: '',
                    postalCode: '',
                    country: 'France',
                    isDefault: false
                  })
                }}
                className="btn btn-secondary"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '20px' }}>
        {state.addresses.map(address => (
          <div key={address.id} style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '25px',
            border: address.isDefault ? '2px solid #1a365d' : '1px solid #eee'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <h4 style={{ marginBottom: '10px' }}>
                  {address.firstName} {address.lastName}
                  {address.isDefault && (
                    <span style={{ 
                      marginLeft: '10px', 
                      background: '#1a365d', 
                      color: 'white', 
                      padding: '2px 8px', 
                      borderRadius: '4px', 
                      fontSize: '12px' 
                    }}>
                      Par défaut
                    </span>
                  )}
                </h4>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  {address.address}<br />
                  {address.postalCode} {address.city}<br />
                  {address.country}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handleEdit(address)}
                  className="btn btn-secondary"
                  style={{ padding: '8px 12px' }}
                >
                  <i className="fas fa-edit"></i>
                </button>
                <button 
                  onClick={() => handleDelete(address.id)}
                  className="btn btn-danger"
                  style={{ padding: '8px 12px' }}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {state.addresses.length === 0 && !showForm && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '12px' }}>
          <i className="fas fa-map-marker-alt" style={{ fontSize: '64px', color: '#ccc', marginBottom: '20px' }}></i>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Aucune adresse enregistrée</h3>
          <p style={{ color: '#999' }}>
            Ajoutez une adresse pour faciliter vos commandes
          </p>
        </div>
      )}
    </div>
  )
}

export default Addresses
