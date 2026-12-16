import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Address, CartItem, Order, Product, SocialLinks } from '../types';
import { PRODUCTS } from '../data/products';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isLoggedIn: boolean;
}

interface StoreContextType {
  products: Product[];
  socialLinks: SocialLinks;
  addProduct: (product: Omit<Product, 'id' | 'slug' | 'reviews'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  updateSocialLinks: (links: SocialLinks) => void;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  addresses: Address[];
  user: UserProfile;
  couponCode: string;
  toastMessage: string | null;
  upsellProduct: Product | null;
  closeUpsell: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (address: Address, paymentMethod: Order['paymentMethod']) => Order;
  updateUser: (updates: Partial<UserProfile>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  showToast: (msg: string) => void;
  cartCount: number;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const DEFAULT_USER: UserProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.in',
  phone: '+91 98765 43210',
  isLoggedIn: true,
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    fullName: 'Aarav Sharma',
    phone: '9876543210',
    email: 'aarav.sharma@example.in',
    addressLine: '42, Green Park Enclave, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    type: 'Home',
    isDefault: true,
  },
];

const DEMO_ORDERS: Order[] = [
  {
    id: 'MO-849201',
    date: '10 Dec 2026',
    items: [
      { product: PRODUCTS[0], quantity: 1 },
      { product: PRODUCTS[2], quantity: 2 },
    ],
    subtotal: 947,
    discount: 95,
    deliveryCharge: 0,
    total: 852,
    couponCode: 'MOON10',
    paymentMethod: 'UPI',
    address: DEFAULT_ADDRESSES[0],
    status: 'Shipped',
    estimatedDelivery: '18 Dec 2026',
  },
];

const DEFAULT_SOCIAL: SocialLinks = {
  instagram: 'https://instagram.com/moonorganic.in',
  youtube: 'https://youtube.com/@moonorganic',
  facebook: 'https://facebook.com/moonorganic.in',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('mo_products');
      return saved ? JSON.parse(saved) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [socialLinks, setSocialLinks] = useState<SocialLinks>(() => {
    try {
      const saved = localStorage.getItem('mo_social');
      return saved ? JSON.parse(saved) : DEFAULT_SOCIAL;
    } catch {
      return DEFAULT_SOCIAL;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mo_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mo_wishlist');
      return saved ? JSON.parse(saved) : ['mo-01', 'mo-12'];
    } catch {
      return ['mo-01', 'mo-12'];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('mo_orders');
      return saved ? JSON.parse(saved) : DEMO_ORDERS;
    } catch {
      return DEMO_ORDERS;
    }
  });

  const [addresses, setAddresses] = useState<Address[]>(() => {
    try {
      const saved = localStorage.getItem('mo_addresses');
      return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
    } catch {
      return DEFAULT_ADDRESSES;
    }
  });

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('mo_user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [couponCode, setCouponCode] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [upsellProduct, setUpsellProduct] = useState<Product | null>(null);
  const closeUpsell = () => setUpsellProduct(null);

  useEffect(() => {
    localStorage.setItem('mo_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mo_social', JSON.stringify(socialLinks));
  }, [socialLinks]);

  useEffect(() => {
    localStorage.setItem('mo_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('mo_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('mo_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('mo_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('mo_user', JSON.stringify(user));
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} to your cart`);
    setUpsellProduct(product);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const addProduct = (newProd: Omit<Product, 'id' | 'slug' | 'reviews'>) => {
    const id = `mo-${Date.now().toString().slice(-4)}`;
    const slug = newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setProducts((prev) => [{ ...newProd, id, slug, reviews: [] }, ...prev]);
    showToast(`Added ${newProd.name} to catalog`);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Product updated');
  };

  const updateSocialLinks = (links: SocialLinks) => {
    setSocialLinks(links);
    showToast('Social media links updated');
  };

  const discountRate =
    couponCode.toUpperCase() === 'ORGANIC15' || cartCount >= 3
      ? 0.15
      : couponCode.toUpperCase() === 'MOON10' || cartCount === 2
      ? 0.1
      : 0;
  const discount = Math.round(subtotal * discountRate);
  const deliveryCharge = subtotal === 0 || subtotal - discount >= 499 ? 0 : 49;
  const total = Math.max(0, subtotal - discount + deliveryCharge);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'MOON10' || clean === 'ORGANIC15') {
      setCouponCode(clean);
      return { success: true, message: `Coupon ${clean} applied!` };
    }
    return { success: false, message: 'Invalid coupon. Try MOON10 or ORGANIC15.' };
  };

  const removeCoupon = () => setCouponCode('');

  const placeOrder = (address: Address, paymentMethod: Order['paymentMethod']): Order => {
    const id = `MO-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const estDate = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newOrder: Order = {
      id,
      date: today,
      items: [...cart],
      subtotal,
      discount,
      deliveryCharge,
      total,
      couponCode: couponCode || undefined,
      paymentMethod,
      address,
      status: 'Order Confirmed',
      estimatedDelivery: estDate,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile updated');
  };

  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [...prev, newAddr]);
    showToast('Address saved');
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        socialLinks,
        addProduct,
        updateProduct,
        updateSocialLinks,
        cart,
        wishlist,
        orders,
        addresses,
        user,
        couponCode,
        toastMessage,
        upsellProduct,
        closeUpsell,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        updateUser,
        addAddress,
        removeAddress,
        showToast,
        cartCount,
        subtotal,
        discount,
        deliveryCharge,
        total,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
