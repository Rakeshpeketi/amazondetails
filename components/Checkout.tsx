import React, { useState } from 'react';
import { CartItem } from '../types';
import { Lock, CreditCard, CheckCircle } from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
  onPlaceOrder: () => void;
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onPlaceOrder, onBack }) => {
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    setProcessing(true);
    setTimeout(() => {
        setProcessing(false);
        onPlaceOrder();
    }, 2000);
  };

  if (cart.length === 0) {
      return (
          <div className="p-10 text-center">
              <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
              <button onClick={onBack} className="text-blue-600 hover:underline">Go back to shopping</button>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      {/* Checkout Header */}
      <div className="bg-white border-b p-4 shadow-sm mb-6">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="text-2xl font-bold tracking-tight">amazin' <span className="text-gray-500 text-sm font-normal">checkout</span></div>
            <Lock className="text-gray-500" size={20} />
          </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {/* Left Column: Forms */}
        <div className="md:col-span-2 space-y-4">
            
            {/* Address */}
            <div className="bg-white p-4 rounded shadow-sm border border-gray-200">
                <h3 className={`font-bold text-lg mb-2 flex items-center justify-between ${step > 1 ? 'text-green-700' : 'text-orange-700'}`}>
                    1. Shipping Address 
                    {step > 1 && <CheckCircle size={18} />}
                </h3>
                {step === 1 ? (
                     <div className="space-y-3">
                        <div className="text-sm">John Doe<br/>123 Market Street<br/>San Francisco, CA 94103</div>
                        <button 
                            onClick={() => setStep(2)}
                            className="bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 rounded-md text-sm border border-[#fcd200]"
                        >
                            Use this address
                        </button>
                     </div>
                ) : (
                    <div className="text-sm text-gray-600">John Doe, 123 Market St... <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setStep(1)}>Change</span></div>
                )}
            </div>

            {/* Payment */}
            <div className="bg-white p-4 rounded shadow-sm border border-gray-200">
                <h3 className={`font-bold text-lg mb-2 flex items-center justify-between ${step > 2 ? 'text-green-700' : (step === 2 ? 'text-orange-700' : 'text-gray-400')}`}>
                    2. Payment Method
                    {step > 2 && <CheckCircle size={18} />}
                </h3>
                {step === 2 && (
                    <div className="space-y-3">
                         <div className="flex items-center gap-2 border p-3 rounded bg-blue-50 border-blue-200">
                             <CreditCard className="text-blue-600" />
                             <span className="font-bold text-sm">Visa ending in 4242</span>
                         </div>
                         <button 
                            onClick={() => setStep(3)}
                            className="bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 rounded-md text-sm border border-[#fcd200]"
                        >
                            Use this payment method
                        </button>
                    </div>
                )}
                 {step > 2 && (
                    <div className="text-sm text-gray-600">Visa ending in 4242 <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setStep(2)}>Change</span></div>
                )}
            </div>

             {/* Review */}
            <div className="bg-white p-4 rounded shadow-sm border border-gray-200">
                 <h3 className={`font-bold text-lg mb-2 ${(step === 3 ? 'text-orange-700' : 'text-gray-400')}`}>
                    3. Review Items
                </h3>
                {step === 3 && (
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex gap-4 border-b pb-4 last:border-0">
                                <img src={item.image || `https://picsum.photos/seed/${item.id}/60/60`} className="w-16 h-16 object-contain border" />
                                <div>
                                    <div className="font-bold text-sm">{item.title}</div>
                                    <div className="text-red-700 font-bold">${item.price.toFixed(2)}</div>
                                    <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>

        {/* Right Column: Order Summary */}
        <div className="md:col-span-1">
            <div className="bg-white p-5 rounded shadow-sm border border-gray-200 sticky top-4">
                <button 
                    onClick={handlePlaceOrder}
                    disabled={step < 3 || processing}
                    className={`w-full py-2 rounded-md text-sm shadow-sm mb-4 border transition-colors
                        ${step < 3 || processing 
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
                            : 'bg-[#ffd814] hover:bg-[#f7ca00] border-[#fcd200] text-gray-900'}`}
                >
                    {processing ? 'Processing...' : 'Place your order'}
                </button>

                <div className="text-xs text-gray-500 text-center mb-4 border-b pb-4">
                    By placing your order, you agree to Amazin's <span className="text-blue-600 cursor-pointer">privacy notice</span> and <span className="text-blue-600 cursor-pointer">conditions of use</span>.
                </div>

                <h3 className="font-bold text-lg mb-2">Order Summary</h3>
                <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex justify-between">
                        <span>Items:</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping & Handling:</span>
                        <span>$0.00</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Total before tax:</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span>Estimated tax:</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                     <div className="flex justify-between text-red-800 font-bold text-lg pt-2">
                        <span>Order Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
