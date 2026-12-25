import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { PropertyCard } from '../../components/property/PropertyCard';

export const LocationsDirectoryPage: React.FC = () => {
  const { communities, getPropertiesByCommunity } = usePlatform();
  const [countryFilter, setCountryFilter] = useState('All');

  const countries = ['All', ...Array.from(new Set(communities.map((c) => c.country)))];
  const filtered =
    countryFilter === 'All'
      ? communities
      : communities.filter((c) => c.country === countryFilter);

  return (
    <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
      <div className="pb-8 border-b border-[#DCD8CF] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Global Markets
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
            Locations & Communities
          </h1>
          <p className="text-sm text-[#74796F] mt-2 max-w-xl">
            Discover master-planned communities and prime international neighborhoods.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {countries.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCountryFilter(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                countryFilter === c
                  ? 'bg-[#242723] text-[#F8F7F3]'
                  : 'bg-[#FFFFFF] border border-[#DCD8CF] text-[#74796F]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {filtered.map((loc) => {
          const count = getPropertiesByCommunity(loc.id, true).length;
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
              <div className="p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                  {loc.city} · {loc.country}
                </div>
                <h3 className="text-lg font-semibold text-[#242723] mt-1 group-hover:text-[#B59A72]">
                  {loc.name}
                </h3>
                <p className="text-xs text-[#74796F] mt-1.5 line-clamp-2">{loc.shortDescription}</p>
                <div className="mt-4 pt-3 border-t border-[#EAE5DC] flex items-center justify-between text-xs">
                  <span className="text-[#74796F]">Avg. Yield: {loc.avgYield}</span>
                  <span className="font-semibold text-[#242723]">{count} Properties</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const LocationProfilePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { communities, getPropertiesByCommunity } = usePlatform();
  const community = communities.find((c) => c.slug === slug);

  if (!community) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold">Location Not Found</h1>
        <Link to="/locations" className="text-sm text-[#B59A72] underline mt-2 inline-block">
          Back to Locations
        </Link>
      </div>
    );
  }

  const properties = getPropertiesByCommunity(community.id, true);

  return (
    <div className="pt-20 pb-20">
      <div className="relative h-72 sm:h-96 bg-[#242723] text-[#F8F7F3] flex items-end">
        <img
          src={community.image}
          alt={community.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 sm:px-8 pb-8">
          <Link
            to="/locations"
            className="inline-flex items-center gap-1.5 text-xs text-[#EAE5DC] hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Locations</span>
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B59A72]">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {community.city}, {community.country}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold mt-1">{community.name}</h1>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-4">
            <h2 className="text-xl font-semibold text-[#242723]">Community Overview</h2>
            <p className="text-sm text-[#74796F] leading-relaxed">{community.overview}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <h3 className="text-xs uppercase tracking-wider text-[#B59A72] font-semibold">
                  Lifestyle
                </h3>
                <p className="text-xs text-[#74796F] mt-1">{community.lifestyle}</p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider text-[#B59A72] font-semibold">
                  Connectivity
                </h3>
                <p className="text-xs text-[#74796F] mt-1">{community.connectivity}</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-[#EAE5DC]/60 border border-[#DCD8CF] space-y-4">
            <h2 className="text-lg font-semibold text-[#242723]">Investment Profile</h2>
            <p className="text-sm text-[#74796F]">{community.investmentHighlight}</p>
            <div className="pt-2">
              <div className="text-xs text-[#74796F]">Illustrative Gross Yield</div>
              <div className="text-2xl font-semibold text-[#242723]">{community.avgYield}</div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {community.amenities.map((a) => (
                <span
                  key={a}
                  className="px-2.5 py-1 rounded bg-white border border-[#DCD8CF] text-[11px]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#242723] mb-6">
            Available Developments in {community.name} ({properties.length})
          </h2>
          {properties.length === 0 ? (
            <p className="text-sm text-[#74796F]">No active public listings in this community.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
