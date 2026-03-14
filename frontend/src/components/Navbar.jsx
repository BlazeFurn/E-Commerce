import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, Store } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

const Navbar = () => {
  const { user } = useGlobalContext();

  const cartCount = user?.cart?.reduce((acc, item) => acc + item.quantity, 0) || 0;
  const wishlistCount = user?.wishlist?.length || 0;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="nav-brand">
          <Store className="w-8 h-8" />
          <span>LuxeStore</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/wishlist" className="nav-link">
            <Heart className="w-6 h-6" />
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="nav-link">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </Link>
          <Link to="/profile" className="nav-link">
            <User className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
