import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

interface ShopProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
  initialCategory?: string;
}

const CATEGORIES = ['All', 'Teddy Bears', 'Bouquets', 'Frames', 'Jewelry', 'Accessories', 'Watches', 'Small Gifts'];

export const Shop: React.FC<ShopProps> = ({ products, onAddToCart, onViewDetails, initialCategory = 'All' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);

  // Handle prop updates for category suggestions from AI
  React.useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchTerm, selectedCategory, priceRange]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">Shop Gifts</h1>
            <p className="text-gray-500 mt-1">Found {filteredProducts.length} items</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             {/* Search */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500" />
                </div>
                <input
                    type="text"
                    className="block w-full sm:w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-shadow"
                    placeholder="Search gifts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            
             {/* Category Select */}
            <div className="relative">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg"
                >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters (Desktop) */}
        <div className="hidden lg:block space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 font-semibold text-gray-900 mb-4">
                    <Filter className="w-5 h-5" /> Filters
                </div>
                
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Categories</label>
                    <div className="max-h-60 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`block w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors ${selectedCategory === cat ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Price Range</label>
                    <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">₹0</span>
                        <input 
                            type="range" 
                            min="0" 
                            max="20000" 
                            step="500"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                        <span className="text-xs text-gray-500">₹20k+</span>
                    </div>
                    <div className="text-center mt-2 text-sm text-indigo-600 font-medium">
                        Up to {priceRange[1].toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                    </div>
                </div>
            </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="h-full">
                            <ProductCard 
                                product={product}
                                onAddToCart={onAddToCart}
                                onViewDetails={onViewDetails}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-lg border border-gray-100 border-dashed">
                    <p className="text-gray-500 text-lg">No gifts found matching your criteria.</p>
                    <button 
                        onClick={() => {setSearchTerm(''); setSelectedCategory('All'); setPriceRange([0, 20000])}}
                        className="mt-4 text-indigo-600 font-medium hover:underline"
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};