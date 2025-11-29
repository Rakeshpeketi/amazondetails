import React from 'react';
import { X, Minus, Plus, Trash2, Lock } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeItem, 
  onCheckout 
}) => {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col animate-slideInRight">
        
        {/* Header */}
        <div className="p-4 bg-gray-100 border-b flex items-center justify-between">
            <h2 className="text-lg font-bold">Shopping Cart ({totalItems} items)</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full">
                <X size={24} />
            </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {cart.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                    <p className="mb-4">Your cart is empty.</p>
                    <button 
                        onClick={onClose}
                        className="text-blue-600 hover:underline"
                    >
                        Continue Shopping
                    </button>
                </div>
            ) : (
                cart.map(item => (
                    <div key={item.id} className="flex gap-4 border-b pb-4 last:border-0">
                        <div className="w-20 h-20 flex-shrink-0 bg-gray-50 p-2 border rounded">
                            <img 
                                src={item.image || `https://picsum.photos/seed/${item.id}/100/100`} 
                                alt={item.title} 
                                className="w-full h-full object-contain mix-blend-multiply"
                            />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-medium line-clamp-2 text-blue-700 mb-1">
                                {item.title}
                            </h4>
                            <div className="font-bold text-lg mb-2">
                                ${item.price.toFixed(2)}
                            </div>
                            {item.isPrime && (
                                <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                                    <span className="text-cyan-600 font-bold italic">prime</span>
                                </div>
                            )}
                            <div className="flex items-center gap-3">
                                <div className="flex items-center border rounded bg-gray-50 shadow-sm">
                                    <button 
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1 px-2 hover:bg-gray-200"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="px-2 text-sm font-medium">{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 px-2 hover:bg-gray-200"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <div className="h-4 border-l border-gray-300"></div>
                                <button 
                                    onClick={() => removeItem(item.id)}
                                    className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>

        {/* Footer / Subtotal */}
        {cart.length > 0 && (
            <div className="bg-gray-50 p-4 border-t space-y-3">
                <div className="flex justify-between items-center text-lg">
                    <span className="font-medium">Subtotal ({totalItems} items):</span>
                    <span className="font-bold text-red-700 text-xl">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <input type="checkbox" id="gift" className="rounded border-gray-300" />
                    <label htmlFor="gift">This order contains a gift</label>
                </div>
                <button 
                    onClick={onCheckout}
                    className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-lg py-3 shadow-sm font-medium text-gray-800 flex justify-center items-center gap-2"
                >
                   Proceed to Checkout
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
