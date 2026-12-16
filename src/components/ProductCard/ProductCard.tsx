import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../3D/ProductVisual';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  variant?: 'default' | 'featured';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  variant = 'default',
}) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [hovered, setHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div
      className="group relative flex flex-col bg-white border border-editorial transition-all duration-300 hover:shadow-[0_16px_36px_rgba(38,60,43,0.12)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Botanical Image Area */}
      <div className="relative aspect-[4/3] p-5 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#DCE5D5] to-[#C8D3C2]">
        <Link to={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center">
          <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
        </Link>

        {product.badge && (
          <span className="absolute top-3 left-3 text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 bg-white/90 text-[#263C2B] font-medium">
            {product.badge}
          </span>
        )}

        {/* Action Icons */}
        <div
          className={`absolute top-3 right-3 flex flex-col gap-1.5 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 md:group-hover:opacity-100'
          }`}
        >
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className={`w-8 h-8 rounded-full flex items-center justify-center border border-editorial transition-colors cursor-pointer ${
              isWishlisted ? 'bg-[#0F4C28] text-white' : 'bg-white text-[#30382F] hover:bg-[#DCE8D4]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="Quick view"
              className="w-8 h-8 rounded-full bg-white text-[#30382F] border border-editorial flex items-center justify-center hover:bg-[#DCE8D4] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Info Area matching BIONERA reference */}
      <div className="p-4 flex flex-col gap-2 bg-white">
        <div className="flex items-center gap-1 text-[10px] text-[#626C60]">
          <div className="flex items-center text-[#EAB308]">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className="w-2.5 h-2.5"
                fill={idx < Math.round(product.rating) ? '#EAB308' : 'none'}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <span>({product.reviewCount} REVIEWS)</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-serif text-xl text-[#263C2B] hover:underline truncate"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-[#263C2B]">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#626C60] line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </div>

      {/* Bottom Full-Width CTA matching reference */}
      <button
        onClick={() => addToCart(product, 1)}
        className={`w-full py-2.5 text-xs tracking-[0.12em] uppercase font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
          variant === 'featured'
            ? 'bg-[#004920] text-white hover:bg-[#003618]'
            : 'bg-[#AAD268] text-[#004920] hover:bg-[#99C455]'
        }`}
      >
        Shop Now <ShoppingBag className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
