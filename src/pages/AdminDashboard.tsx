import React, { useState, useEffect } from 'react';
import { 
  Users, Store, BarChart3, ShieldAlert, 
  Bell, LogOut, CheckCircle, XCircle, 
  Filter, MoreHorizontal, LayoutDashboard, Database, Activity, Globe, Trash2, Search,
  Megaphone, TrendingUp, Mail
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Shop, User } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'shops' | 'users' | 'reports'>('overview');
  const [shops, setShops] = useState<Shop[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [reports, setReports] = useState<any[]>([
    { id: 'REP-8091', type: 'Policy Violation', target: 'Item #P210', reporter: 'user_394a', date: '1 hour ago', status: 'pending' },
    { id: 'REP-8092', type: 'Fraud Alert', target: 'Shop ID #S5', reporter: 'System AI', date: '3 hours ago', status: 'pending' }
  ]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'buyer' | 'seller' | 'admin'>('all');
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  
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
      
      // Calculate real total revenue
      const total = (shopsData || []).reduce((acc: number, shopValue: any) => acc + (shopValue.totalSales || 0), 0);
      setTotalRevenue(total);
    } catch (err) {
      console.error("Error fetching admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleShopStatus = async (id: string, currentVerified: boolean) => {
    try {
      // In a real app: await supabase.from('shops').update({ isVerified: !currentVerified }).eq('id', id);
      setShops(prevShops => prevShops.map(s => 
        s.id === id ? { ...s, isVerified: !currentVerified } : s
      ));
    } catch (err: any) {
      alert(err.message || 'Error updating shop status');
    }
  };

  const handleResolveReport = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
    alert(`Report ${id} resolved.`);
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user completely?")) return;
    
    try {
      const { error } = await supabase.from('users').delete().eq('id', id);
      if (error) throw error;
      setUsers(prev => prev.filter(u => u.id !== id));
      alert("User deleted successfully.");
    } catch (err: any) {
      alert(err.message || 'Error deleting user');
    }
  };

  const handleSendBroadcast = () => {
    if (!broadcastMessage.trim()) return;
    setIsBroadcasting(true);
    // Simulate API call
    setTimeout(() => {
      alert('System Broadcast Sent: ' + broadcastMessage);
      setBroadcastMessage('');
      setIsBroadcasting(false);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.clear();
    supabase.auth.signOut();
    navigate('/login');
  };

  const adminStats = [
    { label: 'Platform Revenue', value: `${totalRevenue.toLocaleString()} GHS`, icon: <BarChart3/>, color: '#6366f1' },
    { label: 'Active Shops', value: shops.length.toString(), icon: <Store/>, color: '#10b981' },
    { label: 'Total Users', value: users.length.toString(), icon: <Users/>, color: '#f59e0b' },
    { label: 'Audit Reports', value: reports.length.toString(), icon: <ShieldAlert/>, color: '#ef4444' }
  ];

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });
  
  const filteredShops = shops.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                       <div className="stat-icon" style={{background: `${s.color}15`, color: s.color}}>{s.icon}</div>
                       <div className="stat-data">
                         <span className="stat-label">{s.label}</span>
                         <span className="stat-value">{loading ? '...' : s.value}</span>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="admin-grid-layout">
                  <div className="main-chart-card glass-card">
                     <div className="card-header-flex">
                        <h3>Platform Growth (Weekly)</h3>
                        <div className="growth-indicator positive">
                           <TrendingUp size={16}/> +12.5%
                        </div>
                     </div>
                     <div className="viz-placeholder-admin">
                        {[40, 65, 45, 90, 75, 85, 95].map((h, i) => (
                          <div key={i} className="bar-container">
                            <div className="bar" style={{height: `${h}%`, background: i === 6 ? 'var(--primary)' : 'rgba(255,255,255,0.15)'}}>
                               <span className="bar-tooltip">GHS {(h * 120).toLocaleString()}</span>
                            </div>
                            <span className="bar-label">{['M','T','W','T','F','S','S'][i]}</span>
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="side-feed glass-card">
                     <div className="card-header-flex">
                        <h3>System Broadcast</h3>
                        <Megaphone size={18} color="#6366f1"/>
                     </div>
                     <div className="broadcast-tool">
                        <textarea 
                          placeholder="Type system-wide announcement..." 
                          value={broadcastMessage}
                          onChange={(e) => setBroadcastMessage(e.target.value)}
                        />
                        <button className="btn-primary btn-sm" onClick={handleSendBroadcast} disabled={isBroadcasting}>
                          {isBroadcasting ? 'Sending...' : 'Transmit Alert'}
                        </button>
                     </div>
                     <div className="mini-feed">
                        <div className="feed-item-mini">
                           <div className="feed-icon"><ShieldAlert size={14}/></div>
                           <div className="feed-text">
                              <strong>Downtime Scheduled</strong>
                              <span>Sunday, 2:00 AM UTC</span>
                           </div>
                        </div>
                        <div className="feed-item-mini">
                           <div className="feed-icon"><BarChart3 size={14}/></div>
                           <div className="feed-text">
                              <strong>Monthly Report Ready</strong>
                              <span>March Performance Summary</span>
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
                    <p>Review and verify student-run businesses.</p>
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
                              <td>
                                <span 
                                  className={`badge ${shop.isVerified === false ? 'badge-pending' : 'badge-new'}`} 
                                  style={{cursor: 'pointer'}} 
                                  onClick={() => handleToggleShopStatus(shop.id, shop.isVerified || false)}
                                >
                                  {shop.isVerified === false ? 'Pending' : 'Verified'}
                                </span>
                              </td>
                              <td>{shop.totalSales.toLocaleString()} GHS</td>
                              <td className="actions-cell">
                                <button className="icon-btn-sm" title="Verification Toggle" onClick={() => handleToggleShopStatus(shop.id, shop.isVerified || false)}>
                                   <CheckCircle size={18} color={shop.isVerified ? '#10b981' : '#94a3b8'}/>
                                </button>
                                <button className="icon-btn-sm" title="Options"><MoreHorizontal size={18}/></button>
                              </td>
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
                <div className="directory-header">
                  <div className="page-header">
                    <h1>User Repository</h1>
                    <p>Complete directory of all registered students.</p>
                  </div>
                  <div className="directory-filters">
                     <div className="filter-group">
                        <Filter size={18}/>
                        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as any)}>
                           <option value="all">All Roles</option>
                           <option value="buyer">Buyers</option>
                           <option value="seller">Sellers</option>
                           <option value="admin">Admins</option>
                        </select>
                     </div>
                     <div className="search-bar-admin glass-card">
                        <Search size={18}/>
                        <input 
                           type="text" 
                           placeholder="Search users..." 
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
                                <span className={`badge ${user.role === 'admin' ? 'badge-featured' : user.role === 'seller' ? 'badge-new' : ''}`} style={{
                                  background: user.role === 'buyer' ? 'rgba(241, 245, 249, 0.1)' : undefined, 
                                  color: user.role === 'buyer' ? '#94a3b8' : undefined
                                }}>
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
                        {reports.map((report) => (
                          <tr key={report.id}>
                            <td>{report.id}</td>
                            <td>
                              <span style={{
                                background: report.type === 'Policy Violation' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', 
                                color: report.type === 'Policy Violation' ? '#ef4444' : '#f59e0b', 
                              }}>
                                {report.type}
                              </span>
                            </td>
                            <td>{report.target}</td>
                            <td>{report.reporter}</td>
                            <td>{report.date}</td>
                            <td>
                              <button 
                                className="btn-secondary" 
                                style={{padding: '0.4rem 1rem'}}
                                onClick={() => handleResolveReport(report.id)}
                              >
                                Resolve
                              </button>
                            </td>
                          </tr>
                        ))}
                        {reports.length === 0 && (
                          <tr><td colSpan={6} style={{textAlign: 'center', padding: '2rem'}}>No active reports. System clear.</td></tr>
                        )}
                      </tbody>
                   </table>
                </div>
             </div>
          )}
        </section>
      </main>

      <style>{`
        .admin-container { display: flex; min-height: 100vh; background: #0f172a; color: #f8fafc; font-family: 'Inter', sans-serif; }
        .admin-sidebar { background: #1e293b; border-right: 1px solid #334155; width: 260px; position: fixed; height: 100vh; display: flex; flex-direction: column; z-index: 100; }
        .sidebar-brand { padding: 2rem 1.5rem; border-bottom: 1px solid #334155; }
        .sidebar-brand .logo { font-size: 1.5rem; font-weight: 800; font-family: 'Outfit'; color: white; display: flex; flex-direction: column; }
        .sidebar-nav { display: flex; flex-direction: column; padding: 1.5rem 1rem; gap: 0.5rem; flex: 1; }
        .sidebar-nav button { display: flex; align-items: center; gap: 1rem; padding: 0.85rem 1.25rem; background: transparent; border: none; color: #94a3b8; font-family: 'Inter'; font-weight: 500; cursor: pointer; border-radius: 12px; transition: all 0.3s ease; text-align: left; width: 100%; }
        .sidebar-nav button:hover { background: rgba(255, 255, 255, 0.05); color: white; }
        .sidebar-nav button.active { background: #6366f1 !important; color: white; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3); font-weight: 600; }
        .nav-spacer { flex: 1; }
        .btn-logout { margin-top: auto; color: #ef4444 !important; font-weight: 600 !important; }
        .admin-badge { font-size: 0.65rem; background: #ef4444; padding: 0.15rem 0.5rem; border-radius: 4px; text-transform: uppercase; font-weight: 800; margin-top: 5px; width: fit-content; }
        .admin-main { flex: 1; margin-left: 260px; padding: 2rem 3rem; background: radial-gradient(at top left, #1e293b, #0f172a); min-height: 100vh; }
        .admin-header { background: rgba(30, 41, 59, 0.7); border-color: #334155; padding: 1rem 2rem; color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px; margin-bottom: 2rem; }
        .system-status { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: #94a3b8; }
        .status-dot { background: #10b981; border-radius: 50%; width: 10px; height: 10px; box-shadow: 0 0 10px #10b981; }
        .header-actions { display: flex; align-items: center; gap: 1rem; }
        .icon-btn-db { background: transparent; color: #94a3b8; border: none; cursor: pointer; border-radius: 8px; padding: 8px; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
        .icon-btn-db:hover { background: rgba(255, 255, 255, 0.1); color: white; }
        .admin-profile { display: flex; align-items: center; gap: 1rem; padding-left: 1.5rem; border-left: 1px solid #334155; }
        .avatar-admin { width: 36px; height: 36px; background: #6366f1; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; color: white; }
        .admin-stat-card { background: rgba(30, 41, 59, 0.6) !important; border-color: #334155 !important; }
        .admin-stat-card .stat-value { color: white; }
        .admin-grid-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; margin-top: 2rem; }
        .viz-placeholder-admin { padding: 2rem; border-radius: 16px; border: 1px solid #334155; display: flex; align-items: flex-end; justify-content: center; margin-top: 1rem; width: 100%; height: 260px; box-shadow: inset 0 0 40px rgba(0,0,0,0.5); }
        .main-chart-card { padding: 1.5rem; border-radius: 16px; border-color: #334155 !important; background: rgba(30, 41, 59, 0.6) !important; }
        .card-header-flex { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .growth-indicator { display: flex; align-items: center; gap: 0.25rem; font-size: 0.85rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 6px; }
        .growth-indicator.positive { color: #10b981; background: rgba(16, 185, 129, 0.1); }
        
        .viz-placeholder-admin { display: flex; align-items: flex-end; justify-content: space-between; gap: 0.75rem; height: 160px; padding-top: 2rem; }
        .bar-container { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; height: 100%; }
        .bar { width: 100%; border-radius: 6px 6px 2px 2px; position: relative; transition: all 0.3s; cursor: pointer; }
        .bar:hover { filter: brightness(1.2); }
        .bar-tooltip { position: absolute; top: -30px; left: 50%; transform: translateX(-50%); background: #1e293b; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.7rem; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
        .bar:hover .bar-tooltip { opacity: 1; }
        .bar-label { font-size: 0.7rem; color: #64748b; font-weight: 700; }

        .side-feed { padding: 1.5rem; border-radius: 16px; border-color: #334155 !important; background: rgba(30, 41, 59, 0.6) !important; }
        .broadcast-tool { margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; }
        .broadcast-tool textarea { width: 100%; min-height: 80px; background: rgba(0,0,0,0.2); border: 1px solid #334155; border-radius: 8px; padding: 0.75rem; color: white; resize: none; font-size: 0.85rem; outline: none; transition: border-color 0.3s; }
        .broadcast-tool textarea:focus { border-color: var(--primary); }
        .btn-sm { padding: 0.5rem 1rem; font-size: 0.8rem; }

        .mini-feed { display: flex; flex-direction: column; gap: 1rem; border-top: 1px solid #334155; padding-top: 1rem; }
        .feed-item-mini { display: flex; gap: 0.75rem; align-items: center; }
        .feed-icon { width: 28px; height: 28px; background: rgba(255,255,255,0.05); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #94a3b8; }
        .feed-text { display: flex; flex-direction: column; }
        .feed-text strong { font-size: 0.8rem; }
        .feed-text span { font-size: 0.7rem; color: #64748b; }

        .directory-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .directory-filters { display: flex; gap: 1rem; }
        .filter-group { display: flex; align-items: center; gap: 0.5rem; background: rgba(0,0,0,0.2); border: 1px solid #334155; padding: 0.5rem 0.75rem; border-radius: 8px; color: #94a3b8; }
        .filter-group select { background: transparent; border: none; color: white; outline: none; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
        .filter-group select option { background: #1e293b; }

        .table-container { overflow-x: auto; border-radius: 16px; overflow: hidden; border: 1px solid #334155; background: rgba(30, 41, 59, 0.4) !important; }
        .db-table { width: 100%; border-collapse: collapse; text-align: left; }
        .db-table th { color: #94a3b8; border-bottom: 1px solid #334155; padding: 1.25rem 1.5rem; font-weight: 600; background: rgba(30, 41, 59, 0.8); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.5px; }
        .db-table td { color: #cbd5e1; border-bottom: 1px solid #334155; padding: 1.25rem 1.5rem; font-size: 0.95rem; }
        .shop-cell { display: flex; align-items: center; gap: 1rem; }
        .shop-cell img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; }
        .btn-secondary { background: rgba(255, 255, 255, 0.1); color: white; border: 1px solid rgba(255, 255, 255, 0.2); padding: 0.6rem 1.2rem; border-radius: 8px; font-weight: 500; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.5rem; }
        .loading-state { text-align: center; padding: 4rem; color: #94a3b8; border: 1px dashed #334155; border-radius: 16px; }
        .badge { padding: 0.3rem 0.8rem; border-radius: 99px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .badge-new { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .badge-pending { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .badge-featured { background: rgba(99, 102, 241, 0.1); color: #6366f1; }
        .actions-cell { display: flex; gap: 0.5rem; }
        .icon-btn-sm { background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 6px; border-radius: 6px; transition: all 0.2s; display: inline-flex; }
        .icon-btn-sm:hover { background: rgba(255, 255, 255, 0.1); color: white; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
