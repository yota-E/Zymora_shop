import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Login() {
  const { dispatch, addNotification } = useApp()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Mock login - in real app, this would call an API
    const user = {
      id: 1,
      email: formData.email,
      firstName: 'John',
      lastName: 'Doe'
    }

    dispatch({ type: 'SET_USER', payload: user })
    addNotification('Connexion réussie !', 'success')
    navigate('/account')
  }

  return (
    <div className="container">
      <div className="form-container">
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#1a365d' }}>
          Se connecter
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginBottom: '20px' }}>
            Se connecter
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login
