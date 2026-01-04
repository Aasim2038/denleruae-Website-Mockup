"use client";
import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

const reviews = [
  {
    name: "Ahmed Al-Farsi",
    location: "Jumeirah, Dubai",
    rating: 5,
    text: "Reviewing after 3 months of use. The Face ID is super fast even in the dark. Installation team was very professional.",
    date: "2 days ago"
  },
  {
    name: "Sarah Jenkins",
    location: "Marina, Dubai",
    rating: 5,
    text: "I love that I can unlock the door for my maid using the App when I am at work. Best investment for my apartment.",
    date: "1 week ago"
  },
  {
    name: "Mohammed Rashid",
    location: "Abu Dhabi",
    rating: 4,
    text: "Great build quality. It feels heavy and premium. The video intercom feature is very clear.",
    date: "2 weeks ago"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Trusted by UAE Families</h2>
          <div className="flex items-center justify-center gap-2 text-yellow-500">
            <Star fill="currentColor" size={24} />
            <Star fill="currentColor" size={24} />
            <Star fill="currentColor" size={24} />
            <Star fill="currentColor" size={24} />
            <Star fill="currentColor" size={24} />
            <span className="text-gray-400 text-lg ml-2">(4.9/5 Rating)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 relative hover:bg-zinc-900 transition-colors">
              {/* Stars */}
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 mb-6 leading-relaxed">"{review.text}"</p>

              {/* User Info */}
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <h4 className="text-white font-bold flex items-center gap-2">
                    {review.name}
                    <CheckCircle size={14} className="text-blue-500" />
                  </h4>
                  <p className="text-gray-500 text-xs">{review.location}</p>
                </div>
                <span className="text-gray-600 text-xs">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;