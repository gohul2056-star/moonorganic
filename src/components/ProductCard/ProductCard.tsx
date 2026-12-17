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
    <div className="group flex flex-col bg-[#FAF5F6] rounded-2xl border border-[#4A1F3D]/10 overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(74,31,61,0.1)] hover:-translate-y-1">
      {/* Blooming Flower Stage: Each product emerges from the flower */}
      <div className="relative aspect-square p-5 flex items-center justify-center bg-gradient-to-b from-[#F5EEF0] to-[#EADCE0] overflow-hidden">
        {/* Layered Botanical Flower Petals behind the product */}
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-700 group-hover:scale-110"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`petal-${product.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FCE7ED" />
              <stop offset="65%" stopColor="#EBB4C4" />
              <stop offset="100%" stopColor="#D4849C" />
            </radialGradient>
          </defs>
          <g transform="translate(100,115)">
            {[-50, -25, 0, 25, 50].map((angle, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-28"
                rx="32"
                ry="54"
                fill={`url(#petal-${product.id})`}
                fillOpacity={0.85}
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
        </svg>

        <Link
          to={`/product/${product.slug}`}
          className="relative z-10 w-4/5 h-4/5 flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-2"
        >
          <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
        </Link>

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 z-20 text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-white/90 text-[#4A1F3D] font-medium">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted ? 'bg-[#4A1F3D] text-white' : 'bg-white/90 text-[#4A1F3D] hover:bg-[#EBB4C4]/40'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={() => addToCart(product, 1)}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#4A1F3D] text-white flex items-center justify-center shadow-md hover:bg-[#6E325B] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-1.5 bg-white">
        <div className="flex items-center justify-between text-[11px] text-[#6E5A65]">
          <span>{product.volume}</span>
          <span className="flex items-center gap-1 text-[#4A1F3D] font-medium">
            <Star className="w-3 h-3 fill-[#D4849C] text-[#D4849C]" /> {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-serif text-xl text-[#241820] hover:underline truncate"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#4A1F3D]">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#6E5A65] line-through">₹{product.originalPrice}</span>
            )}
          </div>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="text-[11px] text-[#6E5A65] hover:text-[#4A1F3D] underline cursor-pointer"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
