import React from 'react';

export const CancellationPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-6 py-14 md:py-20 space-y-6 text-[#173D32]">
    <div className="text-center mb-8">
      <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D]">Policy</p>
      <h1 className="font-serif text-4xl mt-1">Cancellation Policy</h1>
    </div>
    <div className="bg-white border border-[#173D32]/10 p-6 sm:p-8 space-y-4 text-xs leading-relaxed">
      <h2 className="font-serif text-2xl">Before Dispatch</h2>
      <p>Orders may be cancelled within 12 hours of placement or before they are dispatched from our studio.</p>
      <h2 className="font-serif text-2xl pt-2">After Dispatch</h2>
      <p>Once an order has been shipped, it cannot be cancelled. You may refer to our Returns &amp; Refunds policy upon delivery.</p>
    </div>
  </div>
);
