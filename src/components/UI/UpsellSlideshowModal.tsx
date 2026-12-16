import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Plus, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../3D/ProductVisual';

export const UpsellSlideshowModal: React.FC = () => {
  const { upsellProduct, closeUpsell, products, addToCart, cartCount } = useStore();
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);

  const otherProducts = products.filter((p) => p.id !== upsellProduct?.id).slice(0, 6);

  useEffect(() => {
    if (!upsellProduct || otherProducts.length === 0) return;
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % otherProducts.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [upsellProduct, otherProducts.length]);

  if (!upsellProduct || otherProducts.length === 0) return null;

  const current = otherProducts[slideIdx % otherProducts.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#063D18]/50 backdrop-blur-xs p-4"
      onClick={closeUpsell}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl border border-[#063D18]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#063D18] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#6FBF45]" />
            <span>Added {upsellProduct.name} · Check Out Our Other Products</span>
          </div>
          <button
            onClick={closeUpsell}
            aria-label="Close"
            className="text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slideshow Body */}
        <div className="p-6 sm:p-8 bg-[#F5F7F2] flex flex-col sm:flex-row items-center gap-6 relative">
          <button
            onClick={() => setSlideIdx((i) => (i - 1 + otherProducts.length) % otherProducts.length)}
            aria-label="Previous product"
            className="w-8 h-8 rounded-full bg-white border border-[#063D18]/15 flex items-center justify-center text-[#063D18] hover:bg-[#DCEFD2] cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-36 h-36 rounded-2xl bg-white border border-[#063D18]/10 p-3 flex items-center justify-center shrink-0">
              <ProductVisual shape={current.shape} accentColor={current.accentColor} name={current.name} />
            </div>

            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[10px] uppercase tracking-widest text-[#6FBF45] font-semibold">
                {current.category}
              </span>
              <h3 className="font-serif text-2xl text-[#063D18]">{current.name}</h3>
              <p className="text-xs text-[#626C60] line-clamp-2">{current.shortDescription}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
                <span className="text-base font-semibold text-[#063D18]">₹{current.price}</span>
                {current.originalPrice > current.price && (
                  <span className="text-xs text-[#626C60] line-through">₹{current.originalPrice}</span>
                )}
              </div>
              <button
                onClick={() => addToCart(current, 1)}
                className="mt-2 px-4 py-2 rounded-full bg-[#063D18] text-white text-xs uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-[#6FBF45] hover:text-[#063D18] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add to Bundle
              </button>
            </div>
          </div>

          <button
            onClick={() => setSlideIdx((i) => (i + 1) % otherProducts.length)}
            aria-label="Next product"
            className="w-8 h-8 rounded-full bg-white border border-[#063D18]/15 flex items-center justify-center text-[#063D18] hover:bg-[#DCEFD2] cursor-pointer shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-white border-t border-[#063D18]/10 flex items-center justify-between gap-4">
          <span className="text-xs text-[#626C60]">
            Cart: <strong className="text-[#063D18]">{cartCount} item(s)</strong> (2+ items: 10% off · 3+: 15% off)
          </span>
          <button
            onClick={() => {
              closeUpsell();
              navigate('/checkout');
            }}
            className="px-5 py-2.5 rounded-full bg-[#6FBF45] text-[#063D18] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 hover:bg-[#5eb036] cursor-pointer"
          >
            Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
