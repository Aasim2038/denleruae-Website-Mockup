"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image'; // Image tool import kiya

const products = [
  {
    id: 1,
    name: "Denler FLv8 Premium",
    price: "AED 1,999",
    tag: "Best Seller",
    image: "/lock1.webp", // Yaha apki photo ka naam hai
    features: ["3D Face ID", "Video Call", "Fingerprint"],
    desc: "The ultimate 8-in-1 lock with built-in camera and doorbell."
  },
  {
    id: 2,
    name: "Denler F8 Smart",
    price: "AED 1,199",
    tag: "Popular",
    image: "/lock2.webp",
    features: ["Face Unlock", "App Control", "Passcode"],
    desc: "Advanced security with face recognition and remote unlock."
  },
  {
    id: 3,
    name: "Denler DL02 WiFi",
    price: "AED 899",
    tag: "Budget Friendly",
    image: "/lock3.jpg",
    features: ["Fingerprint", "WiFi App", "RFID Card"],
    desc: "Simple, secure, and affordable smart lock for every home."
  }
];

const Products = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Premium Collection</h2>
          <p className="text-gray-400">Choose the perfect security for your villa or apartment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 relative overflow-hidden hover:border-blue-500/50 transition-all group"
            >
              {/* Product Tag */}
              <div className="absolute top-4 right-4 bg-blue-600/20 text-blue-400 text-xs px-3 py-1 rounded-full border border-blue-500/20 z-10">
                {product.tag}
              </div>

              {/* Product Image Area */}
              <div className="h-64 w-full relative mb-6 flex items-center justify-center">
                 {/* Agar photo nahi mili to ye error na de isliye hum check lagate hain */}
                 <div className="relative w-48 h-48 transition-transform duration-500 group-hover:scale-110">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                 </div>
              </div>

              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-gray-400 text-sm mb-4 h-10 line-clamp-2">{product.desc}</p>
              
              <div className="flex gap-2 mb-6 flex-wrap">
                {product.features.map((f, i) => (
                  <span key={i} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300 border border-white/5">
                    {f}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-blue-400">{product.price}</span>
                <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;