import React, { useState } from 'react';
import { Upload, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

export const ReturnsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [productName, setProductName] = useState(PRODUCTS[0].name);
  const [reason, setReason] = useState('Damaged Product');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-12">
      <div className="text-center">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Help Desk</p>
        <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Returns & Refunds</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-[#30382F]">
        <div className="p-6 bg-[#F2F4EE] border border-editorial space-y-2">
          <h2 className="font-serif text-2xl text-[#263C2B]">Return Policy & Eligibility</h2>
          <p>We accept returns within <strong>7 days</strong> of delivery for unopened, unused products in their original packaging.</p>
          <p>Due to the handmade, preservative-free nature of our skincare, opened jars or soaps cannot be returned unless damaged in transit.</p>
        </div>
        <div className="p-6 bg-[#F2F4EE] border border-editorial space-y-2">
          <h2 className="font-serif text-2xl text-[#263C2B]">Damaged Products & Refunds</h2>
          <p>If your order arrives damaged or leaking, please submit a request below within 48 hours of delivery with a photo.</p>
          <p>Approved refunds are processed within 5–7 business days to your original payment method.</p>
        </div>
      </div>

      <div className="p-6 sm:p-8 bg-[#F2F4EE] border border-editorial">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl text-[#263C2B]">Submit Return Request</h2>
          <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[#DCE8D4] text-[#263C2B]">Demo Form</span>
        </div>

        {submitted ? (
          <div className="p-6 bg-[#F6F7EF] border border-editorial text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#263C2B] mx-auto" />
            <p className="font-serif text-2xl text-[#263C2B]">Demo Return Request Submitted</p>
            <p className="text-xs text-[#626C60]">
              We have logged your demo return request for Order <strong>{orderId || 'MO-849201'}</strong>.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-3 text-xs underline text-[#263C2B] cursor-pointer"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#626C60] mb-1">Order ID *</label>
                <input
                  required
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g. MO-849201"
                  className="w-full px-3 py-2.5 bg-[#F6F7EF] border border-editorial focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[#626C60] mb-1">Select Product</label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#F6F7EF] border border-editorial focus:outline-none"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#626C60] mb-1">Return Reason</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F6F7EF] border border-editorial focus:outline-none"
              >
                <option>Damaged Product</option>
                <option>Wrong Item Delivered</option>
                <option>Unopened / Change of Mind</option>
              </select>
            </div>

            <div>
              <label className="block text-[#626C60] mb-1">Description *</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please describe the issue..."
                className="w-full px-3 py-2.5 bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>

            <div className="p-4 border border-dashed border-[#91A68F] bg-[#F6F7EF] flex items-center gap-3 text-[#626C60]">
              <Upload className="w-4 h-4 text-[#263C2B]" />
              <span>Image upload placeholder (optional for demo)</span>
            </div>

            <button
              type="submit"
              className="px-7 py-3 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase hover:bg-[#30382F] cursor-pointer"
            >
              Submit Return Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
