import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SellerDashboard from './pages/SellerDashboard';
import ShopList from './pages/ShopList';
import CategoryList from './pages/CategoryList';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seller-dashboard" element={<SellerDashboard />} />
          <Route path="/admin-panel" element={<AdminDashboard />} />
          <Route path="/admin-link" element={<AdminLogin />} /> {/* Special hidden admin link */}
          <Route path="/shop" element={<ShopList />} />
          <Route path="/shop/:id" element={<ProductDetails />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/categories/:category" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignupPlaceholder />} />
        </Routes>
      </div>
    </Router>
  );
};

const SignupPlaceholder = () => (
  <div className="signup-placeholder premium-container animate-fade" style={{padding: '10rem 0', textAlign: 'center'}}>
    <div className="glass-card" style={{padding: '5rem', maxWidth: '520px', margin: '0 auto', background: 'white'}}>
      <h2 style={{fontSize: '3.2rem', marginBottom: '1.5rem', fontFamily: 'Outfit'}}>Be Part of UniMarket</h2>
      <p style={{color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 600, fontSize: '1.2rem'}}>The first student marketplace in the region. Safe, Fast, and Secure.</p>
      <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
         <input type="text" placeholder="Full Student Name" style={{padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-light)', outline: 'none', background: '#f8fafc'}} />
         <input type="email" placeholder="Student Email (@your-uni.edu)" style={{padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-light)', outline: 'none', background: '#f8fafc'}} />
         <input type="password" placeholder="Create Secure Password" style={{padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-light)', outline: 'none', background: '#f8fafc'}} />
         <button className="btn-primary" style={{justifyContent: 'center', padding: '1.25rem', borderRadius: '16px', fontSize: '1.2rem', fontWeight: 800, background: 'var(--surface-dark)' }}>Start Trading</button>
      </div>
    </div>
  </div>
);

export default App;
