import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, TrendingUp, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'buyer' | 'seller' | 'admin' | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'buyer' | 'seller' | 'admin' | null;
    setIsLoggedIn(loggedIn);
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUserRole(null);
    navigate('/login');
  };

  return (
    <nav className="glass-nav section-nav">
      <div className="premium-container nav-content">
        <Link to="/" className="logo">
          <span className="logo-accent">Uni</span>Market
        </Link>
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search items, shops, or categories..." />
        </div>
        <div className="nav-links">
          <NavLink to="/shop" className={({isActive}) => isActive ? 'active' : ''}>Shops</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          
          <div className="nav-divider"></div>
          
          <Link to="/cart" className="icon-btn">
            <ShoppingCart size={22} />
            <span className="cart-badge">2</span>
          </Link>

          {!isLoggedIn ? (
            <>
              <Link to="/login" className="btn-login">
                <User size={20} />
                <span>Login</span>
              </Link>
              <Link to="/login" className="btn-sell">
                <TrendingUp size={20} />
                Start Trading
              </Link>
            </>
          ) : (
            <div className="user-nav-actions">
               {userRole === 'admin' && (
                 <Link to="/admin-panel" className="btn-admin-nav">
                    <ShieldCheck size={20} />
                    Admin
                 </Link>
               )}
               {userRole === 'seller' && (
                 <Link to="/seller-dashboard" className="btn-sell">
                    <LayoutDashboard size={20} />
                    Dashboard
                 </Link>
               )}
               <div className="user-profile-nav">
                  <div className="profile-trigger">
                    <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=36" alt="Profile" />
                    <div className="profile-dropdown glass-card">
                       <button onClick={handleLogout} className="logout-btn">
                          <LogOut size={16}/> Logout
                       </button>
                    </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .glass-nav { position: sticky; top: 0; z-index: 1000; background: rgba(255, 255, 255, 0.84); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-light); padding: 0.75rem 0; }
        .nav-content { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
        .logo { font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 1.8rem; color: var(--surface-dark); text-decoration: none; }
        .logo-accent { color: var(--primary); }
        .search-bar { flex: 1; max-width: 480px; display: flex; align-items: center; background: #f1f5f9; border-radius: 99px; padding: 0.6rem 1.4rem; gap: 0.75rem; transition: all 0.3s; }
        .search-bar:focus-within { background: white; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid var(--primary); }
        .search-bar input { border: none; background: transparent; width: 100%; outline: none; font-size: 0.95rem; }
        .nav-links { display: flex; align-items: center; gap: 1.5rem; }
        .nav-links a { text-decoration: none; color: var(--text-main); font-weight: 600; font-size: 0.95rem; transition: color 0.3s; }
        .nav-links a:hover, .nav-links a.active { color: var(--primary); }
        .icon-btn { position: relative; color: var(--text-main); }
        .cart-badge { position: absolute; top: -8px; right: -8px; background: var(--secondary); color: var(--surface-dark); font-size: 0.7rem; font-weight: 800; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; }
        .btn-sell { background: var(--surface-dark); color: white !important; padding: 0.65rem 1.4rem; border-radius: 99px; display: flex; align-items: center; gap: 0.6rem; font-weight: 700 !important; }
        .btn-admin-nav { background: #ef4444; color: white !important; padding: 0.65rem 1.4rem; border-radius: 99px; display: flex; align-items: center; gap: 0.6rem; font-weight: 700 !important; transition: all 0.3s; }
        .btn-admin-nav:hover { background: #dc2626; box-shadow: 0 4px 12px rgba(239,68,68,0.3); }
        .btn-login { display: flex; align-items: center; gap: 0.5rem; }
        .nav-divider { width: 1px; height: 24px; background: var(--border-light); margin: 0 0.5rem; }

        .user-nav-actions { display: flex; align-items: center; gap: 1rem; }
        .user-profile-nav { position: relative; }
        .profile-trigger { cursor: pointer; position: relative; }
        .profile-trigger img { width: 36px; height: 36px; border-radius: 12px; border: 2px solid var(--primary); }
        
        .profile-dropdown { position: absolute; top: 120%; right: 0; min-width: 160px; padding: 0.5rem; display: none; }
        .profile-trigger:hover .profile-dropdown { display: block; }
        .logout-btn { width: 100%; text-align: left; background: transparent; border: none; padding: 0.75rem 1rem; color: #ef4444; font-weight: 700; cursor: pointer; border-radius: 8px; display: flex; align-items: center; gap: 0.75rem; transition: background 0.3s; }
        .logout-btn:hover { background: #fef2f2; }
      `}</style>
    </nav>
  );
};

export default Navbar;
