import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../../data/products';
import { ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { QuickViewModal } from '../../components/UI/QuickViewModal';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

const COLLECTIONS = [
  { num: '01', title: 'Natural Skincare', subtitle: 'Pure Botanical Formulations', category: 'Organic Skincare', product: PRODUCTS[0] },
  { num: '02', title: 'Hair & Body Care', subtitle: 'Slow-Infused Herbal Elixirs', category: 'Hair Care', product: PRODUCTS[5] },
  { num: '03', title: 'Beauty Essentials', subtitle: 'Everyday Clean Radiance', category: 'Natural Beauty', product: PRODUCTS[7] },
  { num: '04', title: 'Special Collections', subtitle: 'Cold-Process Handmade Bars', category: 'Handmade Soaps', product: PRODUCTS[1] },
];

export const HomePage: React.FC = () => {
  const { addToCart, showToast, socialLinks } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const hero3DY = useTransform(scrollYProgress, [0, 1], [0, 55]);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Welcome to AL MOON! Use code MOON10 for 10% off.');
    setNewsletterEmail('');
  };

  return (
    <div className="w-full bg-[#FAF6ED] text-[#173D32]">
      {/* 1. OVERSIZED EDITORIAL HERO */}
      <section ref={heroRef} className="relative bg-[#173D32] text-[#FAF6ED] overflow-hidden border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#C5A46D]">
              AL MOON · Tamil Nadu, India
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.98] font-normal tracking-tight">
              Natural Beauty.
              <br />
              <span className="italic text-[#A8B99C]">Unapologetically</span>
              <br />
              You.
            </h1>
            <p className="text-sm sm:text-base text-[#FAF6ED]/80 max-w-lg leading-relaxed">
              Thoughtfully crafted beauty, skincare and experiences inspired by nature.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="px-8 py-4 bg-[#C5A46D] text-[#173D32] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#FAF6ED] transition-colors inline-flex items-center gap-2"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border border-[#FAF6ED]/30 text-[#FAF6ED] text-xs tracking-[0.18em] uppercase hover:bg-white/10 transition-colors"
              >
                Discover AL MOON
              </Link>
            </div>
          </motion.div>

          <motion.div
            style={{ y: hero3DY }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <div className="w-full max-w-[380px] aspect-square rounded-full bg-radial from-[#A8B99C]/25 via-[#244B3A]/40 to-transparent border border-[#C5A46D]/30 flex items-center justify-center relative">
              <ThreeProductCanvas accentColor="#C5A46D" shape="dropper" heightClass="h-[330px] sm:h-[370px]" />
              <span className="absolute bottom-5 text-[10px] tracking-[0.2em] uppercase text-[#FAF6ED] bg-[#173D32]/85 px-4 py-1.5 border border-[#C5A46D]/40">
                Interactive 3D
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HORIZONTAL SCROLLING MARQUEE */}
      <div className="bg-[#244B3A] text-[#FAF6ED] py-3.5 overflow-hidden border-b border-white/10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="flex whitespace-nowrap gap-10 text-xs tracking-[0.24em] uppercase"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              <span>01 · Natural Skincare</span>
              <span className="text-[#C5A46D]">✦</span>
              <span>02 · Hair &amp; Body Care</span>
              <span className="text-[#C5A46D]">✦</span>
              <span>03 · Beauty Essentials</span>
              <span className="text-[#C5A46D]">✦</span>
              <span>04 · Women&apos;s Beauty Academy</span>
              <span className="text-[#C5A46D]">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 3. FOUR NUMBERED COLLECTIONS (Asymmetrical Editorial Showcase) */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 md:py-24 space-y-16">
        {COLLECTIONS.map((col, idx) => (
          <motion.div
            key={col.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-16 border-b border-[#173D32]/15 ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <span className="font-serif text-6xl sm:text-7xl text-[#C5A46D]/70 leading-none block">
                {col.num}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#173D32]">{col.title}</h2>
              <p className="text-xs uppercase tracking-[0.18em] text-[#244B3A]">{col.subtitle}</p>
              <p className="text-sm text-[#244B3A]/85 max-w-md leading-relaxed">
                {col.product.shortDescription}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => addToCart(col.product, 1)}
                  className="px-6 py-3 bg-[#173D32] text-[#FAF6ED] text-xs uppercase tracking-widest hover:bg-[#244B3A] cursor-pointer"
                >
                  Add {col.product.name} · ₹{col.product.price}
                </button>
                <Link
                  to={`/shop?category=${encodeURIComponent(col.category)}`}
                  className="text-xs uppercase tracking-widest text-[#173D32] underline underline-offset-4 hover:text-[#C5A46D]"
                >
                  Explore {col.num} →
                </Link>
              </div>
            </div>

            <div className={`lg:col-span-6 bg-[#E9DDC9]/45 border border-[#173D32]/10 p-8 flex items-center justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <ThreeProductCanvas accentColor={col.product.accentColor} shape={col.product.shape} heightClass="h-[260px]" />
            </div>
          </motion.div>
        ))}
      </section>

      {/* 4. BRAND STORY */}
      <section className="bg-[#173D32] text-[#FAF6ED] py-20 px-6 sm:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#C5A46D]">Brand Story</p>
          <h2 className="font-serif text-4xl sm:text-6xl leading-tight">
            Beauty, With Nature at Its Heart.
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6ED]/80 leading-relaxed max-w-2xl mx-auto">
            Rooted in Tamil Nadu, AL MOON blends homemade botanical formulations with women&apos;s beauty education—helping women nurture their skin and build independent beauty businesses.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link to="/services" className="px-7 py-3 bg-[#C5A46D] text-[#173D32] text-xs font-semibold uppercase tracking-widest">
              Beauty Services
            </Link>
            <Link to="/academy" className="px-7 py-3 border border-[#FAF6ED]/30 text-[#FAF6ED] text-xs uppercase tracking-widest">
              Women&apos;s Beauty Academy
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS & SOCIAL */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-6 bg-white border border-[#173D32]/10 space-y-3">
              <div className="flex gap-1 text-[#C5A46D]">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#173D32] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-xs text-[#244B3A]/75">
                <strong className="text-[#173D32]">{t.name}</strong> · {t.city}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Contact & Newsletter */}
        <div className="bg-[#E9DDC9]/60 border border-[#173D32]/15 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#244B3A] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" /> Let&apos;s Talk Beauty.
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#173D32]">moonorganic24@gmail.com</h2>
            <div className="flex gap-3 pt-2 text-xs">
              <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="underline text-[#173D32]">Instagram ↗</a>
              <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="underline text-[#173D32]">Facebook ↗</a>
              {socialLinks.youtube && (
                <a href={socialLinks.youtube} target="_blank" rel="noreferrer" className="underline text-[#173D32]">YouTube ↗</a>
              )}
            </div>
          </div>

          <form onSubmit={handleNewsletter} className="flex w-full lg:w-auto bg-white border border-[#173D32]/20 p-1">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Join our newsletter"
              required
              className="px-4 py-2.5 text-xs text-[#173D32] w-full lg:w-64 focus:outline-none"
            />
            <button type="submit" className="px-6 py-2.5 bg-[#173D32] text-[#FAF6ED] text-xs font-semibold uppercase tracking-widest cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
