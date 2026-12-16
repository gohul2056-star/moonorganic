import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-[1320px] mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#263C2B]">Order Not Found</h1>
        <Link to="/shop" className="mt-4 inline-block text-xs uppercase tracking-widest underline text-[#263C2B]">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-14 md:py-20">
      <div className="bg-[#F2F4EE] border border-editorial p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#DCE8D4] text-[#263C2B] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Demo Order Confirmed</p>
          <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Thank You for Your Order!</h1>
          <p className="text-xs text-[#626C60] mt-2">
            Your handmade Moon Organic formulations are being prepared with love & care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left bg-[#F6F7EF] p-5 border border-editorial text-xs">
          <div>
            <p className="text-[#626C60]">Order ID</p>
            <p className="font-semibold text-[#263C2B] mt-0.5">{order.id}</p>
          </div>
          <div>
            <p className="text-[#626C60]">Order Date</p>
            <p className="font-semibold text-[#263C2B] mt-0.5">{order.date}</p>
          </div>
          <div>
            <p className="text-[#626C60]">Estimated Delivery</p>
            <p className="font-semibold text-[#263C2B] mt-0.5">{order.estimatedDelivery}</p>
          </div>
        </div>

        <div className="text-left bg-[#F6F7EF] p-5 border border-editorial space-y-3 text-xs">
          <h2 className="font-serif text-xl text-[#263C2B]">Purchased Products</h2>
          {order.items.map(({ product, quantity }) => (
            <div key={product.id} className="flex justify-between">
              <span>{product.name} × {quantity}</span>
              <span className="font-medium text-[#263C2B]">₹{product.price * quantity}</span>
            </div>
          ))}
          <div className="flex justify-between font-semibold text-sm text-[#263C2B] pt-3 border-t border-editorial">
            <span>Total Amount ({order.paymentMethod})</span>
            <span>₹{order.total}</span>
          </div>
        </div>

        <div className="text-left bg-[#F6F7EF] p-5 border border-editorial text-xs">
          <p className="text-[#626C60] mb-1">Delivery Address</p>
          <p className="font-medium text-[#263C2B]">{order.address.fullName} ({order.address.type})</p>
          <p className="text-[#30382F]">
            {order.address.addressLine}, {order.address.city}, {order.address.state} - {order.address.pincode}
          </p>
          <p className="text-[#626C60] mt-1">Phone: {order.address.phone}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to={`/track-order?id=${order.id}`}
            className="px-7 py-3 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#30382F]"
          >
            <Package className="w-4 h-4" /> Track Order
          </Link>
          <Link
            to="/shop"
            className="px-7 py-3 border border-[#263C2B]/30 text-[#263C2B] text-xs tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#DCE8D4]"
          >
            Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
