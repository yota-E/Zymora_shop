import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function SellerDashboard() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock seller data
  const sellerStats = {
    totalSales: 15420.50,
    totalOrders: 127,
    totalProducts: 23,
    averageRating: 4.7,
    pendingOrders: 8,
    lowStockProducts: 3
  }

  const recentOrders = [
    { id: 1001, customer: 'Marie L.', product: 'iPhone 15 Pro', amount: 1299.99, status: 'pending', date: '2024-01-20' },
    { id: 1002, customer: 'Pierre M.', product: 'MacBook Air M2', amount: 1199.99, status: 'shipped', date: '2024-01-19' },
    { id: 1003, customer: 'Sophie D.', product: 'AirPods Pro', amount: 279.99, status: 'delivered', date: '2024-01-18' },
    { id: 1004, customer: 'Thomas R.', product: 'iPad Air', amount: 699.99, status: 'processing', date: '2024-01-17' },
    { id: 1005, customer: 'Julie B.', product: 'Apple Watch', amount: 449.99, status: 'delivered', date: '2024-01-16' }
  ]

  const myProducts = state.products.slice(0, 5).map(product => ({
    ...product,
    stock: Math.floor(Math.random() * 50) + 1,
    sales: Math.floor(Math.random() * 100) + 1
  }))

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107'
      case 'processing': return '#17a2b8'
      case 'shipped': return '#28a745'
      case 'delivered': return '#6f42c1'
      default: return '#6c757d'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'En attente'
      case 'processing': return 'En traitement'
      case 'shipped': return 'Expédié'
      case 'delivered': return 'Livré'
      default: return status
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#1a365d' }}>Tableau de bord vendeur</h1>
        <Link to="/seller/add-product" className="btn">
          <i className="fas fa-plus" style={{ marginRight: '8px' }}></i>
          Ajouter un produit
        </Link>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745', marginBottom: '10px' }}>
            {sellerStats.totalSales.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </div>
          <div style={{ color: '#666' }}>Ventes totales</div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '10px' }}>
            {sellerStats.totalOrders}
          </div>
          <div style={{ color: '#666' }}>Commandes</div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#17a2b8', marginBottom: '10px' }}>
            {sellerStats.totalProducts}
          </div>
          <div style={{ color: '#666' }}>Produits</div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '25px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107', marginBottom: '10px' }}>
            {sellerStats.averageRating}/5
          </div>
          <div style={{ color: '#666' }}>Note moyenne</div>
        </div>
      </div>

      {/* Alerts */}
      {(sellerStats.pendingOrders > 0 || sellerStats.lowStockProducts > 0) && (
        <div style={{ marginBottom: '30px' }}>
          {sellerStats.pendingOrders > 0 && (
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              borderRadius: '8px', 
              padding: '15px', 
              marginBottom: '10px'
            }}>
              <i className="fas fa-exclamation-triangle" style={{ color: '#856404', marginRight: '10px' }}></i>
              <strong>Attention:</strong> Vous avez {sellerStats.pendingOrders} commande{sellerStats.pendingOrders > 1 ? 's' : ''} en attente de traitement.
            </div>
          )}
          
          {sellerStats.lowStockProducts > 0 && (
            <div style={{ 
              background: '#f8d7da', 
              border: '1px solid #f5c6cb', 
              borderRadius: '8px', 
              padding: '15px'
            }}>
              <i className="fas fa-box" style={{ color: '#721c24', marginRight: '10px' }}></i>
              <strong>Stock faible:</strong> {sellerStats.lowStockProducts} produit{sellerStats.lowStockProducts > 1 ? 's' : ''} en rupture de stock.
            </div>
          )}
        </div>
      )}

      {/* Tabs */}
      <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
          <button
            onClick={() => setActiveTab('overview')}
            style={{
              padding: '15px 25px',
              border: 'none',
              background: activeTab === 'overview' ? '#1a365d' : 'transparent',
              color: activeTab === 'overview' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'overview' ? '3px solid #1a365d' : 'none'
            }}
          >
            Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '15px 25px',
              border: 'none',
              background: activeTab === 'orders' ? '#1a365d' : 'transparent',
              color: activeTab === 'orders' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'orders' ? '3px solid #1a365d' : 'none'
            }}
          >
            Commandes
          </button>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              padding: '15px 25px',
              border: 'none',
              background: activeTab === 'products' ? '#1a365d' : 'transparent',
              color: activeTab === 'products' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'products' ? '3px solid #1a365d' : 'none'
            }}
          >
            Mes produits
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '15px 25px',
              border: 'none',
              background: activeTab === 'analytics' ? '#1a365d' : 'transparent',
              color: activeTab === 'analytics' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'analytics' ? '3px solid #1a365d' : 'none'
            }}
          >
            Analytics
          </button>
        </div>

        <div style={{ padding: '25px' }}>
          {activeTab === 'overview' && (
            <div>
              <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Activité récente</h3>
              <div style={{ display: 'grid', gap: '15px' }}>
                {recentOrders.slice(0, 3).map(order => (
                  <div key={order.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '15px',
                    border: '1px solid #eee',
                    borderRadius: '8px'
                  }}>
                    <div>
                      <strong>Commande #{order.id}</strong>
                      <div style={{ fontSize: '14px', color: '#666' }}>
                        {order.customer} • {order.product}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 'bold' }}>{order.amount.toFixed(2)}€</div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: getStatusColor(order.status),
                        fontWeight: 'bold'
                      }}>
                        {getStatusText(order.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Toutes les commandes</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #eee' }}>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Commande</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Client</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Produit</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Montant</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Statut</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '12px' }}>#{order.id}</td>
                        <td style={{ padding: '12px' }}>{order.customer}</td>
                        <td style={{ padding: '12px' }}>{order.product}</td>
                        <td style={{ padding: '12px', fontWeight: 'bold' }}>{order.amount.toFixed(2)}€</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ 
                            background: getStatusColor(order.status),
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}>
                            {getStatusText(order.status)}
                          </span>
                        </td>
                        <td style={{ padding: '12px', color: '#666' }}>{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ color: '#1a365d' }}>Mes produits</h3>
                <Link to="/seller/add-product" className="btn">
                  Ajouter un produit
                </Link>
              </div>
              <div style={{ display: 'grid', gap: '15px' }}>
                {myProducts.map(product => (
                  <div key={product.id} style={{ 
                    display: 'flex', 
                    gap: '20px',
                    padding: '15px',
                    border: '1px solid #eee',
                    borderRadius: '8px'
                  }}>
                    <img 
                      src={product.image} 
                      alt={product.title}
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '8px' }}>{product.title}</h4>
                      <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#666' }}>
                        <span>Prix: <strong>{product.price.toFixed(2)}€</strong></span>
                        <span>Stock: <strong style={{ color: product.stock < 10 ? '#dc3545' : '#28a745' }}>
                          {product.stock}
                        </strong></span>
                        <span>Ventes: <strong>{product.sales}</strong></span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <button className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                        Modifier
                      </button>
                      <button className="btn btn-danger" style={{ fontSize: '12px', padding: '6px 12px' }}>
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div>
              <h3 style={{ marginBottom: '20px', color: '#1a365d' }}>Statistiques de vente</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                  <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Ventes ce mois</h4>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>
                    3,240€
                  </div>
                  <div style={{ fontSize: '14px', color: '#28a745' }}>
                    <i className="fas fa-arrow-up"></i> +12% vs mois dernier
                  </div>
                </div>

                <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                  <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Commandes ce mois</h4>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a365d' }}>
                    28
                  </div>
                  <div style={{ fontSize: '14px', color: '#28a745' }}>
                    <i className="fas fa-arrow-up"></i> +8% vs mois dernier
                  </div>
                </div>

                <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                  <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Panier moyen</h4>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#17a2b8' }}>
                    115€
                  </div>
                  <div style={{ fontSize: '14px', color: '#dc3545' }}>
                    <i className="fas fa-arrow-down"></i> -3% vs mois dernier
                  </div>
                </div>
              </div>

              <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                <h4 style={{ marginBottom: '15px', color: '#1a365d' }}>Produits les plus vendus</h4>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {myProducts.slice(0, 3).map((product, index) => (
                    <div key={product.id} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '10px',
                      background: index === 0 ? '#f8f9fa' : 'transparent'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ 
                          background: '#1a365d', 
                          color: 'white', 
                          borderRadius: '50%',
                          width: '24px',
                          height: '24px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {index + 1}
                        </span>
                        <span>{product.title}</span>
                      </div>
                      <span style={{ fontWeight: 'bold' }}>{product.sales} ventes</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard
