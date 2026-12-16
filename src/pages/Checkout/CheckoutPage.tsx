import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Address, Order } from '../../types';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, discount, deliveryCharge, total, addresses, placeOrder } = useStore();
  const navigate = useNavigate();

  const defaultAddr = addresses[0];
  const [form, setForm] = useState<Omit<Address, 'id'>>({
    fullName: defaultAddr?.fullName || '',
    email: defaultAddr?.email || '',
    phone: defaultAddr?.phone || '',
    addressLine: defaultAddr?.addressLine || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || '',
    pincode: defaultAddr?.pincode || '',
    type: defaultAddr?.type || 'Home',
  });

  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('COD');
  const [error, setError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="max-w-[1320px] mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#263C2B]">Your cart is empty</h1>
        <Link to="/shop" className="mt-4 inline-block text-xs uppercase tracking-widest underline text-[#263C2B]">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.includes('@') || !/^\d{10}$/.test(form.phone.replace(/\D/g, '').slice(-10))) {
      setError('Please enter a valid name, email, and 10-digit mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }
    if (!form.addressLine.trim() || !form.city.trim() || !form.state.trim()) {
      setError('Please complete your full delivery address.');
      return;
    }

    const order = placeOrder({ ...form, id: `addr-${Date.now()}` }, paymentMethod);
    navigate(`/order-confirmation/${order.id}`);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
        <h1 className="font-serif text-4xl text-[#263C2B]">Checkout</h1>
        <span className="inline-flex items-center gap-1.5 text-xs bg-[#DCE8D4] text-[#263C2B] px-3 py-1.5 border border-editorial">
          <ShieldAlert className="w-3.5 h-3.5" /> Demo Mode — No real payment is processed
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Customer & Address Form */}
        <div className="lg:col-span-7 space-y-6 bg-[#F2F4EE] border border-editorial p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#263C2B]">Delivery Information</h2>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#626C60] mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626C60] mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626C60] mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="10-digit mobile number"
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626C60] mb-1">PIN Code *</label>
              <input
                type="text"
                maxLength={6}
                required
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#626C60] mb-1">Delivery Address *</label>
            <textarea
              rows={2}
              required
              value={form.addressLine}
              onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
              className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-[#626C60] mb-1">City *</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626C60] mb-1">State *</label>
              <input
                type="text"
                required
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#626C60] mb-1">Address Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as Address['type'] })}
                className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none"
              >
                <option value="Home">Home</option>
                <option value="Work">Work</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Payment Options */}
          <div className="pt-4 border-t border-editorial space-y-3">
            <h2 className="font-serif text-2xl text-[#263C2B]">Payment Method (Demo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['COD', 'UPI', 'Online (Demo)'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3.5 text-xs border text-left flex items-center justify-between cursor-pointer ${
                    paymentMethod === method
                      ? 'bg-[#263C2B] text-[#F6F7EF] border-[#263C2B]'
                      : 'bg-[#F6F7EF] text-[#30382F] border-editorial'
                  }`}
                >
                  <span>{method === 'COD' ? 'Cash on Delivery' : method}</span>
                  {paymentMethod === method && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="p-6 sm:p-8 bg-[#F2F4EE] border border-editorial space-y-5">
            <h2 className="font-serif text-2xl text-[#263C2B]">Order Summary</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-xs">
                  <span className="text-[#30382F]">
                    {product.name} × {quantity}
                  </span>
                  <span className="font-medium text-[#263C2B]">₹{product.price * quantity}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs pt-4 border-t border-editorial">
              <div className="flex justify-between">
                <span className="text-[#626C60]">Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#263C2B]">
                  <span>Coupon Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#626C60]">Delivery Charges</span>
                <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#263C2B] pt-3 border-t border-editorial">
                <span>Final Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.16em] uppercase hover:bg-[#30382F] transition-colors cursor-pointer"
            >
              Place Demo Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
