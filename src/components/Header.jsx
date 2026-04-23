import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ setView, cart, isAdmin }) => {
  return (
    <nav className="glass sticky-nav container" style={{ 
      position: 'sticky', top: '20px', zIndex: 1000, 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '15px 30px', marginBottom: '40px', marginTop: '20px'
    }}>
      <div className="logo" style={{ fontSize: '1.8rem', fontWeight: '900', cursor: 'pointer', letterSpacing: '-1px' }} onClick={() => setView('home')}>
        FEST<span style={{ color: 'var(--primary)', fontWeight: '300' }}>TECH</span>
      </div>
      <div className="nav-links" style={{ display: 'flex', gap: '40px' }}>
        <span className="link-hover" style={{ fontWeight: 600 }} onClick={() => setView('shop')}>Shop</span>
        <span className="link-hover" style={{ fontWeight: 600 }} onClick={() => setView('repair')}>Repairs</span>
      </div>
      <div className="nav-actions" style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        <div className="cart-icon" style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setView('cart')}>
          <ShoppingCart size={24} />
          {cart.length > 0 && (
            <motion.span 
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              style={{ 
                position: 'absolute', top: '-10px', right: '-10px', 
                background: 'var(--accent)', borderRadius: '50%', 
                padding: '2px 8px', fontSize: '0.75rem', fontWeight: 'bold'
              }}>{cart.length}</motion.span>
          )}
        </div>
        {isAdmin && (
          <div className="admin-badge" onClick={() => setView('admin')} style={{ cursor: 'pointer', color: 'var(--primary)', background: 'rgba(0,242,255,0.1)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem', border: '1px solid var(--primary)' }}>
            Admin Active
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
