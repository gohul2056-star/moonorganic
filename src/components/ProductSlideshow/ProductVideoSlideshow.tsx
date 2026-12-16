import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Sparkles, Leaf, Droplets } from 'lucide-react';
import type { Product } from '../../types';
import { ProductVisual } from '../3D/ProductVisual';

interface ProductVideoSlideshowProps {
  product: Product;
}

export const ProductVideoSlideshow: React.FC<ProductVideoSlideshowProps> = ({ product }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      tag: '01 · Specialty & Purity',
      title: product.subtitle,
      caption: product.shortDescription,
      icon: <Sparkles className="w-4 h-4" />,
      bg: 'from-[#DCE8D4] via-[#E8EFE3] to-[#C8D3C2]',
    },
    {
      tag: '02 · Key Botanicals',
      title: '100% Pure Ingredients',
      caption: product.ingredients.slice(0, 3).join(' · '),
      icon: <Leaf className="w-4 h-4" />,
      bg: 'from-[#C8D3C2] via-[#DCE8D4] to-[#E8EFE3]',
    },
    {
      tag: '03 · How To Use',
      title: 'Daily Ritual & Application',
      caption: product.usage,
      icon: <Droplets className="w-4 h-4" />,
      bg: 'from-[#E8EFE3] via-[#C8D3C2] to-[#DCE8D4]',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const active = slides[currentSlide];

  return (
    <div className="w-full border border-editorial bg-[#F2F4EE] overflow-hidden">
      {/* Video-style Viewport */}
      <div className={`relative h-72 sm:h-80 bg-gradient-to-br ${active.bg} flex items-center justify-between px-6 sm:px-10 overflow-hidden transition-all duration-700`}>
        {/* Animated Ken-Burns 3D Product */}
        <div className="w-40 h-40 sm:w-52 sm:h-52 shrink-0 animate-[pulse_6s_ease-in-out_infinite]">
          <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
        </div>

        {/* Slide Story Overlay */}
        <div className="flex-1 pl-4 sm:pl-8 space-y-2.5 z-10">
          <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase px-3 py-1 bg-[#263C2B] text-[#F6F7EF]">
            {active.icon} {active.tag}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#263C2B] leading-tight">
            {active.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#30382F] leading-relaxed max-w-md">
            {active.caption}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#263C2B]/15">
          <div
            className="h-full bg-[#263C2B] transition-all duration-500"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Video Controls Bar */}
      <div className="px-4 py-2.5 bg-[#F6F7EF] border-t border-editorial flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="w-7 h-7 rounded-full bg-[#263C2B] text-[#F6F7EF] flex items-center justify-center cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[11px] uppercase tracking-wider text-[#626C60]">
            Product Ritual Slideshow ({currentSlide + 1}/{slides.length})
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentSlide((c) => (c - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="p-1.5 border border-editorial hover:bg-[#DCE8D4] cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide((c) => (c + 1) % slides.length)}
            aria-label="Next slide"
            className="p-1.5 border border-editorial hover:bg-[#DCE8D4] cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
