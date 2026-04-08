import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowRight, Lock, Key } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default Credentials for MVP Demonstration
    const defaultId = 'ADMIN-001';
    const defaultPass = 'UniMarket@2026';

    if (adminId === defaultId && password === defaultPass) {
       localStorage.setItem('userRole', 'admin');
       localStorage.setItem('isLoggedIn', 'true');
       navigate('/admin-panel');
    } else {
       alert('Invalid Security Credentials. Please use the default Admin ID and Passphrase.');
    }
  };

  return (
    <div className="admin-login-standalone">
       <div className="admin-login-box glass-card animate-fade">
          <div className="admin-login-header">
             <div className="admin-shield">
                <ShieldAlert size={40} color="white"/>
             </div>
             <h1>UniMarket Control Terminal</h1>
             <p>Authorized access only. System monitoring enabled.</p>
          </div>
          <form onSubmit={handleAdminLogin} className="admin-form">
             <div className="form-group-admin">
                <label><Key size={16}/> Admin Terminal ID</label>
                <input 
                  type="text" 
                  placeholder="ADMIN-001" 
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  required 
                />
             </div>
             <div className="form-group-admin">
                <label><Lock size={16}/> Security Passphrase</label>
                <input 
                  type="password" 
                  placeholder="UniMarket@2026" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
             </div>
             <div className="admin-hint">
                <span>Default ID: ADMIN-001 | Pass: UniMarket@2026</span>
             </div>
             <button type="submit" className="btn-admin-submit">
                Initialize Session <ArrowRight size={18}/>
             </button>
          </form>
          <div className="login-footer">
             <span>System Build: v1.0.42-STABLE</span>
          </div>
       </div>

       <style>{`
          .admin-login-standalone {
             min-height: 100vh;
             background: #0f172a;
             display: flex;
             align-items: center;
             justify-content: center;
             padding: 2rem;
             font-family: 'Inter', sans-serif;
          }
          .admin-login-box {
             background: rgba(30, 41, 59, 0.7);
             border: 1px solid #334155;
             padding: 4rem;
             max-width: 500px;
             width: 100%;
             text-align: center;
             color: white;
             border-radius: 24px;
          }
          .admin-login-header h1 { font-family: 'Outfit'; font-size: 2rem; margin: 1.5rem 0 0.5rem; }
          .admin-login-header p { color: #94a3b8; font-size: 0.95rem; margin-bottom: 3rem; }
          .admin-shield { width: 80px; height: 80px; background: #ef4444; border-radius: 24px; margin: 0 auto; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 30px rgba(239, 68, 68, 0.3); }
          
          .admin-form { display: flex; flex-direction: column; gap: 1.5rem; text-align: left; }
          .form-group-admin label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 0.75rem; }
          .form-group-admin input { width: 100%; background: #1e293b; border: 1px solid #334155; padding: 1.25rem; border-radius: 12px; color: white; outline: none; font-size: 1rem; }
          .form-group-admin input:focus { border-color: #ef4444; }
          
          .admin-hint { font-size: 0.75rem; color: #475569; font-weight: 700; text-align: center; background: rgba(0,0,0,0.2); padding: 0.5rem; border-radius: 8px; border: 1px dashed #334155; }
          .btn-admin-submit { background: #ef4444; color: white; border: none; padding: 1.25rem; border-radius: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 1rem; cursor: pointer; transition: all 0.3s; margin-top: 1rem; font-size: 1.1rem; }
          .btn-admin-submit:hover { background: #dc2626; transform: scale(1.02); box-shadow: 0 10px 30px rgba(239, 68, 68, 0.4); }
          .login-footer { margin-top: 3rem; font-size: 0.75rem; color: #475569; font-weight: 600; letter-spacing: 1px; }
       `}</style>
    </div>
  );
};

export default AdminLogin;
