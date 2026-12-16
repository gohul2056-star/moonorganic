import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../../components/3D/ProductVisual';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    deliveryCharge,
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const navigate = useNavigate();
  const [codeInput, setCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponMsg({ text: res.message, ok: res.success });
    if (res.success) setCodeInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-20 text-center">
        <div className="max-w-md mx-auto bg-[#F2F4EE] border border-editorial p-10 space-y-4">
          <ShoppingBag className="w-10 h-10 mx-auto text-[#91A68F]" strokeWidth={1.25} />
          <h1 className="font-serif text-3xl text-[#263C2B]">Your Cart is Empty</h1>
          <p className="text-xs text-[#626C60] leading-relaxed">
            Looks like you haven&apos;t added any of our handmade organic formulations yet.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase hover:bg-[#30382F]"
          >
            Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      <h1 className="font-serif text-4xl text-[#263C2B] mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[#F2F4EE] border border-editorial"
            >
              <div className="flex items-center gap-4">
                <Link
                  to={`/product/${product.slug}`}
                  className="w-20 h-20 rounded-full product-circle-bg flex items-center justify-center shrink-0"
                >
                  <ProductVisual shape={product.shape} accentColor={product.accentColor} name={product.name} />
                </Link>
                <div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-serif text-xl text-[#263C2B] hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-[#626C60]">{product.volume} · ₹{product.price}</p>
                </div>
              </div>

              <div className="flex items-center gap-5 self-end sm:self-center">
                <div className="flex items-center border border-editorial bg-[#F6F7EF]">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="px-3 py-1.5 text-sm hover:bg-[#DCE8D4] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-medium">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="px-3 py-1.5 text-sm hover:bg-[#DCE8D4] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <span className="text-sm font-semibold text-[#263C2B] w-16 text-right">
                  ₹{product.price * quantity}
                </span>

                <button
                  onClick={() => removeFromCart(product.id)}
                  aria-label="Remove item"
                  className="text-[#626C60] hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/shop"
            className="inline-block text-xs tracking-[0.14em] uppercase text-[#263C2B] hover:underline pt-2"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="p-6 bg-[#F2F4EE] border border-editorial space-y-5">
            <h2 className="font-serif text-2xl text-[#263C2B]">Order Summary</h2>

            {/* Coupon */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="text-xs text-[#626C60] flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Have a coupon? (Try MOON10)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial focus:outline-none uppercase"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#91A68F] text-[#F6F7EF] text-xs uppercase tracking-wider cursor-pointer hover:bg-[#7A9178]"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className={`text-xs ${couponMsg.ok ? 'text-[#263C2B]' : 'text-red-700'}`}>
                  {couponMsg.text}
                </p>
              )}
              {couponCode && (
                <div className="flex items-center justify-between text-xs bg-[#DCE8D4]/60 px-3 py-1.5">
                  <span>Applied: <strong>{couponCode}</strong></span>
                  <button type="button" onClick={removeCoupon} className="underline cursor-pointer">
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-2.5 text-xs pt-4 border-t border-editorial">
              <div className="flex justify-between">
                <span className="text-[#626C60]">Subtotal</span>
                <span className="font-medium text-[#263C2B]">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#263C2B]">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#626C60]">Delivery Charges</span>
                <span className="font-medium text-[#263C2B]">
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#263C2B] pt-3 border-t border-editorial">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.16em] uppercase hover:bg-[#30382F] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
