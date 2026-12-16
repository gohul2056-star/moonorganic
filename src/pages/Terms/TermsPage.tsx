import React from 'react';

export const TermsPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-6">
    <div className="text-center mb-8">
      <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Legal</p>
      <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Terms & Conditions</h1>
    </div>
    <div className="bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-4 text-xs text-[#30382F] leading-relaxed">
      <h2 className="font-serif text-2xl text-[#263C2B]">Website Usage</h2>
      <p>This website is a presentation-ready ecommerce mockup for Moon Organic. All orders and payments operate in demo mode.</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">Product Information</h2>
      <p>Our products are crafted with natural ingredients. Slight variations in colour or aroma between batches are normal.</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">Cancellations & Liability</h2>
      <p>Demo orders can be reviewed in My Account. No real financial transactions are processed on this site.</p>
    </div>
  </div>
);
