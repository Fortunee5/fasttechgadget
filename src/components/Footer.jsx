import React from 'react';

const Footer = ({ setView }) => {
  return (
    <footer className="footer container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', textAlign: 'left', marginBottom: '80px', gap: '60px' }}>
        <div>
          <h2 style={{ letterSpacing: '-1px', marginBottom: '20px' }}>FEST<span style={{ color: 'var(--primary)' }}>TECH</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>The world's leading provider of advanced consumer electronics and restoration services. Bridging the gap between humans and tomorrow.</p>
        </div>
        <div>
          <h4 style={{ marginBottom: '25px' }}>Store Directory</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '2.5' }}>
            <li className="link-hover" onClick={() => setView('shop')}>New Arrivals</li>
            <li className="link-hover" onClick={() => setView('shop')}>Popular Gadgets</li>
            <li className="link-hover" onClick={() => setView('repair')}>Repair Lab</li>
            <li className="link-hover">Wholesale</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '25px' }}>User Support</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '2.5' }}>
            <li className="link-hover">Shipping Protocol</li>
            <li className="link-hover">Return Policy</li>
            <li className="link-hover">Biometric Privacy</li>
            <li className="link-hover">Contact Support</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '25px' }}>Neural Sync</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>Subscribe for instant firmware updates and drops.</p>
          <div style={{ position: 'relative' }}>
              <input className="input-field" placeholder="Enter Neural ID/Email" style={{ paddingRight: '100px' }} />
              <button className="btn-primary" style={{ position: 'absolute', right: '5px', top: '5px', padding: '8px 15px', fontSize: '0.7rem' }}>SYNC</button>
          </div>
        </div>
      </div>
      <div style={{ padding: '40px 0', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'center' }}>
        <span className="admin-trigger" onClick={() => setView('admin')} style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.7rem' }}>
          &copy; 2026 all right reserved | Fest Tech Global
        </span>
      </div>
    </footer>
  );
};

export default Footer;
