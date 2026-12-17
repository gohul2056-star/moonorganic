import React, { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export const AcademyPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full bg-[#FAF6ED] text-[#173D32]">
      <section className="bg-[#173D32] text-[#FAF6ED] py-20 px-6 sm:px-10 text-center">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#C5A46D]">
          AL MOON Women&apos;s Beauty Academy
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl mt-3 font-normal max-w-3xl mx-auto leading-tight">
          Learn Beauty. Build Your Skills. Create Your Future.
        </h1>
        <p className="text-sm text-[#DCE8D7] max-w-xl mx-auto mt-4 leading-relaxed">
          An inspiring editorial learning space empowering women with hands-on botanical skincare, natural formulation, and studio artistry.
        </p>
      </section>

      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Hands-On Botanical Craft', desc: 'Master the fundamentals of natural skincare, herbal infusions, and clean beauty rituals.' },
          { title: 'Guided Studio Mentorship', desc: 'Learn directly from experienced beauty practitioners in a supportive, women-led environment.' },
          { title: 'Career & Studio Readiness', desc: 'Build practical confidence to launch your own beauty practice or botanical studio.' },
        ].map((item) => (
          <div key={item.title} className="p-8 bg-white border border-[#173D32]/10 space-y-3">
            <Sparkles className="w-5 h-5 text-[#C5A46D]" />
            <h2 className="font-serif text-2xl text-[#173D32]">{item.title}</h2>
            <p className="text-xs text-[#244B3A]/80 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-2xl mx-auto px-6 pb-20">
        <div className="bg-white border border-[#173D32]/15 p-8 sm:p-10">
          <h2 className="font-serif text-3xl text-[#173D32] mb-2">Academy Enquiry</h2>
          <p className="text-xs text-[#244B3A]/80 mb-6">
            Leave your details to receive upcoming batch schedules and curriculum information.
          </p>

          {submitted ? (
            <div className="p-6 bg-[#DCE8D7]/40 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#173D32] mx-auto" />
              <p className="font-serif text-2xl">Enquiry Received</p>
              <p className="text-xs text-[#244B3A]">Our academy coordinator will reach out shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 text-xs"
            >
              <input required placeholder="Full Name *" className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#173D32]/15" />
              <input required type="email" placeholder="Email Address *" className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#173D32]/15" />
              <input required placeholder="Phone Number *" className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#173D32]/15" />
              <textarea rows={3} placeholder="Tell us about your learning goals..." className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#173D32]/15" />
              <button type="submit" className="px-8 py-3.5 bg-[#173D32] text-[#FAF6ED] uppercase tracking-widest cursor-pointer">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
