import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Store, ShieldAlert } from 'lucide-react';
import Navbar from '../components/Navbar';
import { supabase } from '../lib/supabase';

const Signup: React.FC = () => {
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      // 1. Register with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            role: role
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        // 2. Insert into our custom users table
        const { error: dbError } = await supabase.from('users').insert({
          id: authData.user.id,
          name: name,
          email: email,
          role: role
        });

        if (dbError) throw dbError;

        // 3. Set session in localStorage
        localStorage.setItem('userRole', role);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);

        setSuccessMsg(`Welcome, ${name}! Redirecting to your dashboard...`);

        // 4. Route based on role
        setTimeout(() => {
          if (role === 'seller') {
            navigate('/seller-dashboard');
          } else {
            navigate('/');
          }
        }, 1200);

      } else {
        // Email confirmation required
        setSuccessMsg('Account created! Please check your email for a confirmation link.');
      }
    } catch (err: any) {
      const msg = err?.message || 'An error occurred during registration.';
      // Make the error message more user-friendly
      if (msg.includes('already registered')) {
        setErrorMsg('This email is already registered. Try logging in instead.');
      } else if (msg.includes('Password should be')) {
        setErrorMsg('Password must be at least 6 characters long.');
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <Navbar />

      <main className="signup-main">
        <div className="signup-card">

          {/* Header */}
          <div className="signup-header">
            <h1>UniMarket</h1>
            <p>The first student marketplace in the region. Safe, Fast, and Secure.</p>
          </div>

          {/* Role Selector */}
          <div className="role-toggle">
            <button
              type="button"
              className={role === 'buyer' ? 'role-btn active' : 'role-btn'}
              onClick={() => setRole('buyer')}
            >
              <User size={18} />
              I'm a Buyer
            </button>
            <button
              type="button"
              className={role === 'seller' ? 'role-btn active seller-active' : 'role-btn'}
              onClick={() => setRole('seller')}
            >
              <Store size={18} />
              I'm a Seller
            </button>
          </div>

          {/* Role Context Banner */}
          <div className={`role-context ${role === 'seller' ? 'seller-context' : 'buyer-context'}`}>
            {role === 'seller'
              ? '🏪 As a Seller, you\'ll get access to your Shop Dashboard to list products and manage orders.'
              : '🛍️ As a Buyer, you can browse and purchase from verified student shops on campus.'}
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="signup-form">
            {errorMsg && <div className="msg-banner error-banner">{errorMsg}</div>}
            {successMsg && <div className="msg-banner success-banner">{successMsg}</div>}

            <input
              type="text"
              className="signup-input"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              className="signup-input"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              className="signup-input"
              placeholder="Password (min. 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />

            <button
              type="submit"
              disabled={loading || !!successMsg}
              className={`btn-trading ${role === 'seller' ? 'btn-seller' : ''}`}
            >
              {loading
                ? 'Creating Your Account...'
                : role === 'seller'
                  ? '🚀 Start Selling on UniMarket'
                  : '🛍️ Start Trading'}
            </button>
          </form>

          <div className="signup-footer">
            <p>Already have an account? <Link to="/login">Sign in here</Link></p>
          </div>
        </div>
      </main>

      <style>{`
        .signup-page {
          min-height: 100vh;
          background: linear-gradient(160deg, #f8faff 0%, #eef2ff 100%);
          display: flex;
          flex-direction: column;
        }

        .signup-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
        }

        .signup-card {
          width: 100%;
          max-width: 500px;
          text-align: center;
        }

        .signup-header h1 {
          font-size: 3.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 1rem;
          font-family: 'Outfit', sans-serif;
          letter-spacing: -2px;
        }

        .signup-header p {
          color: #64748b;
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 380px;
          margin-left: auto;
          margin-right: auto;
        }

        /* Role Toggle */
        .role-toggle {
          display: flex;
          gap: 0.75rem;
          background: #f1f5f9;
          padding: 0.4rem;
          border-radius: 14px;
          margin-bottom: 1.25rem;
        }

        .role-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #64748b;
          cursor: pointer;
          transition: all 0.25s;
        }

        .role-btn.active {
          background: white;
          color: #1e293b;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .role-btn.seller-active {
          color: #6366f1;
        }

        /* Role Context Banner */
        .role-context {
          font-size: 0.85rem;
          padding: 0.85rem 1.25rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          font-weight: 500;
          line-height: 1.5;
          text-align: left;
          transition: all 0.3s;
        }

        .buyer-context {
          background: rgba(99, 102, 241, 0.08);
          color: #4338ca;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .seller-context {
          background: rgba(16, 185, 129, 0.08);
          color: #065f46;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        /* Form */
        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .signup-input {
          width: 100%;
          padding: 1.1rem 1.5rem;
          background: white;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          font-size: 1rem;
          outline: none;
          transition: all 0.2s;
          color: #1e293b;
          box-sizing: border-box;
        }

        .signup-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
        }

        .signup-input::placeholder {
          color: #94a3b8;
        }

        /* Buttons */
        .btn-trading {
          background: #0f172a;
          color: white;
          padding: 1.15rem;
          border-radius: 14px;
          font-size: 1.1rem;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 0.5rem;
          box-shadow: 0 4px 20px rgba(15, 23, 42, 0.2);
          width: 100%;
        }

        .btn-trading:hover:not(:disabled) {
          background: #1e293b;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.3);
        }

        .btn-trading.btn-seller {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          box-shadow: 0 4px 20px rgba(99, 102, 241, 0.35);
        }

        .btn-trading.btn-seller:hover:not(:disabled) {
          background: linear-gradient(135deg, #4f46e5, #3730a3);
          box-shadow: 0 8px 30px rgba(99, 102, 241, 0.45);
        }

        .btn-trading:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        /* Banners */
        .msg-banner {
          padding: 0.9rem 1.25rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.9rem;
          text-align: left;
        }

        .error-banner {
          background: #fef2f2;
          color: #dc2626;
          border: 1px solid #fee2e2;
        }

        .success-banner {
          background: #f0fdf4;
          color: #16a34a;
          border: 1px solid #bbf7d0;
        }

        /* Footer */
        .signup-footer {
          margin-top: 2rem;
          color: #64748b;
          font-weight: 500;
          font-size: 0.95rem;
        }

        .signup-footer a {
          color: #6366f1;
          text-decoration: none;
          font-weight: 700;
        }

        .signup-footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .signup-header h1 { font-size: 2.5rem; }
          .signup-card { padding: 0 0.5rem; }
        }
      `}</style>
    </div>
  );
};

export default Signup;
