import React from 'react';
import Navbar from '../components/Navbar';
import { ShoppingCart, Star, Smartphone, ShieldCheck, MapPin, ArrowLeft, Heart, Share2, Plus, Minus } from 'lucide-react';
import { MOCK_PRODUCTS } from '../mockData';
import { Link, useParams } from 'react-router-dom';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];

  return (
    <div className="product-details-page">
      <Navbar />
      
      <main className="product-main premium-container animate-fade">
         <div className="product-layout">
            <div className="product-image-gallery">
               <div className="gallery-main glass-card">
                  <img src={product.image} alt={product.name} />
                  <div className="gallery-float">
                     <button className="icon-btn-db"><Heart size={20}/></button>
                     <button className="icon-btn-db"><Share2 size={20}/></button>
                  </div>
               </div>
               <div className="gallery-extra">
                  {[1,2,3].map(i => <img key={i} src={product.image} className="glass-card" />)}
               </div>
            </div>

            <div className="product-info-section">
               <div className="p-header">
                  <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to Shop</Link>
                  <span className="badge badge-new">{product.category}</span>
                  <h1>{product.name}</h1>
                  <div className="p-meta">
                     <div className="rating-row"><Star size={18} fill="#f59e0b" color="#f59e0b"/> <strong>4.8</strong> <span>(12 Student Reviews)</span></div>
                     <span className="divider"></span>
                     <span className="stock-info">Instock: {product.stock} Units</span>
                  </div>
               </div>

               <div className="p-price-row">
                  <span className="price-tag">${product.price}</span>
                  <span className="momo-badge"><Smartphone size={16}/> Momo Ready</span>
               </div>

               <p className="p-description">{product.description}</p>

               <div className="p-variants">
                  <div className="variant-row">
                     <h4>Variant</h4>
                     <div className="variant-options">
                        <button className="v-pill active">Standard</button>
                        <button className="v-pill">Premium</button>
                     </div>
                  </div>
               </div>

               <div className="p-actions">
                  <div className="qty-control-large">
                     <button><Minus size={18}/></button>
                     <span>1</span>
                     <button><Plus size={18}/></button>
                  </div>
                  <button className="btn-primary btn-add-cart-detail">
                     Add to Cart <ShoppingCart size={20}/>
                  </button>
               </div>

               <div className="seller-card glass-card">
                  <div className="s-info">
                     <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=100" alt="Shop" />
                     <div>
                        <strong>{product.shopName}</strong>
                        <p><MapPin size={14}/> Student Hub • Campus Office 04</p>
                     </div>
                  </div>
                  <Link to={`/shop/${product.shopId}`} className="btn-visit">Contact Shop</Link>
               </div>

               <div className="trust-badges">
                  <div className="trust-item"><ShieldCheck size={24} color="#10b981"/> <span>Secure Escrow Payment</span></div>
                  <div className="trust-item"><Smartphone size={24} color="#6366f1"/> <span>Instant Momo Support</span></div>
               </div>
            </div>
         </div>
      </main>

      <style>{`
        .product-details-page { background: #f8fafc; min-height: 100vh; }
        .product-main { padding: 4rem 0 6rem; }
        .product-layout { display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: start; }
        .product-image-gallery { display: flex; flex-direction: column; gap: 1.5rem; }
        .gallery-main { width: 100%; height: 500px; border-radius: var(--round); overflow: hidden; position: relative; }
        .gallery-main img { width: 100%; height: 100%; object-fit: cover; }
        .gallery-float { position: absolute; top: 20px; right: 20px; display: flex; flex-direction: column; gap: 0.75rem; }
        .gallery-extra { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .gallery-extra img { width: 100%; height: 120px; border-radius: 12px; object-fit: cover; cursor: pointer; transition: all 0.3s; opacity: 0.7; }
        .gallery-extra img:hover { opacity: 1; transform: translateY(-4px); }

        .product-info-section { display: flex; flex-direction: column; gap: 2rem; }
        .back-link { text-decoration: none; display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-weight: 600; font-size: 0.9rem; margin-bottom: 1.25rem; }
        .product-info-section h1 { font-size: 3rem; margin-top: 1rem; line-height: 1.1; font-family: 'Outfit'; }
        .p-meta { display: flex; align-items: center; gap: 1.5rem; margin-top: 1rem; flex-wrap: wrap; }
        .rating-row { display: flex; align-items: center; gap: 0.5rem; font-size: 0.95rem; }
        .divider { width: 1px; height: 18px; background: var(--border-light); }
        .stock-info { font-weight: 700; color: #10b981; font-size: 0.9rem; border: 1px solid #d1fae5; background: #ecfdf5; padding: 0.2rem 1rem; border-radius: 99px; }

        .p-price-row { display: flex; align-items: center; gap: 2rem; }
        .price-tag { font-size: 3rem; font-weight: 800; font-family: 'Outfit'; color: var(--surface-dark); }
        .momo-badge { background: #fef3c7; color: #92400e; padding: 0.5rem 1rem; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; }
        .p-description { color: var(--text-muted); line-height: 1.7; font-size: 1.1rem; }

        .variant-row h4 { margin-bottom: 1rem; font-size: 1rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }
        .variant-options { display: flex; gap: 1rem; }
        .v-pill { padding: 0.75rem 1.75rem; border-radius: 12px; border: 1px solid var(--border-light); background: white; cursor: pointer; font-weight: 700; transition: all 0.3s; }
        .v-pill.active, .v-pill:hover { background: var(--primary); color: white; border-color: var(--primary); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2); }

        .p-actions { display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin-top: 1rem; }
        .qty-control-large { display: flex; align-items: center; justify-content: space-between; background: white; border: 1px solid var(--border-light); padding: 1rem 1.5rem; border-radius: 16px; min-width: 140px; }
        .qty-control-large button { border: none; background: transparent; cursor: pointer; color: var(--text-muted); }
        .qty-control-large span { font-weight: 800; font-family: 'Outfit'; font-size: 1.25rem; }
        .btn-add-cart-detail { flex: 1; padding: 1.25rem; border-radius: 16px; font-size: 1.1rem; justify-content: center; }

        .seller-card { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 2rem; background: white; margin: 2rem 0; }
        .s-info { display: flex; align-items: center; gap: 1.5rem; }
        .s-info img { width: 50px; height: 50px; border-radius: 50%; }
        .s-info strong { font-size: 1.15rem; }
        .s-info p { display: flex; align-items: center; gap: 0.4rem; font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem; }
        
        .trust-badges { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .trust-item { display: flex; flex-direction: column; gap: 0.75rem; background: white; padding: 1.5rem; border-radius: 16px; border: 1px dashed var(--border-light); }
        .trust-item span { font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }

        @media (max-width: 1024px) {
          .product-layout { grid-template-columns: 1fr; }
          .gallery-main { height: 400px; }
          .p-actions { grid-template-columns: 1fr; }
          .product-info-section h1 { font-size: 2.5rem; }
          .seller-card { flex-direction: column; gap: 1.5rem; text-align: center; }
          .s-info { flex-direction: column; gap: 1rem; }
          .trust-badges { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default ProductDetails;
