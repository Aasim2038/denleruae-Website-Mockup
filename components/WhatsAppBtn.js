"use client";
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppBtn = () => {
  return (
    <a 
      href="https://wa.me/9657728658?text=Hi,%20I%20am%20interested%20in%20Denler%20Smart%20Locks"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 animate-bounce-slow"
    >
      <MessageCircle size={24} fill="white" />
      <span className="font-bold hidden md:block">Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppBtn;