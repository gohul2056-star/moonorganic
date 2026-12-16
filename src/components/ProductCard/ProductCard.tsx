import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../3D/ProductVisual';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [hovered, setHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div
      className="group relative flex flex-col bg-[#F6F7EF] border border-editorial transition-all duration-300 hover:shadow-[0_12px_30px_rgba(38,60,43,0.08)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Area */}
      <div className="relative aspect-square p-6 flex items-center justify-center overflow-hidden bg-[#F2F4EE]">
        <div className="w-full h-full rounded-full product-circle-bg flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03]">
          <Link to={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center">
            <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
          </Link>
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 bg-[#F6F7EF]/90 text-[#263C2B] border border-editorial">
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
              isWishlisted
                ? 'bg-[#263C2B] text-[#F6F7EF]'
                : 'bg-[#F6F7EF] text-[#30382F] hover:bg-[#DCE8D4]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="Quick view"
              className="w-8 h-8 rounded-full bg-[#F6F7EF] text-[#30382F] border border-editorial flex items-center justify-center hover:bg-[#DCE8D4] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Info Area */}
      <div className="p-4 flex flex-col gap-2 bg-[#F6F7EF] border-t border-editorial">
        <Link
          to={`/product/${product.slug}`}
          className="text-xs tracking-[0.14em] uppercase font-medium text-[#30382F] hover:text-[#263C2B] truncate"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5">
            {product.originalPrice > product.price && (
              <span className="text-[#626C60] line-through">₹{product.originalPrice}</span>
            )}
            <span className="font-semibold text-[#263C2B]">₹{product.price}</span>
          </div>

          <div className="flex items-center gap-1 text-[#263C2B]">
            <div className="flex items-center">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="w-2.5 h-2.5"
                  fill={idx < Math.round(product.rating) ? '#263C2B' : 'none'}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#626C60]">{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <button
          onClick={() => addToCart(product, 1)}
          className="mt-1 w-full py-2 text-[11px] tracking-[0.12em] uppercase border border-[#263C2B]/25 text-[#263C2B] hover:bg-[#263C2B] hover:text-[#F6F7EF] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-3 h-3" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};
