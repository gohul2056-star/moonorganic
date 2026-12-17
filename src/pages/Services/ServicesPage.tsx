import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <div className="w-full bg-[#FAF6ED] text-[#173D32]">
      <section className="bg-[#173D32] text-[#FAF6ED] py-20 px-6 sm:px-10 text-center">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#C5A46D]">AL MOON Beauty Studio</p>
        <h1 className="font-serif text-4xl sm:text-6xl mt-3 font-normal">
          Bespoke Botanical Beauty Services
        </h1>
        <p className="text-sm text-[#DCE8D7] max-w-xl mx-auto mt-4 leading-relaxed">
          Experience calm, restorative skincare rituals and natural beauty treatments crafted with pure botanicals.
        </p>
      </section>

      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Botanical Skin Rituals', desc: 'Restorative facials tailored to your skin’s natural balance using pure plant hydrosols and cold-pressed oils.' },
          { title: 'Holistic Hair & Scalp Care', desc: 'Nourishing herbal oil infusions and gentle botanical scalp therapies for lasting strength and shine.' },
          { title: 'Bridal & Occasion Styling', desc: 'Natural, luminous beauty preparation designed to enhance your confidence on your special day.' },
        ].map((item) => (
          <div key={item.title} className="p-8 bg-white border border-[#173D32]/10 space-y-4">
            <Sparkles className="w-5 h-5 text-[#C5A46D]" />
            <h2 className="font-serif text-2xl text-[#173D32]">{item.title}</h2>
            <p className="text-xs text-[#244B3A]/80 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#173D32] text-[#FAF6ED] text-xs tracking-[0.16em] uppercase hover:bg-[#244B3A] transition-colors"
        >
          Book a Consultation <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
