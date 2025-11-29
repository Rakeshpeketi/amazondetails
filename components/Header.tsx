import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, MapPin } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onSearch: (query: string) => void;
  onLogoClick: () => void;
  isSearching: boolean;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onSearch, onLogoClick, isSearching }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Upper Header - Dark Blue */}
      <div className="bg-[#131921] text-white py-2 px-4 flex items-center gap-4">
        
        {/* Logo Area */}
        <button onClick={onLogoClick} className="flex flex-col items-start hover:outline hover:outline-1 hover:outline-white p-1 rounded">
          <span className="text-xl font-bold tracking-tight leading-none">amazin'</span>
          <span className="text-xs text-gray-300 leading-none ml-4">marketplace</span>
        </button>

        {/* Location (Hide on mobile) */}
        <div className="hidden md:flex items-center gap-1 hover:outline hover:outline-1 hover:outline-white p-2 rounded cursor-pointer text-sm">
          <MapPin size={18} className="mt-1" />
          <div className="flex flex-col leading-tight">
            <span className="text-gray-300 text-xs">Deliver to</span>
            <span className="font-bold">San Francisco</span>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="flex-1 flex items-center h-10 rounded-md overflow-hidden focus-within:ring-3 focus-within:ring-orange-500">
          <div className="bg-gray-100 text-gray-600 px-3 h-full flex items-center text-xs border-r border-gray-300 cursor-pointer hover:bg-gray-200">
            All
          </div>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isSearching ? "AI is searching..." : "Search Amazin'"}
            className="flex-1 h-full px-3 text-black outline-none placeholder-gray-500"
            disabled={isSearching}
          />
          <button 
            type="submit" 
            className="bg-[#febd69] hover:bg-[#f3a847] h-full px-4 text-gray-800 transition-colors"
            disabled={isSearching}
          >
            {isSearching ? (
              <div className="animate-spin h-5 w-5 border-2 border-gray-800 border-t-transparent rounded-full"></div>
            ) : (
              <Search size={20} />
            )}
          </button>
        </form>

        {/* Account & Orders (Hide on small mobile) */}
        <div className="hidden sm:flex flex-col justify-center text-sm p-2 hover:outline hover:outline-1 hover:outline-white cursor-pointer rounded leading-tight">
          <span className="text-xs">Hello, Sign in</span>
          <span className="font-bold">Account & Lists</span>
        </div>

        <div className="hidden sm:flex flex-col justify-center text-sm p-2 hover:outline hover:outline-1 hover:outline-white cursor-pointer rounded leading-tight">
          <span className="text-xs">Returns</span>
          <span className="font-bold">& Orders</span>
        </div>

        {/* Cart */}
        <button 
          onClick={onCartClick} 
          className="flex items-end gap-1 p-2 hover:outline hover:outline-1 hover:outline-white rounded relative"
        >
          <div className="relative">
            <ShoppingCart size={28} />
            <span className="absolute -top-1 -right-1 bg-[#f08804] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          </div>
          <span className="font-bold text-sm hidden sm:inline mb-1">Cart</span>
        </button>
      </div>

      {/* Sub Header - lighter dark blue */}
      <div className="bg-[#232f3e] text-white text-sm py-1.5 px-4 flex items-center gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <button className="flex items-center gap-1 font-bold hover:text-gray-200">
          <Menu size={20} /> All
        </button>
        <a href="#" className="hover:underline">Today's Deals</a>
        <a href="#" className="hover:underline">Customer Service</a>
        <a href="#" className="hover:underline">Registry</a>
        <a href="#" className="hover:underline">Gift Cards</a>
        <a href="#" className="hover:underline">Sell</a>
      </div>
    </header>
  );
};

export default Header;
