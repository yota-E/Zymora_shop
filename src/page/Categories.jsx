import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Categories() {
  const { state } = useApp()

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Toutes les catégories</h1>
      
      <div className="categories-grid">
        {state.categories.map(category => (
          <Link key={category.id} to={`/search?category=${category.name}`} className="category-card">
            <div className="category-icon">
              <i className={category.icon}></i>
            </div>
            <div className="category-name">{category.name}</div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              {category.count} produits
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Categories
