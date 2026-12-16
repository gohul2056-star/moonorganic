import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Share2, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F6F7EF] border-t border-editorial text-[#30382F]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-0">
          {/* Column 1 - Brand */}
          <div className="md:pr-8 flex flex-col justify-between gap-5">
            <div>
              <Link to="/" className="flex items-center gap-3">
                <img
                  src="/images/moon-organic-logo.jpg"
                  alt="Moon Organic"
                  className="h-12 w-12 rounded-full object-cover border border-editorial"
                />
                <div>
                  <h3 className="font-serif text-xl tracking-wide text-[#263C2B]">MOON ORGANIC</h3>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-[#626C60]">
                    Homemade with Love & Care
                  </p>
                </div>
              </Link>
              <p className="text-xs text-[#626C60] leading-relaxed mt-4">
                Small-batch, 100% natural skincare, handmade soaps, and herbal formulations crafted in India with pure botanicals.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-8 h-8 border border-editorial flex items-center justify-center hover:bg-[#DCE8D4] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="w-8 h-8 border border-editorial flex items-center justify-center hover:bg-[#DCE8D4] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="Twitter"
                className="w-8 h-8 border border-editorial flex items-center justify-center hover:bg-[#DCE8D4] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Shop */}
          <div className="md:px-8 md:border-l border-editorial">
            <h4 className="font-serif text-lg text-[#263C2B] mb-4">Shop</h4>
            <ul className="space-y-2.5 text-xs text-[#626C60]">
              <li><Link to="/shop" className="hover:text-[#263C2B]">All Products</Link></li>
              <li><Link to="/shop?category=Organic+Skincare" className="hover:text-[#263C2B]">Skincare</Link></li>
              <li><Link to="/shop?category=Handmade+Soaps" className="hover:text-[#263C2B]">Handmade Soaps</Link></li>
              <li><Link to="/shop?category=Hair+Care" className="hover:text-[#263C2B]">Hair Care</Link></li>
              <li><Link to="/shop?category=Herbal+Products" className="hover:text-[#263C2B]">Organic Products</Link></li>
            </ul>
          </div>

          {/* Column 3 - Help Desk */}
          <div className="md:px-8 md:border-l border-editorial">
            <h4 className="font-serif text-lg text-[#263C2B] mb-4">Help Desk</h4>
            <ul className="space-y-2.5 text-xs text-[#626C60]">
              <li><Link to="/contact" className="hover:text-[#263C2B]">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#263C2B]">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-[#263C2B]">Shipping & Returns</Link></li>
              <li><Link to="/track-order" className="hover:text-[#263C2B]">Track Order</Link></li>
              <li><Link to="/account" className="hover:text-[#263C2B]">My Account</Link></li>
            </ul>
          </div>

          {/* Column 4 - Information */}
          <div className="md:pl-8 md:border-l border-editorial">
            <h4 className="font-serif text-lg text-[#263C2B] mb-4">Information</h4>
            <ul className="space-y-2.5 text-xs text-[#626C60]">
              <li><Link to="/about" className="hover:text-[#263C2B]">About Us</Link></li>
              <li><Link to="/privacy" className="hover:text-[#263C2B]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#263C2B]">Terms & Conditions</Link></li>
              <li><Link to="/returns" className="hover:text-[#263C2B]">Refund Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-editorial bg-[#F2F4EE]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#626C60]">
          <p>© {new Date().getFullYear()} Moon Organic — Homemade with Love & Care. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#263C2B]">Privacy</Link>
            <Link to="/terms" className="hover:text-[#263C2B]">Terms</Link>
            <Link to="/returns" className="hover:text-[#263C2B]">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
