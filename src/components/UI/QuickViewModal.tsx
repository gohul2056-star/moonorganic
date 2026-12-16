import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../3D/ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [qty, setQty] = useState(1);

  if (!product) return null;
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#263C2B]/40 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F6F7EF] border border-editorial shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#F6F7EF] border border-editorial flex items-center justify-center text-[#30382F] hover:bg-[#DCE8D4] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-[#F2F4EE] p-8 flex items-center justify-center">
          <div className="w-64 h-64 rounded-full product-circle-bg flex items-center justify-center">
            <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F] font-medium">
              {product.category}
            </p>
            <h2 className="font-serif text-3xl text-[#263C2B] mt-1">{product.name}</h2>
            <p className="text-xs text-[#626C60] mt-1">{product.subtitle}</p>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold text-[#263C2B]">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-[#626C60] line-through">₹{product.originalPrice}</span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-[#263C2B]">
                <Star className="w-3.5 h-3.5 fill-[#263C2B]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#626C60]">({product.reviewCount})</span>
              </div>
            </div>

            <p className="text-sm text-[#30382F] leading-relaxed mt-4">{product.shortDescription}</p>

            <div className="mt-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#626C60] mb-1.5">Key Ingredients</p>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.slice(0, 3).map((ing) => (
                  <span key={ing} className="text-[11px] px-2.5 py-0.5 bg-[#DCE8D4]/60 text-[#263C2B] rounded-full">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-editorial">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-editorial bg-[#F2F4EE]">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-sm hover:bg-[#DCE8D4] cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 py-2 text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-2 text-sm hover:bg-[#DCE8D4] cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(product, qty);
                  onClose();
                }}
                className="flex-1 py-2.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase hover:bg-[#30382F] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Wishlist"
                className={`p-2.5 border border-editorial cursor-pointer ${
                  isWishlisted ? 'bg-[#263C2B] text-[#F6F7EF]' : 'bg-[#F2F4EE] text-[#30382F]'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="text-xs tracking-[0.12em] uppercase text-[#263C2B] hover:underline flex items-center justify-center gap-1.5 py-1"
            >
              View Full Product Details <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
