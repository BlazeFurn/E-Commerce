import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobalContext } from '../context/GlobalContext';
import { Trash2 } from 'lucide-react';

const Cart = () => {
    const { user, removeFromCart } = useGlobalContext();

    const cartItems = user?.cart || [];
    const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (cartItems.length === 0) {
        return (
            <div className="empty-state">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Shopping Cart ({cartItems.length} items)</h1>
            <div className="cart-container">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} className="cart-item-img" />
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p>${item.price.toFixed(2)}</p>
                                <p style={{ color: 'var(--text-muted)' }}>Quantity: {item.quantity}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '1rem' }}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                                <button 
                                    className="btn btn-danger"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <Trash2 size={16} /> Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="cart-summary-row" style={{ marginTop: '2rem' }}>
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="cart-summary-row">
                        <span>Tax</span>
                        <span>${(total * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="cart-summary-row cart-summary-total">
                        <span>Total</span>
                        <span>${(total * 1.08).toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '2rem', padding: '1rem', fontSize: '1.125rem' }}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
