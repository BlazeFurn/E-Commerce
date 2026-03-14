import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products, loading } = useGlobalContext();

  if (loading) return <div className="loader">Loading products...</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Featured Products</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
