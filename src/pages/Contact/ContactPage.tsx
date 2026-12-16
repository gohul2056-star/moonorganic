import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-[1320px] mx-auto px-6 sm:px-10 py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#91A68F]">Get in Touch</p>
        <h1 className="font-serif text-4xl text-[#263C2B] mt-1">Contact Us</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6 bg-[#F2F4EE] border border-editorial p-8 text-xs">
          <h2 className="font-serif text-2xl text-[#263C2B]">Moon Organic Studio</h2>
          <p className="text-[#626C60] leading-relaxed">
            Have a question about our ingredients, your order, or custom gifting? We&apos;d love to hear from you.
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#263C2B] shrink-0 mt-0.5" />
              <span>42, Botanical Lane, Indiranagar, Bengaluru, Karnataka 560038 (Demo Address)</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#263C2B] shrink-0" />
              <span>+91 98765 43210 (Mon–Sat, 10 AM – 6 PM)</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#263C2B] shrink-0" />
              <span>care@moonorganic.example.in</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F2F4EE] border border-editorial p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#263C2B] mx-auto" />
              <h2 className="font-serif text-2xl text-[#263C2B]">Message Sent (Demo)</h2>
              <p className="text-xs text-[#626C60]">Thank you for reaching out. Our team will get back to you soon.</p>
              <button onClick={() => setSent(false)} className="text-xs underline text-[#263C2B] cursor-pointer">
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Your Name *" className="px-3 py-2.5 bg-[#F6F7EF] border border-editorial" />
                <input required type="email" placeholder="Email Address *" className="px-3 py-2.5 bg-[#F6F7EF] border border-editorial" />
                <input placeholder="Phone Number" className="px-3 py-2.5 bg-[#F6F7EF] border border-editorial" />
                <input required placeholder="Subject *" className="px-3 py-2.5 bg-[#F6F7EF] border border-editorial" />
              </div>
              <textarea required rows={4} placeholder="Your Message *" className="w-full px-3 py-2.5 bg-[#F6F7EF] border border-editorial" />
              <button type="submit" className="px-7 py-3 bg-[#263C2B] text-[#F6F7EF] text-xs tracking-[0.14em] uppercase cursor-pointer">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
