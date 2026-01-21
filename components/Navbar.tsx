import React from 'react';
import { ShoppingCart, Heart, Search, Phone, Gift, Menu, X } from 'lucide-react';
import { PageView } from '../types';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (page: PageView) => void;
  currentPage: PageView;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onNavigate, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    'Best Seller', 'Teddy Bears', 'Bouquets', 'Frames', 'Jewelry', 'Accessories', 'Watches', 'Small Gifts', 'Occasions'
  ];

  return (
    <div className="flex flex-col w-full font-sans">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            
            {/* Logo */}
            <div className="flex items-center cursor-pointer self-start lg:self-center" onClick={() => onNavigate('HOME')}>
              <Gift className="h-8 w-8 text-red-600 mr-2" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-red-600 leading-none">GiftVerse</span>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">Smiles at your doorstep</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl w-full mx-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search Gifts, Flowers, Cakes..." 
                  className="w-full border border-gray-300 rounded-md py-2 px-4 pr-10 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-red-500" />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="hidden lg:flex items-center text-gray-600 font-medium">
                <Phone className="h-4 w-4 text-red-600 mr-1" />
                +91-955 515 1500
              </div>
              
              <button className="hidden lg:block border border-cyan-400 text-cyan-600 px-4 py-1.5 rounded-sm hover:bg-cyan-50 transition-colors">
                Sell with us
              </button>

              <div className="flex items-center space-x-6">
                <div className="flex flex-col items-center cursor-pointer text-gray-600 hover:text-red-600">
                  <div className="relative">
                    <Heart className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                  </div>
                  <span className="text-xs mt-1">Wishlist</span>
                </div>

                <div className="flex flex-col items-center cursor-pointer text-gray-600 hover:text-red-600" onClick={onCartClick}>
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
                  </div>
                  <span className="text-xs mt-1">Cart</span>
                </div>
              </div>
              
              <div className="lg:hidden">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Red Navigation Bar */}
      <div className="bg-red-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:flex items-center justify-between text-sm font-medium py-3">
             {navLinks.map((link) => (
               <span 
                 key={link} 
                 className="cursor-pointer hover:text-red-100 transition-colors uppercase tracking-wide"
                 onClick={() => onNavigate('SHOP')}
               >
                 {link}
               </span>
             ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100">
           <div className="px-4 py-2 space-y-1">
             {navLinks.map((link) => (
               <div 
                 key={link} 
                 onClick={() => {onNavigate('SHOP'); setIsMobileMenuOpen(false)}} 
                 className="block py-2 text-gray-700 font-medium hover:text-red-600 border-b border-gray-50 last:border-0"
               >
                 {link}
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};