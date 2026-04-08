import React, { useState } from 'react';
import { 
  Users, Store, BarChart3, ShieldAlert, 
  Bell, LogOut, CheckCircle, XCircle, 
  Filter, MoreHorizontal, LayoutDashboard, Database, Activity, Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_SHOPS } from '../mockData';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'shops' | 'users' | 'reports'>('overview');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const adminStats = [
    { label: 'Total Revenue', value: '$12,450', icon: <BarChart3/>, color: '#6366f1' },
    { label: 'Active Shops', value: '42', icon: <Store/>, color: '#10b981' },
    { label: 'Total Students', value: '1,280', icon: <Users/>, color: '#f59e0b' },
    { label: 'Active Reports', value: '2', icon: <ShieldAlert/>, color: '#ef4444' }
  ];

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar admin-sidebar">
        <div className="sidebar-brand">
          <span className="logo">UniMarket <br/><span className="admin-badge">Admin Panel</span></span>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
            <LayoutDashboard size={20}/> System Overview
          </button>
          <button className={activeTab === 'shops' ? 'active' : ''} onClick={() => setActiveTab('shops')}>
            <Store size={20}/> Merchant Control
          </button>
          <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
            <Users size={20}/> User Directory
          </button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => setActiveTab('reports')}>
            <Database size={20}/> Audit Logs
          </button>
          <div className="nav-spacer"></div>
          <button onClick={() => navigate('/')}>
             <Globe size={20}/> Public Site
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            <LogOut size={20}/> Exit Terminal
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header glass-card">
           <div className="system-status">
              <div className="status-dot online"></div>
              <span>Platform Engine: <strong>Healthy</strong></span>
           </div>
           <div className="header-actions">
              <button className="icon-btn-db"><Activity size={20}/></button>
              <button className="icon-btn-db"><Bell size={20}/></button>
              <div className="admin-profile">
                 <span>Master Admin</span>
                 <div className="avatar-admin">A</div>
              </div>
           </div>
        </header>

        <section className="admin-content-area animate-fade">
          {activeTab === 'overview' && (
            <>
               <div className="page-header">
                  <h1>Global Performance</h1>
                  <p>Monitoring all campus commerce activities in real-time.</p>
               </div>
               <div className="stats-grid">
                  {adminStats.map((s, i) => (
                    <div key={i} className="stat-card admin-stat-card glass-card">
                       <div className="stat-icon" style={{background: `${s.color}15`, color: s.color}}>{s.icon}</div>
                       <div className="stat-data">
                         <span className="stat-label">{s.label}</span>
                         <span className="stat-value">{s.value}</span>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="admin-grid-layout">
                  <div className="main-chart-card glass-card">
                     <h3>Revenue Stream (Last 30 Days)</h3>
                     <div className="viz-placeholder-admin">Vibrant Data Visualization Coming Soon...</div>
                  </div>
                  <div className="recent-activity glass-card">
                     <h3>Live System Feed</h3>
                     <div className="activity-list">
                        <div className="activity-item">
                           <div className="a-icon green"><CheckCircle size={14}/></div>
                           <div className="a-text">
                              <strong>New Merchant Verified</strong>
                              <span>'Urban Fit' joined the marketplace.</span>
                           </div>
                        </div>
                        <div className="activity-item">
                           <div className="a-icon red"><XCircle size={14}/></div>
                           <div className="a-text">
                              <strong>Product Flagged</strong>
                              <span>Item ID #P230 reported for policy breach.</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </>
          )}

          {activeTab === 'shops' && (
             <div className="admin-shops-view animate-fade">
                <div className="page-header-actions">
                  <div>
                    <h1>Merchant Management</h1>
                    <p>Review and verify all student-run businesses.</p>
                  </div>
                  <div className="filter-controls">
                     <button className="btn-secondary"><Filter size={18}/> Filters</button>
                  </div>
                </div>
                <div className="table-container glass-card">
                   <table className="db-table">
                      <thead>
                        <tr>
                          <th>Shop Name</th>
                          <th>Owner ID</th>
                          <th>Category</th>
                          <th>Status</th>
                          <th>Trust Score</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_SHOPS.map(shop => (
                          <tr key={shop.id}>
                            <td className="shop-cell">
                               <img src={shop.logo} alt="" />
                               <strong>{shop.name}</strong>
                            </td>
                            <td>{shop.ownerId}</td>
                            <td>{shop.category}</td>
                            <td><span className="badge badge-new">Verified</span></td>
                            <td>{shop.rating * 20}%</td>
                            <td><button className="icon-btn-sm"><MoreHorizontal size={18}/></button></td>
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>
             </div>
          )}

          {activeTab === 'users' && (
             <div className="admin-users-view animate-fade">
                <div className="page-header">
                  <h1>User Repository</h1>
                  <p>Complete directory of all registered students (Buyers & Sellers).</p>
                </div>
                <div className="table-container glass-card">
                   <table className="db-table">
                      <thead>
                        <tr>
                          <th>User</th>
                          <th>Email</th>
                          <th>Type</th>
                          <th>Joined</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Amaan Mensah</td>
                          <td>amaan@student.edu.gh</td>
                          <td><span className="badge badge-featured">Seller</span></td>
                          <td>March 15, 2026</td>
                          <td>Active</td>
                        </tr>
                        <tr>
                          <td>Kofi Addo</td>
                          <td>kofi@student.edu.gh</td>
                          <td><span className="badge badge-new">Buyer</span></td>
                          <td>March 18, 2026</td>
                          <td>Active</td>
                        </tr>
                      </tbody>
                   </table>
                </div>
             </div>
          )}
        </section>
      </main>

      <style>{`
        .admin-container { display: flex; min-height: 100vh; background: #0f172a; color: #f8fafc; }
        .admin-sidebar { background: #1e293b; border-right: 1px solid #334155; }
        .admin-badge { font-size: 0.65rem; background: #ef4444; padding: 0.1rem 0.5rem; border-radius: 4px; text-transform: uppercase; font-weight: 800; }
        
        .admin-main { flex: 1; margin-left: 260px; padding: 2rem; background: radial-gradient(at top left, #1e293b, #0f172a); }
        .admin-header { background: rgba(30, 41, 59, 0.7); border-color: #334155; padding: 1rem 2rem; color: white; display: flex; justify-content: space-between; align-items: center; }
        .system-status { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: #94a3b8; }
        .status-dot { width: 100%; height: 100%; background: #10b981; border-radius: 50%; }
        .status-dot.online { width: 10px; height: 10px; box-shadow: 0 0 10px #10b981; }
        .admin-profile { display: flex; align-items: center; gap: 1rem; padding-left: 1.5rem; border-left: 1px solid #334155;  }
        .avatar-admin { width: 36px; height: 36px; background: var(--primary); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; color: white; }

        .admin-stat-card { background: rgba(30, 41, 59, 0.6) !important; border-color: #334155 !important; }
        .admin-stat-card .stat-value { color: white; }
        
        .admin-grid-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-top: 2rem; }
        .viz-placeholder-admin { height: 250px; background: repeating-linear-gradient(45deg, #1e293b, #334155 10px); border-radius: 16px; border: 1px dashed #475569; display: flex; align-items: center; justify-content: center; color: #64748b; font-weight: 700; margin-top: 1.5rem; }
        
        .activity-item { display: flex; align-items: flex-start; gap: 1rem; border-bottom: 1px solid #334155; padding: 1.25rem 0; }
        .a-icon { padding: 0.4rem; border-radius: 8px; }
        .a-icon.green { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .a-icon.red { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
        .a-text strong { display: block; font-size: 0.9rem; }
        .a-text span { font-size: 0.8rem; color: #94a3b8; }

        .db-table th { color: #64748b; border-color: #334155; }
        .db-table td { color: #cbd5e1; border-color: #334155; }
        .shop-cell { display: flex; align-items: center; gap: 1rem; }
        .shop-cell img { width: 40px; height: 40px; border-radius: 8px; }
        
        .sidebar-nav button.active { background: #3b82f6 !important; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
