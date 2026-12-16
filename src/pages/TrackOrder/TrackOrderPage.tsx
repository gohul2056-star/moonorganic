import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Circle, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Order, OrderStatus } from '../../types';

const TIMELINE: OrderStatus[] = [
  'Order Placed',
  'Order Confirmed',
  'Processing',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();

  const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || orders[0]?.id || 'MO-849201');
  const [contactInput, setContactInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(
    orders.find((o) => o.id === (searchParams.get('id') || orders[0]?.id)) || null
  );
  const [notFound, setNotFound] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      (o) =>
        o.id.toLowerCase() === orderIdInput.trim().toLowerCase() &&
        (!contactInput.trim() ||
          o.address.email.toLowerCase() === contactInput.trim().toLowerCase() ||
          o.address.phone.includes(contactInput.trim()))
    );
    if (found) {
      setTrackedOrder(found);
      setNotFound(false);
    } else {
      setTrackedOrder(null);
      setNotFound(true);
    }
  };

  const currentIdx = trackedOrder ? TIMELINE.indexOf(trackedOrder.status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Order Status</p>
        <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Track Your Order</h1>
      </div>

      <form
        onSubmit={handleTrack}
        className="p-6 bg-[#F2F4EE] border border-editorial grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
      >
        <input
          type="text"
          value={orderIdInput}
          onChange={(e) => setOrderIdInput(e.target.value)}
          placeholder="Order ID (e.g. MO-849201)"
          required
          className="px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
        />
        <input
          type="text"
          value={contactInput}
          onChange={(e) => setContactInput(e.target.value)}
          placeholder="Email or Mobile (optional)"
          className="px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
        />
        <button
          type="submit"
          className="py-2.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:bg-[#30382F] cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" /> Track Order
        </button>
      </form>

      {notFound && (
        <div className="p-6 bg-[#F2F4EE] border border-editorial text-center text-xs text-[#626C60]">
          No demo order found with ID <strong>{orderIdInput}</strong>. Try <strong>MO-849201</strong> or place a new demo order.
        </div>
      )}

      {trackedOrder && (
        <div className="bg-[#F2F4EE] border border-editorial p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap justify-between gap-4 pb-6 border-b border-editorial text-xs">
            <div>
              <p className="text-[#626C60]">Order ID</p>
              <p className="font-semibold text-[#263C2B] text-sm">{trackedOrder.id}</p>
            </div>
            <div>
              <p className="text-[#626C60]">Order Date</p>
              <p className="font-semibold text-[#263C2B]">{trackedOrder.date}</p>
            </div>
            <div>
              <p className="text-[#626C60]">Estimated Delivery</p>
              <p className="font-semibold text-[#263C2B]">{trackedOrder.estimatedDelivery}</p>
            </div>
            <div>
              <p className="text-[#626C60]">Current Status</p>
              <p className="font-semibold text-[#263C2B]">{trackedOrder.status}</p>
            </div>
          </div>

          {/* 6-Step Timeline */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
            {TIMELINE.map((step, idx) => {
              const done = idx <= currentIdx;
              return (
                <div key={step} className="flex flex-col items-center text-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      done ? 'bg-[#263C2B] text-[#F6F7EF]' : 'bg-[#F6F7EF] text-[#91A68F] border border-editorial'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  </div>
                  <span className={`text-[11px] ${done ? 'font-semibold text-[#263C2B]' : 'text-[#626C60]'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-editorial grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="font-serif text-lg text-[#263C2B] mb-2">Delivery Details</h3>
              <p className="font-medium text-[#263C2B]">{trackedOrder.address.fullName}</p>
              <p className="text-[#626C60]">
                {trackedOrder.address.addressLine}, {trackedOrder.address.city}, {trackedOrder.address.state} -{' '}
                {trackedOrder.address.pincode}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg text-[#263C2B] mb-2">Items ({trackedOrder.items.length})</h3>
              {trackedOrder.items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between py-1">
                  <span>{product.name} × {quantity}</span>
                  <span className="font-medium">₹{product.price * quantity}</span>
                </div>
              ))}
              <div className="flex justify-between font-semibold text-[#263C2B] pt-2 border-t border-editorial mt-2">
                <span>Total</span>
                <span>₹{trackedOrder.total}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
