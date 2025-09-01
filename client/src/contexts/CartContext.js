import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
  items: [],
  total: 0,
  itemCount: 0
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(
        item => 
          item.product._id === action.payload.product._id && 
          item.size === action.payload.size &&
          item.color?.name === action.payload.color?.name
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item === existingItem
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
          total: state.total + (action.payload.product.price * action.payload.quantity),
          itemCount: state.itemCount + action.payload.quantity
        };
      } else {
        return {
          ...state,
          items: [...state.items, action.payload],
          total: state.total + (action.payload.product.price * action.payload.quantity),
          itemCount: state.itemCount + action.payload.quantity
        };
      }

    case 'REMOVE_ITEM':
      const itemToRemove = state.items.find(
        item => 
          item.product._id === action.payload.productId && 
          item.size === action.payload.size &&
          item.color?.name === action.payload.color?.name
      );

      if (itemToRemove) {
        return {
          ...state,
          items: state.items.filter(item => item !== itemToRemove),
          total: state.total - (itemToRemove.product.price * itemToRemove.quantity),
          itemCount: state.itemCount - itemToRemove.quantity
        };
      }
      return state;

    case 'UPDATE_QUANTITY':
      const itemToUpdate = state.items.find(
        item => 
          item.product._id === action.payload.productId && 
          item.size === action.payload.size &&
          item.color?.name === action.payload.color?.name
      );

      if (itemToUpdate) {
        const quantityDiff = action.payload.quantity - itemToUpdate.quantity;
        return {
          ...state,
          items: state.items.map(item =>
            item === itemToUpdate
              ? { ...item, quantity: action.payload.quantity }
              : item
          ),
          total: state.total + (itemToUpdate.product.price * quantityDiff),
          itemCount: state.itemCount + quantityDiff
        };
      }
      return state;

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0
      };

    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        itemCount: action.payload.itemCount || 0
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: cartData });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  // Add item to cart
  const addToCart = (product, size, color, quantity = 1) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product,
        size,
        color,
        quantity
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (productId, size, color) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: {
        productId,
        size,
        color
      }
    });
  };

  // Update item quantity
  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
    } else {
      dispatch({
        type: 'UPDATE_QUANTITY',
        payload: {
          productId,
          size,
          color,
          quantity
        }
      });
    }
  };

  // Clear cart
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Get cart item count
  const getItemCount = () => {
    return state.itemCount;
  };

  // Get cart total
  const getTotal = () => {
    return state.total;
  };

  // Check if item is in cart
  const isInCart = (productId, size, color) => {
    return state.items.some(
      item => 
        item.product._id === productId && 
        item.size === size &&
        item.color?.name === color?.name
    );
  };

  // Get item quantity
  const getItemQuantity = (productId, size, color) => {
    const item = state.items.find(
      item => 
        item.product._id === productId && 
        item.size === size &&
        item.color?.name === color?.name
    );
    return item ? item.quantity : 0;
  };

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount,
    getTotal,
    isInCart,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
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
