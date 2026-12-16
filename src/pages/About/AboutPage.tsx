import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Our Philosophy</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#263C2B] mt-2">
          Moon Organic — Homemade with Love & Care
        </h1>
        <p className="text-sm text-[#626C60] mt-4 leading-relaxed">
          We believe skincare should be honest, unhurried, and deeply connected to nature. Every Moon Organic formulation is handcrafted in small batches using pure Indian botanicals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-[#F2F4EE] border border-editorial p-8 sm:p-12">
        <div className="flex justify-center">
          <img
            src="/images/moon-organic-logo.jpg"
            alt="Moon Organic"
            className="w-60 h-60 rounded-full object-cover border border-editorial shadow-md"
          />
        </div>
        <div className="space-y-4">
          <h2 className="font-serif text-3xl text-[#263C2B]">Handmade Production & Pure Ingredients</h2>
          <p className="text-sm text-[#30382F] leading-relaxed">
            From cold-process soaps cured for six weeks to slow-infused Bhringraj hair oils simmered in iron vessels, we honour traditional methods that preserve the living nutrients of every herb.
          </p>
          <p className="text-sm text-[#30382F] leading-relaxed">
            <strong>Our Mission:</strong> To replace harsh, synthetic personal care with transparent, 100% natural alternatives that are gentle on your skin and kind to the earth.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase mt-2"
          >
            Explore Our Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
