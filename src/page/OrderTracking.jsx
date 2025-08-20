import React from 'react'
import { useParams } from 'react-router-dom'

function OrderTracking() {
  const { id } = useParams()

  const trackingSteps = [
    { status: 'Commande confirmée', date: '2024-01-15 10:30', completed: true },
    { status: 'En préparation', date: '2024-01-15 14:20', completed: true },
    { status: 'Expédiée', date: '2024-01-16 09:15', completed: true },
    { status: 'En transit', date: '2024-01-16 16:45', completed: false },
    { status: 'Livrée', date: '', completed: false }
  ]

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', color: '#1a365d' }}>Suivi de commande #{id}</h1>

      <div style={{ background: 'white', borderRadius: '12px', padding: '30px' }}>
        <h3 style={{ marginBottom: '30px' }}>État de votre commande</h3>
        
        <div style={{ position: 'relative' }}>
          {trackingSteps.map((step, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              marginBottom: '30px',
              position: 'relative'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: step.completed ? '#28a745' : '#e9ecef',
                color: step.completed ? 'white' : '#6c757d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '20px',
                zIndex: 1
              }}>
                {step.completed ? <i className="fas fa-check"></i> : <i className="fas fa-circle"></i>}
              </div>
              
              {index < trackingSteps.length - 1 && (
                <div style={{
                  position: 'absolute',
                  left: '19px',
                  top: '40px',
                  width: '2px',
                  height: '30px',
                  background: step.completed ? '#28a745' : '#e9ecef'
                }}></div>
              )}
              
              <div>
                <h4 style={{ marginBottom: '5px', color: step.completed ? '#28a745' : '#6c757d' }}>
                  {step.status}
                </h4>
                {step.date && (
                  <p style={{ color: '#666', fontSize: '14px' }}>{step.date}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '40px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '10px' }}>Informations de livraison</h4>
          <p><strong>Transporteur:</strong> Colissimo</p>
          <p><strong>Numéro de suivi:</strong> 3S00123456789</p>
          <p><strong>Livraison estimée:</strong> 17 janvier 2024</p>
        </div>
      </div>
    </div>
  )
}

export default OrderTracking
