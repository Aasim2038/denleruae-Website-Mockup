"use client";
import React from 'react';
import { Battery, Shield, Wifi, Smartphone, Wrench, Globe } from 'lucide-react'; // <-- Yaha Wrench kar diya

const features = [
  {
    icon: <Smartphone className="text-blue-500" size={32} />,
    title: "App Control",
    desc: "Unlock your door from anywhere in the world using the Denler App."
  },
  {
    icon: <Shield className="text-blue-500" size={32} />,
    title: "Bank-Grade Security",
    desc: "AES-128 encryption ensures your data and home are always safe."
  },
  {
    icon: <Battery className="text-blue-500" size={32} />,
    title: "Long Battery Life",
    desc: "Up to 12 months of battery life with low-power warning alerts."
  },
  {
    icon: <Wrench className="text-blue-500" size={32} />, // <-- Yaha bhi Wrench laga diya
    title: "Free Installation",
    desc: "Professional installation service included across all UAE emirates."
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-black relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="mb-4 bg-black w-14 h-14 rounded-full flex items-center justify-center border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;