import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, MapPin, Heart, Settings, LogOut, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';

type Tab = 'profile' | 'orders' | 'addresses' | 'wishlist' | 'settings';

export const AccountPage: React.FC = () => {
  const { user, updateUser, orders, addresses, addAddress, removeAddress, wishlist, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [profileForm, setProfileForm] = useState({ name: user.name, email: user.email, phone: user.phone });
  const [newAddr, setNewAddr] = useState({
    fullName: '',
    phone: '',
    email: user.email,
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home' as const,
  });

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(profileForm);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(newAddr);
    setNewAddr({
      fullName: '',
      phone: '',
      email: user.email,
      addressLine: '',
      city: '',
      state: '',
      pincode: '',
      type: 'Home',
    });
  };

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'orders', label: 'My Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'addresses', label: 'Saved Addresses', icon: <MapPin className="w-4 h-4" /> },
    { id: 'wishlist', label: `Wishlist (${wishlistedProducts.length})`, icon: <Heart className="w-4 h-4" /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      <h1 className="font-serif text-4xl text-[#263C2B] mb-8">My Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="bg-[#F2F4EE] border border-editorial p-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-xs tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#263C2B] text-[#F6F7EF]'
                    : 'text-[#30382F] hover:bg-[#DCE8D4]/60'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                updateUser({ isLoggedIn: !user.isLoggedIn });
                showToast(user.isLoggedIn ? 'Logged out (Demo)' : 'Logged back in (Demo)');
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-xs tracking-[0.1em] uppercase text-[#626C60] hover:text-red-700 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              {user.isLoggedIn ? 'Logout' : 'Login (Demo)'}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 bg-[#F2F4EE] border border-editorial p-6 sm:p-8">
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-5 max-w-lg">
              <h2 className="font-serif text-2xl text-[#263C2B]">Profile Information</h2>
              <div>
                <label className="block text-xs text-[#626C60] mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial"
                />
              </div>
              <div>
                <label className="block text-xs text-[#626C60] mb-1">Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial"
                />
              </div>
              <div>
                <label className="block text-xs text-[#626C60] mb-1">Phone</label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-[#F6F7EF] border border-editorial"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#263C2B] text-[#F6F7EF] text-xs uppercase tracking-widest cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#263C2B]">Order History</h2>
              {orders.map((order) => (
                <div key={order.id} className="p-4 bg-[#F6F7EF] border border-editorial flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-[#263C2B]">{order.id}</p>
                    <p className="text-[#626C60]">{order.date} · {order.items.length} item(s)</p>
                  </div>
                  <div>
                    <span className="px-2.5 py-1 bg-[#DCE8D4] text-[#263C2B]">{order.status}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-[#263C2B]">₹{order.total}</span>
                    <Link to={`/track-order?id=${order.id}`} className="underline text-[#263C2B]">
                      Track
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-[#263C2B]">Saved Addresses</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div key={addr.id} className="p-4 bg-[#F6F7EF] border border-editorial text-xs space-y-1 relative">
                    <button
                      onClick={() => removeAddress(addr.id)}
                      aria-label="Delete address"
                      className="absolute top-3 right-3 text-[#626C60] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <p className="font-semibold text-[#263C2B]">{addr.fullName} ({addr.type})</p>
                    <p>{addr.addressLine}</p>
                    <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-[#626C60]">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAddress} className="pt-4 border-t border-editorial space-y-3">
                <h3 className="font-serif text-xl text-[#263C2B]">Add New Address</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Full Name"
                    value={newAddr.fullName}
                    onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                  <input
                    required
                    placeholder="Mobile Number"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                  <input
                    required
                    placeholder="Street Address"
                    value={newAddr.addressLine}
                    onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                    className="sm:col-span-2 px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                  <input
                    required
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                  <input
                    required
                    placeholder="State"
                    value={newAddr.state}
                    onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                  <input
                    required
                    maxLength={6}
                    placeholder="PIN Code"
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    className="px-3 py-2 text-xs bg-[#F6F7EF] border border-editorial"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#263C2B] text-[#F6F7EF] text-xs uppercase tracking-widest cursor-pointer"
                >
                  Save Address
                </button>
              </form>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#263C2B]">My Wishlist</h2>
              {wishlistedProducts.length === 0 ? (
                <p className="text-xs text-[#626C60]">Your wishlist is empty.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlistedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4 text-xs text-[#30382F]">
              <h2 className="font-serif text-2xl text-[#263C2B]">Account Settings</h2>
              <p>Email notifications for order updates and organic skincare tips are enabled.</p>
              <p className="text-[#626C60]">Demo account data is persisted locally in your browser.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
