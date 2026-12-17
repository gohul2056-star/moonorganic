import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Star } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { QuickViewModal } from '../../components/UI/QuickViewModal';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

export const HomePage: React.FC = () => {
  const { showToast, socialLinks } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const hero3DY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const bestsellers = PRODUCTS.slice(0, 4);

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
      {/* 1. CINEMATIC LUXURY HERO */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-[#173D32] via-[#244B3A] to-[#173D32] text-[#FAF6ED] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#C5A46D]">
              AL MOON · Natural Skincare &amp; Cosmetics
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] font-normal">
              Nature&apos;s Touch.
              <br />
              Your Beauty.
              <br />
              <span className="italic text-[#DCE8D7]">Your Confidence.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#DCE8D7]/85 max-w-lg leading-relaxed">
              Crafted with pure botanicals and timeless care to nourish your skin, elevate your daily ritual, and celebrate natural radiance.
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
                Discover Our Story
              </Link>
            </div>
          </motion.div>

          <motion.div
            style={{ y: hero3DY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col items-center justify-center relative"
          >
            <div className="w-full max-w-[420px] aspect-square rounded-full bg-radial from-[#A8B99C]/25 via-[#244B3A]/40 to-transparent border border-[#C5A46D]/30 flex items-center justify-center relative">
              <ThreeProductCanvas accentColor="#C5A46D" shape="dropper" heightClass="h-[340px] sm:h-[390px]" />
              <span className="absolute bottom-5 text-[10px] tracking-[0.2em] uppercase text-[#FAF6ED] bg-[#173D32]/85 px-4 py-1.5 border border-[#C5A46D]/40">
                Interactive 3D Essence
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. BEST-SELLING PRODUCTS */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D]">Signature Formulations</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#173D32] mt-1">Best-Selling Rituals</h2>
          </div>
          <Link to="/shop" className="text-xs tracking-[0.16em] uppercase text-[#173D32] hover:text-[#C5A46D] inline-flex items-center gap-1.5">
            Explore All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. BEAUTY SERVICES & WOMEN'S BEAUTY ACADEMY */}
      <section className="bg-white border-y border-[#173D32]/10 py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Beauty Services */}
          <div className="p-8 sm:p-10 bg-[#DCE8D7]/45 border border-[#173D32]/10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#244B3A]">AL MOON Studio</p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#173D32]">Botanical Beauty Services</h3>
              <p className="text-xs sm:text-sm text-[#244B3A]/85 leading-relaxed">
                Restorative facials, holistic hair therapies, and natural bridal styling in a serene studio setting.
              </p>
            </div>
            <Link
              to="/services"
              className="self-start px-7 py-3 bg-[#173D32] text-[#FAF6ED] text-xs tracking-[0.16em] uppercase hover:bg-[#244B3A]"
            >
              Explore Services
            </Link>
          </div>

          {/* Women's Beauty Academy */}
          <div className="p-8 sm:p-10 bg-[#173D32] text-[#FAF6ED] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D]">Women&apos;s Beauty Academy</p>
              <h3 className="font-serif text-3xl sm:text-4xl leading-tight">
                Learn Beauty. Build Your Skills. Create Your Future.
              </h3>
              <p className="text-xs sm:text-sm text-[#DCE8D7]/85 leading-relaxed">
                Empowering women with hands-on botanical skincare, natural formulation, and studio artistry.
              </p>
            </div>
            <Link
              to="/academy"
              className="self-start px-7 py-3 bg-[#C5A46D] text-[#173D32] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#FAF6ED]"
            >
              Discover Academy
            </Link>
          </div>
        </div>
      </section>

      {/* 4. VIDEO SHOWCASE & SOCIAL GALLERY */}
      <section className="bg-[#E9DDC9]/45 py-16 border-b border-[#173D32]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#244B3A]">AL MOON Journal</p>
              <h2 className="font-serif text-4xl text-[#173D32] mt-1">Video Rituals &amp; Social</h2>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border border-[#173D32]/15 text-[#173D32]">Instagram ↗</a>
              <a href={socialLinks.youtube} target="_blank" rel="noreferrer" className="px-4 py-2 bg-[#173D32] text-[#FAF6ED]">YouTube ↗</a>
              <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border border-[#173D32]/15 text-[#173D32]">Facebook ↗</a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.slice(0, 3).map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className="group bg-white border border-[#173D32]/10 p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#244B3A]">
                  <span>{p.category}</span>
                  <Play className="w-4 h-4 text-[#C5A46D] fill-[#C5A46D]" />
                </div>
                <h3 className="font-serif text-2xl text-[#173D32] group-hover:underline">{p.name}</h3>
                <p className="text-xs text-[#244B3A]/80 line-clamp-2">{p.usage}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS & NEWSLETTER */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 space-y-14">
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

        <div className="bg-[#173D32] text-[#FAF6ED] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Private Invitation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-1">Join the AL MOON Circle</h2>
          </div>
          <form onSubmit={handleNewsletter} className="flex w-full md:w-auto bg-white p-1">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="px-4 py-2.5 text-xs text-[#173D32] w-full md:w-64 focus:outline-none"
            />
            <button type="submit" className="px-6 py-2.5 bg-[#C5A46D] text-[#173D32] text-xs font-semibold uppercase tracking-widest cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
