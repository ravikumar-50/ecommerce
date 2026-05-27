import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import api from '../services/api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user, token } = useAuth();
  const { showToast } = useToast();
  
  // Initialize state from localstorage
  const [cartItems, setCartItems] = useState(() => {
    const localCart = localStorage.getItem('quickcart_cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  const isInitialMount = useRef(true);

  // Sync state to localstorage whenever it changes
  useEffect(() => {
    localStorage.setItem('quickcart_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Fetch cart from DB on login / user change
  useEffect(() => {
    const fetchDBCart = async () => {
      if (!token || !user) return;
      try {
        const response = await api.get('/cart');
        const dbItems = response.data.items || [];
        
        // Convert db response structure [{ product: {...}, quantity: N }]
        // to a flat structure inside client
        const flatDBItems = dbItems.map(item => ({
          product: item.product,
          quantity: item.quantity
        })).filter(item => item.product !== null); // Filter out any deleted products

        // Smart merge: if client has local items, we merge them with DB items
        if (cartItems.length > 0) {
          const merged = [...flatDBItems];
          
          cartItems.forEach(localItem => {
            const index = merged.findIndex(
              dbItem => dbItem.product._id === localItem.product._id
            );
            if (index > -1) {
              // If item is in both, we take the larger quantity
              merged[index].quantity = Math.max(merged[index].quantity, localItem.quantity);
            } else {
              merged.push(localItem);
            }
          });

          setCartItems(merged);
          // Sync merged cart back to database
          await api.post('/cart', {
            items: merged.map(item => ({
              product: item.product._id,
              quantity: item.quantity
            }))
          });
          showToast('Synced your offline cart to your account!', 'success');
        } else {
          setCartItems(flatDBItems);
        }
      } catch (error) {
        console.error('Error syncing cart with database:', error);
      }
    };

    fetchDBCart();
  }, [token, user]);

  // Sync to database on local cart changes (excluding initial load and user switches)
  const syncToDB = async (itemsToSync) => {
    if (!token || !user) return;
    try {
      await api.post('/cart', {
        items: itemsToSync.map(item => ({
          product: item.product._id,
          quantity: item.quantity
        }))
      });
    } catch (error) {
      console.error('Failed to sync cart updates to server:', error);
    }
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product._id === product._id);
      let updated;
      
      if (existingIndex > -1) {
        updated = prev.map((item, idx) => 
          idx === existingIndex 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        showToast(`Increased "${product.name}" quantity in cart.`, 'success');
      } else {
        updated = [...prev, { product, quantity }];
        showToast(`Added "${product.name}" to cart.`, 'success');
      }

      // Trigger server sync
      syncToDB(updated);
      return updated;
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const product = prev.find(item => item.product._id === productId)?.product;
      const updated = prev.filter(item => item.product._id !== productId);
      if (product) {
        showToast(`Removed "${product.name}" from cart.`, 'info');
      }
      syncToDB(updated);
      return updated;
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => {
      const updated = prev.map(item => 
        item.product._id === productId 
          ? { ...item, quantity }
          : item
      );
      syncToDB(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    syncToDB([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
