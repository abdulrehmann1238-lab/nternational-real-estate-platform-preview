import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { PropertyCard } from '../../components/property/PropertyCard';
import type { ListingType } from '../../types';

interface PropertiesPageProps {
  presetListingType?: ListingType;
  pageTitle?: string;
  pageSubtitle?: string;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  presetListingType,
  pageTitle = 'Explore Properties',
  pageSubtitle = 'Find exceptional homes and investment opportunities across international markets.',
}) => {
  const { publicProperties, developers, communities } = usePlatform();
  const [searchParams, setSearchParams] = useSearchParams();

  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [city, setCity] = useState(searchParams.get('city') || '');
  const [communityId, setCommunityId] = useState(searchParams.get('community') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [listingType, setListingType] = useState(
    presetListingType || searchParams.get('listingType') || ''
  );
  const [developerId, setDeveloperId] = useState(searchParams.get('developer') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [newLaunchOnly, setNewLaunchOnly] = useState(searchParams.get('launch') === 'new');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'newest'>(
    'recommended'
  );

  const clearAll = () => {
    setCity('');
    setCommunityId('');
    setCategory('');
    if (!presetListingType) setListingType('');
    setDeveloperId('');
    setBedrooms('');
    setMaxPrice('');
    setStatus('');
    setFeaturedOnly(false);
    setNewLaunchOnly(false);
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    return publicProperties
      .filter((p) => {
        if (city && p.city !== city) return false;
        if (communityId && p.communityId !== communityId) return false;
        if (category && p.category !== category) return false;
        if (listingType && p.listingType !== listingType) return false;
        if (developerId && p.developerId !== developerId) return false;
        if (bedrooms && p.bedrooms < Number(bedrooms)) return false;
        if (maxPrice && p.startingPrice > Number(maxPrice)) return false;
        if (status && p.completionStatus !== status) return false;
        if (featuredOnly && !p.featured) return false;
        if (newLaunchOnly && !p.newLaunch) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
        if (sortBy === 'price-desc') return b.startingPrice - a.startingPrice;
        if (sortBy === 'newest') return b.updatedAt.localeCompare(a.updatedAt);
        return Number(b.featured) - Number(a.featured) || b.views - a.views;
      });
  }, [
    publicProperties,
    city,
    communityId,
    category,
    listingType,
    developerId,
    bedrooms,
    maxPrice,
    status,
    featuredOnly,
    newLaunchOnly,
    sortBy,
  ]);

  const FilterControls = (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-[#EAE5DC]">
        <h3 className="text-sm font-semibold text-[#242723]">Filters</h3>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs text-[#B59A72] hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
          City
        </label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Cities</option>
          <option value="Dubai">Dubai</option>
          <option value="Abu Dhabi">Abu Dhabi</option>
          <option value="Riyadh">Riyadh</option>
          <option value="London">London</option>
          <option value="Lisbon">Lisbon</option>
        </select>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
          Community
        </label>
        <select
          value={communityId}
          onChange={(e) => setCommunityId(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Communities</option>
          {communities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {!presetListingType && (
        <div>
          <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
            Listing Type
          </label>
          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
          >
            <option value="">All Listing Types</option>
            <option value="Off-Plan">Off-Plan</option>
            <option value="Resale">Resale</option>
            <option value="Rental">Rental</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>
      )}

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
          Property Type
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Categories</option>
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
          Developer
        </label>
        <select
          value={developerId}
          onChange={(e) => setDeveloperId(e.target.value)}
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
          Max Price (AED)
        </label>
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">No Limit</option>
          <option value="2000000">Up to AED 2M</option>
          <option value="5000000">Up to AED 5M</option>
          <option value="10000000">Up to AED 10M</option>
          <option value="25000000">Up to AED 25M</option>
        </select>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
          Minimum Bedrooms
        </label>
        <select
          value={bedrooms}
          onChange={(e) => setBedrooms(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any</option>
          <option value="1">1+ Bedroom</option>
          <option value="2">2+ Bedrooms</option>
          <option value="3">3+ Bedrooms</option>
          <option value="4">4+ Bedrooms</option>
        </select>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-[0.18em] text-[#74796F] mb-1.5">
          Completion Status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full bg-[#F8F7F3] border border-[#DCD8CF] rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any</option>
          <option value="Off-Plan">Off-Plan</option>
          <option value="Under Construction">Under Construction</option>
          <option value="Ready">Ready</option>
        </select>
      </div>

      <div className="space-y-2 pt-2 border-t border-[#EAE5DC]">
        <label className="flex items-center gap-2 text-xs text-[#242723] cursor-pointer">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
            className="accent-[#242723]"
          />
          <span>Featured Only</span>
        </label>
        <label className="flex items-center gap-2 text-xs text-[#242723] cursor-pointer">
          <input
            type="checkbox"
            checked={newLaunchOnly}
            onChange={(e) => setNewLaunchOnly(e.target.checked)}
            className="accent-[#242723]"
          />
          <span>New Launches</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
      {/* Header */}
      <div className="pb-8 border-b border-[#DCD8CF]">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
          Meridian Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">{pageTitle}</h1>
        <p className="text-sm text-[#74796F] mt-2 max-w-2xl">{pageSubtitle}</p>
      </div>

      {/* Controls Bar */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-[#74796F]">
          Showing <span className="font-semibold text-[#242723]">{filtered.length}</span>{' '}
          properties
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-xs font-medium"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          <select
            aria-label="Sort properties"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-lg px-3 py-2 text-xs font-medium"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Updated</option>
          </select>

          <div className="hidden sm:flex items-center bg-[#FFFFFF] border border-[#DCD8CF] rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-md cursor-pointer ${
                view === 'grid' ? 'bg-[#242723] text-white' : 'text-[#74796F]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-label="List view"
              className={`p-1.5 rounded-md cursor-pointer ${
                view === 'list' ? 'bg-[#242723] text-white' : 'text-[#74796F]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl p-5 sticky top-24">
          {FilterControls}
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl p-12 text-center space-y-3">
              <h3 className="text-lg font-semibold text-[#242723]">
                No properties match your current filters
              </h3>
              <p className="text-sm text-[#74796F]">
                Try broadening your budget, city, or property type selection.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-2 px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((prop) => (
                <PropertyCard key={prop.id} property={prop} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {filtered.map((prop) => (
                <PropertyCard key={prop.id} property={prop} layout="list" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-[#242723]/60 flex justify-end lg:hidden">
          <div className="w-full max-w-sm bg-[#FFFFFF] h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold">Filter Properties</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-lg border border-[#DCD8CF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterControls}
          </div>
        </div>
      )}
    </div>
  );
};
