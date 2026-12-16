import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, Box, Rotate3d } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { ProductVisual, ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { ProductVideoSlideshow } from '../../components/ProductSlideshow/ProductVideoSlideshow';
import { ProductCard } from '../../components/ProductCard/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [qty, setQty] = useState(1);
  const [viewMode, setViewMode] = useState<'studio' | '3d'>('studio');
  const [activeTab, setActiveTab] = useState<'ingredients' | 'benefits' | 'usage'>('ingredients');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);

  const isWishlisted = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      setPincodeResult(`Delivery available to ${pincode}. Estimated delivery in 3–5 business days.`);
    } else {
      setPincodeResult('Please enter a valid 6-digit Indian PIN code.');
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-10 md:py-14">
      {/* Breadcrumb */}
      <div className="text-xs text-[#626C60] mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-[#263C2B]">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#263C2B]">Shop</Link>
        <span>/</span>
        <span className="text-[#263C2B]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-editorial">
        {/* Left: Product Gallery & 3D Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square bg-[#F2F4EE] border border-editorial flex items-center justify-center relative overflow-hidden">
            {viewMode === 'studio' ? (
              <div className="w-4/5 h-4/5 rounded-full product-circle-bg flex items-center justify-center">
                <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
              </div>
            ) : (
              <ThreeProductCanvas accentColor={product.accentColor} shape={product.shape} heightClass="h-full" />
            )}

            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                onClick={() => setViewMode('studio')}
                className={`px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase border border-editorial cursor-pointer ${
                  viewMode === 'studio' ? 'bg-[#263C2B] text-[#F6F7EF]' : 'bg-[#F6F7EF] text-[#30382F]'
                }`}
              >
                Studio View
              </button>
              <button
                onClick={() => setViewMode('3d')}
                className={`px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase border border-editorial flex items-center gap-1 cursor-pointer ${
                  viewMode === '3d' ? 'bg-[#263C2B] text-[#F6F7EF]' : 'bg-[#F6F7EF] text-[#30382F]'
                }`}
              >
                <Rotate3d className="w-3 h-3" /> 3D View
              </button>
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">{product.category}</p>
            <h1 className="font-serif text-4xl text-[#263C2B] mt-1">{product.name}</h1>
            <p className="text-sm text-[#626C60] mt-1">{product.subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-[#263C2B]">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-base text-[#626C60] line-through">₹{product.originalPrice}</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-[#263C2B] border-l border-editorial pl-4">
              <Star className="w-3.5 h-3.5 fill-[#263C2B]" />
              <span className="font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-[#626C60]">({product.reviewCount} reviews)</span>
            </div>
          </div>

          <p className="text-sm text-[#30382F] leading-relaxed">{product.description}</p>

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center border border-editorial bg-[#F2F4EE]">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3 text-sm hover:bg-[#DCE8D4] cursor-pointer">-</button>
              <span className="px-4 py-3 text-sm font-medium">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-3 text-sm hover:bg-[#DCE8D4] cursor-pointer">+</button>
            </div>

            <button
              onClick={() => addToCart(product, qty)}
              className="flex-1 min-w-[160px] py-3.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase hover:bg-[#30382F] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Cart
            </button>

            <button
              onClick={() => {
                addToCart(product, qty);
                navigate('/checkout');
              }}
              className="px-6 py-3.5 border border-[#263C2B] text-[#263C2B] text-xs tracking-[0.14em] uppercase hover:bg-[#DCE8D4] transition-colors cursor-pointer"
            >
              Buy Now
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle Wishlist"
              className={`p-3.5 border border-editorial cursor-pointer ${
                isWishlisted ? 'bg-[#263C2B] text-[#F6F7EF]' : 'bg-[#F2F4EE] text-[#30382F]'
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Pincode Checker */}
          <form onSubmit={handlePincodeCheck} className="p-4 bg-[#F2F4EE] border border-editorial space-y-2">
            <label className="text-xs font-medium text-[#263C2B] flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" /> Check Delivery Availability
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN code"
                className="flex-1 px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#91A68F] text-[#F6F7EF] text-xs uppercase tracking-wider cursor-pointer hover:bg-[#7A9178]"
              >
                Check
              </button>
            </div>
            {pincodeResult && <p className="text-xs text-[#263C2B]">{pincodeResult}</p>}
          </form>

          {/* Tabs: Ingredients, Benefits, Usage */}
          <div className="pt-2">
            <div className="flex border-b border-editorial gap-6 text-xs tracking-[0.12em] uppercase">
              {(['ingredients', 'benefits', 'usage'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 cursor-pointer ${
                    activeTab === tab
                      ? 'border-b-2 border-[#263C2B] text-[#263C2B] font-semibold'
                      : 'text-[#626C60]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="pt-4 text-sm text-[#30382F]">
              {activeTab === 'ingredients' && (
                <ul className="list-disc pl-5 space-y-1">
                  {product.ingredients.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
              {activeTab === 'benefits' && (
                <ul className="list-disc pl-5 space-y-1">
                  {product.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {activeTab === 'usage' && <p className="leading-relaxed">{product.usage}</p>}
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-editorial text-xs">
            {Object.entries(product.specifications).map(([k, v]) => (
              <div key={k} className="flex justify-between bg-[#F2F4EE] px-3 py-2 border border-editorial">
                <span className="text-[#626C60]">{k}</span>
                <span className="font-medium text-[#263C2B]">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 text-xs text-[#626C60] pt-1">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#263C2B]" /> 100% Natural</span>
            <span className="flex items-center gap-1.5"><Box className="w-4 h-4 text-[#263C2B]" /> Free Shipping above ₹499</span>
          </div>
        </div>
      </div>

      {/* Product Video Slideshow: Specialty & Usage */}
      <section className="py-12 border-b border-editorial">
        <div className="mb-6">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Product Ritual</p>
          <h2 className="font-serif text-3xl text-[#263C2B] mt-1">
            {product.name} — Specialty &amp; How To Use
          </h2>
        </div>
        <ProductVideoSlideshow product={product} />
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-14">
          <h2 className="font-serif text-3xl text-[#263C2B] mb-8">You May Also Love</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
