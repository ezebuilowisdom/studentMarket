import React from 'react';
import Navbar from '../components/Navbar';
import { MOCK_SHOPS } from '../mockData';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight } from 'lucide-react';

const ShopList: React.FC = () => {
  return (
    <div className="shop-list-page">
      <Navbar />
      
      <header className="page-header premium-container animate-fade">
         <h1 className="section-title">All Student Shops</h1>
         <p>Discover vibrant student-run businesses across the campus.</p>
      </header>

      <section className="shops-filter-bar premium-container">
         <div className="filter-pills">
            <button className="pill active">All</button>
            <button className="pill">Electronics</button>
            <button className="pill">Fashion</button>
            <button className="pill">Education</button>
            <button className="pill">Services</button>
         </div>
         <div className="sort-box">
            <span>Sort by: </span>
            <select className="sort-select">
               <option>Top Rated</option>
               <option>Most Sales</option>
               <option>Recently Added</option>
            </select>
         </div>
      </section>

      <main className="shops-main premium-container">
         <div className="shops-grid">
            {MOCK_SHOPS.map(shop => (
              <div key={shop.id} className="shop-card-large glass-card animate-fade">
                 <div className="shop-card-header">
                    <img src={shop.logo} alt={shop.name} className="shop-logo-large" />
                    <div className="shop-info-large">
                       <h3>{shop.name}</h3>
                       <div className="shop-meta-line">
                          <span className="badge badge-featured">{shop.category}</span>
                          <span className="rating-box"><Star size={14} fill="#f59e0b" color="#f59e0b"/> {shop.rating}</span>
                       </div>
                    </div>
                 </div>
                 <p className="shop-description">{shop.description}</p>
                 <div className="shop-card-stats">
                    <div className="stat">
                       <strong>{shop.totalSales}</strong>
                       <span>Total Sales</span>
                    </div>
                    <div className="stat">
                       <strong><MapPin size={14}/></strong>
                       <span>Campus Hub</span>
                    </div>
                 </div>
                 <Link to={`/shop/${shop.id}`} className="btn-visit-full">
                    View Shop <ArrowRight size={18}/>
                 </Link>
              </div>
            ))}
         </div>
      </main>

      <footer className="footer section-nav">
         <div className="premium-container footer-content" style={{display: 'flex', justifyContent: 'center'}}>
            <p>&copy; 2026 UniMarket. Empowing student commerce.</p>
         </div>
      </footer>

      <style>{`
        .shop-list-page { background: #f8fafc; min-height: 100vh; }
        .page-header { padding: 4rem 0 2rem; }
        .page-header h1 { font-size: 3rem; margin-bottom: 1rem; }
        .page-header p { font-size: 1.2rem; color: var(--text-muted); }

        .shops-filter-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; gap: 2rem; flex-wrap: wrap; }
        .filter-pills { display: flex; gap: 1rem; flex-wrap: wrap; }
        .pill { background: white; border: 1px solid var(--border-light); padding: 0.6rem 1.4rem; border-radius: 99px; font-weight: 600; cursor: pointer; transition: all 0.3s; }
        .pill:hover, .pill.active { background: var(--primary); color: white; border-color: var(--primary); }
        .sort-select { padding: 0.6rem 1rem; border-radius: var(--round-sm); border: 1px solid var(--border-light); background: white; font-weight: 600; outline: none; }

        .shops-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2.5rem; margin-bottom: 6rem; }
        .shop-card-large { padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .shop-card-header { display: flex; align-items: center; gap: 1.5rem; }
        .shop-logo-large { width: 70px; height: 70px; border-radius: 16px; object-fit: cover; }
        .shop-info-large h3 { font-size: 1.4rem; }
        .shop-meta-line { display: flex; align-items: center; gap: 1rem; margin-top: 0.5rem; }
        .rating-box { display: flex; align-items: center; gap: 0.4rem; font-weight: 700; font-size: 0.9rem; color: #f59e0b; }
        .shop-description { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; }
        .shop-card-stats { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--border-light); border-bottom: 1px solid var(--border-light); padding: 1.5rem 0; gap: 1rem; }
        .stat { display: flex; flex-direction: column; gap: 0.2rem; }
        .stat strong { display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem; color: var(--surface-dark); }
        .stat span { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; font-weight: 600; }
        .btn-visit-full { display: flex; align-items: center; justify-content: center; gap: 1rem; background: var(--surface-dark); color: white; padding: 1rem; border-radius: 12px; text-decoration: none; font-weight: 600; transition: all 0.3s; }
        .btn-visit-full:hover { background: var(--primary); transform: scale(1.02); }

        @media (max-width: 640px) {
          .shops-grid { grid-template-columns: 1fr; }
          .shops-filter-bar { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </div>
  );
};

export default ShopList;
