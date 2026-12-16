import React from 'react';

export const ShippingPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-6">
    <div className="text-center mb-8">
      <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Logistics</p>
      <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Shipping & Delivery</h1>
    </div>
    <div className="bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-4 text-xs text-[#30382F] leading-relaxed">
      <h2 className="font-serif text-2xl text-[#263C2B]">Order Processing</h2>
      <p>All handmade orders are packed fresh and dispatched within 1–2 business days (Monday to Saturday).</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">Delivery Timelines</h2>
      <p>Metro cities: 2–4 business days. Rest of India: 4–7 business days.</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">Shipping Charges</h2>
      <p>Free shipping on all orders above ₹499. A flat ₹49 shipping fee applies to orders below ₹499.</p>
      <h2 className="font-serif text-2xl text-[#263C2B] pt-2">Delivery Exceptions</h2>
      <p>Remote PIN codes or weather disruptions may add 1–2 extra days. You can track your order anytime on our Track Order page.</p>
    </div>
  </div>
);
