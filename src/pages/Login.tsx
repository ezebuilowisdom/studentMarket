import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Store, ArrowRight, ShieldCheck, Mail, Lock, ShieldAlert, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';

// ─── Demo Accounts ──────────────────────────────────────────────────────────
const DEMO_ACCOUNTS = [
  {
    role: 'buyer' as const,
    label: '🛍️ Buyer',
    name: 'Demo Buyer',
    email: 'buyer@demo.unimarket',
    password: 'demo1234',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.08)',
    border: 'rgba(99,102,241,0.25)',
    description: 'Browse & purchase items'
  },
  {
    role: 'seller' as const,
    label: '🏪 Seller',
    name: 'Demo Seller',
    email: 'seller@demo.unimarket',
    password: 'demo1234',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.25)',
    description: 'Manage your shop & orders'
  },
  {
    role: 'admin' as const,
    label: '🛡️ Admin',
    name: 'Master Admin',
    email: 'ADMIN-001',
    password: 'UniMarket@2026',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.25)',
    description: 'Full platform control'
  }
];

const Login: React.FC = () => {
  const [role, setRole] = useState<'buyer' | 'seller' | 'admin'>('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  // Auto-fill from demo card click
  const handleDemoLogin = (demo: typeof DEMO_ACCOUNTS[0]) => {
    setRole(demo.role);
    setEmail(demo.email);
    setPassword(demo.password);
    setErrorMsg(null);

    // Immediately log in with demo credentials
    localStorage.setItem('userRole', demo.role);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', demo.name);

    if (demo.role === 'admin') navigate('/admin-panel');
    else if (demo.role === 'seller') navigate('/seller-dashboard');
    else navigate('/');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (role === 'admin') {
      if (email === 'admin@unimarket.edu' || email === 'ADMIN-001') {
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/admin-panel');
      } else {
        setErrorMsg('Invalid Admin credentials. Use the demo card above or enter ADMIN-001.');
      }
    } else {
      localStorage.setItem('userRole', role);
      localStorage.setItem('isLoggedIn', 'true');
      if (role === 'seller') navigate('/seller-dashboard');
      else navigate('/');
    }
  };

  return (
    <div className="login-page">
      <Navbar />

      <main className="login-main premium-container animate-fade">
        <div className="login-card-container">

          {/* Left Visual Panel */}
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

              {/* Demo Accounts */}
              <div className="demo-section">
                <div className="demo-label">
                  <Zap size={14}/> Quick Demo Access
                </div>
                <div className="demo-cards">
                  {DEMO_ACCOUNTS.map((demo) => (
                    <button
                      key={demo.role}
                      className="demo-card"
                      onClick={() => handleDemoLogin(demo)}
                      style={{
                        background: demo.bg,
                        border: `1px solid ${demo.border}`
                      }}
                    >
                      <div className="demo-card-top">
                        <span className="demo-role-label" style={{color: demo.color}}>
                          {demo.label}
                        </span>
                        <span className="demo-tag">1-click</span>
                      </div>
                      <span className="demo-desc">{demo.description}</span>
                      <div className="demo-creds">
                        <code>{demo.email}</code>
                        <code>{demo.password}</code>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="login-form-area glass-card">
            <div className="role-selector">
              <button
                className={role === 'buyer' ? 'active' : ''}
                onClick={() => setRole('buyer')}
                type="button"
              >
                <User size={18}/> Buyer
              </button>
              <button
                className={role === 'seller' ? 'active' : ''}
                onClick={() => setRole('seller')}
                type="button"
              >
                <Store size={18}/> Seller
              </button>
              <button
                className={role === 'admin' ? 'active alert-role' : ''}
                onClick={() => setRole('admin')}
                type="button"
              >
                <ShieldAlert size={18}/> Admin
              </button>
            </div>

            <div className="form-header">
              <h1>Welcome to UniMarket</h1>
              <p>Login as a <strong>{role.toUpperCase()}</strong> to continue.</p>
            </div>

            {errorMsg && (
              <div className="error-msg-login">{errorMsg}</div>
            )}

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

            <p className="signup-prompt">
              Don't have an account? <Link to="/signup">Join the community</Link>
            </p>
          </div>
        </div>
      </main>

      <style>{`
        .login-page { background: #f8fafc; min-height: 100vh; }
        .login-main { display: flex; align-items: center; justify-content: center; padding: 4rem 1.5rem; }
        .login-card-container { display: grid; grid-template-columns: 1fr 1.2fr; max-width: 1050px; width: 100%; border-radius: 24px; overflow: hidden; box-shadow: var(--shadow-premium); }

        .login-visual { background: var(--surface-dark); border: none; border-radius: 0; padding: 3rem; position: relative; color: white; display: flex; align-items: flex-start; justify-content: center; text-align: center; overflow: hidden; flex-direction: column; }
        .v-content { width: 100%; }
        .login-visual h2 { font-size: 1.9rem; margin: 1.5rem 0 0.75rem; color: white !important; }
        .login-visual p { color: #94a3b8; font-size: 1rem; line-height: 1.6; }
        .login-bullets { list-style: none; padding: 0; margin: 1.5rem 0; text-align: left; }
        .login-bullets li { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; font-weight: 600; color: #cbd5e1; font-size: 0.9rem; }

        /* Demo Section */
        .demo-section { margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1.5rem; }
        .demo-label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 1rem; }
        .demo-cards { display: flex; flex-direction: column; gap: 0.75rem; }
        .demo-card { width: 100%; border-radius: 12px; padding: 0.85rem 1rem; cursor: pointer; text-align: left; transition: all 0.25s; display: flex; flex-direction: column; gap: 0.35rem; }
        .demo-card:hover { transform: translateX(4px); filter: brightness(1.1); }
        .demo-card-top { display: flex; justify-content: space-between; align-items: center; }
        .demo-role-label { font-size: 0.9rem; font-weight: 700; }
        .demo-tag { font-size: 0.65rem; background: rgba(255,255,255,0.1); color: #94a3b8; padding: 0.15rem 0.5rem; border-radius: 99px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .demo-desc { font-size: 0.75rem; color: #94a3b8; }
        .demo-creds { display: flex; gap: 0.5rem; margin-top: 0.25rem; flex-wrap: wrap; }
        .demo-creds code { font-size: 0.7rem; background: rgba(0,0,0,0.25); color: #e2e8f0; padding: 0.15rem 0.5rem; border-radius: 4px; font-family: monospace; }

        /* Form Area */
        .login-form-area { background: white; padding: 3.5rem; border: none; border-radius: 0; }
        .role-selector { display: flex; gap: 0.5rem; background: #f1f5f9; padding: 0.4rem; border-radius: 12px; margin-bottom: 2rem; }
        .role-selector button { flex: 1; display: flex; align-items: center; justify-content: center; gap: 0.5rem; border: none; background: transparent; padding: 0.6rem 1rem; cursor: pointer; border-radius: 10px; font-weight: 700; color: var(--text-muted); transition: all 0.3s; font-size: 0.85rem; }
        .role-selector button.active { background: white; color: var(--primary); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .alert-role.active { color: #ef4444; }

        .form-header h1 { font-size: 2rem; margin-bottom: 0.5rem; }
        .form-header p { color: var(--text-muted); margin-bottom: 2rem; }

        .error-msg-login { background: #fef2f2; color: #dc2626; border: 1px solid #fee2e2; border-radius: 10px; padding: 0.75rem 1rem; font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; }

        .login-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.75rem; font-weight: 600; color: var(--text-main); font-size: 0.9rem; }
        .input-with-icon { position: relative; }
        .input-with-icon svg { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .input-with-icon input { width: 100%; padding: 1rem 1.25rem 1rem 3rem; border-radius: 12px; border: 1px solid var(--border-light); font-size: 1rem; background: #f8fafc; outline: none; transition: border-color 0.3s; }
        .input-with-icon input:focus { border-color: var(--primary); background: white; }

        .admin-hint-login { font-size: 0.75rem; color: #ef4444; background: #fef2f2; padding: 0.5rem; border-radius: 8px; text-align: center; font-weight: 700; }

        .form-footer-meta { display: flex; justify-content: space-between; align-items: center; }
        .checkbox-label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--text-muted); cursor: pointer; }
        .form-footer-meta a { font-size: 0.85rem; color: var(--primary); text-decoration: none; font-weight: 600; }

        .btn-login-submit { justify-content: center; padding: 1.1rem; font-size: 1.1rem; border-radius: 12px; margin-top: 0.5rem; width: 100%; }
        .btn-admin { background: #1e293b; }
        .btn-admin:hover { background: #0f172a; box-shadow: 0 6px 20px rgba(15,23,42,0.4); }

        .login-divider { display: flex; align-items: center; gap: 1.5rem; margin: 2rem 0; }
        .login-divider::before, .login-divider::after { content: ''; flex: 1; height: 1px; background: var(--border-light); }
        .login-divider span { font-size: 0.8rem; color: var(--text-muted); font-weight: 700; }

        .signup-prompt { text-align: center; font-weight: 500; font-size: 0.95rem; color: var(--text-muted); }
        .signup-prompt a { color: var(--primary); font-weight: 700; text-decoration: none; }
        .signup-prompt a:hover { text-decoration: underline; }

        @media (max-width: 900px) {
          .login-card-container { grid-template-columns: 1fr; }
          .login-visual { padding: 2.5rem 2rem; }
          .login-form-area { padding: 3rem 2rem; border-radius: 24px; }
          .demo-cards { flex-direction: row; flex-wrap: wrap; }
          .demo-card { flex: 1; min-width: 140px; }
        }
      `}</style>
    </div>
  );
};

export default Login;
