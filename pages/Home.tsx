import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomeProps {
  onShopNow: () => void;
  onSearchCategory: (cat: string) => void;
  featuredProducts: Product[];
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
}

const CIRCULAR_CATEGORIES = [
  { name: 'Teddy Bears', img: 'https://images.unsplash.com/photo-1559454403-b8fb87521bc9?auto=format&fit=crop&w=300&q=80' },
  { name: 'Bouquets', img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=300&q=80' },
  { name: 'Frames', img: 'https://images.unsplash.com/photo-1583095117917-205cb25166a2?auto=format&fit=crop&w=300&q=80' },
  { name: 'Jewelry', img: 'https://images.unsplash.com/photo-1635767798638-3e252a018614?auto=format&fit=crop&w=300&q=80' },
  { name: 'Accessories', img: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=300&q=80' },
  { name: 'Watches', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=300&q=80' },
  { name: 'Small Gifts', img: 'https://images.unsplash.com/photo-1517037183861-ae987065198e?auto=format&fit=crop&w=300&q=80' }, // Changed to Mug image for 'Small Gifts'
];

export const Home: React.FC<HomeProps> = ({ onShopNow, onSearchCategory, featuredProducts, onAddToCart, onViewDetails }) => {
  return (
    <div className="w-full bg-[#FFF5F5] min-h-screen pb-12">
      
      {/* Category Circles Section */}
      <section className="py-8 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-2xl md:text-3xl font-medium text-gray-800 mb-8">Send Gifts to India Online</h1>
           
           <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {CIRCULAR_CATEGORIES.map((cat) => (
                <div 
                  key={cat.name} 
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => onSearchCategory(cat.name)}
                >
                   <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-red-400 transition-all shadow-sm">
                      <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                   </div>
                   <span className="mt-3 text-sm md:text-base font-medium text-gray-800 group-hover:text-red-600 transition-colors bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">{cat.name}</span>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Breadcrumb-ish indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center text-sm text-gray-500">
         <span className="text-red-500">Home</span> 
         <span className="mx-2">{'>'}</span> 
         <span>Gifts</span>
         <span className="mx-2">{'>'}</span> 
         <span className="font-semibold text-gray-700">All Items</span>
      </div>

      {/* Featured Products */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Best Sellers</h2>
                <div className="flex gap-4 text-sm font-medium">
                   <button className="text-gray-900 flex items-center hover:text-red-600">Sort By: Low to High</button>
                   <button className="text-gray-900 flex items-center hover:text-red-600">High to Low</button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map(product => (
                    <ProductCard 
                        key={product.id} 
                        product={product} 
                        onAddToCart={onAddToCart}
                        onViewDetails={onViewDetails}
                    />
                ))}
            </div>
            
            <div className="mt-12 text-center">
                <button onClick={onShopNow} className="bg-red-600 text-white font-bold py-3 px-10 rounded-full hover:bg-red-700 transition-colors shadow-lg shadow-red-200">
                    View All Products
                </button>
            </div>
        </div>
      </section>
    </div>
  );
};