import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGlobalContext } from '../context/GlobalContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { API_URL, addToCart, addToWishlist, user } = useGlobalContext();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const res = await fetch(`${API_URL}/products/${id}`);
            if (res.ok) {
                const data = await res.json();
                setProduct(data);
            } else {
                navigate('/');
            }
        } catch (error) {
            console.error("Error fetching product details", error);
            navigate('/');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loader">Loading...</div>;
    if (!product) return null;

    const isWishlisted = user?.wishlist?.some(item => item.id === product.id);

    return (
        <div className="product-details">
            <img src={product.image} alt={product.name} className="product-details-img" />
            <div className="product-details-info">
                <span className="product-category">{product.category}</span>
                <h1>{product.name}</h1>
                <p style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>{product.description}</p>
                
                <div className="product-details-price">${product.price.toFixed(2)}</div>
                
                <div className="product-details-actions">
                    <button 
                        className="btn btn-primary" 
                        style={{ flex: 1, padding: '1rem', fontSize: '1.125rem' }}
                        onClick={() => addToCart(product.id)}
                    >
                        Add to Cart
                    </button>
                    <button 
                        className={`btn ${isWishlisted ? 'btn-danger' : ''}`}
                        style={{ padding: '1rem', border: '1px solid var(--border)' }}
                        onClick={() => addToWishlist(product.id)}
                    >
                        {isWishlisted ? '♥ Saved' : '♥ Save to Wishlist'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
