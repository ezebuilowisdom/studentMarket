import React, { useState, useEffect } from 'react';
import { 
  Users, Store, BarChart3, ShieldAlert, 
  Bell, LogOut, CheckCircle, XCircle, 
  Filter, MoreHorizontal, LayoutDashboard, Database, Activity, Globe, Trash2, Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Shop, User } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'shops' | 'users' | 'reports'>('overview');
  const [shops, setShops] = useState<Shop[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    // Basic auth check
    const role = localStorage.getItem('userRole');
    if (role !== 'admin') {
      navigate('/login');
    }
    
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: shopsData, error: shopsError } = await supabase.from('shops').select('*');
      if (shopsError) throw shopsError;
      
      const { data: usersData, error: usersError } = await supabase.from('users').select('*');
      if (usersError) throw usersError;

      setShops(shopsData as unknown as Shop[]);
      setUsers(usersData as unknown as User[]);
    } catch (err) {
      console.error("Error fetching admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user completely?")) return;
    
    try {
      const { error } = await supabase.from('users').delete().eq('id', id);
      if (error) throw error;
      setUsers(users.filter(u => u.id !== id));
      alert("User deleted successfully.");
    } catch (err: any) {
      alert(err.message || 'Error deleting user');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    supabase.auth.signOut();
    navigate('/login');
  };

  const adminStats = [
    { label: 'Total Revenue', value: '$12,450', icon: <BarChart3/>, color: '#6366f1' },
    { label: 'Active Shops', value: shops.length.toString(), icon: <Store/>, color: '#10b981' },
    { label: 'Total Users', value: users.length.toString(), icon: <Users/>, color: '#f59e0b' },
    { label: 'Active Reports', value: '2', icon: <ShieldAlert/>, color: '#ef4444' }
  ];

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredShops = shops.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.category.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar admin-sidebar">
        <div className="sidebar-brand">
          <span className="logo">UniMarket <br/><span className="admin-badge">Admin Panel</span></span>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => { setActiveTab('overview'); setSearchQuery(''); }}>
            <LayoutDashboard size={20}/> System Overview
          </button>
          <button className={activeTab === 'shops' ? 'active' : ''} onClick={() => { setActiveTab('shops'); setSearchQuery(''); }}>
            <Store size={20}/> Merchant Control
          </button>
          <button className={activeTab === 'users' ? 'active' : ''} onClick={() => { setActiveTab('users'); setSearchQuery(''); }}>
            <Users size={20}/> User Directory
          </button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => { setActiveTab('reports'); setSearchQuery(''); }}>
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
              <span>Platform Engine: <strong>Healthy & Live</strong></span>
           </div>
           <div className="header-actions">
              <button className="btn-secondary" onClick={fetchData} disabled={loading}>
                 <Activity size={18}/> {loading ? 'Syncing...' : 'Refresh DB'}
              </button>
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
                       <div className="stat-icon" style={{background: \`\${s.color}15\`, color: s.color}}>{s.icon}</div>
                       <div className="stat-data">
                         <span className="stat-label">{s.label}</span>
                         <span className="stat-value">{loading ? '...' : s.value}</span>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="admin-grid-layout">
                  <div className="main-chart-card glass-card">
                     <h3>Platform Growth (Weekly)</h3>
                     <div className="viz-placeholder-admin">
                        {/* Custom CSS Chart rendering */}
                        <div className="css-chart">
                           <div className="bar" style={{height: '30%'}}></div>
                           <div className="bar" style={{height: '50%'}}></div>
                           <div className="bar" style={{height: '40%'}}></div>
                           <div className="bar" style={{height: '80%'}}></div>
                           <div className="bar" style={{height: '60%'}}></div>
                           <div className="bar" style={{height: '90%'}}></div>
                           <div className="bar" style={{height: '75%', background: '#10b981'}}></div>
                        </div>
                     </div>
                  </div>
                  <div className="recent-activity glass-card">
                     <h3>Live System Feed</h3>
                     <div className="activity-list">
                        <div className="activity-item">
                           <div className="a-icon green"><CheckCircle size={14}/></div>
                           <div className="a-text">
                              <strong>DB Synchronized</strong>
                              <span>{users.length} users and {shops.length} shops loaded.</span>
                           </div>
                        </div>
                        <div className="activity-item">
                           <div className="a-icon red"><XCircle size={14}/></div>
                           <div className="a-text">
                              <strong>Security Alert</strong>
                              <span>Multiple failed logins from IP 192.168.x.x</span>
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
                  <div className="filter-controls" style={{display: 'flex', gap: '1rem'}}>
                     <div className="search-bar-admin glass-card">
                        <Search size={18}/>
                        <input 
                           type="text" 
                           placeholder="Search shops..." 
                           value={searchQuery}
                           onChange={e => setSearchQuery(e.target.value)}
                        />
                     </div>
                     <button className="btn-secondary"><Filter size={18}/> Filters</button>
                  </div>
                </div>
                
                {loading ? <div className="loading-state">Loading merchants...</div> : (
                  <div className="table-container glass-card">
                     <table className="db-table">
                        <thead>
                          <tr>
                            <th>Shop Name</th>
                            <th>Owner ID</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Total Sales</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredShops.map(shop => (
                            <tr key={shop.id}>
                              <td className="shop-cell">
                                 <img src={shop.logo} alt="" />
                                 <strong>{shop.name}</strong>
                              </td>
                              <td style={{opacity: 0.7, fontSize: '0.8rem'}}>{shop.ownerId}</td>
                              <td>{shop.category}</td>
                              <td><span className="badge badge-new">Verified</span></td>
                              <td>{shop.totalSales} GHS</td>
                              <td><button className="icon-btn-sm" title="Options"><MoreHorizontal size={18}/></button></td>
                            </tr>
                          ))}
                          {filteredShops.length === 0 && (
                            <tr><td colSpan={6} style={{textAlign: 'center', padding: '2rem'}}>No merchants found.</td></tr>
                          )}
                        </tbody>
                     </table>
                  </div>
                )}
             </div>
          )}

          {activeTab === 'users' && (
             <div className="admin-users-view animate-fade">
                <div className="page-header-actions">
                  <div>
                    <h1>User Repository</h1>
                    <p>Complete directory of all registered students (Buyers & Sellers).</p>
                  </div>
                  <div className="filter-controls" style={{display: 'flex', gap: '1rem'}}>
                     <div className="search-bar-admin glass-card">
                        <Search size={18}/>
                        <input 
                           type="text" 
                           placeholder="Search users by name or email..." 
                           value={searchQuery}
                           onChange={e => setSearchQuery(e.target.value)}
                        />
                     </div>
                  </div>
                </div>

                {loading ? <div className="loading-state">Loading users...</div> : (
                  <div className="table-container glass-card">
                     <table className="db-table">
                        <thead>
                          <tr>
                            <th>User Name</th>
                            <th>Email Address</th>
                            <th>Role / Type</th>
                            <th>Internal ID</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredUsers.map(user => (
                            <tr key={user.id}>
                              <td><strong>{user.name}</strong></td>
                              <td>{user.email}</td>
                              <td>
                                <span className={\`badge \${user.role === 'admin' ? 'badge-featured' : user.role === 'seller' ? 'badge-new' : ''}\`} style={{background: user.role === 'buyer' ? '#f1f5f9' : undefined, color: user.role === 'buyer' ? '#475569' : undefined}}>
                                   {user.role.toUpperCase()}
                                </span>
                              </td>
                              <td style={{opacity: 0.7, fontSize: '0.8rem'}}>{user.id.substring(0, 8)}...</td>
                              <td>
                                <button className="icon-btn-sm" style={{color: '#ef4444'}} onClick={() => handleDeleteUser(user.id)} title="Delete User">
                                   <Trash2 size={18}/>
                                </button>
                              </td>
                            </tr>
                          ))}
                          {filteredUsers.length === 0 && (
                            <tr><td colSpan={5} style={{textAlign: 'center', padding: '2rem'}}>No users found matching query.</td></tr>
                          )}
                        </tbody>
                     </table>
                  </div>
                )}
             </div>
          )}

          {activeTab === 'reports' && (
             <div className="admin-reports-view animate-fade">
                <div className="page-header">
                  <h1>Audit Logs & Reports</h1>
                  <p>Review flagged items, disputes, and system alerts.</p>
                </div>
                <div className="table-container glass-card">
                   <table className="db-table">
                      <thead>
                        <tr>
                          <th>Report ID</th>
                          <th>Type</th>
                          <th>Target Entity</th>
                          <th>Reported By</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>#REP-8091</td>
                          <td><span style={{background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.3rem 0.8rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700}}>Policy Violation</span></td>
                          <td>Item #P210</td>
                          <td>user_394a</td>
                          <td>1 hour ago</td>
                          <td><button className="btn-secondary" style={{padding: '0.4rem 1rem'}}>Review</button></td>
                        </tr>
                        <tr>
                          <td>#REP-8092</td>
                          <td><span style={{background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '0.3rem 0.8rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700}}>Fraud Alert</span></td>
                          <td>Shop ID #S5</td>
                          <td>System AI</td>
                          <td>3 hours ago</td>
                          <td><button className="btn-secondary" style={{padding: '0.4rem 1rem'}}>Review</button></td>
                        </tr>
                      </tbody>
                   </table>
                </div>
             </div>
          )}
        </section>
      </main>

      <style>{`
        .admin-container { display: flex; min-height: 100vh; background: #0f172a; color: #f8fafc; font-family: 'Inter', sans-serif; }
        
        /* Fixed Sidebar Styling */
        .admin-sidebar { 
          background: #1e293b; 
          border-right: 1px solid #334155; 
          width: 260px; 
          position: fixed; 
          height: 100vh; 
          display: flex; 
          flex-direction: column; 
          z-index: 100;
        }
        .sidebar-brand { padding: 2rem 1.5rem; border-bottom: 1px solid #334155; }
        .sidebar-brand .logo { font-size: 1.5rem; font-weight: 800; font-family: 'Outfit'; color: white; display: flex; flex-direction: column; }
        
        .sidebar-nav { display: flex; flex-direction: column; padding: 1.5rem 1rem; gap: 0.5rem; flex: 1; }
        .sidebar-nav button { 
          display: flex; align-items: center; gap: 1rem; padding: 0.85rem 1.25rem; 
          background: transparent; border: none; color: #94a3b8; font-family: 'Inter'; 
          font-weight: 500; cursor: pointer; border-radius: 12px; transition: all 0.3s ease; text-align: left; 
        }
        .sidebar-nav button:hover { background: rgba(255, 255, 255, 0.05); color: white; }
        .sidebar-nav button.active { background: #6366f1 !important; color: white; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3); font-weight: 600; }
        .nav-spacer { flex: 1; }
        .btn-logout { margin-top: auto; color: #ef4444 !important; font-weight: 600 !important; }
        .btn-logout:hover { background: rgba(239, 68, 68, 0.1) !important; color: #ef4444 !important; }

        .admin-badge { font-size: 0.65rem; background: #ef4444; padding: 0.15rem 0.5rem; border-radius: 4px; text-transform: uppercase; font-weight: 800; margin-top: 5px; width: fit-content; }
        
        /* Main Content Styling */
        .admin-main { flex: 1; margin-left: 260px; padding: 2rem 3rem; background: radial-gradient(at top left, #1e293b, #0f172a); min-height: 100vh; }
        .admin-header { background: rgba(30, 41, 59, 0.7); border-color: #334155; padding: 1rem 2rem; color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px; margin-bottom: 2rem; }
        
        .system-status { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: #94a3b8; }
        .status-dot { background: #10b981; border-radius: 50%; }
        .status-dot.online { width: 10px; height: 10px; box-shadow: 0 0 10px #10b981; }
        
        .header-actions { display: flex; align-items: center; gap: 1rem; }
        .icon-btn-db { background: transparent; color: #94a3b8; border: none; cursor: pointer; border-radius: 8px; padding: 8px; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
        .icon-btn-db:hover { background: rgba(255, 255, 255, 0.1); color: white; }
        .admin-profile { display: flex; align-items: center; gap: 1rem; padding-left: 1.5rem; border-left: 1px solid #334155;  }
        .avatar-admin { width: 36px; height: 36px; background: var(--primary); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; color: white; }

        .admin-stat-card { background: rgba(30, 41, 59, 0.6) !important; border-color: #334155 !important; }
        .admin-stat-card .stat-value { color: white; }
        
        .admin-grid-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-top: 2rem; }
        
        /* CSS Chart for Dashboard */
        .viz-placeholder-admin { padding: 2rem; border-radius: 16px; border: 1px solid #334155; display: flex; align-items: flex-end; justify-content: center; margin-top: 1rem; width: 100%; height: 260px; box-shadow: inset 0 0 40px rgba(0,0,0,0.5); }
        .css-chart { display: flex; align-items: flex-end; gap: 20px; width: 100%; height: 100%; justify-content: center; }
        .css-chart .bar { width: 40px; background: var(--primary); border-radius: 6px 6px 0 0; transition: height 1s ease-out; opacity: 0.8; }
        .css-chart .bar:hover { opacity: 1; transform: scaleY(1.02); filter: brightness(1.2); cursor: crosshair; }

        .recent-activity { padding: 1.5rem; border-radius: 16px; border-color: #334155 !important; background: rgba(30, 41, 59, 0.6) !important; }
        .main-chart-card { padding: 1.5rem; border-radius: 16px; border-color: #334155 !important; background: rgba(30, 41, 59, 0.6) !important; }
        
        .activity-list { margin-top: 1rem; }
        .activity-item { display: flex; align-items: flex-start; gap: 1rem; border-bottom: 1px solid #334155; padding: 1.25rem 0; }
        .activity-item:last-child { border-bottom: none; padding-bottom: 0; }
        .a-icon { padding: 0.5rem; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .a-icon.green { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .a-icon.red { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
        .a-text strong { display: block; font-size: 0.95rem; color: #e2e8f0; margin-bottom: 0.2rem; }
        .a-text span { font-size: 0.85rem; color: #94a3b8; }

        .page-header { margin-bottom: 2rem; }
        .page-header h1 { font-size: 2rem; margin-bottom: 0.5rem; color: #f8fafc; font-family: 'Outfit'; }
        .page-header p { color: #94a3b8; font-size: 1.05rem; }
        
        .page-header-actions { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
        .page-header-actions h1 { font-size: 2rem; margin-bottom: 0.5rem; color: #f8fafc; font-family: 'Outfit'; }
        .page-header-actions p { color: #94a3b8; font-size: 1.05rem; }
        
        /* Search Bar styling */
        .search-bar-admin { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 12px; background: rgba(15, 23, 42, 0.6); border: 1px solid #334155; min-width: 300px; }
        .search-bar-admin input { background: transparent; border: none; outline: none; color: white; width: 100%; font-size: 0.95rem; }
        .search-bar-admin input::placeholder { color: #64748b; }
        .search-bar-admin svg { color: #64748b; }

        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .stat-card { padding: 1.5rem; display: flex; align-items: center; gap: 1.5rem; border-radius: 16px; border: 1px solid #334155; }
        .stat-icon { width: 60px; height: 60px; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
        .stat-icon svg { width: 28px; height: 28px; }
        .stat-data { display: flex; flex-direction: column; }
        .stat-label { color: #94a3b8; font-size: 0.9rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.3rem; }
        .stat-value { font-size: 1.8rem; font-weight: 800; font-family: 'Outfit'; }

        .table-container { overflow-x: auto; border-radius: 16px; overflow: hidden; border: 1px solid #334155; background: rgba(30, 41, 59, 0.4) !important; }
        .db-table { width: 100%; border-collapse: collapse; text-align: left; }
        .db-table th { color: #94a3b8; border-bottom: 1px solid #334155; padding: 1.25rem 1.5rem; font-weight: 600; background: rgba(30, 41, 59, 0.8); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.5px; }
        .db-table td { color: #cbd5e1; border-bottom: 1px solid #334155; padding: 1.25rem 1.5rem; font-size: 0.95rem; }
        .db-table tr:last-child td { border-bottom: none; }
        .db-table tr:hover td { background: rgba(255, 255, 255, 0.02); }
        .shop-cell { display: flex; align-items: center; gap: 1rem; }
        .shop-cell img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; }
        .shop-cell strong { font-weight: 600; color: #f8fafc; }
        
        .loading-state { text-align: center; padding: 4rem; color: #94a3b8; font-size: 1.1rem; border-radius: 16px; border: 1px dashed #334155; }
        
        .btn-secondary { background: rgba(255, 255, 255, 0.1); color: white; border: 1px solid rgba(255, 255, 255, 0.2); padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: 500; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.5rem; }
        .btn-secondary:hover:not(:disabled) { background: rgba(255, 255, 255, 0.15); border-color: rgba(255, 255, 255, 0.3); }
        .btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }
        
        .icon-btn-sm { background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 6px; border-radius: 6px; transition: all 0.2s; display: inline-flex; }
        .icon-btn-sm:hover { background: rgba(255, 255, 255, 0.1); color: white; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
