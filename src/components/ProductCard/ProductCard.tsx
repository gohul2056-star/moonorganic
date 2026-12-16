import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../3D/ProductVisual';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  variant?: 'default' | 'featured';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-[#004920]/10 overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,73,32,0.08)] hover:-translate-y-1">
      {/* Minimalist Image Stage */}
      <div className="relative aspect-square p-6 flex items-center justify-center bg-[#F7FAF3] overflow-hidden">
        <Link to={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center">
          <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
        </Link>

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-white text-[#004920] font-medium shadow-xs">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted ? 'bg-[#004920] text-white' : 'bg-white/90 text-[#004920] hover:bg-[#AAD268]/40'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Floating Quick Add */}
        <button
          onClick={() => addToCart(product, 1)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-[#004920] text-white flex items-center justify-center shadow-md hover:bg-[#AAD268] hover:text-[#004920] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Clean Minimal Info */}
      <div className="p-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px] text-[#626C60]">
          <span>{product.volume}</span>
          <span className="flex items-center gap-1 text-[#004920] font-medium">
            <Star className="w-3 h-3 fill-[#AAD268] text-[#AAD268]" /> {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-serif text-xl text-[#004920] hover:underline truncate"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#004920]">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#626C60] line-through">₹{product.originalPrice}</span>
            )}
          </div>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="text-[11px] text-[#626C60] hover:text-[#004920] underline cursor-pointer"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
