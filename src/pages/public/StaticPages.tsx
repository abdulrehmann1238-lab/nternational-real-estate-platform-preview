import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Globe2, Landmark, Mail, MapPin, Phone, Scale, ShieldCheck } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const ServicesPage: React.FC = () => (
  <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8 space-y-12">
    <div className="pb-8 border-b border-[#DCD8CF]">
      <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
        Advisory Services
      </span>
      <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
        End-to-End International Property Advisory
      </h1>
      <p className="text-sm text-[#74796F] mt-2 max-w-2xl">
        From initial market selection to mortgage structuring, legal due diligence, and portfolio
        management.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        {
          icon: Landmark,
          title: 'Mortgage & Financing Assistance',
          desc: 'Connect with UAE and international banking partners for resident and non-resident property financing.',
        },
        {
          icon: Scale,
          title: 'Legal & Escrow Guidance',
          desc: 'Clear walkthroughs of DLD/RERA escrow protections, SPA review, and Golden Visa eligibility.',
        },
        {
          icon: Globe2,
          title: 'Cross-Border Portfolio Strategy',
          desc: 'Compare net yields, currency exposure, and appreciation horizons across Dubai, Riyadh, London, and Lisbon.',
        },
      ].map((s) => (
        <div key={s.title} className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-3">
          <s.icon className="w-6 h-6 text-[#B59A72]" />
          <h3 className="text-lg font-semibold text-[#242723]">{s.title}</h3>
          <p className="text-sm text-[#74796F] leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const InvestmentGuidePage: React.FC = () => (
  <div className="pt-28 pb-20 max-w-[1100px] mx-auto px-5 sm:px-8 space-y-10">
    <div className="pb-8 border-b border-[#DCD8CF]">
      <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
        Investor Briefing
      </span>
      <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
        Dubai & International Investment Guide
      </h1>
      <p className="text-sm text-[#74796F] mt-2">
        Key fundamentals for evaluating off-plan and ready residential assets.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        {
          title: '100% Freehold Ownership',
          body: 'International buyers can own 100% freehold title in designated master-planned communities across Dubai and Abu Dhabi.',
        },
        {
          title: 'RERA Escrow Protection',
          body: 'Off-plan payments are deposited into project-specific escrow accounts regulated by the Dubai Land Department.',
        },
        {
          title: 'Tax-Efficient Yield',
          body: 'Zero annual residential property tax and zero capital gains tax for individual investors in the UAE.',
        },
        {
          title: '10-Year Golden Visa',
          body: 'Qualifying property investments of AED 2M+ may support 10-year renewable UAE residency.',
        },
      ].map((item) => (
        <div key={item.title} className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-2">
          <ShieldCheck className="w-5 h-5 text-[#B59A72]" />
          <h3 className="text-lg font-semibold text-[#242723]">{item.title}</h3>
          <p className="text-sm text-[#74796F] leading-relaxed">{item.body}</p>
        </div>
      ))}
    </div>

    <div className="pt-4">
      <Link
        to="/off-plan"
        className="inline-block px-6 py-3 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium"
      >
        Explore Off-Plan Opportunities
      </Link>
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <div className="pt-28 pb-20 max-w-[1100px] mx-auto px-5 sm:px-8 space-y-10">
    <div className="pb-8 border-b border-[#DCD8CF]">
      <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
        About Meridian
      </span>
      <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
        Discover exceptional properties. Invest with confidence.
      </h1>
      <p className="text-sm text-[#74796F] mt-3 leading-relaxed max-w-2xl">
        Meridian Real Estate is an international property discovery and advisory platform
        headquartered in Dubai, connecting discerning buyers with vetted master developers across
        the UAE, Saudi Arabia, the United Kingdom, and Portugal.
      </p>
    </div>

    <img
      src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80"
      alt="Dubai Skyline"
      className="w-full h-80 object-cover rounded-2xl border border-[#DCD8CF]"
    />
  </div>
);

export const ContactPage: React.FC = () => {
  const { addLead } = usePlatform();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    subject: 'Property Consultation',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      phone: form.phone,
      country: form.country || 'United Arab Emirates',
      source: 'Contact Page',
      message: `[${form.subject}] ${form.message}`,
    });
    setSent(true);
  };

  return (
    <div className="pt-28 pb-20 max-w-[1200px] mx-auto px-5 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723]">
            Speak With Our Advisory Team
          </h1>
          <p className="text-sm text-[#74796F] leading-relaxed">
            Whether you are evaluating your first Dubai residence or structuring a multi-market
            portfolio, our advisors are available for private consultations.
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#242723]">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#B59A72]" />
              <span>Dubai, United Arab Emirates (Demo Office)</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#B59A72]" />
              <span>hello@meridian.example</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#B59A72]" />
              <span>+971 50 000 0000</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#45544A] mx-auto" />
              <h3 className="text-xl font-semibold text-[#242723]">Message Received</h3>
              <p className="text-sm text-[#74796F]">
                Thank you, {form.name}. Your enquiry is now logged in the Admin Leads dashboard.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                <option value="Property Consultation">Property Consultation</option>
                <option value="Off-Plan Investment">Off-Plan Investment</option>
                <option value="Developer Partnership">Developer Partnership</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
              <textarea
                required
                rows={4}
                placeholder="How can we assist you?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
