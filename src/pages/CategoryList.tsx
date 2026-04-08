import React from 'react';
import Navbar from '../components/Navbar';
import { Smartphone, ShoppingBag, GraduationCap, Home, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryList: React.FC = () => {
  const categories = [
    { name: 'Electronics', count: 120, icon: <Smartphone />, color: '#6366f1' },
    { name: 'Fashion', count: 85, icon: <ShoppingBag />, color: '#ec4899' },
    { name: 'Education', count: 45, icon: <GraduationCap />, color: '#f59e0b' },
    { name: 'Dorm Needs', count: 65, icon: <Home />, color: '#10b981' },
    { name: 'Services', count: 30, icon: <Lightbulb />, color: '#8b5cf6' },
  ];

  return (
    <div className="category-list-page">
      <Navbar />
      
      <header className="page-header premium-container animate-fade">
         <h1 className="section-title">Explore by Categories</h1>
         <p>Find what you need by browsing our student commerce categories.</p>
      </header>

      <main className="categories-main premium-container">
         <div className="cat-grid">
            {categories.map((cat, i) => (
              <div key={i} className="cat-card-large glass-card animate-fade" style={{animationDelay: `${i * 0.1}s`}}>
                 <div className="cat-icon-large" style={{background: `${cat.color}15`, color: cat.color}}>{cat.icon}</div>
                 <div className="cat-info-large">
                    <h3>{cat.name}</h3>
                    <p>{cat.count} listings available</p>
                 </div>
                 <Link to={`/categories/${cat.name.toLowerCase()}`} className="cat-link">
                    Explore <ArrowRight size={18}/>
                 </Link>
              </div>
            ))}
         </div>
      </main>

      <style>{`
        .category-list-page { background: #f8fafc; min-height: 100vh; }
        .page-header { padding: 4rem 0 3rem; text-align: center; }
        .page-header h1 { font-size: 3.5rem; margin-bottom: 1rem; }
        
        .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2.5rem; margin-bottom: 6rem; }
        .cat-card-large { padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2rem; }
        .cat-icon-large { width: 80px; height: 80px; border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 2rem; }
        .cat-icon-large svg { width: 40px; height: 40px; }
        .cat-info-large h3 { font-size: 1.6rem; margin-bottom: 0.5rem; font-family: 'Outfit'; }
        .cat-info-large p { color: var(--text-muted); font-weight: 500; font-size: 0.95rem; }
        .cat-link { text-decoration: none; color: var(--primary); font-weight: 700; display: flex; align-items: center; gap: 0.5rem; transition: all 0.3s; margin-top: 1rem; }
        .cat-link:hover { gap: 1rem; color: var(--primary-hover); }

        @media (max-width: 640px) {
          .cat-grid { grid-template-columns: 1fr; }
          .page-header h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
};

export default CategoryList;
