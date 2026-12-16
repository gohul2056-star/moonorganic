import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, HeartHandshake, Sparkles, Star } from 'lucide-react';
import { PRODUCTS, BLOG_POSTS, TESTIMONIALS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { ThreeProductCanvas } from '../../components/3D/ProductVisual';
import { QuickViewModal } from '../../components/UI/QuickViewModal';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

const CATEGORIES = [
  { name: 'Organic Skincare', count: '6 Products', desc: 'Aloe, Rose & Saffron' },
  { name: 'Handmade Soaps', count: '3 Products', desc: 'Cold-Process Bars' },
  { name: 'Hair Care', count: '3 Products', desc: 'Bhringraj & Reetha' },
  { name: 'Natural Beauty', count: '2 Products', desc: 'Kokum & Beetroot' },
  { name: 'Herbal Products', count: '2 Products', desc: 'Pure Leaf Powders' },
];

export const HomePage: React.FC = () => {
  const { showToast } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 8);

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
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#F6F7EF] border-b border-editorial overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#91A68F] font-semibold">
              Naturally Made, Lovingly Crafted.
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#263C2B] leading-[1.08] font-normal">
              Nature&apos;s Goodness,
              <br />
              Made With Love.
            </h1>
            <p className="text-sm sm:text-base text-[#626C60] max-w-xl leading-relaxed">
              Discover small-batch organic skincare, cold-pressed botanical oils, and handmade herbal soaps crafted in India with pure, honest ingredients.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="px-7 py-3.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.16em] uppercase hover:bg-[#30382F] transition-colors inline-flex items-center gap-2"
              >
                Shop Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/about"
                className="px-7 py-3.5 border border-[#263C2B]/30 text-[#263C2B] text-xs tracking-[0.16em] uppercase hover:bg-[#DCE8D4]/50 transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>

          {/* 3D Floating Product Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-[380px] aspect-square rounded-full product-circle-bg border border-editorial flex items-center justify-center relative">
              <ThreeProductCanvas accentColor="#29422C" shape="dropper" heightClass="h-[320px] sm:h-[360px]" />
              <span className="absolute bottom-5 text-[10px] tracking-[0.16em] uppercase text-[#626C60] bg-[#F6F7EF]/85 px-3 py-1 border border-editorial">
                Drag to Rotate 3D Elixir
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Collections</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B] mt-1">Featured Categories</h2>
          </div>
          <Link to="/shop" className="text-xs tracking-[0.14em] uppercase text-[#263C2B] hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group p-5 bg-[#F2F4EE] border border-editorial hover:bg-[#DCE8D4]/50 transition-colors flex flex-col justify-between min-h-[130px]"
            >
              <div>
                <p className="text-[10px] tracking-[0.14em] uppercase text-[#626C60]">{cat.count}</p>
                <h3 className="font-serif text-xl text-[#263C2B] mt-1 group-hover:translate-x-0.5 transition-transform">
                  {cat.name}
                </h3>
              </div>
              <p className="text-xs text-[#626C60] mt-3">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. BESTSELLING PRODUCTS GRID */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 pb-16">
        <div className="text-center mb-10">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Our Favourites</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B] mt-1">Bestselling Products</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3 border border-[#263C2B]/30 text-xs tracking-[0.14em] uppercase text-[#263C2B] hover:bg-[#263C2B] hover:text-[#F6F7EF] transition-colors"
          >
            Explore All 16 Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. BRAND BENEFITS SECTION (Matching Reference Sage Green Band) */}
      <section className="bg-[#91A68F] text-[#F6F7EF] py-14 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 text-center">
          <div className="md:px-8 flex flex-col items-center gap-3">
            <Leaf className="w-8 h-8 stroke-[1.25]" />
            <h3 className="font-serif text-2xl">100% Natural Ingredients</h3>
            <p className="text-xs text-[#F6F7EF]/90 leading-relaxed max-w-xs">
              We craft skincare using the purest botanicals, cold-pressed oils, and herbs from trusted Indian farms.
            </p>
          </div>

          <div className="md:px-8 md:border-l md:border-[#F6F7EF]/25 flex flex-col items-center gap-3">
            <HeartHandshake className="w-8 h-8 stroke-[1.25]" />
            <h3 className="font-serif text-2xl">Handmade With Love</h3>
            <p className="text-xs text-[#F6F7EF]/90 leading-relaxed max-w-xs">
              Every soap, serum, and ubtan is poured in small batches with care, zero parabens, and zero synthetic dyes.
            </p>
          </div>

          <div className="md:px-8 md:border-l md:border-[#F6F7EF]/25 flex flex-col items-center gap-3">
            <Sparkles className="w-8 h-8 stroke-[1.25]" />
            <h3 className="font-serif text-2xl">Gentle On Your Skin</h3>
            <p className="text-xs text-[#F6F7EF]/90 leading-relaxed max-w-xs">
              Thoughtfully balanced formulations designed to soothe, nourish, and restore your skin&apos;s natural glow.
            </p>
          </div>
        </div>
      </section>

      {/* 5. ABOUT MOON ORGANIC */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center border-b border-editorial">
        <div className="bg-[#F2F4EE] border border-editorial p-8 flex items-center justify-center">
          <img
            src="/images/moon-organic-logo.jpg"
            alt="Moon Organic Story"
            className="w-56 h-56 sm:w-64 sm:h-64 rounded-full object-cover shadow-md"
          />
        </div>
        <div className="space-y-4">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Our Story</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B]">
            Rooted in Tradition, Crafted for Today
          </h2>
          <p className="text-sm text-[#626C60] leading-relaxed">
            Moon Organic began in a quiet home kitchen with a simple belief: what you put on your skin should be as pure as what you eat. By combining time-honored Ayurvedic herbs with gentle modern botanicals, we create honest skincare that nurtures both skin and soul.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#263C2B] hover:underline pt-2"
          >
            Read Our Full Story <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14 border-b border-editorial">
        <div className="text-center mb-10">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Kind Words</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B] mt-1">Loved by Our Community</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-6 bg-[#F2F4EE] border border-editorial flex flex-col justify-between gap-4">
              <div className="flex gap-1 text-[#263C2B]">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#263C2B]" />
                ))}
              </div>
              <p className="text-sm text-[#30382F] leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="text-xs text-[#626C60]">
                <span className="font-semibold text-[#263C2B]">{t.name}</span> — {t.city}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ORGANIC LIFESTYLE / BLOG SECTION (Matching Reference) */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16">
        <div className="mb-8">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#91A68F]">Blogs</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#263C2B] mt-1">
            Scented stories for every mood
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[#F2F4EE] border border-editorial">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-[10px] text-[#626C60] mt-3">
                {post.date} · {post.author}
              </p>
              <h3 className="font-serif text-xl text-[#263C2B] mt-1">{post.title}</h3>
              <p className="text-xs text-[#626C60] mt-1.5 line-clamp-2 leading-relaxed">{post.excerpt}</p>
              <Link
                to="/about"
                className="mt-3 text-[11px] tracking-[0.12em] uppercase text-[#263C2B] inline-flex items-center gap-1 hover:underline"
              >
                Read more <ArrowRight className="w-3 h-3" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 8. NEWSLETTER SUBSCRIPTION (Matching Reference Sage Green Band) */}
      <section className="bg-[#91A68F] text-[#F6F7EF] py-12 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
            Subscribe to get 10% off
            <br />
            your first order
          </h2>
          <form onSubmit={handleNewsletter} className="w-full md:w-auto flex items-center bg-[#F6F7EF] border border-editorial">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Drop your email here"
              required
              className="px-4 py-3 text-xs text-[#30382F] bg-transparent w-full md:w-72 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="px-4 py-3 text-[#263C2B] hover:bg-[#DCE8D4] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
