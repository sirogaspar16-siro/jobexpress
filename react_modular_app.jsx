// Complete React Modular App

// package.json
{
  "name": "react-modular-app",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "tailwindcss": "^3.3.2"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}

// hooks/useCart.js
import { useState, useEffect } from 'react';

function useCart() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => setCart(prev => [...prev, product]);
  const removeFromCart = (index) => setCart(prev => prev.filter((_, i) => i !== index));
  const clearCart = () => setCart([]);
  const toggleCart = () => setShowCart(prev => !prev);

  return { cart, addToCart, removeFromCart, clearCart, showCart, toggleCart };
}

export default useCart;

// components/CartDrawer.jsx
import React from 'react';

function CartDrawer({ cartHook }) {
  if (!cartHook) return null;

  return (
    <>
      {/* Overlay escuro */}
      {cartHook.showCart && (
        <div
          onClick={cartHook.toggleCart}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        />
      )}

      {/* Drawer deslizante */}
      <div
        className={`fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          cartHook.showCart ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 h-full flex flex-col">
          <h2 className="text-lg font-bold mb-4">Carrinho</h2>

          {cartHook.cart.length === 0 ? (
            <p>O carrinho está vazio.</p>
          ) : (
            <>
              <ul className="flex-1 overflow-y-auto">
                {cartHook.cart.map((item, index) => (
                  <li key={index} className="mb-2 flex justify-between items-center">
                    <span>{item.name} - ${item.price.toFixed(2)}</span>
                    <button
                      onClick={() => cartHook.removeFromCart(index)}
                      className="text-red-500 font-bold"
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-bold">
                Total: ${cartHook.cart.reduce((sum, i) => sum + i.price, 0).toFixed(2)}
              </p>

              <button
                onClick={cartHook.clearCart}
                className="mt-2 bg-red-500 text-white px-4 py-2 rounded"
              >
                Limpar Carrinho
              </button>
            </>
          )}

          <button
            onClick={cartHook.toggleCart}
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Fechar
          </button>
        </div>
      </div>
    </>
  );
}

export default CartDrawer;

// index.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: sans-serif;
  background-color: #f9f9f9;
}
