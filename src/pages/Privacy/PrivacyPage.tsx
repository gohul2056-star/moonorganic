import React from 'react';

export const PrivacyPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-6">
    <div className="text-center mb-8">
      <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Legal (Editable Placeholder)</p>
      <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Privacy Policy</h1>
    </div>
    <div className="bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-4 text-xs text-[#30382F] leading-relaxed">
      <p><strong>Note:</strong> This is an editable placeholder privacy policy for the Moon Organic demo storefront.</p>
      <h2 className="font-serif text-2xl text-[#263C2B]">Information We Collect</h2>
      <p>In this demo application, your cart, wishlist, and demo order details are stored locally in your browser&apos;s localStorage.</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">How We Use Information</h2>
      <p>Information entered during demo checkout is used solely to display your demo order confirmation and order tracking timeline.</p>
    </div>
  </div>
);
