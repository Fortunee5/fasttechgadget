import React, { useState } from 'react';
import { LogOut, Trash2, User, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminPanel = ({ 
  isAdmin, 
  setIsAdmin, 
  products, 
  deleteProduct, 
  addProduct, 
  orders, 
  categories 
}) => {
  const [tab, setTab] = useState('products'); 
  const [newP, setNewP] = useState({ name: '', price: '', category: 'phones', image: '', delivery: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addProduct({ ...newP, price: Number(newP.price), delivery: Number(newP.delivery) });
    setNewP({ name: '', price: '', category: 'phones', image: '', delivery: '' });
    alert('Product Synchronized!');
  };

  if (!isAdmin) {
    const [login, setLogin] = useState({ user: '', pass: '' });
    const handleLogin = (e) => {
      e.preventDefault();
      if (login.user === 'sUpRemeaDmin' && login.pass === '83pPasswOrd') {
        setIsAdmin(true);
      } else {
        alert('Access Denied. Biometric Mismatch.');
      }
    };
    return (
      <section className="container flex-center" style={{ minHeight: '80vh' }}>
        <motion.form initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass" style={{ padding: '60px', width: '450px' }} onSubmit={handleLogin}>
          <h2 style={{ marginBottom: '30px', textAlign: 'center', fontSize: '2rem' }}>Core Access</h2>
          <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '8px', display: 'block' }}>ID CREDENTIALS</label>
              <input className="input-field" placeholder="Username" value={login.user} onChange={e => setLogin({...login, user: e.target.value})} />
          </div>
          <div style={{ marginBottom: '30px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '8px', display: 'block' }}>SECURITY PHRASE</label>
              <input className="input-field" placeholder="Password" type="password" value={login.pass} onChange={e => setLogin({...login, pass: e.target.value})} />
          </div>
          <button className="btn-primary" style={{ width: '100%', padding: '15px' }}>Authorize Login</button>
        </motion.form>
      </section>
    );
  }

  return (
    <section className="container" style={{ padding: '60px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
        <div>
            <h1 style={{ fontSize: '3rem', fontWeight: 900 }}>Control Center</h1>
            <p style={{ color: 'var(--primary)' }}>Fest Tech Operations Panel v4.0.2</p>
        </div>
        <button className="btn-primary" style={{ background: 'rgba(255,68,68,0.1)', color: '#ff4444', border: '1px solid #ff4444' }} onClick={() => setIsAdmin(false)}>
          <LogOut size={18} style={{ marginRight: '10px' }} /> Terminal Exit
        </button>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}>
        <button onClick={() => setTab('products')} style={{ border: 'none', background: tab === 'products' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: tab === 'products' ? 'black' : 'white', padding: '12px 25px', cursor: 'pointer', borderRadius: '12px', fontWeight: 'bold' }}>Inventory Management</button>
        <button onClick={() => setTab('orders')} style={{ border: 'none', background: tab === 'orders' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: tab === 'orders' ? 'black' : 'white', padding: '12px 25px', cursor: 'pointer', borderRadius: '12px', fontWeight: 'bold' }}>Client Orders ({orders.length})</button>
      </div>

      {tab === 'products' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
          <div className="glass" style={{ padding: '40px' }}>
            <h3 style={{ marginBottom: '30px', color: 'var(--primary)' }}>Register New Gadget</h3>
            <form onSubmit={handleAdd}>
              <input className="input-field" placeholder="Product Name" required value={newP.name} onChange={e => setNewP({...newP, name: e.target.value})} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <input className="input-field" placeholder="Price ($)" type="number" required value={newP.price} onChange={e => setNewP({...newP, price: e.target.value})} />
                  <input className="input-field" placeholder="Delivery Fee ($)" type="number" required value={newP.delivery} onChange={e => setNewP({...newP, delivery: e.target.value})} />
              </div>
              <select className="input-field" value={newP.category} onChange={e => setNewP({...newP, category: e.target.value})}>
                {categories.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className="input-field" placeholder="Image Assets URL" value={newP.image} onChange={e => setNewP({...newP, image: e.target.value})} />
              <button className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>Deploy to Store</button>
            </form>
          </div>
          <div className="glass" style={{ padding: '40px', maxHeight: '700px', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '30px' }}>Active Inventory</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {products.map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <img src={p.image} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} alt="" />
                      <div>
                          <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{p.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>${p.price}</div>
                      </div>
                  </div>
                  <button onClick={() => deleteProduct(p.id)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}><Trash2 size={20} /></button>
                  </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="orders-list">
          {orders.length === 0 ? (
              <div className="glass" style={{ padding: '60px', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-muted)' }}>No incoming transmissions detected.</p>
              </div>
          ) : orders.map(order => (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} key={order.id} className="glass" style={{ padding: '40px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '20px' }}>
                <div>
                    <h3 style={{ fontSize: '1.5rem' }}>Manifest: {order.code}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Timestamp: {order.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <span style={{ background: 'var(--primary)', color: 'black', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>{order.status.toUpperCase()}</span>
                    <h3 style={{ marginTop: '10px', color: 'var(--primary)' }}>${order.total}</h3>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                <div>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '15px', fontSize: '1rem' }}>Client Logistics</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <p style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><User size={16} /> {order.user.name}</p>
                      <p style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Phone size={16} /> {order.user.phone}</p>
                      <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem' }}><MapPin size={16} /> {order.user.address}, {order.user.city}</p>
                      <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', fontSize: '0.85rem' }}>
                          <strong>Method:</strong> {order.user.payment === 'pod' ? 'Pay on Delivery' : 'Paid Online'}
                      </div>
                  </div>
                </div>
                <div>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '15px', fontSize: '1rem' }}>Requested Units</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {order.items.map((it) => (
                      <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', padding: '8px 0', borderBottom: '1px dotted var(--glass-border)' }}>
                          <span>{it.name}</span>
                          <span style={{ fontWeight: 'bold' }}>x{it.quantity}</span>
                      </div>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminPanel;
