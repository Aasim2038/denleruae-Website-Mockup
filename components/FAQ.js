"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Is installation included in the price?",
    answer: "Yes! We provide FREE professional installation across all Emirates (Dubai, Abu Dhabi, Sharjah, etc.) within 48 hours of your order."
  },
  {
    question: "Does it work if the battery dies?",
    answer: "Absolutely. The lock gives a 'Low Battery' warning weeks in advance. If it dies, you can use the mechanical key or a power bank (USB-C) to emergency unlock it."
  },
  {
    question: "Is the lock waterproof/weatherproof?",
    answer: "Yes, our Denler FLv8 and F8 models are IP65 rated, making them perfect for outdoor villas and withstand UAE's high heat and humidity."
  },
  {
    question: "What is the warranty period?",
    answer: "We offer a comprehensive 2-Year Warranty on the motor and electronics. Our support team in Dubai is always ready to assist."
  },
  {
    question: "Can I unlock the door remotely for guests?",
    answer: "Yes, using the Denler App, you can generate a temporary passcode or unlock the door remotely via WiFi/Video Intercom."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-20 bg-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Common Questions</h2>
          <p className="text-gray-400">Everything you need to know about smart security.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-white/10 rounded-xl bg-zinc-900/30 overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-white">{faq.question}</span>
                {activeIndex === index ? (
                  <Minus className="text-blue-500 shrink-0" />
                ) : (
                  <Plus className="text-gray-400 shrink-0" />
                )}
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;