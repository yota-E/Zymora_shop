import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  cart: [],
  wishlist: [],
  savedForLater: [],
  products: [],
  categories: [],
  orders: [],
  addresses: [],
  paymentMethods: [],
  searchQuery: '',
  filters: {},
  mobileMenuOpen: false,
  notifications: []
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      }
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }
    
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    
    case 'ADD_TO_WISHLIST':
      if (state.wishlist.find(item => item.id === action.payload.id)) {
        return state
      }
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload]
      }
    
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      }
    
    case 'ADD_TO_SAVED_FOR_LATER':
      return {
        ...state,
        savedForLater: [...state.savedForLater, action.payload]
      }
    
    case 'REMOVE_FROM_SAVED_FOR_LATER':
      return {
        ...state,
        savedForLater: state.savedForLater.filter(item => item.id !== action.payload)
      }
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload }
    
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload }
    
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload }
    
    case 'SET_FILTERS':
      return { ...state, filters: action.payload }
    
    case 'TOGGLE_MOBILE_MENU':
      return { ...state, mobileMenuOpen: !state.mobileMenuOpen }
    
    case 'CLOSE_MOBILE_MENU':
      return { ...state, mobileMenuOpen: false }
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      }
    
    case 'ADD_ADDRESS':
      return {
        ...state,
        addresses: [...state.addresses, action.payload]
      }
    
    case 'UPDATE_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.map(addr =>
          addr.id === action.payload.id ? action.payload : addr
        )
      }
    
    case 'DELETE_ADDRESS':
      return {
        ...state,
        addresses: state.addresses.filter(addr => addr.id !== action.payload)
      }
    
    case 'ADD_PAYMENT_METHOD':
      return {
        ...state,
        paymentMethods: [...state.paymentMethods, action.payload]
      }
    
    case 'DELETE_PAYMENT_METHOD':
      return {
        ...state,
        paymentMethods: state.paymentMethods.filter(pm => pm.id !== action.payload)
      }
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { ...action.payload, id: Date.now() }]
      }
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('zymora_cart')
    const savedWishlist = localStorage.getItem('zymora_wishlist')
    const savedUser = localStorage.getItem('zymora_user')
    
    if (savedCart) {
      const cart = JSON.parse(savedCart)
      cart.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }))
    }
    
    if (savedWishlist) {
      const wishlist = JSON.parse(savedWishlist)
      wishlist.forEach(item => dispatch({ type: 'ADD_TO_WISHLIST', payload: item }))
    }
    
    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) })
    }

    // Load mock data
    loadMockData()
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('zymora_cart', JSON.stringify(state.cart))
  }, [state.cart])

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('zymora_wishlist', JSON.stringify(state.wishlist))
  }, [state.wishlist])

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('zymora_user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('zymora_user')
    }
  }, [state.user])

  const loadMockData = () => {
    // Mock products data
    const mockProducts = [
      {
        id: 1,
        title: "iPhone 15 Pro Max 256GB",
        price: 1299.99,
        originalPrice: 1399.99,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        category: "Électronique",
        brand: "Apple",
        rating: 4.8,
        reviewCount: 2847,
        inStock: true,
        description: "Le dernier iPhone avec puce A17 Pro, appareil photo professionnel et écran Super Retina XDR.",
        features: ["Puce A17 Pro", "Appareil photo 48MP", "Écran 6.7 pouces", "5G"],
        seller: "Zymora Direct",
        shipping: "Livraison gratuite",
        weight: "221g",
        dimensions: "159.9 x 76.7 x 8.25 mm"
      },
      {
        id: 2,
        title: "MacBook Air M2 13 pouces",
        price: 1199.99,
        originalPrice: 1299.99,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
        category: "Informatique",
        brand: "Apple",
        rating: 4.9,
        reviewCount: 1523,
        inStock: true,
        description: "MacBook Air ultra-fin avec puce M2, parfait pour le travail et la créativité.",
        features: ["Puce M2", "13.6 pouces Liquid Retina", "18h d'autonomie", "8GB RAM"],
        seller: "TechStore Pro",
        shipping: "Livraison gratuite",
        weight: "1.24kg",
        dimensions: "30.41 x 21.5 x 1.13 cm"
      },
      {
        id: 3,
        title: "Samsung Galaxy S24 Ultra",
        price: 1199.99,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",
        category: "Électronique",
        brand: "Samsung",
        rating: 4.7,
        reviewCount: 3241,
        inStock: true,
        description: "Smartphone premium avec S Pen intégré et appareil photo 200MP.",
        features: ["Écran 6.8 pouces", "S Pen intégré", "Appareil photo 200MP", "5000mAh"],
        seller: "MobileWorld",
        shipping: "Livraison express 24h",
        weight: "232g",
        dimensions: "162.3 x 79 x 8.6 mm"
      },
      {
        id: 4,
        title: "Sony WH-1000XM5 Casque",
        price: 349.99,
        originalPrice: 399.99,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
        category: "Audio",
        brand: "Sony",
        rating: 4.6,
        reviewCount: 892,
        inStock: true,
        description: "Casque sans fil avec réduction de bruit active de pointe.",
        features: ["Réduction de bruit", "30h d'autonomie", "Bluetooth 5.2", "Charge rapide"],
        seller: "AudioPro",
        shipping: "Livraison gratuite",
        weight: "250g",
        dimensions: "27 x 19 x 8 cm"
      },
      {
        id: 5,
        title: "Nike Air Max 270",
        price: 129.99,
        originalPrice: 149.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "Mode",
        brand: "Nike",
        rating: 4.4,
        reviewCount: 1647,
        inStock: true,
        description: "Baskets lifestyle avec amorti Air Max visible au talon.",
        features: ["Amorti Air Max", "Mesh respirant", "Semelle en mousse", "Design moderne"],
        seller: "SportZone",
        shipping: "Livraison standard",
        weight: "380g",
        dimensions: "Tailles 36-46"
      }
    ]

    // Mock categories
    const mockCategories = [
      { id: 1, name: "Électronique", icon: "fas fa-mobile-alt", count: 1247 },
      { id: 2, name: "Informatique", icon: "fas fa-laptop", count: 892 },
      { id: 3, name: "Mode", icon: "fas fa-tshirt", count: 2341 },
      { id: 4, name: "Maison", icon: "fas fa-home", count: 1567 },
      { id: 5, name: "Sport", icon: "fas fa-dumbbell", count: 743 },
      { id: 6, name: "Beauté", icon: "fas fa-heart", count: 934 },
      { id: 7, name: "Auto", icon: "fas fa-car", count: 456 },
      { id: 8, name: "Jardin", icon: "fas fa-leaf", count: 623 }
    ]

    dispatch({ type: 'SET_PRODUCTS', payload: mockProducts })
    dispatch({ type: 'SET_CATEGORIES', payload: mockCategories })
  }

  const addNotification = (message, type = 'info') => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: { message, type } })
    setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: Date.now() })
    }, 5000)
  }

  const value = {
    state,
    dispatch,
    addNotification
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
