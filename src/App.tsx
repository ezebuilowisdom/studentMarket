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
import Signup from './pages/Signup';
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
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
