import React from 'react';
import { Smartphone, Laptop } from 'lucide-react';
import { motion } from 'framer-motion';

const RepairView = () => {
  return (
    <section className="container" style={{ padding: '100px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h2 style={{ fontSize: '4rem', marginBottom: '25px', fontWeight: 900 }}>Gadget Restoration</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
              Specialized lab for microscopic repairs and component replacements. We restore any tech to factory-zero state.
            </p>
        </motion.div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
        <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(0,242,255,0.1)', padding: '25px', borderRadius: '50%' }}>
            <Smartphone size={64} color="var(--primary)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Mobile Units</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Nano-glass replacement, battery cell rejuvenation, and software debugging.</p>
            <button className="btn-primary">Initiate Repair</button>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(112,0,255,0.1)', padding: '25px', borderRadius: '50%' }}>
            <Laptop size={64} color="var(--secondary)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Computing Hubs</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Logic board surgery, liquid damage extraction, and thermal cooling upgrades.</p>
            <button className="btn-primary" style={{ background: 'linear-gradient(45deg, var(--secondary), var(--accent))' }}>Initiate Repair</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RepairView;
