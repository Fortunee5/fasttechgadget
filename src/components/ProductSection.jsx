import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductSection = ({ 
  products, 
  activeCategory, 
  setActiveCategory, 
  searchQuery, 
  setSearchQuery, 
  addToCart, 
  categories 
}) => {
  const filtered = products.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section className="container" style={{ padding: '60px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
        <div className="categories" style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              style={{
                background: activeCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                border: 'none', color: activeCategory === cat ? 'black' : 'white', padding: '10px 24px', borderRadius: '30px', cursor: 'pointer',
                textTransform: 'capitalize', transition: '0.3s', fontWeight: 'bold'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="search-box glass" style={{ display: 'flex', alignItems: 'center', padding: '8px 20px', borderRadius: '30px', flex: '1', maxWidth: '400px' }}>
          <Search size={18} color="#aaa" />
          <input 
            type="text" 
            placeholder="Search gadgets (e.g. Quantum)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ background: 'none', border: 'none', color: 'white', padding: '8px', outline: 'none', width: '100%' }} 
          />
        </div>
      </div>

      <div className="grid-products">
        {filtered.length > 0 ? filtered.map((product, idx) => (
          <motion.div 
            key={product.id} 
            className="glass glass-hover" 
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05, type: 'spring', stiffness: 100 }}
            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ position: 'relative' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '260px', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.75rem' }}>
                  ${product.delivery} Delivery
              </div>
            </div>
            <div style={{ padding: '25px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--primary)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px' }}>{product.category}</span>
              <h3 style={{ margin: '12px 0', fontSize: '1.4rem' }}>{product.name}</h3>
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: '900', color: 'var(--primary)' }}>${product.price}</span>
                <button className="btn-primary" style={{ padding: '10px 20px' }} onClick={() => addToCart(product)}>Add To Cart</button>
              </div>
            </div>
          </motion.div>
        )) : (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '100px 0' }}>
              <p style={{ color: 'var(--text-muted)' }}>No gadgets found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
