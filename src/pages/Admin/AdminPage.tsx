import React, { useState } from 'react';
import { Plus, Video, Share2, PackageCheck, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Category } from '../../types';

export const AdminPage: React.FC = () => {
  const { products, addProduct, updateProduct, socialLinks, updateSocialLinks } = useStore();
  const [activeTab, setActiveTab] = useState<'inventory' | 'add' | 'social'>('inventory');

  const [socialForm, setSocialForm] = useState(socialLinks);
  const [newProd, setNewProd] = useState({
    name: '',
    subtitle: 'Pure Handmade Botanical Care',
    category: 'Organic Skincare' as Exclude<Category, 'All'>,
    price: 399,
    originalPrice: 499,
    volume: '100 g',
    shortDescription: '',
    ingredientsText: 'Organic Aloe Vera, Cold-Pressed Almond Oil, Vitamin E',
    usage: 'Apply gently on clean skin morning and evening.',
    videoUrl: '',
    badge: 'New Launch',
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: newProd.name,
      subtitle: newProd.subtitle,
      category: newProd.category,
      price: Number(newProd.price),
      originalPrice: Number(newProd.originalPrice),
      rating: 5.0,
      reviewCount: 1,
      badge: newProd.badge || undefined,
      shape: 'jar',
      accentColor: '#004920',
      volume: newProd.volume,
      shortDescription: newProd.shortDescription || newProd.subtitle,
      description: newProd.shortDescription || newProd.subtitle,
      ingredients: newProd.ingredientsText.split(',').map((s) => s.trim()).filter(Boolean),
      benefits: ['100% Natural & Handmade', 'Gentle on all skin types'],
      usage: newProd.usage,
      specifications: { Volume: newProd.volume, Origin: 'Handmade in India' },
      inStock: true,
      videoUrl: newProd.videoUrl || undefined,
    });
    setNewProd({ ...newProd, name: '', shortDescription: '', videoUrl: '' });
    setActiveTab('inventory');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#004920] font-semibold">Store Management</p>
          <h1 className="font-serif text-4xl text-[#004920] mt-1">Admin Dashboard</h1>
        </div>
        <div className="flex gap-2">
          {(['inventory', 'add', 'social'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#004920] text-white border-[#004920]'
                  : 'bg-[#F2F4EE] text-[#30382F] border-editorial hover:bg-[#AAD268]/30'
              }`}
            >
              {tab === 'inventory' ? 'Inventory & Videos' : tab === 'add' ? '+ Add Product' : 'Social Links'}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: INVENTORY & VIDEO ATTACHMENTS */}
      {activeTab === 'inventory' && (
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="p-4 bg-[#F2F4EE] border border-editorial flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-xl text-[#004920]">{p.name}</span>
                  {p.badge && (
                    <span className="px-2 py-0.5 bg-[#AAD268] text-[#004920] text-[10px] uppercase font-medium">
                      {p.badge}
                    </span>
                  )}
                </div>
                <p className="text-[#626C60]">{p.category} · ₹{p.price} · {p.volume}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white border border-editorial px-2.5 py-1.5">
                  <Video className="w-3.5 h-3.5 text-[#004920]" />
                  <input
                    type="url"
                    placeholder="Attach YouTube/Video URL..."
                    defaultValue={p.videoUrl || ''}
                    onBlur={(e) => updateProduct(p.id, { videoUrl: e.target.value })}
                    className="bg-transparent text-xs w-48 focus:outline-none"
                  />
                </div>

                <button
                  onClick={() => updateProduct(p.id, { inStock: !p.inStock })}
                  className={`px-3 py-1.5 border text-[11px] uppercase cursor-pointer flex items-center gap-1 ${
                    p.inStock
                      ? 'bg-[#004920] text-white border-[#004920]'
                      : 'bg-white text-red-700 border-red-300'
                  }`}
                >
                  <PackageCheck className="w-3.5 h-3.5" />
                  {p.inStock ? 'In Stock' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: ADD NEW PRODUCT */}
      {activeTab === 'add' && (
        <form onSubmit={handleAddProduct} className="max-w-2xl bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-4 text-xs">
          <h2 className="font-serif text-2xl text-[#004920] flex items-center gap-2">
            <Plus className="w-5 h-5" /> Launch New Product
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Product Name *"
              value={newProd.name}
              onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
              className="px-3 py-2.5 bg-white border border-editorial"
            />
            <select
              value={newProd.category}
              onChange={(e) => setNewProd({ ...newProd, category: e.target.value as Exclude<Category, 'All'> })}
              className="px-3 py-2.5 bg-white border border-editorial"
            >
              <option value="Organic Skincare">Organic Skincare</option>
              <option value="Handmade Soaps">Handmade Soaps</option>
              <option value="Hair Care">Hair Care</option>
              <option value="Natural Beauty">Natural Beauty</option>
              <option value="Herbal Products">Herbal Products</option>
            </select>
            <input
              required
              type="number"
              placeholder="Selling Price (₹) *"
              value={newProd.price}
              onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
              className="px-3 py-2.5 bg-white border border-editorial"
            />
            <input
              required
              type="number"
              placeholder="Original Price (₹) *"
              value={newProd.originalPrice}
              onChange={(e) => setNewProd({ ...newProd, originalPrice: Number(e.target.value) })}
              className="px-3 py-2.5 bg-white border border-editorial"
            />
            <input
              placeholder="Volume / Weight (e.g. 100 g)"
              value={newProd.volume}
              onChange={(e) => setNewProd({ ...newProd, volume: e.target.value })}
              className="px-3 py-2.5 bg-white border border-editorial"
            />
            <input
              placeholder="Badge (e.g. Upcoming Launch)"
              value={newProd.badge}
              onChange={(e) => setNewProd({ ...newProd, badge: e.target.value })}
              className="px-3 py-2.5 bg-white border border-editorial"
            />
          </div>
          <input
            placeholder="Demo Video / Tutorial URL (YouTube)"
            value={newProd.videoUrl}
            onChange={(e) => setNewProd({ ...newProd, videoUrl: e.target.value })}
            className="w-full px-3 py-2.5 bg-white border border-editorial"
          />
          <textarea
            rows={2}
            placeholder="Short Description"
            value={newProd.shortDescription}
            onChange={(e) => setNewProd({ ...newProd, shortDescription: e.target.value })}
            className="w-full px-3 py-2.5 bg-white border border-editorial"
          />
          <button
            type="submit"
            className="px-7 py-3 bg-[#004920] text-white text-xs uppercase tracking-widest cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Publish Product
          </button>
        </form>
      )}

      {/* TAB 3: SOCIAL MEDIA LINKS */}
      {activeTab === 'social' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateSocialLinks(socialForm);
          }}
          className="max-w-xl bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-4 text-xs"
        >
          <h2 className="font-serif text-2xl text-[#004920] flex items-center gap-2">
            <Share2 className="w-5 h-5" /> Social Media Ecosystem
          </h2>
          <div>
            <label className="block text-[#626C60] mb-1">Instagram Profile URL</label>
            <input
              type="url"
              value={socialForm.instagram}
              onChange={(e) => setSocialForm({ ...socialForm, instagram: e.target.value })}
              className="w-full px-3 py-2.5 bg-white border border-editorial"
            />
          </div>
          <div>
            <label className="block text-[#626C60] mb-1">YouTube Channel URL</label>
            <input
              type="url"
              value={socialForm.youtube}
              onChange={(e) => setSocialForm({ ...socialForm, youtube: e.target.value })}
              className="w-full px-3 py-2.5 bg-white border border-editorial"
            />
          </div>
          <div>
            <label className="block text-[#626C60] mb-1">Facebook Page URL</label>
            <input
              type="url"
              value={socialForm.facebook}
              onChange={(e) => setSocialForm({ ...socialForm, facebook: e.target.value })}
              className="w-full px-3 py-2.5 bg-white border border-editorial"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 bg-[#004920] text-white text-xs uppercase tracking-widest cursor-pointer"
          >
            Save Social Links
          </button>
        </form>
      )}
    </div>
  );
};
