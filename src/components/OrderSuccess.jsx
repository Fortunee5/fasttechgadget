import React from 'react';
import { ShieldCheck, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccess = ({ lastOrderCode, setView }) => {
  return (
    <section className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', textAlign: 'center' }}>
      <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 10 }}>
        <div style={{ background: 'linear-gradient(45deg, var(--primary), var(--secondary))', padding: '40px', borderRadius: '50%', display: 'inline-block', marginBottom: '40px', boxShadow: '0 0 50px rgba(0,242,255,0.5)' }}>
            <ShieldCheck size={80} color="black" />
        </div>
      </motion.div>
      <h2 style={{ fontSize: '4rem', marginBottom: '20px', fontWeight: 900 }}>Transmission Complete!</h2>
      <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)' }}>Security Code: <strong style={{ color: 'var(--primary)', letterSpacing: '2px' }}>{lastOrderCode}</strong></p>
      <div className="glass" style={{ marginTop: '40px', padding: '30px', maxWidth: '600px' }}>
          <p>Your order is now being processed by our automated fulfillment center. Expect delivery within the next 24 solar hours.</p>
      </div>
      <button className="btn-primary" style={{ marginTop: '50px', padding: '15px 40px' }} onClick={() => setView('home')}>Back To Gateway</button>
    </section>
  );
};

export default OrderSuccess;
