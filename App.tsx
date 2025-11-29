import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartSidebar from './components/CartSidebar';
import Checkout from './components/Checkout';
import { Product, CartItem, ViewState } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { searchProductsWithAI } from './services/geminiService';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // --- Cart Actions ---
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // --- Navigation & Search ---
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('PRODUCT_DETAILS');
  };

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setSearchError(null);
    setView('HOME');
    try {
      const results = await searchProductsWithAI(query);
      if (results && results.length > 0) {
        setProducts(results);
      } else {
        // If AI fails or returns empty, maybe show empty state or fallback
        // For this demo, we'll revert to initial if it was a total failure, or show empty
        if (results.length === 0) {
            setSearchError(`No results found for "${query}" using AI. Try another term.`);
        }
      }
    } catch (error) {
      console.error(error);
      setSearchError("Failed to search. Please check your API configuration.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleHomeClick = () => {
    setView('HOME');
    setProducts(INITIAL_PRODUCTS); // Reset to featured
    setSearchError(null);
    setSelectedProduct(null);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setView('CHECKOUT');
  };

  const handlePlaceOrder = () => {
    alert("Order Placed Successfully! Thank you for shopping at Amazin'.");
    setCart([]);
    setView('HOME');
  };

  // --- Render View ---
  const renderContent = () => {
    if (view === 'CHECKOUT') {
      return (
        <Checkout 
            cart={cart} 
            onPlaceOrder={handlePlaceOrder} 
            onBack={() => setView('HOME')}
        />
      );
    }

    if (view === 'PRODUCT_DETAILS' && selectedProduct) {
      return (
        <ProductDetail 
          product={selectedProduct} 
          onBack={() => setView('HOME')}
          onAddToCart={addToCart}
          onBuyNow={(p) => { addToCart(p); setIsCartOpen(true); }}
        />
      );
    }

    // HOME View
    return (
      <main className="max-w-[1500px] mx-auto p-4 md:p-6">
        
        {/* Banner */}
        {!searchError && products === INITIAL_PRODUCTS && (
            <div className="relative bg-gray-800 h-48 md:h-64 rounded-md overflow-hidden mb-6 flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10"></div>
                 <img 
                    src="https://picsum.photos/seed/banner2/1200/400" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60" 
                    alt="Banner" 
                 />
                 <div className="relative z-20 text-center text-white p-4">
                     <h2 className="text-3xl md:text-5xl font-bold mb-2">Summer Sale</h2>
                     <p className="text-lg md:text-xl text-gray-200">Up to 50% off on electronics and fashion</p>
                 </div>
            </div>
        )}

        {searchError && (
             <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-6 text-center">
                {searchError}
             </div>
        )}

        <div className="mb-4">
           <h2 className="text-xl font-bold text-gray-800">
               {products === INITIAL_PRODUCTS ? "Recommended for you" : "Search Results"}
           </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={handleProductClick} 
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </main>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
      <Header 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
        onLogoClick={handleHomeClick}
        isSearching={isSearching}
      />
      
      {renderContent()}

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        onCheckout={handleCheckout}
      />

      {/* Footer */}
      {view !== 'CHECKOUT' && (
          <footer className="bg-[#131921] text-white py-10 text-center mt-auto">
              <div className="mb-4 space-x-6 text-sm text-gray-300">
                  <a href="#" className="hover:underline">Conditions of Use</a>
                  <a href="#" className="hover:underline">Privacy Notice</a>
                  <a href="#" className="hover:underline">Consumer Health Data Privacy Disclosure</a>
                  <a href="#" className="hover:underline">Your Ads Privacy Choices</a>
              </div>
              <div className="text-xs text-gray-500">
                  © 1996-{new Date().getFullYear()}, Amazin' Marketplace, Inc. or its affiliates
              </div>
          </footer>
      )}
    </div>
  );
};

export default App;
