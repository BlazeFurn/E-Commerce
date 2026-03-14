import React, { createContext, useState, useEffect, useContext } from 'react';

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
        setLoading(true);
        const [productsRes, userRes] = await Promise.all([
            fetch(`${API_URL}/products`),
            fetch(`${API_URL}/user`)
        ]);

        if (productsRes.ok) {
            const productsData = await productsRes.json();
             setProducts(productsData);
        }
        
        if (userRes.ok) {
             const userData = await userRes.json();
             setUser(userData);
        }
    } catch (error) {
        console.error("Failed to fetch initial data:", error);
    } finally {
        setLoading(false);
    }
  };

  const addToCart = async (productId) => {
      try {
          const res = await fetch(`${API_URL}/user/cart`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId })
          });
          if (res.ok) {
               const updatedCart = await res.json();
               setUser(prev => ({ ...prev, cart: updatedCart }));
          }
      } catch (error) {
          console.error("Failed to add to cart:", error);
      }
  };

  const removeFromCart = async (productId) => {
      try {
          const res = await fetch(`${API_URL}/user/cart/${productId}`, {
              method: 'DELETE'
          });
          if (res.ok) {
              const updatedCart = await res.json();
               setUser(prev => ({ ...prev, cart: updatedCart }));
          }
      } catch (error) {
          console.error("Failed to remove from cart:", error);
      }
  };

   const addToWishlist = async (productId) => {
      try {
          const res = await fetch(`${API_URL}/user/wishlist`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId })
          });
          if (res.ok) {
               const updatedWishlist = await res.json();
               setUser(prev => ({ ...prev, wishlist: updatedWishlist }));
          }
      } catch (error) {
          console.error("Failed to add to wishlist:", error);
      }
  };

  const removeFromWishlist = async (productId) => {
      try {
          const res = await fetch(`${API_URL}/user/wishlist/${productId}`, {
              method: 'DELETE'
          });
          if (res.ok) {
              const updatedWishlist = await res.json();
               setUser(prev => ({ ...prev, wishlist: updatedWishlist }));
          }
      } catch (error) {
          console.error("Failed to remove from wishlist:", error);
      }
  };

  const value = {
      products,
      user,
      loading,
      addToCart,
      removeFromCart,
      addToWishlist,
      removeFromWishlist,
      API_URL
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
};
