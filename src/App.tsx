import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/Home/HomePage';
import { ShopPage } from './pages/Shop/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { CartPage } from './pages/Cart/CartPage';
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmation/OrderConfirmationPage';
import { TrackOrderPage } from './pages/TrackOrder/TrackOrderPage';
import { AccountPage } from './pages/Account/AccountPage';
import { ReturnsPage } from './pages/Returns/ReturnsPage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { FAQPage } from './pages/FAQ/FAQPage';
import { ShippingPage } from './pages/Shipping/ShippingPage';
import { PrivacyPage } from './pages/Privacy/PrivacyPage';
import { TermsPage } from './pages/Terms/TermsPage';
import { AdminPage } from './pages/Admin/AdminPage';
import { ServicesPage } from './pages/Services/ServicesPage';
import { AcademyPage } from './pages/Academy/AcademyPage';
import { CancellationPage } from './pages/Cancellation/CancellationPage';
import { UpsellSlideshowModal } from './components/UI/UpsellSlideshowModal';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Toast: React.FC = () => {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#263C2B] text-[#F6F7EF] px-5 py-3 text-xs tracking-wide shadow-xl border border-[#91A68F]">
      {toastMessage}
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen w-full bg-[#FAF6F0] text-[#1F2421] flex flex-col">
          <Header />
          <main className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/returns" element={<ReturnsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/shipping" element={<ShippingPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/cancellation" element={<CancellationPage />} />
              <Route path="*" element={<HomePage />} />
              </Routes>
            </motion.div>
          </main>
          <Footer />
        </div>
        <Toast />
        <UpsellSlideshowModal />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
