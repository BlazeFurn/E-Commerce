import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
    const { user } = useGlobalContext();
    const wishlist = user?.wishlist || [];

    if (wishlist.length === 0) {
        return (
            <div className="empty-state">
                <h2>Your Wishlist is Empty</h2>
                <p>Save items you like here to purchase them later.</p>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>My Wishlist ({wishlist.length})</h1>
            <div className="product-grid">
                {wishlist.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default Wishlist;
