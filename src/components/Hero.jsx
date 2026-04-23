import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ setView }) => {
  return (
    <section className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span style={{ background: 'rgba(112,0,255,0.2)', color: 'var(--secondary)', padding: '8px 20px', borderRadius: '30px', fontSize: '0.9rem', fontWeight: 'bold', border: '1px solid var(--secondary)' }}>
          NEW 2026 COLLECTION ARRIVED
        </span>
        <h1 style={{ fontSize: '5rem', margin: '30px 0 20px', fontWeight: '900', lineHeight: 1.1 }}>
          The Future is <br />
          <span style={{ color: 'var(--primary)', textShadow: '0 0 30px rgba(0,242,255,0.3)' }}>Fest Tech Gadgets</span>
        </h1>
        <p style={{ fontSize: '1.3rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 50px' }}>
          Explore the pinnacle of human engineering. From neuro-linked phones to quantum computing laptops. Experience tomorrow, today.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => setView('shop')} style={{ padding: '18px 40px' }}>Shop Gadgets</button>
          <button className="btn-primary" onClick={() => setView('repair')} style={{ background: 'transparent', border: '1px solid var(--glass-border)', padding: '18px 40px' }}>Repair Services</button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
