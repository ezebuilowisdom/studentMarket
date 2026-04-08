import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Store, ShieldAlert, ArrowRight, Mail, Lock, Tag } from 'lucide-react';
import Navbar from '../components/Navbar';
import { supabase } from '../lib/supabase';

const Signup: React.FC = () => {
  const [role, setRole] = useState<'buyer' | 'seller' | 'admin'>('buyer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    
    try {
      // 1. Authenticate with Supabase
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

      // When confirmation is off, the user might be created right away
      if (authData.user) {
        // 2. Insert into the custom users table we built for the application
        const { error: dbError } = await supabase.from('users').insert({
          id: authData.user.id,
          name: name,
          email: email,
          role: role
        });
        
        if (dbError) throw dbError;
        
        // 3. Fallback logic for client-side role memory
        localStorage.setItem('userRole', role);
        localStorage.setItem('isLoggedIn', 'true');
        
        // Route to the appropriate dashboard
        alert('Welcome to UniMarket! Your account is created in the Database.');
        if (role === 'admin') navigate('/admin-panel');
        else if (role === 'seller') navigate('/seller-dashboard');
        else navigate('/');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Navbar />
      
      <main className="login-main premium-container animate-fade">
         <div className="login-card-container">
            <div className="login-visual glass-card" style={{background: 'radial-gradient(at bottom right, #4f46e5, #0f172a)'}}>
               <div className="v-content">
                  <User size={48} color="white"/>
                  <h2>Join UniMarket</h2>
                  <p>Register to start buying, selling, or administrating the premier student marketplace.</p>
                  <ul className="login-bullets">
                     <li>✨ Connect with campus peers</li>
                     <li>✨ Secure verified transactions</li>
                     <li>✨ Build your student business</li>
                  </ul>
               </div>
            </div>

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
                  <h1>Create Account</h1>
                  <p>Register as a <strong>{role.toUpperCase()}</strong> to continue.</p>
               </div>

               {errorMsg && (
                 <div style={{background: '#fef2f2', color: '#ef4444', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', fontWeight: 600}}>
                    {errorMsg}
                 </div>
               )}

               <form onSubmit={handleSignup} className="login-form">
                  <div className="form-group">
                     <label>Full Name</label>
                     <div className="input-with-icon">
                        <Tag size={18}/>
                        <input 
                          type="text" 
                          placeholder="e.g. Amaan Mensah" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required 
                        />
                     </div>
                  </div>

                  <div className="form-group">
                     <label>Student Email / Admin Email</label>
                     <div className="input-with-icon">
                        <Mail size={18}/>
                        <input 
                          type="email" 
                          placeholder="student@uew.edu.gh" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required 
                        />
                     </div>
                  </div>

                  <div className="form-group">
                     <label>Secure Password</label>
                     <div className="input-with-icon">
                        <Lock size={18}/>
                        <input 
                          type="password" 
                          placeholder="••••••••" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required 
                          minLength={6}
                        />
                     </div>
                  </div>

                  <button type="submit" disabled={loading} className={`btn-primary btn-login-submit ${role === 'admin' ? 'btn-admin' : ''}`}>
                     {loading ? 'Creating Account...' : <>Complete Registration <ArrowRight size={18}/></>}
                  </button>
               </form>

               <div className="login-divider">
                  <span>OR</span>
               </div>

               <p className="signup-prompt">
                  Already part of UniMarket? <Link to="/login">Sign in here</Link>
               </p>
            </div>
         </div>
      </main>
    </div>
  );
};

export default Signup;
