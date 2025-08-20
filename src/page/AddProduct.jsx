import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

function AddProduct() {
  const { addNotification } = useApp()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    brand: '',
    price: '',
    originalPrice: '',
    images: [],
    variants: [],
    specifications: {},
    features: [],
    weight: '',
    dimensions: '',
    inStock: true,
    stockQuantity: '',
    sku: '',
    tags: ''
  })

  const [currentVariant, setCurrentVariant] = useState('')
  const [currentFeature, setCurrentFeature] = useState('')
  const [currentSpec, setCurrentSpec] = useState({ key: '', value: '' })

  const categories = [
    'Électronique',
    'Informatique', 
    'Mode',
    'Maison',
    'Sport',
    'Beauté',
    'Auto',
    'Jardin'
  ]

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const addVariant = () => {
    if (currentVariant.trim()) {
      setFormData({
        ...formData,
        variants: [...formData.variants, currentVariant.trim()]
      })
      setCurrentVariant('')
    }
  }

  const removeVariant = (index) => {
    setFormData({
      ...formData,
      variants: formData.variants.filter((_, i) => i !== index)
    })
  }

  const addFeature = () => {
    if (currentFeature.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, currentFeature.trim()]
      })
      setCurrentFeature('')
    }
  }

  const removeFeature = (index) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index)
    })
  }

  const addSpecification = () => {
    if (currentSpec.key.trim() && currentSpec.value.trim()) {
      setFormData({
        ...formData,
        specifications: {
          ...formData.specifications,
          [currentSpec.key.trim()]: currentSpec.value.trim()
        }
      })
      setCurrentSpec({ key: '', value: '' })
    }
  }

  const removeSpecification = (key) => {
    const newSpecs = { ...formData.specifications }
    delete newSpecs[key]
    setFormData({
      ...formData,
      specifications: newSpecs
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simulate product creation
    const newProduct = {
      ...formData,
      id: Date.now(),
      seller: 'Mon Magasin',
      rating: 0,
      reviewCount: 0,
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
      shipping: 'Livraison gratuite',
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    }

    addNotification('Produit ajouté avec succès !', 'success')
    navigate('/seller/dashboard')
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Ajouter un produit</h1>

      <div className="form-container" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Informations de base</h3>
          
          <div className="form-group">
            <label>Titre du produit *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Ex: iPhone 15 Pro Max 256GB"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              required
              placeholder="Décrivez votre produit en détail..."
            ></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Catégorie *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Marque</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                placeholder="Ex: Apple, Samsung..."
              />
            </div>
          </div>

          {/* Pricing */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Prix</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Prix de vente (€) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            <div className="form-group">
              <label>Prix barré (€)</label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                placeholder="Prix avant réduction"
              />
            </div>
          </div>

          {/* Variants */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Variantes</h3>
          
          <div className="form-group">
            <label>Ajouter une variante (couleur, taille...)</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={currentVariant}
                onChange={(e) => setCurrentVariant(e.target.value)}
                placeholder="Ex: Rouge, Taille M..."
                style={{ flex: 1 }}
              />
              <button type="button" onClick={addVariant} className="btn">
                Ajouter
              </button>
            </div>
          </div>

          {formData.variants.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {formData.variants.map((variant, index) => (
                  <span key={index} style={{ 
                    background: '#e9ecef', 
                    padding: '5px 10px', 
                    borderRadius: '15px',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    {variant}
                    <button 
                      type="button" 
                      onClick={() => removeVariant(index)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#dc3545', 
                        cursor: 'pointer' 
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Caractéristiques</h3>
          
          <div className="form-group">
            <label>Ajouter une caractéristique</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={currentFeature}
                onChange={(e) => setCurrentFeature(e.target.value)}
                placeholder="Ex: Écran OLED, Étanche IP68..."
                style={{ flex: 1 }}
              />
              <button type="button" onClick={addFeature} className="btn">
                Ajouter
              </button>
            </div>
          </div>

          {formData.features.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {formData.features.map((feature, index) => (
                  <li key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <span>{feature}</span>
                    <button 
                      type="button" 
                      onClick={() => removeFeature(index)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#dc3545', 
                        cursor: 'pointer' 
                      }}
                    >
                      Supprimer
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Spécifications techniques</h3>
          
          <div className="form-group">
            <label>Ajouter une spécification</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px' }}>
              <input
                type="text"
                value={currentSpec.key}
                onChange={(e) => setCurrentSpec({ ...currentSpec, key: e.target.value })}
                placeholder="Nom (ex: Poids)"
              />
              <input
                type="text"
                value={currentSpec.value}
                onChange={(e) => setCurrentSpec({ ...currentSpec, value: e.target.value })}placeholder="Valeur (ex: 200g)"
              />
              <button type="button" onClick={addSpecification} className="btn">
                Ajouter
              </button>
            </div>
          </div>

          {Object.keys(formData.specifications).length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'grid', gap: '10px' }}>
                {Object.entries(formData.specifications).map(([key, value]) => (
                  <div key={key} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '10px',
                    background: '#f8f9fa',
                    borderRadius: '6px'
                  }}>
                    <span><strong>{key}:</strong> {value}</span>
                    <button 
                      type="button" 
                      onClick={() => removeSpecification(key)}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#dc3545', 
                        cursor: 'pointer' 
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Physical Properties */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Propriétés physiques</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Poids</label>
              <input
                type="text"
                name="weight"
                value={formData.weight}
                onChange={handleInputChange}
                placeholder="Ex: 200g, 1.5kg"
              />
            </div>
            <div className="form-group">
              <label>Dimensions</label>
              <input
                type="text"
                name="dimensions"
                value={formData.dimensions}
                onChange={handleInputChange}
                placeholder="Ex: 15 x 10 x 2 cm"
              />
            </div>
          </div>

          {/* Inventory */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>Stock</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>SKU</label>
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleInputChange}
                placeholder="Code produit unique"
              />
            </div>
            <div className="form-group">
              <label>Quantité en stock</label>
              <input
                type="number"
                name="stockQuantity"
                value={formData.stockQuantity}
                onChange={handleInputChange}
                min="0"
                placeholder="Nombre d'unités disponibles"
              />
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleInputChange}
              />
              <span>Produit en stock</span>
            </label>
          </div>

          {/* SEO */}
          <h3 style={{ marginTop: '30px', marginBottom: '20px', color: '#1a365d' }}>SEO & Tags</h3>
          
          <div className="form-group">
            <label>Tags (séparés par des virgules)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="smartphone, apple, 5g, premium"
            />
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
            <button type="submit" className="btn" style={{ flex: 1 }}>
              Publier le produit
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/seller/dashboard')}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProduct
