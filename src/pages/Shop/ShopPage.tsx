import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import type { Category, Product } from '../../types';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { QuickViewModal } from '../../components/UI/QuickViewModal';

const CATEGORIES: Category[] = [
  'All',
  'Organic Skincare',
  'Handmade Soaps',
  'Hair Care',
  'Natural Beauty',
  'Herbal Products',
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as Category) || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<Category>(
    CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(800);
  const [visibleCount, setVisibleCount] = useState(12);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category') as Category;
    if (cat && CATEGORIES.includes(cat)) setSelectedCategory(cat);
    const q = searchParams.get('search');
    if (q !== null) setSearchTerm(q);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        !searchTerm ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = p.price <= maxPrice;
      return matchesCat && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, searchTerm, sortBy, maxPrice]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleCategoryChange = (cat: Category) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      {/* Editorial Heading */}
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Our Product</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#263C2B] mt-2">
          Discover Nature&apos;s Finest.
        </h1>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-editorial">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#263C2B] text-[#F6F7EF] border-[#263C2B]'
                  : 'bg-[#F2F4EE] text-[#30382F] border-editorial hover:bg-[#DCE8D4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3 self-end lg:self-auto">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="px-4 py-1.5 rounded-full border border-editorial bg-[#F2F4EE] text-xs flex items-center gap-1.5 hover:bg-[#DCE8D4] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort products"
            className="px-4 py-1.5 rounded-full border border-editorial bg-[#F2F4EE] text-xs text-[#30382F] focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Expandable Filter Drawer */}
      {showFilters && (
        <div className="my-4 p-5 bg-[#F2F4EE] border border-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <label className="text-xs text-[#30382F] font-medium">
              Max Price: <span className="text-[#263C2B] font-semibold">₹{maxPrice}</span>
            </label>
            <input
              type="range"
              min={150}
              max={800}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-[#263C2B]"
            />
          </div>
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                searchParams.delete('search');
                setSearchParams(searchParams);
              }}
              className="text-xs text-[#263C2B] flex items-center gap-1 hover:underline cursor-pointer"
            >
              Clear search &ldquo;{searchTerm}&rdquo; <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Product Count */}
      <div className="py-4 text-xs text-[#626C60]">
        Showing {displayedProducts.length} of {filteredProducts.length} products
      </div>

      {/* 4-Column Product Grid */}
      {displayedProducts.length === 0 ? (
        <div className="py-16 text-center bg-[#F2F4EE] border border-editorial">
          <p className="font-serif text-2xl text-[#263C2B]">No products match your filters</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchTerm('');
              setMaxPrice(800);
            }}
            className="mt-4 px-6 py-2 bg-[#263C2B] text-[#F6F7EF] text-xs uppercase tracking-widest cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      )}

      {/* Load More */}
      {visibleCount < filteredProducts.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + 4)}
            className="px-8 py-3 border border-[#263C2B]/30 text-xs tracking-[0.16em] uppercase text-[#263C2B] hover:bg-[#263C2B] hover:text-[#F6F7EF] transition-colors cursor-pointer"
          >
            Load More Products
          </button>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
};
