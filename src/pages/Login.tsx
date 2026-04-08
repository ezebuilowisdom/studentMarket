import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Store, ArrowRight, ShieldCheck, Mail, Lock, ShieldAlert } from 'lucide-react';
import Navbar from '../components/Navbar';

const Login: React.FC = () => {
  const [role, setRole] = useState<'buyer' | 'seller' | 'admin'>('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (role === 'admin') {
      if (email === 'admin@unimarket.edu' || email === 'ADMIN-001') {
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/admin-panel');
      } else {
        alert('Invalid Admin Credentials (ID: ADMIN-001 | Pass: UniMarket@2026)');
      }
    } else {
      localStorage.setItem('userRole', role);
      localStorage.setItem('isLoggedIn', 'true');
      if (role === 'seller') {
        navigate('/seller-dashboard');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="login-page">
      <Navbar />
      
      <main className="login-main premium-container animate-fade">
         <div className="login-card-container">
            <div className="login-visual glass-card">
               <div className="v-content">
                  <ShieldCheck size={48} color="white"/>
                  <h2>Secure Campus Access</h2>
                  <p>Join thousands of students trading safely on UniMarket. Your academic email is your key.</p>
                  <ul className="login-bullets">
                     <li>✅ Verified student sellers</li>
                     <li>✅ Escrow payment protection</li>
                     <li>✅ Instant Momo payouts</li>
                  </ul>
               </div>
            </div>

            <div className="login-form-area glass-card">
               <div className="role-selector">
                  <button 
                    className={role === 'buyer' ? 'active' : ''} 
                    onClick={() => setRole('buyer')}
                  >
                    <User size={18}/> Buyer
                  </button>
                  <button 
                    className={role === 'seller' ? 'active' : ''} 
                    onClick={() => setRole('seller')}
                  >
                    <Store size={18}/> Seller
                  </button>
                  <button 
                    className={role === 'admin' ? 'active alert-role' : ''} 
                    onClick={() => setRole('admin')}
                  >
                    <ShieldAlert size={18}/> Admin
                  </button>
               </div>

               <div className="form-header">
                  <h1>Welcome to UniMarket</h1>
                  <p>Login as a <strong>{role.toUpperCase()}</strong> to continue.</p>
               </div>

               <form onSubmit={handleLogin} className="login-form">
                  <div className="form-group">
                     <label>{role === 'admin' ? 'Admin ID' : 'Student Email'}</label>
                     <div className="input-with-icon">
                        <Mail size={18}/>
                        <input 
                          type="text" 
                          placeholder={role === 'admin' ? 'ADMIN-001' : 'student@uew.edu.gh'} 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required 
                        />
                     </div>
                  </div>
                  <div className="form-group">
                     <label>Password</label>
                     <div className="input-with-icon">
                        <Lock size={18}/>
                        <input 
                          type="password" 
                          placeholder="••••••••" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required 
                        />
                     </div>
                  </div>
                  
                  {role === 'admin' && (
                    <div className="admin-hint-login">
                       <span>Hint: ADMIN-001 | UniMarket@2026</span>
                    </div>
                  )}

                  <div className="form-footer-meta">
                     <label className="checkbox-label">
                        <input type="checkbox" /> Remember me
                     </label>
                     <a href="#">Forgot Password?</a>
                  </div>

                  <button type="submit" className={`btn-primary btn-login-submit ${role === 'admin' ? 'btn-admin' : ''}`}>
                     Sign In <ArrowRight size={18}/>
                  </button>
               </form>

               <div className="login-divider">
                  <span>OR</span>
               </div>

               <button className="btn-google">
                  <img src="https://www.google.com/favicon.ico" alt="Google" width="16" />
                  Continue with Google
               </button>

               <p className="signup-prompt">
                  Don't have an account? <Link to="/signup">Join the community</Link>
               </p>
            </div>
         </div>
      </main>

      <style>{`
        .login-page { background: #f8fafc; min-height: 100vh; }
        .login-main { display: flex; align-items: center; justify-content: center; padding: 4rem 1.5rem; }
        .login-card-container { display: grid; grid-template-columns: 1fr 1.2fr; max-width: 1000px; width: 100%; border-radius: 24px; overflow: hidden; box-shadow: var(--shadow-premium); }
        
        .login-visual { background: var(--surface-dark); border: none; border-radius: 0; padding: 4rem; position: relative; color: white; display: flex; align-items: center; justify-content: center; text-align: center; overflow: hidden; }
        .login-visual h2 { font-size: 2.2rem; margin: 2rem 0 1rem; color: white !important; }
        .login-visual p { color: #94a3b8; font-size: 1.1rem; line-height: 1.6; }
        .login-bullets { list-style: none; padding: 0; margin-top: 3rem; text-align: left; display: inline-block; }
        .login-bullets li { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; font-weight: 600; color: #cbd5e1; }

        .login-form-area { background: white; padding: 4rem; border: none; border-radius: 0; }
        .role-selector { display: flex; gap: 0.5rem; background: #f1f5f9; padding: 0.4rem; border-radius: 12px; margin-bottom: 2.5rem; }
        .role-selector button { flex: 1; display: flex; align-items: center; gap: 0.5rem; border: none; background: transparent; padding: 0.6rem 1.2rem; cursor: pointer; border-radius: 10px; font-weight: 700; color: var(--text-muted); transition: all 0.3s; font-size: 0.85rem; }
        .role-selector button.active { background: white; color: var(--primary); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .alert-role.active { color: #ef4444; }

        .form-header h1 { font-size: 2.2rem; margin-bottom: 0.5rem; }
        .form-header p { color: var(--text-muted); margin-bottom: 2.5rem; }
        
        .login-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.75rem; font-weight: 600; color: var(--text-main); font-size: 0.9rem; }
        .input-with-icon { position: relative; }
        .input-with-icon svg { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .input-with-icon input { width: 100%; padding: 1rem 1.25rem 1rem 3rem; border-radius: 12px; border: 1px solid var(--border-light); font-size: 1rem; background: #f8fafc; outline: none; transition: border-color 0.3s; }
        .input-with-icon input:focus { border-color: var(--primary); background: white; }
        
        .admin-hint-login { font-size: 0.75rem; color: #ef4444; background: #fef2f2; padding: 0.5rem; border-radius: 8px; text-align: center; font-weight: 700; }
        
        .btn-login-submit { justify-content: center; padding: 1.1rem; font-size: 1.1rem; border-radius: 12px; margin-top: 1rem; }
        .btn-admin { background: #1e293b; }
        .btn-admin:hover { background: #0f172a; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.4); }
        
        .login-divider { display: flex; align-items: center; gap: 1.5rem; margin: 2rem 0; }
        .login-divider span { font-size: 0.8rem; color: var(--text-muted); font-weight: 700; }
        
        .btn-google { background: white; border: 1px solid var(--border-light); padding: 1rem; border-radius: 12px; width: 100%; display: flex; align-items: center; justify-content: center; gap: 0.75rem; font-weight: 700; cursor: pointer; color: var(--text-main); }
        .signup-prompt { text-align: center; margin-top: 2.5rem; font-weight: 500; font-size: 0.95rem; color: var(--text-muted); }

        @media (max-width: 900px) {
          .login-card-container { grid-template-columns: 1fr; }
          .login-visual { display: none; }
          .login-form-area { padding: 3rem 2rem; border-radius: 24px; }
        }
      `}</style>
    </div>
  );
};

export default Login;
