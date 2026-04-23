import React from 'react';
import { ShoppingCart, Trash2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const CartView = ({ cart, updateQuantity, removeFromCart, cartTotal, cartDelivery, setView }) => {
  return (
    <section className="container" style={{ padding: '60px 0' }}>
      <h2 style={{ fontSize: '3rem', marginBottom: '40px', fontWeight: 900 }}>Cart Summary</h2>
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <ShoppingCart size={100} color="rgba(255,255,255,0.05)" />
          <p style={{ margin: '30px 0', fontSize: '1.4rem', color: 'var(--text-muted)' }}>Your cart is empty</p>
          <button className="btn-primary" onClick={() => setView('shop')}>Browse Store</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '50px' }}>
          <div className="cart-items">
            {cart.map(item => (
              <motion.div layout key={item.id} className="glass" style={{ display: 'flex', padding: '25px', marginBottom: '20px', alignItems: 'center', gap: '25px' }}>
                <img src={item.image} style={{ width: '120px', height: '120px', borderRadius: '20px', objectFit: 'cover' }} alt="" />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h4>
                  <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>${item.price}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '5px' }}>Delivery: ${item.delivery}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '5px' }}>
                    <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', color: 'white', padding: '10px', cursor: 'pointer', fontSize: '1.2rem' }}>-</button>
                    <span style={{ width: '30px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', color: 'white', padding: '10px', cursor: 'pointer', fontSize: '1.2rem' }}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'rgba(255,68,68,0.1)', border: 'none', color: '#ff4444', padding: '12px', borderRadius: '12px', cursor: 'pointer' }}>
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="cart-summary glass" style={{ padding: '40px', height: 'fit-content', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '25px', fontSize: '1.5rem' }}>Checkout Breakdown</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'var(--text-muted)' }}>
              <span>Items Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'var(--text-muted)' }}>
              <span>Delivery Fees</span>
              <span>${cartDelivery}</span>
            </div>
            <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '25px', paddingTop: '25px', display: 'flex', justifyContent: 'space-between', fontWeight: '900', fontSize: '2rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>${cartTotal + cartDelivery}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '40px', padding: '20px' }} onClick={() => setView('checkout')}>Secure Checkout</button>
            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> 
                100% Encrypted Transactions
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartView;
