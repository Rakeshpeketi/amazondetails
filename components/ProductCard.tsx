import React from 'react';
import { Star, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  // Generate a consistent placeholder based on ID or category
  const imageUrl = product.image || `https://picsum.photos/seed/${product.id}/400/400`;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <div 
      onClick={() => onClick(product)}
      className="bg-white border border-gray-200 rounded-sm p-4 flex flex-col h-full hover:shadow-lg cursor-pointer transition-shadow"
    >
      <div className="bg-gray-50 h-48 w-full mb-4 flex items-center justify-center overflow-hidden rounded-sm relative group">
        <img 
          src={imageUrl} 
          alt={product.title} 
          className="object-contain h-full w-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
          loading="lazy"
        />
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-3 leading-snug hover:text-orange-600 mb-1">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-orange-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                className={i < Math.floor(product.rating) ? "" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-blue-600 hover:underline">{product.reviewCount.toLocaleString()}</span>
        </div>

        <div className="mb-2">
           <span className="text-xs align-top">$</span>
           <span className="text-xl font-bold">{Math.floor(product.price)}</span>
           <span className="text-xs align-top">{(product.price % 1).toFixed(2).substring(1)}</span>
        </div>

        {product.isPrime && (
          <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
            <span className="text-cyan-600 font-bold italic">prime</span>
            <span>Two-Day</span>
          </div>
        )}

        <div className="mt-auto">
             {/* "Add to Cart" button usually smaller on grid, but prominent */}
            <button 
                onClick={handleAddToCart}
                className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] hover:border-[#f2c200] rounded-full py-1.5 text-sm shadow-sm transition-colors text-gray-900"
            >
                Add to Cart
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
