import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Search } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { PropertyCard } from '../../components/property/PropertyCard';

export const DevelopersDirectoryPage: React.FC = () => {
  const { developers, getPropertiesByDeveloper } = usePlatform();
  const [query, setQuery] = useState('');

  const filtered = developers.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
      <div className="pb-8 border-b border-[#DCD8CF] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Development Partners
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
            Developer Directory
          </h1>
          <p className="text-sm text-[#74796F] mt-2 max-w-xl">
            Explore master developers behind Dubai, Abu Dhabi, and international landmark communities.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#74796F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search developers..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {filtered.map((dev) => {
          const count = getPropertiesByDeveloper(dev.id, true).length;
          return (
            <Link
              key={dev.id}
              to={`/developers/${dev.slug}`}
              className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] transition-all flex flex-col"
            >
              <div className="h-44 overflow-hidden bg-[#EAE5DC] relative">
                <img
                  src={dev.heroImage}
                  alt={dev.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 bg-[#242723]/90 text-[#F8F7F3] px-3 py-1 rounded text-xs font-bold tracking-[0.18em]">
                  {dev.logoText}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#242723] group-hover:text-[#B59A72] transition-colors">
                    {dev.name}
                  </h3>
                  <p className="text-xs text-[#74796F] mt-1.5 line-clamp-2">
                    {dev.shortDescription}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#EAE5DC] flex items-center justify-between text-xs text-[#74796F]">
                  <span>Est. {dev.established} · {dev.headquarters}</span>
                  <span className="font-semibold text-[#242723]">{count} Projects</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const DeveloperProfilePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { developers, getPropertiesByDeveloper } = usePlatform();
  const developer = developers.find((d) => d.slug === slug);

  if (!developer) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold">Developer Not Found</h1>
        <Link to="/developers" className="text-sm text-[#B59A72] underline mt-2 inline-block">
          Back to Developers
        </Link>
      </div>
    );
  }

  const associatedProperties = getPropertiesByDeveloper(developer.id, true);

  return (
    <div className="pt-20 pb-20">
      <div className="relative h-72 sm:h-80 bg-[#242723] text-[#F8F7F3] flex items-end">
        <img
          src={developer.heroImage}
          alt={developer.name}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 sm:px-8 pb-8">
          <Link
            to="/developers"
            className="inline-flex items-center gap-1.5 text-xs text-[#EAE5DC] hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Developers</span>
          </Link>
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-[#B59A72]" />
            <h1 className="text-3xl sm:text-4xl font-semibold">{developer.name}</h1>
          </div>
          <p className="text-sm text-[#EAE5DC]/90 mt-2 max-w-2xl">
            Established {developer.established} · {developer.headquarters}
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-3">
            <h2 className="text-xl font-semibold text-[#242723]">Developer Overview</h2>
            <p className="text-sm text-[#74796F] leading-relaxed">{developer.overview}</p>
          </div>
          <div className="p-6 rounded-xl bg-[#EAE5DC]/60 border border-[#DCD8CF] space-y-3">
            <h2 className="text-lg font-semibold text-[#242723]">Development Philosophy</h2>
            <p className="text-sm text-[#74796F] leading-relaxed">{developer.philosophy}</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#242723] mb-6">
            Developments by {developer.name} ({associatedProperties.length})
          </h2>
          {associatedProperties.length === 0 ? (
            <p className="text-sm text-[#74796F]">No active public listings for this developer.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {associatedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
