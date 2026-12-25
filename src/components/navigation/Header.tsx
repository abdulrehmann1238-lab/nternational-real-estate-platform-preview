import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, ShieldCheck, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { CurrencyCode } from '../../types';
import { t } from '../../utils/i18n';

interface MegaMenuData {
  key: string;
  label: string;
  to: string;
  links: { label: string; to: string; desc?: string }[];
  featuredTitle: string;
  featuredDesc: string;
  featuredImage: string;
  featuredTo: string;
}

export const Header: React.FC = () => {
  const { currency, setCurrency, language, setLanguage } = usePlatform();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const solidHeader = !isHome || scrolled || activeMenu !== null;

  const megaMenus: MegaMenuData[] = [
    {
      key: 'buy',
      label: t(language, 'navBuy'),
      to: '/properties',
      links: [
        { label: 'All Properties', to: '/properties', desc: 'Complete curated portfolio' },
        { label: 'Apartments & Penthouses', to: '/property-types/apartments', desc: 'Waterfront & skyline' },
        { label: 'Villas & Townhouses', to: '/property-types/villas', desc: 'Gated family enclaves' },
        { label: 'Resale Collection', to: '/resale', desc: 'Ready for immediate handover' },
        { label: 'Commercial Spaces', to: '/commercial', desc: 'Grade-A offices & retail' },
      ],
      featuredTitle: 'The Oasis by Emaar',
      featuredDesc: 'Waterfront mansions surrounded by swimmable lagoons in Dubailand.',
      featuredImage:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      featuredTo: '/properties/the-oasis-emaar-dubai',
    },
    {
      key: 'offplan',
      label: t(language, 'navOffPlan'),
      to: '/off-plan',
      links: [
        { label: 'All Off-Plan Launches', to: '/off-plan', desc: 'Direct developer inventory' },
        { label: 'New Launches', to: '/off-plan?launch=new', desc: 'Early-cycle priority access' },
        { label: 'Ready Soon (2026)', to: '/off-plan?year=2026', desc: 'Near-completion opportunities' },
        { label: 'Flexible Payment Plans', to: '/off-plan', desc: 'Construction-linked schedules' },
      ],
      featuredTitle: 'Ellington Cove — Dubai Islands',
      featuredDesc: 'Boutique beachfront residences with private coastal club.',
      featuredImage:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      featuredTo: '/properties/ellington-cove-dubai-islands',
    },
    {
      key: 'developers',
      label: t(language, 'navDevelopers'),
      to: '/developers',
      links: [
        { label: 'Developer Directory', to: '/developers', desc: 'All master developers' },
        { label: 'Emaar Properties', to: '/developers/emaar-properties', desc: 'Iconic masterplans' },
        { label: 'Sobha Realty', to: '/developers/sobha-realty', desc: 'Precision craftsmanship' },
        { label: 'Meraas', to: '/developers/meraas', desc: 'Lifestyle destinations' },
        { label: 'Aldar Properties', to: '/developers/aldar-properties', desc: 'Abu Dhabi’s premier developer' },
      ],
      featuredTitle: 'Trusted Master Developers',
      featuredDesc: 'Every development is vetted for escrow compliance and delivery track record.',
      featuredImage:
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      featuredTo: '/developers',
    },
    {
      key: 'locations',
      label: t(language, 'navLocations'),
      to: '/locations',
      links: [
        { label: 'All Destinations', to: '/locations', desc: 'UAE, KSA, UK & Portugal' },
        { label: 'Dubai Hills Estate', to: '/locations/dubai-hills-estate', desc: 'Golf & parkland living' },
        { label: 'Palm Jumeirah', to: '/locations/palm-jumeirah', desc: 'Iconic beachfront' },
        { label: 'Dubai Creek Harbour', to: '/locations/dubai-creek-harbour', desc: 'Marina & skyline views' },
        { label: 'Saadiyat Island', to: '/locations/saadiyat-island', desc: 'Abu Dhabi cultural sanctuary' },
      ],
      featuredTitle: 'Explore Global Markets',
      featuredDesc: 'Compare yields, infrastructure, and lifestyle across 12 communities.',
      featuredImage:
        'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80',
      featuredTo: '/locations',
    },
    {
      key: 'insights',
      label: t(language, 'navInsights'),
      to: '/journal',
      links: [
        { label: 'Editorial Journal', to: '/journal', desc: 'Market analysis & perspectives' },
        { label: 'Investment Guide', to: '/investment-guide', desc: 'Off-plan & freehold fundamentals' },
        { label: 'Advisory Services', to: '/services', desc: 'Mortgage, legal & portfolio' },
        { label: 'About Meridian', to: '/about', desc: 'Our international presence' },
      ],
      featuredTitle: "Understanding Dubai's Off-Plan Market",
      featuredDesc: 'Escrow protections, payment plans, and capital appreciation drivers.',
      featuredImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      featuredTo: '/journal/understanding-dubai-off-plan-property-market',
    },
  ];

  const currentMega = megaMenus.find((m) => m.key === activeMenu);

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#F8F7F3]/95 backdrop-blur-md border-b border-[#DCD8CF] text-[#242723]'
          : 'bg-gradient-to-b from-[#242723]/65 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <svg
            width="28"
            height="28"
            viewBox="0 0 40 40"
            fill="none"
            className="text-[#B59A72] transition-transform duration-300 group-hover:scale-105"
          >
            <rect x="4" y="4" width="32" height="32" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M11 28V12L20 21L29 12V28"
              stroke={solidHeader ? '#242723' : '#FFFFFF'}
              strokeWidth="1.6"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-semibold tracking-[0.22em]">
              {t(language, 'brandName')}
            </span>
            <span
              className={`text-[9px] tracking-[0.34em] uppercase mt-0.5 ${
                solidHeader ? 'text-[#74796F]' : 'text-white/75'
              }`}
            >
              {t(language, 'brandSub')}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {megaMenus.map((item) => (
            <div
              key={item.key}
              onMouseEnter={() => setActiveMenu(item.key)}
              className="relative py-2"
            >
              <Link
                to={item.to}
                className={`flex items-center gap-1 transition-colors ${
                  activeMenu === item.key
                    ? 'text-[#B59A72]'
                    : solidHeader
                    ? 'hover:text-[#B59A72]'
                    : 'hover:text-[#EAE5DC]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </Link>
            </div>
          ))}
          <Link
            to="/rentals"
            onMouseEnter={() => setActiveMenu(null)}
            className={`py-2 transition-colors ${
              solidHeader ? 'hover:text-[#B59A72]' : 'hover:text-[#EAE5DC]'
            }`}
          >
            {t(language, 'navRent')}
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Currency Selector */}
          <select
            aria-label="Select Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer focus:outline-none ${
              solidHeader
                ? 'bg-white border-[#DCD8CF] text-[#242723]'
                : 'bg-white/10 border-white/25 text-white [&>option]:text-[#242723]'
            }`}
          >
            <option value="AED">AED</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="SAR">SAR</option>
          </select>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              solidHeader
                ? 'bg-white border-[#DCD8CF] text-[#242723] hover:border-[#B59A72]'
                : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[#B59A72]" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          {/* Admin Portal */}
          <Link
            to="/admin"
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
              solidHeader
                ? 'border-[#DCD8CF] text-[#45544A] hover:border-[#45544A]'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#B59A72]" />
            <span>{t(language, 'navAdmin')}</span>
          </Link>

          {/* Contact CTA */}
          <Link
            to="/contact"
            className={`text-xs font-medium px-4 py-2 rounded-lg transition-colors ${
              solidHeader
                ? 'bg-[#242723] text-[#F8F7F3] hover:bg-[#45544A]'
                : 'bg-[#F8F7F3] text-[#242723] hover:bg-[#EAE5DC]'
            }`}
          >
            {t(language, 'navContact')}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-lg border border-current/20"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      {currentMega && (
        <div className="hidden lg:block bg-[#FFFFFF] border-t border-[#DCD8CF] border-b shadow-sm text-[#242723]">
          <div className="max-w-[1380px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-7 grid grid-cols-2 gap-4">
              {currentMega.links.map((link) => (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className="group p-3 rounded-xl hover:bg-[#F8F7F3] transition-colors"
                >
                  <div className="text-sm font-medium text-[#242723] group-hover:text-[#B59A72] transition-colors">
                    {link.label}
                  </div>
                  {link.desc && (
                    <div className="text-xs text-[#74796F] mt-0.5">{link.desc}</div>
                  )}
                </Link>
              ))}
            </div>
            <Link
              to={currentMega.featuredTo}
              className="col-span-5 flex gap-4 p-3 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF] hover:border-[#B59A72] transition-colors group"
            >
              <img
                src={currentMega.featuredImage}
                alt={currentMega.featuredTitle}
                className="w-32 h-24 object-cover rounded-lg shrink-0"
              />
              <div className="flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
                  Featured
                </span>
                <div className="text-sm font-semibold text-[#242723] mt-1 group-hover:text-[#B59A72] transition-colors">
                  {currentMega.featuredTitle}
                </div>
                <p className="text-xs text-[#74796F] mt-1 line-clamp-2">
                  {currentMega.featuredDesc}
                </p>
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Full-Height Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#F8F7F3] text-[#242723] flex flex-col overflow-y-auto lg:hidden">
          <div className="h-20 px-5 flex items-center justify-between border-b border-[#DCD8CF]">
            <span className="font-display text-lg font-semibold tracking-[0.22em]">
              {t(language, 'brandName')}
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg border border-[#DCD8CF]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 flex-1 space-y-2">
            {megaMenus.map((item) => {
              const expanded = mobileExpanded === item.key;
              return (
                <div key={item.key} className="border-b border-[#DCD8CF] pb-2">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : item.key)}
                    className="w-full py-3 flex items-center justify-between text-base font-medium"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expanded && (
                    <div className="pl-3 pb-2 space-y-2">
                      {item.links.map((l) => (
                        <Link
                          key={l.label}
                          to={l.to}
                          className="block py-1.5 text-sm text-[#74796F] hover:text-[#242723]"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link to="/rentals" className="block py-3 text-base font-medium border-b border-[#DCD8CF]">
              {t(language, 'navRent')}
            </Link>
            <Link to="/admin" className="block py-3 text-base font-medium text-[#45544A] border-b border-[#DCD8CF]">
              {t(language, 'navAdmin')}
            </Link>
          </div>

          <div className="p-5 border-t border-[#DCD8CF] bg-[#EAE5DC]/50 space-y-3">
            <div className="flex gap-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="flex-1 bg-white border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
              >
                <option value="AED">AED</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="SAR">SAR</option>
              </select>
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="flex-1 bg-white border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm font-medium"
              >
                {language === 'en' ? 'العربية (RTL)' : 'English (LTR)'}
              </button>
            </div>
            <Link
              to="/contact"
              className="block w-full text-center bg-[#242723] text-[#F8F7F3] py-3 rounded-lg text-sm font-medium"
            >
              {t(language, 'navContact')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
