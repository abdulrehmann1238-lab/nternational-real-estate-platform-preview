import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Compass,
  Globe2,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { PropertyCard } from '../../components/property/PropertyCard';
import { PropertyQuizModal } from '../../components/forms/PropertyQuizModal';
import { t } from '../../utils/i18n';

const CATEGORIES = [
  {
    name: 'Apartments',
    slug: 'apartments',
    desc: 'Waterfront towers & urban residences',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Villas',
    slug: 'villas',
    desc: 'Standalone sanctuaries & lagoon estates',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Townhouses',
    slug: 'townhouses',
    desc: 'Gated family communities & parks',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Penthouses',
    slug: 'penthouses',
    desc: 'Skyline & beachfront trophy homes',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Duplexes',
    slug: 'duplexes',
    desc: 'Double-height architectural lofts',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Commercial',
    slug: 'commercial',
    desc: 'Grade-A offices & flagship retail',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
];

const FAQS = [
  {
    q: 'What is off-plan property?',
    a: 'Off-plan property refers to a residence purchased directly from a developer prior to construction completion. In Dubai, buyer payments are protected by RERA-regulated escrow accounts.',
  },
  {
    q: 'How do payment plans work?',
    a: 'Developers typically structure payments into a booking deposit (10–20%), staged construction-linked installments (40–60%), and a final balance on handover (20–40%).',
  },
  {
    q: 'Can international buyers purchase property in Dubai?',
    a: 'Yes. Non-resident international buyers can purchase 100% freehold property in designated areas across Dubai and Abu Dhabi without local sponsorship.',
  },
  {
    q: 'What documents are required?',
    a: 'For individual buyers, a valid passport, contact details, and proof of address are typically required for initial reservation, followed by standard KYC documentation.',
  },
  {
    q: 'How do I compare property investments?',
    a: 'Use our built-in comparison tool on any property card to evaluate starting price, developer track record, handover timeline, and community profile side by side.',
  },
  {
    q: 'Can I schedule a property consultation?',
    a: 'Yes. You can book a private video or in-person consultation with our advisory team via the Contact page or any property detail page.',
  },
];

export const HomePage: React.FC = () => {
  const { publicProperties, developers, communities, articles, language } = usePlatform();
  const navigate = useNavigate();

  // Search state
  const [tab, setTab] = useState<'Buy' | 'Rent' | 'Off-Plan' | 'Commercial'>('Buy');
  const [searchLoc, setSearchLoc] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchPrice, setSearchPrice] = useState('');
  const [searchBeds, setSearchBeds] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advDev, setAdvDev] = useState('');
  const [advHandover, setAdvHandover] = useState('');

  const [quizOpen, setQuizOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredProperties = publicProperties.filter((p) => p.featured).slice(0, 6);
  const featuredDestinations = communities.slice(0, 6);
  const featuredDevelopers = developers.slice(0, 6);
  const featuredArticles = articles.slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab === 'Rent') params.set('listingType', 'Rental');
    else if (tab === 'Off-Plan') params.set('listingType', 'Off-Plan');
    else if (tab === 'Commercial') params.set('listingType', 'Commercial');
    if (searchLoc) params.set('city', searchLoc);
    if (searchType) params.set('category', searchType);
    if (searchPrice) params.set('maxPrice', searchPrice);
    if (searchBeds) params.set('bedrooms', searchBeds);
    if (advDev) params.set('developer', advDev);
    if (advHandover) params.set('status', advHandover);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div>
      {/* SECTION 1: IMMERSIVE HERO */}
      <section className="relative h-[88vh] min-h-[600px] max-h-[920px] flex items-center justify-center overflow-hidden bg-[#242723]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          <source
            src="https://videos.pexels.com/video-files/3773486/3773486-hd_1920_1080_30fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#242723]/55 via-[#242723]/40 to-[#242723]/75" />

        <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8 text-center text-[#F8F7F3] pt-10">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#EAE5DC] mb-5 animate-fade-in-up">
            {t(language, 'heroEyebrow')}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.08] tracking-tight animate-fade-in-up">
            {t(language, 'heroHeadline')}
          </h1>
          <p className="mt-6 text-sm sm:text-base text-[#EAE5DC]/90 max-w-2xl mx-auto leading-relaxed">
            {t(language, 'heroSub')}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/properties"
              className="px-7 py-3.5 rounded-lg bg-[#F8F7F3] text-[#242723] text-sm font-medium hover:bg-[#EAE5DC] transition-colors"
            >
              {t(language, 'exploreProperties')}
            </Link>
            <Link
              to="/off-plan"
              className="px-7 py-3.5 rounded-lg border border-[#F8F7F3]/50 text-[#F8F7F3] text-sm font-medium hover:bg-white/10 transition-colors"
            >
              {t(language, 'discoverOffPlan')}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: FLOATING ADVANCED PROPERTY SEARCH */}
      <section className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-8 -mt-16">
        <form
          onSubmit={handleSearch}
          className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl shadow-lg p-5 sm:p-7"
        >
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EAE5DC]">
            <div className="flex flex-wrap gap-2">
              {(['Buy', 'Rent', 'Off-Plan', 'Commercial'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    tab === item
                      ? 'bg-[#242723] text-[#F8F7F3]'
                      : 'bg-[#F8F7F3] text-[#74796F] hover:text-[#242723]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#45544A] hover:text-[#B59A72] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t(language, 'advancedFilters')}</span>
            </button>
          </div>

          {/* Primary Search Fields */}
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                {t(language, 'searchLocation')}
              </label>
              <select
                value={searchLoc}
                onChange={(e) => setSearchLoc(e.target.value)}
                className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#B59A72]"
              >
                <option value="">All Destinations</option>
                <option value="Dubai">Dubai, UAE</option>
                <option value="Abu Dhabi">Abu Dhabi, UAE</option>
                <option value="Riyadh">Riyadh, Saudi Arabia</option>
                <option value="London">London, UK</option>
                <option value="Lisbon">Lisbon, Portugal</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                {t(language, 'searchType')}
              </label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#B59A72]"
              >
                <option value="">All Types</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Duplex">Duplex</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                {t(language, 'searchPrice')}
              </label>
              <select
                value={searchPrice}
                onChange={(e) => setSearchPrice(e.target.value)}
                className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#B59A72]"
              >
                <option value="">Any Budget</option>
                <option value="2000000">Up to AED 2M</option>
                <option value="5000000">Up to AED 5M</option>
                <option value="10000000">Up to AED 10M</option>
                <option value="25000000">Up to AED 25M</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                {t(language, 'searchBedrooms')}
              </label>
              <select
                value={searchBeds}
                onChange={(e) => setSearchBeds(e.target.value)}
                className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#B59A72]"
              >
                <option value="">Any</option>
                <option value="1">1+ Bedroom</option>
                <option value="2">2+ Bedrooms</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full h-[42px] rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#B59A72]" />
                <span>{t(language, 'searchButton')}</span>
              </button>
            </div>
          </div>

          {/* Expandable Advanced Filters */}
          {showAdvanced && (
            <div className="mt-5 pt-5 border-t border-[#EAE5DC] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                  Developer
                </label>
                <select
                  value={advDev}
                  onChange={(e) => setAdvDev(e.target.value)}
                  className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">All Developers</option>
                  {developers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
                  Completion Status
                </label>
                <select
                  value={advHandover}
                  onChange={(e) => setAdvHandover(e.target.value)}
                  className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">Any Status</option>
                  <option value="Off-Plan">Off-Plan</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="Ready">Ready</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => {
                    setSearchLoc('');
                    setSearchType('');
                    setSearchPrice('');
                    setSearchBeds('');
                    setAdvDev('');
                    setAdvHandover('');
                  }}
                  className="text-xs text-[#74796F] hover:text-[#242723] underline py-2 cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </form>
      </section>

      {/* SECTION 3: FEATURED OPPORTUNITIES */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Curated Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-2">
              {t(language, 'featuredHeading')}
            </h2>
            <p className="text-sm text-[#74796F] mt-2 max-w-xl">{t(language, 'featuredSub')}</p>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#242723] hover:text-[#B59A72] transition-colors shrink-0"
          >
            <span>{t(language, 'allProperties')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </section>

      {/* SECTION 4: PROPERTY DISCOVERY BY CATEGORY */}
      <section className="bg-[#EAE5DC]/55 border-y border-[#DCD8CF] py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Property Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-2">
              Find the property that fits your vision.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/property-types/${cat.slug}`}
                className="group relative h-64 rounded-xl overflow-hidden border border-[#DCD8CF]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242723]/85 via-[#242723]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F8F7F3]">
                  <div>
                    <h3 className="text-xl font-semibold">{cat.name}</h3>
                    <p className="text-xs text-[#EAE5DC]/85 mt-1">{cat.desc}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#B59A72] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: EXPLORE DESTINATIONS */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Global Destinations
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-2">
              Discover destinations worth investing in.
            </h2>
          </div>
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#242723] hover:text-[#B59A72]"
          >
            <span>All Locations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDestinations.map((loc) => {
            const count = publicProperties.filter((p) => p.communityId === loc.id).length;
            return (
              <Link
                key={loc.id}
                to={`/locations/${loc.slug}`}
                className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DC]">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                      {loc.city} · {loc.country}
                    </div>
                    <h3 className="text-lg font-semibold text-[#242723] mt-1">{loc.name}</h3>
                    <p className="text-xs text-[#74796F] mt-1">{count} Listed Properties</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#74796F] group-hover:text-[#B59A72] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: FEATURED DEVELOPERS */}
      <section className="bg-[#FFFFFF] border-y border-[#DCD8CF] py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
                Development Partners
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#242723] mt-1">
                Developed by names you can trust.
              </h2>
            </div>
            <Link to="/developers" className="text-sm font-medium hover:text-[#B59A72]">
              View Directory →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredDevelopers.map((dev) => (
              <Link
                key={dev.id}
                to={`/developers/${dev.slug}`}
                className="p-5 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF] hover:border-[#B59A72] transition-colors flex flex-col items-center justify-center text-center"
              >
                <span className="font-display text-base font-bold tracking-[0.18em] text-[#242723]">
                  {dev.logoText}
                </span>
                <span className="text-[11px] text-[#74796F] mt-1.5">Est. {dev.established}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY MERIDIAN */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural residence"
              loading="lazy"
              className="w-full h-[460px] object-cover rounded-2xl border border-[#DCD8CF]"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              The Meridian Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#242723] leading-tight">
              More than property discovery. A clearer way to invest.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {[
                {
                  icon: Award,
                  title: 'Curated Opportunities',
                  desc: 'Every development is vetted for architectural quality and developer delivery.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Transparent Information',
                  desc: 'Clear payment schedules, handover timelines, and structured specifications.',
                },
                {
                  icon: Globe2,
                  title: 'Global Discovery',
                  desc: 'Compare opportunities across Dubai, Abu Dhabi, Riyadh, London, and Lisbon.',
                },
                {
                  icon: Compass,
                  title: 'Dedicated Guidance',
                  desc: 'Advisory support from initial shortlist to handover and portfolio strategy.',
                },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF]">
                  <item.icon className="w-5 h-5 text-[#B59A72] mb-2.5" />
                  <h3 className="text-sm font-semibold text-[#242723]">{item.title}</h3>
                  <p className="text-xs text-[#74796F] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INVESTMENT OPPORTUNITY FEATURE */}
      <section className="relative py-24 overflow-hidden bg-[#242723] text-[#F8F7F3]">
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1600&q=80"
          alt="Dubai skyline"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#B59A72] font-semibold">
            Investment Intelligence
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal">
            Your next investment starts with the right location.
          </h2>
          <p className="text-sm sm:text-base text-[#EAE5DC]/85 max-w-2xl mx-auto">
            Explore emerging masterplans, compare projected rental yields, and access direct
            developer payment plans tailored to international investors.
          </p>
          <div className="pt-2">
            <Link
              to="/investment-guide"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#B59A72] text-[#242723] text-sm font-semibold hover:bg-[#EAE5DC] transition-colors"
            >
              <span>Explore Investment Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: HOW IT WORKS */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Process
          </span>
          <h2 className="text-3xl font-semibold text-[#242723] mt-2">How Meridian Works</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Discover', desc: 'Filter curated residential & off-plan developments.' },
            { step: '02', title: 'Compare', desc: 'Evaluate floor plans, yields, and payment schedules.' },
            { step: '03', title: 'Connect', desc: 'Speak directly with our international advisory desk.' },
            { step: '04', title: 'Invest', desc: 'Complete reservation with full escrow transparency.' },
          ].map((s) => (
            <div key={s.step} className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF]">
              <div className="text-xs font-semibold tracking-[0.2em] text-[#B59A72]">{s.step}</div>
              <h3 className="text-lg font-semibold text-[#242723] mt-2">{s.title}</h3>
              <p className="text-sm text-[#74796F] mt-1.5">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: PROPERTY MATCHING EXPERIENCE */}
      <section className="bg-[#EAE5DC]/70 border-y border-[#DCD8CF] py-16">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#45544A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#B59A72]" />
              <span>Interactive Matching</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#242723]">
              Let's find a property that matches your vision.
            </h2>
            <p className="text-sm text-[#74796F]">
              Answer a few brief questions to receive a tailored shortlist from our advisory team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="px-7 py-3.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] transition-colors shrink-0 cursor-pointer"
          >
            {t(language, 'findMyProperty')}
          </button>
        </div>
      </section>

      {/* SECTION 11: MARKET INSIGHTS */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Journal
            </span>
            <h2 className="text-3xl font-semibold text-[#242723] mt-1">Market Insights</h2>
          </div>
          <Link to="/journal" className="text-sm font-medium hover:text-[#B59A72]">
            All Articles →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredArticles.map((art) => (
            <Link
              key={art.id}
              to={`/journal/${art.slug}`}
              className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DC]">
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                  {art.category} · {art.readingTime}
                </div>
                <h3 className="text-lg font-semibold text-[#242723] mt-1.5 group-hover:text-[#B59A72] transition-colors">
                  {art.title}
                </h3>
                <p className="text-xs text-[#74796F] mt-2 line-clamp-2">{art.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 12: TESTIMONIALS (Demo Content) */}
      <section className="bg-[#FFFFFF] border-y border-[#DCD8CF] py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
              Client Perspectives (Illustrative Demo)
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#242723] mt-1">
              Trusted by international investors
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  'Meridian structured our off-plan acquisition in Dubai Creek Harbour with complete clarity on escrow milestones and yield projections.',
                author: 'H. Al-Mansoor — Private Investor (Demo)',
              },
              {
                quote:
                  'Having transparent floor plans, developer comparisons, and multi-currency pricing in one place made cross-border evaluation effortless.',
                author: 'C. Whitmore — Family Office, London (Demo)',
              },
              {
                quote:
                  'From initial shortlist to handover preparation, the advisory team delivered institutional-grade market intelligence.',
                author: 'K. Lindholm — Portfolio Buyer, Zurich (Demo)',
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF]">
                <p className="text-sm text-[#242723] leading-relaxed italic">“{item.quote}”</p>
                <div className="mt-4 text-xs font-medium text-[#74796F]">{item.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: FAQ */}
      <section className="max-w-[900px] mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-semibold text-[#242723] mt-2">
            Clarity before you commit
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={faq.q}
                className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium text-[#242723] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#B59A72] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#74796F] leading-relaxed border-t border-[#EAE5DC] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 14: FINAL CONTACT CTA */}
      <section className="bg-[#EAE5DC] border-t border-[#DCD8CF] py-20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8 text-center space-y-5">
          <TrendingUp className="w-7 h-7 text-[#B59A72] mx-auto" />
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#242723]">
            Let's find your next opportunity.
          </h2>
          <p className="text-sm sm:text-base text-[#74796F] max-w-xl mx-auto">
            Whether you're exploring your first property or expanding an international portfolio, our
            team is ready to help.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-7 py-3.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] transition-colors"
            >
              {t(language, 'speakWithTeam')}
            </Link>
            <Link
              to="/properties"
              className="px-7 py-3.5 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-[#242723] text-sm font-medium hover:border-[#B59A72] transition-colors"
            >
              {t(language, 'exploreProperties')}
            </Link>
          </div>
        </div>
      </section>

      <PropertyQuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
    </div>
  );
};
