"use client";
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, User } from 'lucide-react'; // <-- User icon import kiya
import { motion } from 'framer-motion';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Image 
              src="/logo.avif" 
              alt="Denler UAE" 
              width={140} 
              height={50} 
              className="object-contain"
            />
          </div>

          {/* Desktop Menu Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Smart Locks', 'Features', 'Warranty', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Right Icons (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
             {/* Yaha Account Icon Add kiya */}
             <User className="text-gray-300 hover:text-white cursor-pointer transition-colors" size={22} />
             
             <div className="relative">
                <ShoppingBag className="text-gray-300 hover:text-white cursor-pointer transition-colors" size={22} />
                {/* Cart bubble example (optional) */}
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
             </div>
             
             <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-blue-500/30">
                Shop Now
             </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex gap-4 md:hidden items-center">
            {/* Mobile me bhi cart icon dikhate hain */}
            <ShoppingBag className="text-gray-300" size={20} />
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Smart Locks', 'Features', 'Warranty', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                {item}
              </a>
            ))}
            {/* Mobile Menu me Account ka option */}
            <a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 block px-3 py-2 rounded-md text-base font-medium border-t border-white/10 mt-4 pt-4">
                <User size={18} /> My Account
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;