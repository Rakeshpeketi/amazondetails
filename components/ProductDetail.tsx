import React, { useEffect, useState } from 'react';
import { Star, ArrowLeft, MapPin, Share2, ShieldCheck } from 'lucide-react';
import { Product, UserReview } from '../types';
import { getProductSummary } from '../services/geminiService';
import { MOCK_REVIEWS } from '../constants';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart, onBuyNow }) => {
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);

    // Fetch AI Summary
    const fetchSummary = async () => {
        setLoadingAi(true);
        const summary = await getProductSummary(product);
        setAiSummary(summary);
        setLoadingAi(false);
    };
    fetchSummary();
  }, [product]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 bg-white min-h-screen">
      <button 
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 hover:underline"
      >
        <ArrowLeft size={16} /> Back to results
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Image */}
        <div className="flex justify-center bg-gray-50 rounded-lg p-8 border max-h-[500px]">
           <img 
             src={product.image || `https://picsum.photos/seed/${product.id}/600/600`}
             alt={product.title}
             className="object-contain max-h-full max-w-full mix-blend-multiply"
           />
        </div>

        {/* Center Col: Details */}
        <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-medium text-gray-900 leading-tight">
                {product.title}
            </h1>
            
            <div className="flex items-center gap-2 text-sm border-b pb-4">
                <div className="flex text-orange-400">
                    {[...Array(5)].map((_, i) => (
                    <Star 
                        key={i} 
                        size={16} 
                        fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                        className={i < Math.floor(product.rating) ? "" : "text-gray-300"}
                    />
                    ))}
                </div>
                <span className="text-blue-600 hover:underline cursor-pointer">{product.reviewCount.toLocaleString()} ratings</span>
            </div>

            <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-gray-500">Price:</span>
                    <span className="text-2xl font-medium text-red-700">${product.price.toFixed(2)}</span>
                </div>
                {product.isPrime && (
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                         <span className="text-cyan-600 font-bold italic">prime</span>
                         <span>One-Day</span>
                         <span className="text-gray-400">&</span>
                         <span>FREE Returns</span>
                    </div>
                )}
            </div>

            {/* AI Summary Section */}
            <div className="bg-blue-50 p-4 rounded-md border border-blue-100 mt-2">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-blue-800 bg-blue-200 px-2 py-0.5 rounded">AI Summary</span>
                </div>
                {loadingAi ? (
                    <div className="h-4 bg-blue-200 rounded animate-pulse w-3/4"></div>
                ) : (
                    <p className="text-sm text-gray-800 italic leading-relaxed">
                        "{aiSummary}"
                    </p>
                )}
            </div>

            <div className="text-sm text-gray-700 space-y-2 mt-2">
                <h3 className="font-bold text-black">About this item</h3>
                <p>{product.description}</p>
            </div>
        </div>

        {/* Right Col: Buy Box */}
        <div className="lg:col-span-1">
            <div className="border rounded-md p-5 shadow-sm space-y-4 bg-white">
                <div className="text-2xl font-bold text-red-700">${product.price.toFixed(2)}</div>
                
                {product.isPrime && (
                     <div className="text-sm text-gray-500">
                        <span className="text-cyan-600 font-bold italic">prime</span> One-Day
                     </div>
                )}
                
                <div className="text-sm text-gray-600">
                    FREE delivery <span className="font-bold text-black">Tomorrow</span>. 
                    <div className="flex items-center gap-1 mt-1 text-xs">
                        <MapPin size={14} /> Deliver to San Francisco
                    </div>
                </div>

                <div className="text-lg text-green-700 font-medium">In Stock</div>

                <div className="space-y-3 pt-2">
                    <button 
                        onClick={() => onAddToCart(product)}
                        className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-full py-2 text-sm shadow-sm transition-colors text-gray-900"
                    >
                        Add to Cart
                    </button>
                    <button 
                        onClick={() => onBuyNow(product)}
                        className="w-full bg-[#ffa41c] hover:bg-[#fa8900] border border-[#ff8f00] rounded-full py-2 text-sm shadow-sm transition-colors text-gray-900"
                    >
                        Buy Now
                    </button>
                </div>

                <div className="text-xs text-gray-500 pt-4 space-y-1">
                    <div className="flex justify-between">
                        <span>Ships from</span>
                        <span>Amazin'</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Sold by</span>
                        <span>Amazin' Services</span>
                    </div>
                </div>

                <div className="border-t pt-4 flex items-center gap-2 text-sm text-blue-600 cursor-pointer hover:underline">
                    <ShieldCheck size={16} className="text-gray-500"/> Secure transaction
                </div>
            </div>
        </div>

      </div>

      {/* Reviews Section */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
        <div className="grid md:grid-cols-2 gap-6">
            {MOCK_REVIEWS.map((review, idx) => (
                <div key={idx} className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                            {review.user.charAt(0)}
                        </div>
                        <span className="font-medium text-sm">{review.user}</span>
                    </div>
                    <div className="flex text-orange-400 mb-1">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                        ))}
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
