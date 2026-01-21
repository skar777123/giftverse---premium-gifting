import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { CartDrawer } from './components/CartDrawer';
import { ALL_PRODUCTS } from './data/mockData';
import { Product, CartItem, PageView } from './types';
import { Star, ArrowLeft, MessageCircle } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [shopCategory, setShopCategory] = useState<string>('All');
  
  // Load Cart from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('giftVerseCart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save Cart to local storage
  useEffect(() => {
    localStorage.setItem('giftVerseCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    alert('This is a demo checkout. Thank you for shopping with GiftVerse!');
    setCartItems([]);
    setIsCartOpen(false);
  };

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('DETAILS');
    window.scrollTo(0, 0);
  };

  const handleCategorySearch = (cat: string) => {
    setShopCategory(cat);
    handleNavigate('SHOP');
  };

  return (
    <div className="min-h-screen bg-[#FFF5F5] flex flex-col font-sans text-gray-900">
      <Navbar 
        cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      <main className="flex-grow">
        {currentPage === 'HOME' && (
          <Home 
            onShopNow={() => handleNavigate('SHOP')} 
            onSearchCategory={handleCategorySearch}
            featuredProducts={ALL_PRODUCTS.filter(p => p.rating > 4.5).slice(0, 8)}
            onAddToCart={addToCart}
            onViewDetails={handleViewDetails}
          />
        )}

        {currentPage === 'SHOP' && (
          <Shop 
            products={ALL_PRODUCTS} 
            onAddToCart={addToCart}
            onViewDetails={handleViewDetails}
            initialCategory={shopCategory}
          />
        )}

        {currentPage === 'DETAILS' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <button 
              onClick={() => handleNavigate('SHOP')}
              className="mb-6 flex items-center text-gray-500 hover:text-red-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Back to Shop
            </button>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-96 md:h-[600px] bg-gray-50 p-8 flex items-center justify-center">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="max-w-full max-h-full object-contain rounded-lg shadow-sm" />
                </div>
                
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="uppercase tracking-wide text-xs text-red-600 font-bold mb-2">
                    {selectedProduct.category}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {selectedProduct.name}
                  </h1>
                  
                  <div className="flex items-center mb-6">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < Math.floor(selectedProduct.rating) ? 'fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="ml-2 text-gray-500">({selectedProduct.rating.toFixed(1)} rating)</span>
                  </div>

                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                     <span className="text-3xl font-bold text-red-600">{selectedProduct.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</span>
                     <button 
                        onClick={() => addToCart(selectedProduct)}
                        className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200 transform hover:-translate-y-1"
                     >
                        Add to Cart
                     </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {ALL_PRODUCTS
                      .filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id)
                      .slice(0, 4)
                      .map(p => (
                          <div key={p.id} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100" onClick={() => handleViewDetails(p)}>
                             <img src={p.image} className="w-full h-48 object-cover rounded-md mb-4" alt={p.name} />
                             <h4 className="font-medium text-gray-900">{p.name}</h4>
                             <p className="text-red-600 font-bold mt-1">{p.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                          </div>
                      ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-500">© 2024 GiftVerse. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2">Built with React & Tailwind.</p>
        </div>
      </footer>
      
      {/* Floating Chat Button */}
      <button className="fixed bottom-6 right-6 bg-red-600 text-white px-6 py-3 rounded-full shadow-lg shadow-red-500/40 font-bold flex items-center hover:bg-red-700 transition-all z-50">
        <MessageCircle className="w-5 h-5 mr-2" /> Chat
      </button>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}