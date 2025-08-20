import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Footer from './components/Footer'
import MobileMenu from './components/MobileMenu'

// Pages
import Home from './pages/Home'
import Search from './pages/Search'
import Product from './pages/Product'
import Categories from './pages/Categories'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Account from './pages/Account'
import Payment from './pages/Payment'
import OrderConfirmation from './pages/OrderConfirmation'
import OrderTracking from './pages/OrderTracking'
import OrderHistory from './pages/OrderHistory'
import Addresses from './pages/Addresses'
import Preferences from './pages/Preferences'
import Returns from './pages/Returns'
import Reviews from './pages/Reviews'
import Help from './pages/Help'
import CustomerService from './pages/CustomerService'
import About from './pages/About'
import Contact from './pages/Contact'
import Terms from './pages/Terms'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Cookies from './pages/Cookies'
import Deals from './pages/Deals'
import Wishlist from './pages/Wishlist'
import PaymentMethods from './pages/PaymentMethods'
import Affiliates from './pages/Affiliates'
import SellerCenter from './pages/SellerCenter'
import AddProduct from './pages/AddProduct'
import SellerDashboard from './pages/SellerDashboard'
import FlashDeals from './pages/FlashDeals'
import SavedForLater from './pages/SavedForLater'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <MobileMenu />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/account" element={<Account />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/order-tracking/:id" element={<OrderTracking />} />
              <Route path="/order-history" element={<OrderHistory />} />
              <Route path="/account/addresses" element={<Addresses />} />
              <Route path="/account/preferences" element={<Preferences />} />
              <Route path="/returns" element={<Returns />} />
              <Route path="/product/:id/reviews" element={<Reviews />} />
              <Route path="/help" element={<Help />} />
              <Route path="/customer-service" element={<CustomerService />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/account/payment-methods" element={<PaymentMethods />} />
              <Route path="/affiliates" element={<Affiliates />} />
              <Route path="/seller-center" element={<SellerCenter />} />
              <Route path="/seller/add-product" element={<AddProduct />} />
              <Route path="/seller/dashboard" element={<SellerDashboard />} />
              <Route path="/flash-deals" element={<FlashDeals />} />
              <Route path="/saved-for-later" element={<SavedForLater />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  )
}

export default App
