import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'Are Moon Organic products 100% natural?', a: 'Yes. Every formulation is crafted with pure botanicals, cold-pressed oils, and herbs—free from parabens, sulfates, silicones, and synthetic fragrances.' },
  { q: 'Are your products suitable for sensitive skin?', a: 'Our products are gentle and pH-balanced, though we always recommend a small patch test before first use if you have specific botanical allergies.' },
  { q: 'How long does shipping take across India?', a: 'Orders are dispatched within 1–2 business days and typically arrive within 3–5 business days across major Indian cities.' },
  { q: 'What payment methods do you accept?', a: 'This demo store supports Cash on Delivery (COD), UPI, and Online Payment placeholders in demo mode.' },
  { q: 'What is your return & refund policy?', a: 'Unopened products can be returned within 7 days of delivery. Damaged items are replaced or refunded within 5–7 business days.' },
];

export const FAQPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Support</p>
        <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Frequently Asked Questions</h1>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => (
          <div key={item.q} className="bg-[#F2F4EE] border border-editorial">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="font-serif text-xl text-[#263C2B]">{item.q}</span>
              <ChevronDown className={`w-4 h-4 text-[#263C2B] transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIdx === idx && (
              <div className="px-6 pb-4 text-xs text-[#626C60] leading-relaxed">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
