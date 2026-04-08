import React, { useState } from 'react';
import { 
  Plus, Package, ShoppingBag, LayoutDashboard, Settings, 
  Search, Bell, LogOut, Trash2, Edit2, TrendingUp, 
  CreditCard, Smartphone, CheckCircle, RefreshCcw, Terminal, Store, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../mockData';

const SellerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'pos'>('overview');
  const navigate = useNavigate();

  // Simple POS state
  const [posAmount, setPosAmount] = useState('');
  const [posSuccess, setPosSuccess] = useState(false);

  const stats = [
    { label: 'Total Sales', value: '$1,290', icon: <ShoppingBag size={20}/>, color: '#6366f1' },
    { label: 'Active Products', value: '12', icon: <Package size={20}/>, color: '#10b981' },
    { label: 'Pending Orders', value: '3', icon: <RefreshCcw size={20}/>, color: '#f59e0b' },
    { label: 'Store Rating', value: '4.8', icon: <Star size={20}/>, color: '#f59e0b' }
  ];

  const handlePosSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!posAmount) return;
    setPosSuccess(true);
    setTimeout(() => {
      setPosSuccess(false);
      setPosAmount('');
    }, 3000);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar glass-nav">
        <div className="sidebar-brand">
          <span className="logo">UniMarket <br/><span className="logo-badge">Seller</span></span>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
            <LayoutDashboard size={20}/> Overview
          </button>
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>
            <Package size={20}/> My Products
          </button>
          <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
            <ShoppingBag size={20}/> Orders
          </button>
          <button className={activeTab === 'pos' ? 'active' : ''} onClick={() => setActiveTab('pos')}>
            <Terminal size={20}/> POS Terminal
          </button>
          <div className="nav-spacer"></div>
          <button onClick={() => navigate('/')}>
             <Store size={20}/> Back to Shop
          </button>
          <button className="btn-logout">
            <LogOut size={20}/> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header glass-card">
          <div className="header-search">
            <Search size={18} />
            <input type="text" placeholder="Search orders, products..." />
          </div>
          <div className="header-actions">
             <button className="icon-btn-db"><Bell size={20}/></button>
             <button className="icon-btn-db"><Settings size={20}/></button>
             <div className="user-profile-db">
                <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=100" alt="Avatar" />
                <span>Tech Hub Shop</span>
             </div>
          </div>
        </header>

        <section className="content-area">
          {activeTab === 'overview' && (
            <div className="overview-tab animate-fade">
               <div className="page-header">
                 <h2>Welcome Back, Tech Hub!</h2>
                 <p>Here's what's happening with your store today.</p>
               </div>
               <div className="stats-grid">
                  {stats.map((s, i) => (
                    <div key={i} className="stat-card glass-card">
                       <div className="stat-icon" style={{background: `${s.color}15`, color: s.color}}>{s.icon}</div>
                       <div className="stat-data">
                         <span className="stat-label">{s.label}</span>
                         <span className="stat-value">{s.value}</span>
                       </div>
                    </div>
                  ))}
               </div>
               <div className="charts-placeholder-grid">
                  <div className="chart-card glass-card large">
                     <div className="card-top">
                        <h3>Sales Analytics</h3>
                        <TrendingUp size={20} color="#10b981"/>
                     </div>
                     <div className="viz-placeholder">Vibrant Charts Coming Soon...</div>
                  </div>
                  <div className="chart-card glass-card small">
                     <div className="card-top">
                        <h3>Top Categories</h3>
                     </div>
                     <div className="viz-placeholder-doughnut"></div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="products-tab animate-fade">
               <div className="page-header-actions">
                  <div>
                    <h2>My Products</h2>
                    <p>Manage and track your inventory performance.</p>
                  </div>
                  <button className="btn-primary"><Plus size={18}/> Add Product</button>
               </div>
               <div className="table-container glass-card">
                  <table className="db-table">
                     <thead>
                       <tr>
                         <th>Product</th>
                         <th>Category</th>
                         <th>Price</th>
                         <th>Stock</th>
                         <th>Status</th>
                         <th>Actions</th>
                       </tr>
                     </thead>
                     <tbody>
                       {MOCK_PRODUCTS.slice(0, 5).map(p => (
                         <tr key={p.id}>
                           <td className="product-cell">
                              <img src={p.image} alt={p.name} />
                              <div>
                                <strong>{p.name}</strong>
                                <span>ID: {p.id}</span>
                              </div>
                           </td>
                           <td>{p.category}</td>
                           <td>${p.price}</td>
                           <td>{p.stock} units</td>
                           <td><span className="badge badge-new">Live</span></td>
                           <td className="actions-cell">
                              <button className="icon-btn-sm"><Edit2 size={16}/></button>
                              <button className="icon-btn-sm text-red"><Trash2 size={16}/></button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-tab animate-fade">
               <div className="page-header">
                 <h2>Customer Orders</h2>
                 <p>Fulfill orders and manage shipping status.</p>
               </div>
               <div className="table-container glass-card">
                  <table className="db-table">
                     <thead>
                       <tr>
                         <th>Order ID</th>
                         <th>Customer</th>
                         <th>Items</th>
                         <th>Total</th>
                         <th>Status</th>
                         <th>Action</th>
                       </tr>
                     </thead>
                     <tbody>
                       <tr>
                         <td>#ORD-8921</td>
                         <td>Amaan Mensah</td>
                         <td>2 items</td>
                         <td>$165.00</td>
                         <td><span className="badge badge-featured">Pending</span></td>
                         <td><button className="btn-visit">View Details</button></td>
                       </tr>
                       <tr>
                         <td>#ORD-8920</td>
                         <td>Kofi Addo</td>
                         <td>1 item</td>
                         <td>$45.00</td>
                         <td><span className="badge badge-new">Completed</span></td>
                         <td><button className="btn-visit">View Details</button></td>
                       </tr>
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeTab === 'pos' && !posSuccess && (
            <div className="pos-tab animate-fade">
               <div className="pos-layout">
                  <div className="pos-terminal glass-card">
                     <div className="pos-header">
                        <Terminal size={32} color="#6366f1"/>
                        <div>
                          <h2>POS Terminal</h2>
                          <span>Direct Student Sale</span>
                        </div>
                     </div>
                     <form onSubmit={handlePosSubmit} className="pos-form">
                        <div className="form-group-pos">
                           <label>Enter Sale Amount ($)</label>
                           <input 
                             type="number" 
                             placeholder="0.00" 
                             value={posAmount}
                             onChange={(e) => setPosAmount(e.target.value)}
                           />
                        </div>
                        <div className="payment-methods">
                           <div className="p-method active">
                              <Smartphone size={24} color="#6366f1"/>
                              <strong>Mobile Money</strong>
                           </div>
                           <div className="p-method">
                              <CreditCard size={24} color="#64748b"/>
                              <strong>Cash / Card</strong>
                           </div>
                        </div>
                        <button type="submit" className="btn-primary btn-full">
                           Generate Momo Request <ChevronRight size={18}/>
                        </button>
                     </form>
                  </div>
                  <div className="pos-recent glass-card">
                     <h3>Recent Terminal Sales</h3>
                     <div className="pos-list">
                        <div className="pos-item">
                           <div className="p-icon"><Smartphone size={16}/></div>
                           <div className="p-meta">
                              <strong>$20.00</strong>
                              <span>2 mins ago • Momo</span>
                           </div>
                           <span className="p-success">Success</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'pos' && posSuccess && (
            <div className="pos-success animate-fade">
               <div className="success-card glass-card">
                  <div className="confetti-placeholder">🎉</div>
                  <div className="check-ring">
                     <CheckCircle size={80} color="#10b981"/>
                  </div>
                  <h2>Payment Requested!</h2>
                  <p>A Momo prompt has been sent to the student. <br/> Transaction ID: <strong>981-MOM-002</strong></p>
                  <div className="qr-placeholder">
                    {/* Simulated QR Code */}
                    <div className="qr-box"></div>
                    <span>Scan to pay manually</span>
                  </div>
                  <button className="btn-primary" onClick={() => setPosSuccess(false)}>New Transaction</button>
               </div>
            </div>
          )}
        </section>
      </main>

      <style>{`
        .dashboard-container { display: flex; min-height: 100vh; background: #f1f5f9; }
        .sidebar { width: 260px; background: var(--surface-dark); color: white; display: flex; flex-direction: column; padding: 2rem 1.5rem; position: fixed; height: 100vh; top: 0; left: 0; }
        .sidebar-brand { margin-bottom: 3rem; }
        .sidebar-brand .logo { font-size: 1.5rem; color: white !important; display: block; }
        .logo-badge { font-size: 0.7rem; background: var(--primary); padding: 0.1rem 0.5rem; border-radius: 4px; text-transform: uppercase; font-weight: 800; }
        .sidebar-nav { display: flex; flex-direction: column; gap: 0.5rem; flex: 1; }
        .sidebar-nav button { background: transparent; border: none; color: #94a3b8; display: flex; align-items: center; gap: 1rem; padding: 1rem; cursor: pointer; border-radius: 12px; font-weight: 500; transition: all 0.3s; text-align: left; font-size: 0.95rem; }
        .sidebar-nav button:hover, .sidebar-nav button.active { background: rgba(255, 255, 255, 0.05); color: white; }
        .sidebar-nav button.active { background: var(--primary); }
        .nav-spacer { flex: 1; }
        .btn-logout { color: #f87171 !important; margin-top: 1rem; }

        .dashboard-main { flex: 1; margin-left: 260px; padding: 2rem; }
        .dashboard-header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; margin-bottom: 3rem; background: white; }
        .header-search { display: flex; align-items: center; gap: 1rem; background: #f1f5f9; padding: 0.6rem 1.25rem; border-radius: 12px; flex: 0.6; }
        .header-search input { border: none; background: transparent; outline: none; width: 100%; font-size: 0.9rem; }
        .header-actions { display: flex; align-items: center; gap: 1.5rem; }
        .user-profile-db { display: flex; align-items: center; gap: 0.75rem; border-left: 1px solid var(--border-light); padding-left: 1.5rem; }
        .user-profile-db img { width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--primary); }
        .user-profile-db span { font-weight: 600; font-size: 0.9rem; }
        .icon-btn-db { background: transparent; border: none; color: var(--text-muted); cursor: pointer; transition: color 0.3s; }
        .icon-btn-db:hover { color: var(--primary); }

        .content-area { max-width: 1100px; margin: 0 auto; }
        .page-header { margin-bottom: 2.5rem; }
        .page-header h2 { font-size: 2rem; }
        .page-header p { color: var(--text-muted); }
        .page-header-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; }

        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2.5rem; }
        .stat-card { display: flex; align-items: center; gap: 1.25rem; padding: 1.5rem; }
        .stat-icon { width: 50px; height: 50px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .stat-data { display: flex; flex-direction: column; }
        .stat-label { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
        .stat-value { font-size: 1.5rem; font-weight: 800; font-family: 'Outfit'; }

        .charts-placeholder-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .chart-card { padding: 2rem; min-height: 350px; }
        .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .viz-placeholder { height: 200px; background: repeating-linear-gradient(45deg, #f8fafc, #f1f5f9 10px); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-weight: 600; }
        .viz-placeholder-doughnut { width: 180px; height: 180px; margin: 0 auto; border: 20px solid var(--primary); border-top-color: #e2e8f0; border-radius: 50%; opacity: 0.3; }

        .table-container { padding: 0.5rem; border-radius: 20px; overflow: hidden; }
        .db-table { width: 100%; border-collapse: collapse; text-align: left; }
        .db-table th { padding: 1.25rem; font-size: 0.85rem; color: var(--text-muted); border-bottom: 1px solid var(--border-light); text-transform: uppercase; letter-spacing: 1px; }
        .db-table td { padding: 1.25rem; border-bottom: 1px solid var(--border-light); font-size: 0.95rem; }
        .product-cell { display: flex; align-items: center; gap: 1rem; }
        .product-cell img { width: 45px; height: 45px; border-radius: 8px; object-fit: cover; }
        .product-cell div span { display: block; font-size: 0.75rem; color: var(--text-muted); }
        .actions-cell { display: flex; gap: 0.5rem; }
        .icon-btn-sm { background: #f1f5f9; border: none; padding: 0.5rem; border-radius: 8px; cursor: pointer; transition: all 0.3s; }
        .icon-btn-sm:hover { background: var(--primary); color: white; }
        .text-red { color: #f87171; }

        .pos-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 2rem; padding-top: 2rem; }
        .pos-terminal { padding: 3rem 2.5rem; }
        .pos-header { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 3rem; }
        .pos-form { display: flex; flex-direction: column; gap: 2rem; }
        .form-group-pos label { display: block; margin-bottom: 1rem; font-weight: 600; color: var(--text-muted); }
        .form-group-pos input { width: 100%; background: #f8fafc; border: 2px solid var(--border-light); border-radius: 12px; padding: 1.5rem; font-size: 2.5rem; font-weight: 800; font-family: 'Outfit'; outline: none; transition: border-color 0.3s; }
        .form-group-pos input:focus { border-color: var(--primary); }
        .payment-methods { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .p-method { background: #f8fafc; border: 2px solid var(--border-light); padding: 1.5rem; border-radius: 12px; text-align: center; cursor: pointer; transition: all 0.3s; cursor: pointer; }
        .p-method.active { border-color: var(--primary); background: #f5f3ff; }
        .p-method strong { display: block; margin-top: 0.5rem; font-size: 0.9rem; }
        .btn-full { width: 100%; padding: 1.25rem; font-size: 1.1rem; border-radius: 12px; justify-content: center; }

        .pos-recent { padding: 2rem; }
        .pos-recent h3 { margin-bottom: 2rem; font-size: 1.1rem; }
        .pos-list { display: flex; flex-direction: column; gap: 1rem; }
        .pos-item { display: flex; align-items: center; gap: 1rem; background: #f8fafc; padding: 1.25rem; border-radius: 12px; }
        .p-icon { width: 36px; height: 36px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-light); }
        .p-meta { flex: 1; }
        .p-meta strong { display: block; }
        .p-meta span { font-size: 0.75rem; color: var(--text-muted); }
        .p-success { background: #dcfce7; color: #166534; padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.7rem; font-weight: 800; }

        .pos-success { display: flex; align-items: center; justify-content: center; padding-top: 4rem; }
        .success-card { text-align: center; padding: 5rem 3rem; max-width: 500px; }
        .check-ring { margin: 2rem 0; }
        .qr-placeholder { background: #f1f5f9; padding: 2rem; border-radius: 12px; margin: 2rem 0; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
        .qr-box { width: 140px; height: 140px; background: white; border: 10px solid white; outline: 1px dashed #cbd5e1; position: relative; }
        .qr-box::after { content: 'QR'; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: 900; color: #cbd5e1; }
      `}</style>
    </div>
  );
};

const Star = ({ fill, color, size }: { fill?: string, color?: string, size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || "none"} stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

export default SellerDashboard;
