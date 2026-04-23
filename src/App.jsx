import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductSection from './components/ProductSection';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import OrderSuccess from './components/OrderSuccess';
import RepairView from './components/RepairView';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Quantum Phone X', price: 1299, category: 'phones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', delivery: 25 },
  { id: 2, name: 'Nebula Pro Laptop', price: 2499, category: 'laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', delivery: 50 },
  { id: 3, name: 'Zenith Desktop S1', price: 3200, category: 'desktop', image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800', delivery: 100 },
  { id: 4, name: 'Pulse Speaker G2', price: 200, category: 'bluetooth speakers', image: 'https://images.unsplash.com/photo-1767796427185-ada2bf414860?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyEME9M9cSy9FvfHvcx2gMPkp1H5Dj4YaKufPRsAyon8Tf', delivery: 15 },
  { id: 5, name: 'Titan Gaming Console', price: 599, category: 'games', image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800', delivery: 30 },
  { id: 6, name: 'Aura Watch Series 5', price: 349, category: 'accessories', image: 'https://images.unsplash.com/photo-1544117518-30dd0575cbb1?w=800', delivery: 10 },
];

const CATEGORIES = ['all', 'phones', 'laptop', 'desktop', 'games', 'bluetooth speakers', 'accessories'];

const App = () => {
  const [products, setProducts] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('fest_tech_products') : null;
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('fest_tech_orders') : null;
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState([]);
  const [view, setView] = useState('home'); 
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastOrderCode, setLastOrderCode] = useState('');

  useEffect(() => {
    localStorage.setItem('fest_tech_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fest_tech_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartDelivery = cart.reduce((sum, item) => sum + (item.delivery * item.quantity), 0);

  const handleCheckout = (userData) => {
    const orderCode = 'FEST-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const newOrder = {
      id: Date.now(),
      code: orderCode,
      items: [...cart],
      total: cartTotal + cartDelivery,
      user: userData,
      status: 'pending',
      date: new Date().toLocaleString()
    };
    setOrders([newOrder, ...orders]);
    setLastOrderCode(orderCode);
    setCart([]);
    setView('order-success');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
  };

  return (
    <div className="App" style={{ background: 'radial-gradient(circle at 50% 0%, #1a1a2e 0%, #050505 100%)' }}>
      <Header setView={setView} cart={cart} isAdmin={isAdmin} />
      
      <main style={{ minHeight: '80vh' }}>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Hero setView={setView} />
              <Features />
              <ProductSection 
                products={products} 
                activeCategory={activeCategory} 
                setActiveCategory={setActiveCategory} 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery} 
                addToCart={addToCart} 
                categories={CATEGORIES} 
              />
              <RepairView />
            </motion.div>
          )}
          {view === 'shop' && (
            <motion.div key="shop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProductSection 
                products={products} 
                activeCategory={activeCategory} 
                setActiveCategory={setActiveCategory} 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery} 
                addToCart={addToCart} 
                categories={CATEGORIES} 
              />
            </motion.div>
          )}
          {view === 'repair' && (
            <motion.div key="repair" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <RepairView />
            </motion.div>
          )}
          {view === 'cart' && (
            <motion.div key="cart" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <CartView 
                cart={cart} 
                updateQuantity={updateQuantity} 
                removeFromCart={removeFromCart} 
                cartTotal={cartTotal} 
                cartDelivery={cartDelivery} 
                setView={setView} 
              />
            </motion.div>
          )}
          {view === 'checkout' && (
            <motion.div key="checkout" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <CheckoutView 
                cart={cart} 
                cartTotal={cartTotal} 
                cartDelivery={cartDelivery} 
                handleCheckout={handleCheckout} 
              />
            </motion.div>
          )}
          {view === 'order-success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <OrderSuccess lastOrderCode={lastOrderCode} setView={setView} />
            </motion.div>
          )}
          {view === 'admin' && (
            <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AdminPanel 
                isAdmin={isAdmin} 
                setIsAdmin={setIsAdmin} 
                products={products} 
                deleteProduct={deleteProduct} 
                addProduct={addProduct} 
                orders={orders} 
                categories={CATEGORIES} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer setView={setView} />
      
      <style>{`
        .sticky-nav { transition: all 0.3s ease; }
        .link-hover { cursor: pointer; position: relative; transition: 0.3s; }
        .link-hover:hover { color: var(--primary); }
        .link-hover:after {
          content: ''; position: absolute; width: 0; height: 2px;
          bottom: -5px; left: 0; background-color: var(--primary); transition: width 0.3s;
        }
        .link-hover:hover:after { width: 100%; }
        ul { list-style: none; }
        @media (max-width: 768px) {
           h1 { font-size: 3rem !important; }
           .grid-products { grid-template-columns: 1fr !important; }
           footer .container { grid-template-columns: 1fr !important; text-align: center !important; }
           .cart-summary { position: static !important; width: 100% !important; }
           form { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
