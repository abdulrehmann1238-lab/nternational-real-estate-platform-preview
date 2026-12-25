import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { CurrencyCode } from '../../types';

export const Footer: React.FC = () => {
  const { currency, setCurrency, language, setLanguage, addLead } = usePlatform();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addLead({
      name: 'Newsletter Subscriber',
      email: email.trim(),
      phone: '—',
      country: 'International',
      source: 'Newsletter',
      message: 'Subscribed to Meridian Market Intelligence.',
    });
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#242723] text-[#F8F7F3] border-t border-[#DCD8CF]/15">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <div className="font-display text-xl font-semibold tracking-[0.24em]">MERIDIAN</div>
              <div className="text-[10px] tracking-[0.36em] uppercase text-[#B59A72] mt-1">
                REAL ESTATE
              </div>
            </div>
            <p className="text-sm text-[#EAE5DC]/75 leading-relaxed max-w-sm">
              Discover exceptional properties. Invest with confidence. An international real estate
              advisory and property discovery platform headquartered in Dubai.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2">
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#B59A72] mb-2">
                Market Intelligence Brief
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#E9EEE8] bg-[#45544A]/40 px-3.5 py-2.5 rounded-lg border border-[#45544A]">
                  <Check className="w-4 h-4 text-[#B59A72]" />
                  <span>Subscribed to quarterly market briefings.</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#B59A72]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg bg-[#B59A72] text-[#242723] text-xs font-semibold hover:bg-[#EAE5DC] transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAE5DC]/80">
              <li><Link to="/properties" className="hover:text-white transition-colors">Buy Properties</Link></li>
              <li><Link to="/off-plan" className="hover:text-white transition-colors">Off-Plan</Link></li>
              <li><Link to="/rentals" className="hover:text-white transition-colors">Rent</Link></li>
              <li><Link to="/commercial" className="hover:text-white transition-colors">Commercial</Link></li>
              <li><Link to="/resale" className="hover:text-white transition-colors">Resale</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
              Discover
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAE5DC]/80">
              <li><Link to="/developers" className="hover:text-white transition-colors">Developers</Link></li>
              <li><Link to="/locations" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link to="/property-types" className="hover:text-white transition-colors">Property Types</Link></li>
              <li><Link to="/investment-guide" className="hover:text-white transition-colors">Investment Guide</Link></li>
              <li><Link to="/journal" className="hover:text-white transition-colors">Journal</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAE5DC]/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Advisory Services</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Demo Contact Info */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
              Dubai Office (Demo)
            </h4>
            <div className="space-y-2.5 text-sm text-[#EAE5DC]/80">
              <p>Dubai, United Arab Emirates</p>
              <a
                href="mailto:hello@meridian.example"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#B59A72]" />
                <span>hello@meridian.example</span>
              </a>
              <a
                href="tel:+971500000000"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#B59A72]" />
                <span>+971 50 000 0000</span>
              </a>
              <a
                href="https://wa.me/971500000000?text=Hello%2C%20I%27m%20interested%20in%20Meridian%20Real%20Estate."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#B59A72] hover:text-white transition-colors pt-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Advisory</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE5DC]/60">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Meridian Real Estate (Interactive Demo).</span>
            <span>All figures & contacts are illustrative.</span>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Footer Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-white/5 border border-white/15 rounded-md px-2 py-1 text-xs text-white"
            >
              <option value="AED" className="text-[#242723]">AED</option>
              <option value="USD" className="text-[#242723]">USD</option>
              <option value="EUR" className="text-[#242723]">EUR</option>
              <option value="GBP" className="text-[#242723]">GBP</option>
              <option value="SAR" className="text-[#242723]">SAR</option>
            </select>
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="bg-white/5 border border-white/15 rounded-md px-2.5 py-1 text-xs text-white hover:border-[#B59A72] cursor-pointer"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-md bg-white/5 border border-white/15 text-white hover:border-[#B59A72] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
