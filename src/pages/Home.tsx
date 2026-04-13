import React from 'react';
import Navbar from '../components/Navbar';
import { MOCK_PRODUCTS, MOCK_SHOPS } from '../mockData';
import { ArrowRight, Star, TrendingUp, Clock, Store } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const featured = MOCK_PRODUCTS.filter(p => p.isFeatured);
  const recent = MOCK_PRODUCTS;
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="premium-container hero-content animate-fade">
          <div className="hero-text">
            <span className="badge badge-featured">#1 Student Marketplace</span>
            <h1>The Ultimate Hub for <span className="text-gradient">Student Commerce</span></h1>
            <p>Buy, sell, and trade within your campus community with ease. From gadgets and fashion to study gear and dorm essentials.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => navigate('/shop')}>Start Trading <ArrowRight size={18}/></button>
              <button className="btn-secondary" onClick={() => navigate('/categories')}>Browse Categories</button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <strong>5k+</strong> <span>Students</span>
              </div>
              <div className="stat-item">
                <strong>200+</strong> <span>Active Shops</span>
              </div>
              <div className="stat-item">
                <strong>10k+</strong> <span>Total Sales</span>
              </div>
            </div>
          </div>
          <div className="hero-viz">
             <div className="viz-circle"></div>
             <div className="hero-img-card glass-card">
               <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" alt="Students in campus" />
               <div className="viz-floating viz-shop glass-card">
                  <Star fill="#f59e0b" color="#f59e0b" size={16}/>
                  <div>
                    <strong>4.9 Rating</strong>
                    <span>Best Seller: Study Hub</span>
                  </div>
               </div>
               <div className="viz-floating viz-payment glass-card">
                  <div className="momo-icon">M</div>
                  <div>
                    <strong>Fast Payments</strong>
                    <span>via Mobile Money</span>
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-grid premium-container">
        <div className="cat-card animate-fade">
          <span className="cat-icon">💻</span>
          <h3>Electronics</h3>
        </div>
        <div className="cat-card animate-fade" style={{animationDelay: '0.1s'}}>
          <span className="cat-icon">👕</span>
          <h3>Fashion</h3>
        </div>
        <div className="cat-card animate-fade" style={{animationDelay: '0.2s'}}>
          <span className="cat-icon">📚</span>
          <h3>Education</h3>
        </div>
        <div className="cat-card animate-fade" style={{animationDelay: '0.3s'}}>
          <span className="cat-icon">🏠</span>
          <h3>Dorm Needs</h3>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section premium-container">
        <div className="section-header">
           <h2 className="section-title">Featured Picks <TrendingUp size={24} color="#f59e0b"/></h2>
           <Link to="/shop" className="view-all">View all <ArrowRight size={16}/></Link>
        </div>
        <div className="product-grid">
          {featured.map(product => (
            <div key={product.id} className="product-card glass-card">
              <Link to={`/product/${product.id}`} className="product-img">
                <img src={product.image} alt={product.name} />
                <span className="badge badge-featured">Featured</span>
              </Link>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="shop-ref">by <Link to={`/shop/${product.shopId}`}>{product.shopName}</Link></p>
                <div className="product-footer">
                  <span className="price">${product.price}</span>
                  <button className="btn-add-mini">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Uploaded */}
      <section className="recent-section premium-container">
        <div className="section-header">
           <h2 className="section-title">Recently Uploaded <Clock size={24} color="#6366f1"/></h2>
        </div>
        <div className="product-grid">
          {recent.map(product => (
            <div key={product.id} className="product-card glass-card">
              <Link to={`/product/${product.id}`} className="product-img">
                <img src={product.image} alt={product.name} />
              </Link>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="shop-ref">by {product.shopName}</p>
                <div className="product-footer">
                  <span className="price">${product.price}</span>
                  <button className="btn-add-mini">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Shops */}
      <section className="shops-section premium-container">
        <div className="section-header">
           <h2 className="section-title">Trusted Student Shops <Store size={24} color="#10b981"/></h2>
        </div>
        <div className="shops-grid">
          {MOCK_SHOPS.map(shop => (
            <div key={shop.id} className="shop-card glass-card">
               <div className="shop-banner" style={{background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5))'}}></div>
               <img src={shop.logo} alt={shop.name} className="shop-logo" />
               <div className="shop-content">
                  <h3>{shop.name}</h3>
                  <p>{shop.category}</p>
                  <div className="shop-stats">
                    <span><Star size={14} fill="#f59e0b" color="#f59e0b"/> {shop.rating}</span>
                    <span>{shop.totalSales} Sales</span>
                  </div>
                  <Link to={`/shop/${shop.id}`} className="btn-visit">Visit Shop</Link>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section premium-container animate-fade">
         <div className="cta-card glass-card">
            <div className="cta-content">
               <h2>Ready to Start Trading?</h2>
               <p>Join the largest student community marketplace and turn your unused items into cash today.</p>
               <div className="cta-actions">
                  <Link to="/signup" className="btn-primary">Create Your Shop</Link>
                  <Link to="/shop" className="btn-secondary">Start Buying</Link>
               </div>
            </div>
            <div className="cta-visual">
               <div className="cta-blob"></div>
               <TrendingUp size={120} color="rgba(255,255,255,0.1)"/>
            </div>
         </div>
      </section>

      <footer className="footer section-nav">
         <div className="premium-container footer-content">
            <div className="footer-brand">
              <span className="logo">Uni<span className="logo-accent">Market</span></span>
              <p>Empowering students to build their own economy. Safe, fast, and community-driven.</p>
            </div>
            <div className="footer-links">
              <h4>Platform</h4>
              <Link to="/about">About Us</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/privacy">Privacy Policy</Link>
            </div>
            <div className="footer-links">
              <h4>Support</h4>
              <Link to="/contact">Contact Us</Link>
              <Link to="/faq">FAQs</Link>
            </div>
         </div>
      </footer>

      <style>{`
        .home-page { overflow-x: hidden; }
        .hero { padding: 4rem 0 6rem; background: linear-gradient(180deg, #fff, #f8faff); }
        .hero-content { display: flex; align-items: center; justify-content: space-between; gap: 4rem; }
        .hero-text { flex: 1; }
        .hero-text h1 { font-size: 4rem; line-height: 1.1; margin: 1.5rem 0; letter-spacing: -2px; }
        .hero-text p { font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2.5rem; max-width: 550px; }
        .text-gradient { background: linear-gradient(90deg, var(--primary), #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-actions { display: flex; gap: 1rem; margin-bottom: 3rem; }
        .btn-secondary { background: white; border: 1px solid var(--border-light); padding: 0.8rem 1.6rem; border-radius: var(--round-sm); font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
        .btn-secondary:hover { background: #f8fafc; transform: translateY(-2px); }
        .hero-stats { display: flex; gap: 3rem; border-top: 1px solid var(--border-light); padding-top: 2rem; }
        .stat-item { display: flex; flex-direction: column; }
        .stat-item strong { font-size: 1.8rem; font-family: 'Outfit'; color: var(--surface-dark); }
        .stat-item span { color: var(--text-muted); font-size: 0.9rem; }
        
        .hero-viz { position: relative; flex: 1; display: flex; justify-content: flex-end; }
        .viz-circle { position: absolute; top: -50px; right: -50px; width: 400px; height: 400px; background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(255,255,255,0) 70%); z-index: 0; }
        .hero-img-card { width: 100%; max-width: 500px; position: relative; z-index: 1; overflow: visible !important; }
        .hero-img-card img { width: 100%; height: 450px; object-fit: cover; border-radius: inherit; }
        
        .viz-floating { position: absolute; padding: 1rem 1.5rem; display: flex; align-items: center; gap: 1rem; z-index: 2; width: max-content; }
        .viz-shop { top: 40px; left: -60px; }
        .viz-payment { bottom: 40px; right: -40px; }
        .viz-floating strong { display: block; font-size: 0.95rem; }
        .viz-floating span { font-size: 0.8rem; color: var(--text-muted); }
        .momo-icon { background: var(--secondary); color: white; width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 900; }

        .categories-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; margin-top: -3rem; position: relative; z-index: 10; padding-bottom: 6rem; }
        .cat-card { background: white; padding: 2rem; border-radius: var(--round); box-shadow: var(--shadow-premium); display: flex; flex-direction: column; align-items: center; gap: 1rem; cursor: pointer; transition: all 0.3s ease; }
        .cat-card:hover { transform: translateY(-8px); border-bottom: 4px solid var(--primary); }
        .cat-icon { font-size: 2.5rem; }
        .cat-card h3 { font-size: 1.1rem; }

        .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 1.5rem; }
        .view-all { text-decoration: none; color: var(--primary); font-weight: 600; display: flex; align-items: center; gap: 0.5rem; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 2rem; margin-bottom: 4rem; }
        .product-card { padding: 0.75rem; overflow: hidden; }
        .product-img { height: 220px; border-radius: var(--round-sm); overflow: hidden; position: relative; }
        .product-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .product-card:hover .product-img img { transform: scale(1.1); }
        .product-img .badge { position: absolute; top: 12px; right: 12px; z-index: 2; }
        .product-info { padding: 1.25rem 0.5rem; }
        .product-info h3 { margin-bottom: 0.4rem; font-size: 1.15rem; }
        .shop-ref { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem; }
        .shop-ref a { color: var(--primary); font-weight: 600; text-decoration: none; }
        .product-footer { display: flex; justify-content: space-between; align-items: center; }
        .price { font-size: 1.5rem; font-weight: 800; color: var(--surface-dark); font-family: 'Outfit'; }
        .btn-add-mini { background: var(--surface-dark); color: white; width: 40px; height: 40px; border-radius: 50%; border: none; font-size: 1.5rem; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s ease; }
        .btn-add-mini:hover { background: var(--primary); transform: rotate(90deg); }

        .shops-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; margin-bottom: 6rem; }
        .shop-card { padding: 0; overflow: hidden; text-align: center; }
        .shop-banner { height: 100px; width: 100%; }
        .shop-logo { width: 80px; height: 80px; border-radius: 50%; border: 4px solid white; object-fit: cover; margin-top: -40px; position: relative; }
        .shop-content { padding: 1.5rem; }
        .shop-stats { display: flex; justify-content: center; gap: 1.5rem; margin: 1rem 0 1.5rem; font-size: 0.9rem; color: var(--text-muted); font-weight: 600; }
        .btn-visit { display: block; padding: 0.8rem; border-radius: var(--round-sm); background: #f1f5f9; text-decoration: none; color: var(--text-main); font-weight: 600; transition: all 0.3s ease; }
        .btn-visit:hover { background: var(--primary); color: white; }

        .footer { background: white; border-top: 1px solid var(--border-light); padding: 4rem 0 2rem; margin-top: 4rem; }
        .footer-content { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 4rem; }
        .footer-brand p { margin-top: 1rem; color: var(--text-muted); max-width: 300px; }
        .footer-links { display: flex; flex-direction: column; gap: 1rem; }
        .footer-links h4 { margin-bottom: 0.5rem; font-family: 'Outfit'; }
        .footer-links a { text-decoration: none; color: var(--text-muted); transition: color 0.3s ease; }
        .footer-links a:hover { color: var(--primary); }

        .cta-section { margin: 6rem auto 8rem; }
        .cta-card { background: var(--surface-dark) !important; color: white; padding: 5rem; display: flex; align-items: center; justify-content: space-between; overflow: hidden; position: relative; border: none !important; border-radius: 24px !important; }
        .cta-content { flex: 1; position: relative; z-index: 2; }
        .cta-content h2 { font-size: 3.2rem; margin-bottom: 1.5rem; color: white !important; line-height: 1.1; font-family: 'Outfit'; }
        .cta-content p { font-size: 1.25rem; color: #94a3b8; margin-bottom: 2.5rem; max-width: 500px; }
        .cta-actions { display: flex; gap: 1.5rem; }
        .cta-visual { flex: 0.5; display: flex; justify-content: flex-end; position: relative; min-height: 200px; }
        .cta-blob { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 300px; height: 300px; background: var(--primary); filter: blur(100px); opacity: 0.3; z-index: 1; }
        .cta-visual svg { position: relative; z-index: 2; }

        @media (max-width: 1024px) {
          .hero-content { flex-direction: column; text-align: center; }
          .hero-actions { justify-content: center; }
          .hero-stats { justify-content: center; }
          .hero-viz { justify-content: center; margin-top: 4rem; width: 100%; }
          .cta-card { flex-direction: column; text-align: center; padding: 4rem 2rem; }
          .cta-content h2 { font-size: 2.5rem; }
          .cta-actions { justify-content: center; flex-direction: column; width: 100%; }
          .cta-actions .btn-primary, .cta-actions .btn-secondary { width: 100%; justify-content: center; }
          .cta-visual { display: none; }
          .footer-content { grid-template-columns: 1fr; text-align: center; }
          .footer-brand p { margin: 1rem auto; }
          .categories-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  );
};

export default Home;
