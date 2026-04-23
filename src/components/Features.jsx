import React from 'react';
import { Zap, ShieldCheck, Truck, Cpu } from 'lucide-react';

const Features = () => {
  const features = [
    { icon: <Zap color="var(--primary)" />, title: 'Lightning Fast', desc: 'Next-gen delivery in under 24 hours.' },
    { icon: <ShieldCheck color="var(--primary)" />, title: 'Secure Assets', desc: 'Multi-layer encryption on all payments.' },
    { icon: <Truck color="var(--primary)" />, title: 'Global Shipping', desc: 'We reach every corner of the globe.' },
    { icon: <Cpu color="var(--primary)" />, title: 'Tech Support', desc: 'AI-driven 24/7 technical assistance.' }
  ];

  return (
    <section className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', margin: '50px auto' }}>
      {features.map((f, i) => (
        <div key={i} className="glass" style={{ padding: '30px', textAlign: 'center' }}>
          <div style={{ marginBottom: '15px' }}>{f.icon}</div>
          <h4 style={{ marginBottom: '10px' }}>{f.title}</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;
