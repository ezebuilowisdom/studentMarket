import React from 'react';
import Navbar from '../components/Navbar';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      <Navbar />
      
      <header className="page-header premium-container animate-fade">
         <h1 className="section-title">Get in Touch</h1>
         <p>Have questions or need support? Our team is here to help.</p>
      </header>

      <main className="contact-main premium-container">
         <div className="contact-grid">
            <div className="contact-info glass-card animate-fade">
               <h2>Contact Information</h2>
               <p>Reach out to us through any of these academic support channels.</p>
               <div className="info-list">
                  <div className="info-item">
                     <span className="info-icon"><Mail size={20}/></span>
                     <div>
                        <strong>Support Email</strong>
                        <p>support@unimarket.edu</p>
                     </div>
                  </div>
                  <div className="info-item">
                     <span className="info-icon"><Phone size={20}/></span>
                     <div>
                        <strong>Help Line</strong>
                        <p>+233 555 123 456</p>
                     </div>
                  </div>
                  <div className="info-item">
                     <span className="info-icon"><MapPin size={20}/></span>
                     <div>
                        <strong>Campus Office</strong>
                        <p>Central University, West Wing Room 402</p>
                     </div>
                  </div>
               </div>
               <div className="social-links-contact">
                  <div className="sc-icon">X</div>
                  <div className="sc-icon">IG</div>
                  <div className="sc-icon">FB</div>
               </div>
            </div>

            <form className="contact-form glass-card animate-fade" style={{animationDelay: '0.2s'}}>
               <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Amaan Mensah" />
               </div>
               <div className="form-group">
                  <label>Student Email</label>
                  <input type="email" placeholder="amaan@student.edu" />
               </div>
               <div className="form-group">
                  <label>Subject</label>
                  <select>
                     <option>General Inquiry</option>
                     <option>Technical Support</option>
                     <option>Report a Shop</option>
                     <option>Become a Brand Campus Rep</option>
                  </select>
               </div>
               <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Tell us what's on your mind..." rows={5}></textarea>
               </div>
               <button type="submit" className="btn-primary btn-full-contact">
                  Send Message <Send size={18}/>
               </button>
            </form>
         </div>
      </main>

      <style>{`
        .contact-page { background: #f8fafc; min-height: 100vh; }
        .page-header { padding: 4rem 0 3rem; text-align: center; }
        .page-header h1 { font-size: 3.5rem; margin-bottom: 1rem; }
        
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 3rem; margin-bottom: 6rem; align-items: stretch; }
        .contact-info { padding: 3rem; background: var(--surface-dark); color: white; border: none; }
        .contact-info h2 { font-size: 2rem; margin-bottom: 1rem; color: white !important; }
        .info-list { margin: 3rem 0; display: flex; flex-direction: column; gap: 2rem; }
        .info-item { display: flex; align-items: flex-start; gap: 1.5rem; }
        .info-icon { background: rgba(255, 255, 255, 0.1); width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--primary); }
        .info-item strong { display: block; margin-bottom: 0.2rem; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; }
        .info-item p { font-size: 1.1rem; color: white; font-weight: 600; }
        .social-links-contact { display: flex; gap: 1rem; margin-top: auto; }
        .sc-icon { width: 40px; height: 40px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.2); display: flex; align-items: center; justify-content: center; font-weight: 900; color: white; cursor: pointer; transition: all 0.3s; }
        .sc-icon:hover { border-color: var(--primary); color: var(--primary); }

        .contact-form { padding: 3rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.75rem; font-weight: 600; font-size: 0.9rem; color: var(--text-main); }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 1rem 1.25rem; border-radius: 12px; border: 1px solid var(--border-light); font-size: 1rem; outline: none; transition: border-color 0.3s; background: #f8fafc; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--primary); background: white; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.08); }
        .btn-full-contact { justify-content: center; padding: 1.25rem; font-size: 1.1rem; margin-top: 1rem; }

        @media (max-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-info { padding: 2rem; }
          .contact-form { padding: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
