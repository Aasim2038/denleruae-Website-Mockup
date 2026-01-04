"use client";
import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column with Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer">
               <Image 
                 src="/logo.avif" 
                 alt="Denler UAE" 
                 width={120} 
                 height={40} 
                 className="object-contain opacity-80 hover:opacity-100 transition-opacity"
               />
            </div>
            <p className="leading-relaxed mt-4">
              Premium smart security solutions for modern homes in Dubai, Abu Dhabi, and across the UAE.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Smart Locks', 'Installation', 'About Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-blue-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              {['Warranty Policy', 'Shipping & Returns', 'FAQ', 'Contact Support'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-blue-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-500 shrink-0" size={18} />
                <span>Office 204, Silicon Oasis, Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-blue-500 shrink-0" size={18} />
                <span>+971 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <span>support@denleruae.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Updated with Developer Credit */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-center md:text-left">
            <p>© 2024 Denler UAE. All rights reserved.</p>
            
            {/* Developer Credit Link */}
            <span className="hidden md:block text-gray-600">|</span>
            <p>
              Developed by{' '}
              <a 
                href="https://aasim2038.github.io/Atass-Portfolio/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 font-medium transition-colors"
              >
                Atass Solution
              </a>
            </p>
          </div>

          <div className="flex gap-6">
            <Facebook className="hover:text-white cursor-pointer transition-colors" size={20} />
            <Instagram className="hover:text-white cursor-pointer transition-colors" size={20} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;