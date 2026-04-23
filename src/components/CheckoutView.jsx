import React, { useState } from 'react';
import { CreditCard, Package } from 'lucide-react';

const CheckoutView = ({ cart, cartTotal, cartDelivery, handleCheckout }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: 'New York', payment: 'online' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    handleCheckout(form);
  };

  return (
    <section className="container" style={{ padding: '60px 0' }}>
      <h2 style={{ fontSize: '3rem', marginBottom: '40px', fontWeight: 900 }}>Finalize Order</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 450px', gap: '50px' }}>
        <div className="glass" style={{ padding: '50px' }}>
          <h3 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Delivery Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <input className="input-field" placeholder="Full Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <input className="input-field" placeholder="Email Address" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              <input className="input-field" placeholder="Phone Number" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              <select className="input-field" value={form.city} onChange={e => setForm({...form, city: e.target.value})}>
                  <option value="Lagos">Lagos</option>
                  <option value="New York">New York</option>
                  <option value="London">London</option>
                  <option value="Tokyo">Tokyo</option>
                  <option value="Abuja">Abuja</option>
                  <option value="Dubai">Dubai</option>
              </select>
          </div>
          <input className="input-field" placeholder="Full Street Address" required value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          
          <h3 style={{ margin: '40px 0 25px', color: 'var(--primary)' }}>Select Payment Architecture</h3>
          <div style={{ display: 'flex', gap: '20px' }}>
            <label className="glass" style={{ flex: 1, padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', cursor: 'pointer', border: form.payment === 'online' ? '2px solid var(--primary)' : '1px solid var(--glass-border)', transition: '0.3s' }}>
              <input type="radio" name="pay" checked={form.payment === 'online'} onChange={() => setForm({...form, payment: 'online'})} style={{ display: 'none' }} />
              <CreditCard size={32} color={form.payment === 'online' ? 'var(--primary)' : 'white'} /> 
              <span style={{ fontWeight: 'bold' }}>Instant Payment</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center' }}>Secure credit/debit or crypto</span>
            </label>
            <label className="glass" style={{ flex: 1, padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', cursor: 'pointer', border: form.payment === 'pod' ? '2px solid var(--primary)' : '1px solid var(--glass-border)', transition: '0.3s' }}>
              <input type="radio" name="pay" checked={form.payment === 'pod'} onChange={() => setForm({...form, payment: 'pod'})} style={{ display: 'none' }} />
              <Package size={32} color={form.payment === 'pod' ? 'var(--primary)' : 'white'} /> 
              <span style={{ fontWeight: 'bold' }}>Pay on Delivery</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center' }}>Pay when the courier arrives</span>
            </label>
          </div>
        </div>
        
        <div className="glass" style={{ padding: '40px', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '25px' }}>Final Summary</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0', fontSize: '0.95rem' }}>
              <span>{item.name} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span></span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '30px', paddingTop: '30px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '1.8rem' }}>
                <span>Total Due</span>
                <span style={{ color: 'var(--primary)' }}>${cartTotal + cartDelivery}</span>
             </div>
             <div className="glass" style={{ marginTop: '30px', padding: '20px', fontSize: '0.85rem', background: 'rgba(0,0,255,0.05)' }}>
                <strong>Payment Note:</strong> {form.payment === 'online' ? 'Fest Tech uses standard 2026 gateways. You will be redirected shortly.' : 'Our courier will verify the gadget with you before payment.'}
             </div>
             <button className="btn-primary" style={{ width: '100%', marginTop: '30px', padding: '20px' }}>Authorize Transaction</button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default CheckoutView;
