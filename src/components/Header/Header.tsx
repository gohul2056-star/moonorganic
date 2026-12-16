import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, ChevronDown, Menu, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Header: React.FC = () => {
  const { cartCount, user } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const isActive = (path: string) => location.pathname === path;

  const pageLinks = [
    { label: 'Track Order', to: '/track-order' },
    { label: 'Returns & Refunds', to: '/returns' },
    { label: 'Shipping & Delivery', to: '/shipping' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7EF]/95 backdrop-blur-md border-b border-editorial">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo + Tagline */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/images/moon-organic-logo.jpg"
            alt="Moon Organic Logo"
            className="h-11 w-11 md:h-12 md:w-12 rounded-full object-cover border border-editorial"
          />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl tracking-wide text-[#263C2B] leading-none">
              MOON ORGANIC
            </span>
            <span className="text-[10px] tracking-[0.12em] uppercase text-[#626C60] mt-1">
              Homemade with Love & Care
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] tracking-[0.16em] uppercase font-medium text-[#30382F]">
          <Link
            to="/"
            className={`hover:text-[#263C2B] transition-colors ${
              isActive('/') ? 'text-[#263C2B] underline underline-offset-4' : ''
            }`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className={`hover:text-[#263C2B] transition-colors ${
              isActive('/shop') ? 'text-[#263C2B] underline underline-offset-4' : ''
            }`}
          >
            Shop
          </Link>
          <Link
            to="/about"
            className={`hover:text-[#263C2B] transition-colors ${
              isActive('/about') ? 'text-[#263C2B] underline underline-offset-4' : ''
            }`}
          >
            About
          </Link>

          {/* Pages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPagesOpen(true)}
            onMouseLeave={() => setPagesOpen(false)}
          >
            <button
              onClick={() => setPagesOpen((o) => !o)}
              className="flex items-center gap-1 hover:text-[#263C2B] transition-colors uppercase cursor-pointer py-2"
            >
              Pages <ChevronDown className="w-3 h-3" />
            </button>
            {pagesOpen && (
              <div className="absolute left-0 top-full w-52 bg-[#F6F7EF] border border-editorial shadow-lg py-2 z-50">
                {pageLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setPagesOpen(false)}
                    className="block px-4 py-2 text-[11px] tracking-[0.12em] text-[#30382F] hover:bg-[#DCE8D4]/60 hover:text-[#263C2B]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Search, Account, Cart */}
        <div className="flex items-center gap-4 md:gap-5">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="hidden sm:flex items-center border-b border-[#263C2B]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search organic..."
                autoFocus
                className="bg-transparent text-xs py-1 px-2 focus:outline-none w-36 md:w-44 text-[#30382F]"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="p-1 text-[#626C60] cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="text-[#30382F] hover:text-[#263C2B] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <Link
            to="/account"
            className="hidden sm:flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#30382F] hover:text-[#263C2B]"
          >
            <User className="w-4 h-4" />
            <span className="hidden md:inline">{user.isLoggedIn ? 'Account' : 'Login'}</span>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#30382F] hover:text-[#263C2B]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({cartCount})</span>
          </Link>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden text-[#30382F] p-1 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F6F7EF] border-t border-editorial px-6 py-5 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex items-center border border-editorial bg-[#F2F4EE] px-3 py-2">
            <Search className="w-4 h-4 text-[#626C60] mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent text-xs w-full focus:outline-none"
            />
          </form>
          <div className="flex flex-col gap-3 text-xs tracking-[0.14em] uppercase">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-1 text-[#263C2B] font-medium">
              Home
            </Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="py-1 text-[#263C2B] font-medium">
              Shop
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="py-1 text-[#263C2B] font-medium">
              About
            </Link>
            <Link to="/account" onClick={() => setMobileOpen(false)} className="py-1 text-[#263C2B] font-medium">
              My Account
            </Link>
            <div className="pt-2 border-t border-editorial grid grid-cols-2 gap-2 text-[11px] text-[#626C60]">
              {pageLinks.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className="py-1">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
