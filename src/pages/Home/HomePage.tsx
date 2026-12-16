import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Star, Play } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { QuickViewModal } from '../../components/UI/QuickViewModal';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

export const HomePage: React.FC = () => {
  const { addToCart, showToast, socialLinks } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const heroPills = PRODUCTS.slice(0, 2);
  const featuredProducts = PRODUCTS.slice(0, 8);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Subscribed! Use code MOON10 for 10% off your first order.');
    setNewsletterEmail('');
  };

  return (
    <div className="w-full bg-white text-[#30382F]">
      {/* SECTION 2 – HERO SECTION (Deep Forest Green Botanical Canvas) */}
      <section className="relative bg-gradient-to-br from-[#063D18] via-[#0B4D1B] to-[#063D18] text-white overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.06] font-normal">
              Keep Your Beauty
              <br />
              Lifetime
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Supporting Description & Shop Now */}
            <div className="lg:col-span-3 space-y-5 order-2 lg:order-1">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#DCEFD2]">Moon Organic —</p>
                <p className="text-xs text-white/80 leading-relaxed">
                  Pure, small-batch botanical skincare &amp; handmade herbal formulations crafted in India with love and care.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#063D18] text-xs font-semibold tracking-wider uppercase hover:bg-[#6FBF45] hover:text-white transition-colors"
              >
                Shop Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Center: Large 3D Product Showcase */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
              <div className="w-full max-w-[380px] aspect-square rounded-full bg-radial from-[#6FBF45]/30 via-[#0B4D1B]/40 to-transparent flex items-center justify-center relative">
                <ThreeProductCanvas accentColor="#6FBF45" shape="dropper" heightClass="h-[320px] sm:h-[370px]" />
              </div>
            </div>

            {/* Right: Small Featured Product Pills */}
            <div className="lg:col-span-3 space-y-3 order-3">
              {heroPills.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15"
                >
                  <div>
                    <Link to={`/product/${p.slug}`} className="text-xs font-medium text-white hover:underline block">
                      {p.name}
                    </Link>
                    <span className="text-[11px] text-[#DCEFD2]">₹{p.price}</span>
                  </div>
                  <button
                    onClick={() => addToCart(p, 1)}
                    aria-label={`Add ${p.name}`}
                    className="w-8 h-8 rounded-full bg-white text-[#063D18] flex items-center justify-center hover:bg-[#6FBF45] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – FEATURED PRODUCTS */}
      <section className="bg-white py-16 border-b border-[#063D18]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6FBF45] font-semibold">Featured Collection</p>
              <h2 className="font-serif text-4xl text-[#063D18] mt-1">Pure Botanicals For Daily Glow</h2>
            </div>
            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="font-bold text-lg text-[#063D18]">4.9 ★</span>
                <p className="text-[#626C60]">Beauty Product</p>
              </div>
              <div>
                <span className="font-bold text-lg text-[#063D18]">10K+</span>
                <p className="text-[#626C60]">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 – BRAND INTRODUCTION (Split Layout) */}
      <section className="bg-[#F5F7F2] py-16 border-b border-[#063D18]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#063D18] to-[#0B4D1B] p-8 flex items-center justify-center">
            <ThreeProductCanvas accentColor="#DCEFD2" shape="jar" heightClass="h-[280px]" />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-widest text-[#6FBF45] font-semibold">What about Us?</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#063D18] leading-tight">
              The Nourishment Of Your Skin...
            </h2>
            <p className="text-sm text-[#626C60] leading-relaxed max-w-xl">
              Moon Organic combines traditional Indian botanicals with gentle, cold-pressed formulations. Every jar, soap, and serum is handcrafted in small batches with zero parabens, sulfates, or synthetic dyes.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#063D18] text-white text-xs uppercase tracking-wider hover:bg-[#0B4D1B] transition-colors"
            >
              Learn More <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 – ASYMMETRICAL PRODUCT SHOWCASE & SOCIAL RITUALS */}
      <section className="bg-white py-16 border-b border-[#063D18]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 rounded-2xl bg-[#6FBF45] text-[#063D18] p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold">Bundle &amp; Save</p>
                <h3 className="font-serif text-3xl mt-2">2+ Items 10% Off · 3+ Items 15% Off</h3>
                <p className="text-xs mt-2 opacity-90">Build your complete morning and night organic skincare ritual.</p>
              </div>
              <Link
                to="/shop"
                className="self-start px-6 py-2.5 rounded-lg bg-[#063D18] text-white text-xs uppercase tracking-wider"
              >
                Shop Bundles
              </Link>
            </div>

            <div className="md:col-span-7 rounded-2xl bg-[#063D18] text-white p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-3xl">Watch Our Video Rituals</h3>
                <div className="flex gap-2 text-xs">
                  <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#6FBF45]">Instagram</a>
                  <a href={socialLinks.youtube} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#6FBF45]">YouTube</a>
                  <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#6FBF45]">Facebook</a>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRODUCTS.slice(0, 3).map((p) => (
                  <Link key={p.id} to={`/product/${p.slug}`} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-xs space-y-1">
                    <span className="inline-flex items-center gap-1 text-[#6FBF45] text-[10px] uppercase">
                      <Play className="w-3 h-3 fill-[#6FBF45]" /> Video
                    </span>
                    <p className="font-medium truncate">{p.name}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – CUSTOMER REVIEWS */}
      <section className="bg-[#F5F7F2] py-16">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <h2 className="font-serif text-4xl text-[#063D18] text-center mb-10">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl bg-white border border-[#063D18]/10 space-y-3">
                <div className="flex gap-1 text-[#6FBF45]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#6FBF45]" />
                  ))}
                </div>
                <p className="text-sm text-[#30382F] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-xs text-[#626C60]">
                  <strong className="text-[#063D18]">{t.name}</strong> · {t.city}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – NEWSLETTER */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-serif text-4xl text-[#063D18]">Join our newsletter</h2>
          <p className="text-xs text-[#626C60]">Subscribe for organic skincare tips and 10% off your first order.</p>
          <form onSubmit={handleNewsletter} className="flex items-center bg-[#063D18] rounded-full p-1.5 max-w-md mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="For latest update send mail"
              required
              className="flex-1 px-4 py-2 text-xs text-white placeholder:text-white/60 bg-transparent focus:outline-none"
            />
            <button type="submit" className="px-6 py-2 rounded-full bg-[#6FBF45] text-[#063D18] text-xs font-semibold cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
