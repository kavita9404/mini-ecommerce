import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ProductList from './components/ProductList';
import Filters from './components/Filters';
import Cart from './components/Cart';
import ProductModal from './components/ProductModal';
import { CATEGORIES } from './utils/constants';
import './App.css';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('');
  
  // Cart state with localStorage persistence
  const [cart, setCart] = useLocalStorage('ecommerce-cart', []);
  
  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Using fakestoreapi.com for simplicity
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        
        const data = await response.json();
        // Add stock status randomly for demonstration
        const productsWithStock = data.map(product => ({
          ...product,
          stock: Math.floor(Math.random() * 20) + 1, // Random stock between 1-20
          inStock: Math.random() > 0.2 // 80% chance of being in stock
        }));
        
        setProducts(productsWithStock.slice(0, 18)); // Take 18 products
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);
  
  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(product =>
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    
    // Apply sorting
    if (sortOrder === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [products, searchTerm, selectedCategory, sortOrder]);
  
  // Get unique categories from products
  const availableCategories = useMemo(() => {
    const categories = products.map(p => p.category);
    return ['all', ...new Set(categories)];
  }, [products]);
  
  // Cart functions
  const addToCart = useCallback((product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item exists
        if (existingItem.quantity < product.stock) {
          return prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return prevCart;
      } else {
        // Add new item to cart
        return [...prevCart, {
          ...product,
          quantity: 1
        }];
      }
    });
  }, [setCart]);
  
  const removeFromCart = useCallback((productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }, [setCart]);
  
  const updateQuantity = useCallback((productId, newQuantity) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const product = products.find(p => p.id === productId);
          // Ensure quantity doesn't exceed stock
          const quantity = Math.min(newQuantity, product?.stock || 0);
          return { ...item, quantity };
        }
        return item;
      });
    });
  }, [products, setCart]);
  
  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);
  
  // Calculate cart totals
  const cartTotals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return { totalItems, totalPrice: totalPrice.toFixed(2) };
  }, [cart]);
  
  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSortOrder('');
  };
  
  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="app-error">
        <h2>Error Loading Products</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>Mini E-Commerce</h1>
        <div className="cart-summary">
          <span>🛒 {cartTotals.totalItems} items</span>
          <span>${cartTotals.totalPrice}</span>
        </div>
      </header>
      
      <main className="app-main">
        <div className="products-section">
          <Filters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            categories={availableCategories}
            clearFilters={clearFilters}
          />
          
          <ProductList
            products={filteredProducts}
            addToCart={addToCart}
            onProductClick={setSelectedProduct}
          />
        </div>
        
        <div className="cart-section">
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            clearCart={clearCart}
            totalItems={cartTotals.totalItems}
            totalPrice={cartTotals.totalPrice}
          />
        </div>
      </main>
      
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          addToCart={addToCart}
        />
      )}
      
      <footer className="app-footer">
        <p>Mini E-Commerce Demo • {filteredProducts.length} products found</p>
      </footer>
    </div>
  );
}

export default App;