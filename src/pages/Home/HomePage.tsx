import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star, Leaf, FlaskConical, Sparkles, ShieldCheck, Plus, Minus, ShoppingBag } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { QuickViewModal } from '../../components/UI/QuickViewModal';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

export const HomePage: React.FC = () => {
  const { addToCart, showToast } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'All' | 'Organic Skincare' | 'Handmade Soaps' | 'Hair Care'>('All');
  const [openAccordion, setOpenAccordion] = useState<'ingredients' | 'shipping' | 'application'>('ingredients');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const featuredProduct = PRODUCTS[0]; // Organic Aloe Vera Gel
  const filteredTopSelling = PRODUCTS.filter(
    (p) => activeTab === 'All' || p.category === activeTab
  ).slice(0, 4);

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
    <div className="w-full">
      {/* 1. BIONERA-INSPIRED HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#C8D3C2] via-[#D9E2D4] to-[#E6ECE2] border-b border-editorial overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3D Product Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center order-2 lg:order-1"
          >
            <div className="w-full max-w-[420px] aspect-square flex items-center justify-center relative">
              <ThreeProductCanvas accentColor="#29422C" shape="dropper" heightClass="h-[340px] sm:h-[400px]" />
              <span className="absolute bottom-3 text-[10px] tracking-[0.16em] uppercase text-[#263C2B] bg-white/85 px-3 py-1 border border-editorial">
                Drag to Rotate 3D Elixir
              </span>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & Trust Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-editorial text-[11px] text-[#30382F]">
              <div className="flex text-[#EAB308]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#EAB308]" />
                ))}
              </div>
              <span className="italic">Trusted by over 10,000+ happy customers</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#263C2B] leading-[1.08] font-normal">
              The effectiveness
              <br />
              of natural <span className="italic font-semibold">cosmetics</span>
            </h1>

            <p className="text-sm sm:text-base text-[#30382F]/85 max-w-lg leading-relaxed">
              Take advantage of natural beauty at its best by embracing the green side of skincare. Handmade with love &amp; care in India.
            </p>

            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#004920] text-white text-xs tracking-[0.14em] uppercase hover:bg-[#003618] transition-colors"
              >
                Find My Treatment <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TOP SELLING PRODUCTS (Matching BIONERA Reference) */}
      <section className="bg-white py-16 md:py-20 border-b border-editorial">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#263C2B] leading-tight">
              <span className="italic">Top</span> selling <span className="font-semibold">products,</span>
              <br />
              the power <span className="italic font-semibold">of nature.</span>
            </h2>

            {/* Category Tabs */}
            <div className="flex items-center gap-6 border-b border-editorial text-sm">
              {(['All', 'Organic Skincare', 'Handmade Soaps', 'Hair Care'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 cursor-pointer transition-colors ${
                    activeTab === tab
                      ? 'border-b-2 border-[#0F4C28] text-[#263C2B] font-semibold'
                      : 'text-[#626C60] hover:text-[#263C2B]'
                  }`}
                >
                  {tab === 'All' ? 'All' : tab.replace('Organic ', '').replace('Handmade ', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTopSelling.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
                variant={idx === 1 ? 'featured' : 'default'}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-[#263C2B]/25 text-xs tracking-[0.14em] uppercase text-[#263C2B] hover:bg-[#0F4C28] hover:text-white transition-colors"
            >
              To the products <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PROVEN NATURAL COSMETICS SPLIT SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-editorial">
        {/* Left White/Cream Panel */}
        <div className="lg:col-span-6 bg-[#F6F7EF] px-6 sm:px-12 py-16 flex flex-col justify-center space-y-8">
          <div className="w-14 h-14 rounded-full bg-[#004920] text-white flex items-center justify-center text-[9px] tracking-widest uppercase text-center leading-tight p-2">
            100% Pure
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B] leading-tight">
            <span className="italic font-semibold">Proven</span> natural
            <br />
            cosmetics with
            <br />
            innovative <span className="italic font-semibold">science</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5">
              <Sparkles className="w-5 h-5 text-[#0F4C28]" />
              <h3 className="text-xs font-semibold text-[#263C2B]">Natural anti-aging</h3>
              <p className="text-xs text-[#626C60]">Effective natural ingredients that nourish and restore radiance.</p>
            </div>
            <div className="space-y-1.5">
              <FlaskConical className="w-5 h-5 text-[#0F4C28]" />
              <h3 className="text-xs font-semibold text-[#263C2B]">Handmade in India</h3>
              <p className="text-xs text-[#626C60]">Crafted in small batches with traditional Ayurvedic care.</p>
            </div>
            <div className="space-y-1.5">
              <Leaf className="w-5 h-5 text-[#0F4C28]" />
              <h3 className="text-xs font-semibold text-[#263C2B]">With Pure Botanicals</h3>
              <p className="text-xs text-[#626C60]">Cold-pressed oils, wild herbs, and steam-distilled hydrosols.</p>
            </div>
            <div className="space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-[#0F4C28]" />
              <h3 className="text-xs font-semibold text-[#263C2B]">Without parabens &amp; silicones</h3>
              <p className="text-xs text-[#626C60]">Zero harsh chemicals, microplastics, or synthetic dyes.</p>
            </div>
          </div>
        </div>

        {/* Right Botanical Panel with 01 / 04 Badge */}
        <div className="lg:col-span-6 relative bg-gradient-to-br from-[#AAD268]/40 to-[#004920]/85 min-h-[380px] flex items-center justify-center p-10">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 hidden lg:flex flex-col justify-between w-28 h-28 bg-[#004920] text-white p-4">
            <span className="font-serif text-3xl">01</span>
            <span className="text-xs self-end opacity-80">/ 04</span>
          </div>
          <div className="w-full max-w-[340px]">
            <ThreeProductCanvas accentColor="#263C2B" shape="jar" heightClass="h-[320px]" />
          </div>
        </div>
      </section>

      {/* 4. FEATURE PRODUCT SECTION (Matching BIONERA Reference) */}
      <section className="relative bg-gradient-to-br from-[#C8D3C2] via-[#D8E1D3] to-[#C2CEBC] py-16 md:py-24 overflow-hidden border-b border-editorial">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Heading & Accordion */}
          <div className="lg:col-span-5 space-y-8 z-10">
            <h2 className="font-serif text-4xl sm:text-5xl text-[#263C2B]">
              <span className="italic font-semibold">Feature</span> product
            </h2>

            <div className="divide-y divide-[#263C2B]/20 border-t border-b border-[#263C2B]/20">
              <div>
                <button
                  onClick={() => setOpenAccordion('ingredients')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#263C2B] cursor-pointer"
                >
                  <span>List of <span className="italic">ingredients</span></span>
                  {openAccordion === 'ingredients' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                {openAccordion === 'ingredients' && (
                  <p className="pb-4 text-xs text-[#30382F] leading-relaxed">
                    {featuredProduct.ingredients.join(', ')}.
                  </p>
                )}
              </div>

              <div>
                <button
                  onClick={() => setOpenAccordion('shipping')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#263C2B] cursor-pointer"
                >
                  <span>Free <span className="italic">shipping</span> (3–5 days)</span>
                  {openAccordion === 'shipping' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-4 text-xs text-[#30382F] leading-relaxed">
                    Complimentary pan-India shipping on orders above ₹499. Dispatched fresh within 24–48 hours.
                  </p>
                )}
              </div>

              <div>
                <button
                  onClick={() => setOpenAccordion('application')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#263C2B] cursor-pointer"
                >
                  <span>Application of <span className="italic">product</span></span>
                  {openAccordion === 'application' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                {openAccordion === 'application' && (
                  <p className="pb-4 text-xs text-[#30382F] leading-relaxed">
                    {featuredProduct.usage}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: 3D Product + Floating White Card */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="w-full max-w-[320px]">
              <ThreeProductCanvas accentColor={featuredProduct.accentColor} shape={featuredProduct.shape} heightClass="h-[300px]" />
            </div>

            <div className="bg-white p-6 shadow-xl border border-editorial w-full max-w-[260px] space-y-3">
              <div className="flex items-center gap-1 text-[10px] text-[#626C60]">
                <div className="flex text-[#EAB308]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#EAB308]" />
                  ))}
                </div>
                <span>({featuredProduct.reviewCount} REVIEWS)</span>
              </div>
              <h3 className="font-serif text-2xl text-[#263C2B]">{featuredProduct.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-[#263C2B]">₹{featuredProduct.price}</span>
                <span className="text-xs text-[#626C60] line-through">₹{featuredProduct.originalPrice}</span>
              </div>
              <p className="text-xs text-[#626C60]">{featuredProduct.shortDescription}</p>
              <button
                onClick={() => addToCart(featuredProduct, 1)}
                className="w-full py-2.5 bg-[#004920] text-white text-xs tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 hover:bg-[#003618] cursor-pointer"
              >
                Add To Bag <ShoppingBag className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS & NEWSLETTER */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-6 bg-[#F2F4EE] border border-editorial space-y-3">
              <div className="flex gap-1 text-[#EAB308]">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#EAB308]" />
                ))}
              </div>
              <p className="text-sm text-[#30382F] italic">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-xs text-[#626C60]">
                <strong className="text-[#263C2B]">{t.name}</strong> — {t.city}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#004920] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Subscribe to get 10% off your first order</h2>
            <p className="text-xs text-white/80 mt-1">Receive organic skincare rituals and exclusive offers.</p>
          </div>
          <form onSubmit={handleNewsletter} className="flex w-full md:w-auto bg-white">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Drop your email here"
              required
              className="px-4 py-3 text-xs text-[#30382F] w-full md:w-64 focus:outline-none"
            />
            <button type="submit" className="px-6 py-3 bg-[#AAD268] text-[#004920] text-xs font-semibold uppercase tracking-wider cursor-pointer">
              Join
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
