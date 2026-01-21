import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center text-center h-full">
      <div 
        className="relative w-full aspect-square overflow-hidden rounded-xl mb-4 cursor-pointer bg-gray-50"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      
      <div className="flex flex-col flex-grow w-full">
        <h3 
          className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 min-h-[40px] cursor-pointer hover:text-red-600 transition-colors"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>
        
        <div className="mt-auto">
          <div className="text-red-600 font-bold text-lg mb-3">
            {product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
          </div>

          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-gray-50 text-gray-900 border border-gray-200 py-2 rounded-lg font-medium text-sm hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};