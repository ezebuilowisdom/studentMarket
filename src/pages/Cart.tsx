import React from 'react';
import Navbar from '../components/Navbar';
import { Trash2, Smartphone, CreditCard, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { MOCK_PRODUCTS } from '../mockData';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const cartItems = MOCK_PRODUCTS.slice(0, 2).map(p => ({ ...p, quantity: 1 }));
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const delivery = 5.00;
  const total = subtotal + delivery;

  return (
    <div className="cart-page">
      <Navbar />
      
      <header className="page-header premium-container animate-fade">
         <h1 className="section-title">Your Cart</h1>
         <p>Review and finalize your student marketplace acquisitions.</p>
      </header>

      <main className="cart-main premium-container">
         <div className="cart-grid">
            <div className="cart-items-section glass-card animate-fade">
               <div className="cart-header-grid">
                  <span>Product</span>
                  <span>Price</span>
                  <span>Quantity</span>
                  <span>Subtotal</span>
                  <span></span>
               </div>
               <div className="cart-list">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                       <div className="item-info-cart">
                          <img src={item.image} alt={item.name} />
                          <div>
                             <h3>{item.name}</h3>
                             <p>Sold by <Link to={`/shop/${item.shopId}`}>{item.shopName}</Link></p>
                          </div>
                       </div>
                       <div className="item-price-cart">${item.price}</div>
                       <div className="item-qty-cart">
                          <div className="qty-control">
                             <button><Minus size={14}/></button>
                             <span>{item.quantity}</span>
                             <button><Plus size={14}/></button>
                          </div>
                       </div>
                       <div className="item-total-cart">${(item.price * item.quantity).toFixed(2)}</div>
                       <div className="item-remove">
                          <button className="icon-btn-sm text-red"><Trash2 size={18}/></button>
                       </div>
                    </div>
                  ))}
               </div>
               <Link to="/" className="btn-continue">
                  <ShoppingBag size={18}/> Continue Shopping
               </Link>
            </div>

            <div className="cart-summary-section glass-card animate-fade" style={{animationDelay: '0.2s'}}>
               <h2>Order Summary</h2>
               <div className="summary-list">
                  <div className="summary-row">
                     <span>Subtotal</span>
                     <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <div className="summary-row">
                     <span>Campus Delivery</span>
                     <strong>${delivery.toFixed(2)}</strong>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row total-row">
                     <span>Total Amount</span>
                     <strong>${total.toFixed(2)}</strong>
                  </div>
               </div>

               <div className="payment-methods-cart">
                  <h4>Preferred Payment</h4>
                  <div className="p-option active">
                     <Smartphone size={20} color="#6366f1"/>
                     <span>Mobile Money (MTN/Telecel)</span>
                  </div>
                  <div className="p-option">
                     <CreditCard size={20} color="#64748b"/>
                     <span>Bank Card / Cash</span>
                  </div>
               </div>

               <button className="btn-primary btn-checkout">
                  Complete Checkout <ArrowRight size={18}/>
               </button>
               <p className="secure-text">🔒 256-bit SSL Secure Payment Hub</p>
            </div>
         </div>
      </main>

      <style>{`
        .cart-page { background: #f8fafc; min-height: 100vh; }
        .page-header { padding: 4rem 0 2rem; }
        
        .cart-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2.5rem; margin-bottom: 6rem; align-items: flex-start; }
        .cart-items-section { padding: 2rem; }
        .cart-header-grid { display: grid; grid-template-columns: 2.5fr 1fr 1.2fr 1fr 0.5fr; gap: 1rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border-light); font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); }
        .cart-list { margin: 2rem 0; display: flex; flex-direction: column; gap: 2rem; }
        .cart-item { display: grid; grid-template-columns: 2.5fr 1fr 1.2fr 1fr 0.5fr; gap: 1rem; align-items: center; }
        .item-info-cart { display: flex; align-items: center; gap: 1.5rem; }
        .item-info-cart img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; }
        .item-info-cart h3 { font-size: 1.1rem; margin-bottom: 0.2rem; }
        .item-info-cart p { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
        .item-info-cart p a { color: var(--primary); text-decoration: none; font-weight: 600; }
        .item-price-cart, .item-total-cart { font-weight: 800; font-family: 'Outfit'; font-size: 1.15rem; }
        .qty-control { display: flex; align-items: center; gap: 1rem; background: #f1f5f9; padding: 0.5rem 0.75rem; border-radius: 10px; width: max-content; }
        .qty-control button { border: none; background: transparent; cursor: pointer; color: var(--text-muted); }
        .qty-control span { font-weight: 800; font-size: 1rem; min-width: 20px; text-align: center; }
        .btn-continue { text-decoration: none; display: flex; align-items: center; gap: 0.75rem; color: var(--text-muted); font-weight: 600; transition: color 0.3s; margin-top: 2rem; }
        .btn-continue:hover { color: var(--primary); }

        .cart-summary-section { padding: 2.5rem; position: sticky; top: 100px; }
        .cart-summary-section h2 { margin-bottom: 2rem; font-size: 1.8rem; }
        .summary-list { display: flex; flex-direction: column; gap: 1.25rem; }
        .summary-row { display: flex; justify-content: space-between; align-items: center; }
        .summary-row span { color: var(--text-muted); font-weight: 500; }
        .summary-row strong { font-size: 1.2rem; font-family: 'Outfit'; }
        .summary-divider { height: 1px; background: var(--border-light); margin: 1rem 0; }
        .total-row span { font-size: 1.1rem; color: var(--text-main); font-weight: 700; }
        .total-row strong { font-size: 2rem; color: var(--primary); }
        
        .payment-methods-cart { border-top: 1px solid var(--border-light); margin-top: 2rem; padding-top: 2rem; }
        .payment-methods-cart h4 { margin-bottom: 1.5rem; font-family: 'Outfit'; }
        .p-option { display: flex; align-items: center; gap: 1rem; border: 1px solid var(--border-light); padding: 1rem; border-radius: 12px; margin-bottom: 1rem; cursor: pointer; transition: all 0.3s; }
        .p-option.active { border-color: var(--primary); background: #f5f3ff; }
        .p-option span { font-weight: 600; font-size: 0.9rem; }
        .btn-checkout { width: 100%; padding: 1.25rem; font-size: 1.1rem; margin-top: 1.5rem; justify-content: center; }
        .secure-text { text-align: center; color: var(--text-muted); font-size: 0.75rem; margin-top: 1.5rem; font-weight: 600; }

        @media (max-width: 1024px) {
          .cart-grid { grid-template-columns: 1fr; }
          .cart-header-grid { display: none; }
          .cart-item { grid-template-columns: 1fr; gap: 1.5rem; text-align: center; }
          .item-info-cart { flex-direction: column; }
          .qty-control { margin: 0 auto; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
