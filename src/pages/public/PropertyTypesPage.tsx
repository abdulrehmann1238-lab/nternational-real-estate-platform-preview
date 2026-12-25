import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePlatform } from '../../context/PlatformContext';
import { PropertyCard } from '../../components/property/PropertyCard';
import type { PropertyCategory } from '../../types';

const TYPE_MAP: Record<string, { category: PropertyCategory; title: string; desc: string }> = {
  apartments: {
    category: 'Apartment',
    title: 'Luxury Apartments',
    desc: 'Waterfront towers, branded residences, and high-yield urban apartments.',
  },
  villas: {
    category: 'Villa',
    title: 'Private Villas',
    desc: 'Standalone architectural villas in gated lagoon and golf-course communities.',
  },
  townhouses: {
    category: 'Townhouse',
    title: 'Townhouses',
    desc: 'Family-oriented multi-level residences surrounded by landscaped parks.',
  },
  penthouses: {
    category: 'Penthouse',
    title: 'Penthouses',
    desc: 'Skyline and beachfront trophy penthouses with private terraces.',
  },
  duplexes: {
    category: 'Duplex',
    title: 'Duplex Residences',
    desc: 'Double-height architectural lofts and waterfront duplexes.',
  },
  commercial: {
    category: 'Commercial',
    title: 'Commercial Properties',
    desc: 'Grade-A office floorplates and flagship canal-front retail.',
  },
};

export const PropertyTypesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { publicProperties } = usePlatform();

  if (!slug) {
    return (
      <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
        <h1 className="text-3xl font-semibold text-[#242723]">Property Types</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {Object.entries(TYPE_MAP).map(([key, info]) => {
            const count = publicProperties.filter((p) => p.category === info.category).length;
            return (
              <Link
                key={key}
                to={`/property-types/${key}`}
                className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] hover:border-[#B59A72] transition-colors"
              >
                <h3 className="text-xl font-semibold text-[#242723]">{info.title}</h3>
                <p className="text-xs text-[#74796F] mt-1.5">{info.desc}</p>
                <div className="mt-4 text-xs font-semibold text-[#B59A72]">
                  {count} Properties →
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const info = TYPE_MAP[slug];
  if (!info) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold">Category Not Found</h1>
        <Link to="/property-types" className="text-sm text-[#B59A72] underline mt-2 inline-block">
          All Property Types
        </Link>
      </div>
    );
  }

  const matching = publicProperties.filter((p) => p.category === info.category);

  return (
    <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
      <div className="pb-8 border-b border-[#DCD8CF]">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
          Category Collection
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">{info.title}</h1>
        <p className="text-sm text-[#74796F] mt-2 max-w-xl">{info.desc}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {matching.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  );
};
