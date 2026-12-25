import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Calendar, GitCompare, Heart, MapPin } from 'lucide-react';
import type { Property } from '../../types';
import { usePlatform } from '../../context/PlatformContext';
import { formatPrice } from '../../utils/currency';
import { t } from '../../utils/i18n';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, layout = 'grid' }) => {
  const {
    currency,
    language,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    getDeveloperById,
    getCommunityById,
  } = usePlatform();

  const developer = getDeveloperById(property.developerId);
  const community = getCommunityById(property.communityId);
  const isFav = favorites.includes(property.id);
  const isCompared = compareIds.includes(property.id);
  const priceText = formatPrice(property.startingPrice, property.currency, currency);

  if (layout === 'list') {
    return (
      <div className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] transition-all duration-300 flex flex-col md:flex-row">
        <Link
          to={`/properties/${property.slug}`}
          className="relative md:w-80 h-60 md:h-auto shrink-0 overflow-hidden bg-[#EAE5DC]"
        >
          <img
            src={property.images[0]}
            alt={property.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3 flex gap-1.5">
            {property.newLaunch && (
              <span className="bg-[#242723]/90 text-[#F8F7F3] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md">
                New Launch
              </span>
            )}
            <span className="bg-[#F8F7F3]/95 text-[#242723] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md border border-[#DCD8CF]">
              {property.listingType}
            </span>
          </div>
        </Link>

        <div className="flex-1 p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                  {developer?.name ?? 'Meridian Partner'} · {property.category}
                </div>
                <Link to={`/properties/${property.slug}`}>
                  <h3 className="text-xl font-semibold text-[#242723] mt-1 group-hover:text-[#B59A72] transition-colors">
                    {property.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-1.5 text-xs text-[#74796F] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B59A72]" />
                  <span>
                    {community?.name ?? property.neighborhood}, {property.city}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(property.id)}
                  title="Compare property"
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isCompared
                      ? 'bg-[#45544A] text-white border-[#45544A]'
                      : 'border-[#DCD8CF] text-[#74796F] hover:border-[#B59A72]'
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(property.id)}
                  title="Save to favorites"
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isFav
                      ? 'bg-[#B59A72]/15 text-[#B59A72] border-[#B59A72]'
                      : 'border-[#DCD8CF] text-[#74796F] hover:border-[#B59A72]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <p className="text-sm text-[#74796F] mt-3 line-clamp-2">{property.shortDescription}</p>
          </div>

          <div className="pt-4 border-t border-[#EAE5DC] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 text-xs text-[#74796F]">
              <span className="flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-[#B59A72]" />
                {property.bedrooms === 0 ? 'Commercial' : `${property.bedrooms} Beds`}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#B59A72]" />
                {property.handover}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-wider text-[#74796F]">
                  {t(language, 'startingFrom')}
                </div>
                <div className="text-base font-semibold text-[#242723]">{priceText}</div>
              </div>
              <Link
                to={`/properties/${property.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] transition-colors"
              >
                <span>{t(language, 'viewDetails')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
        <Link to={`/properties/${property.slug}`} className="block w-full h-full">
          <img
            src={property.images[0]}
            alt={property.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {property.featured && (
            <span className="bg-[#B59A72] text-[#FFFFFF] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md font-medium">
              Featured
            </span>
          )}
          {property.newLaunch && (
            <span className="bg-[#242723]/90 text-[#F8F7F3] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-md">
              New Launch
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            aria-label="Compare property"
            className={`p-2 rounded-lg backdrop-blur-sm border transition-colors cursor-pointer ${
              isCompared
                ? 'bg-[#45544A] text-white border-[#45544A]'
                : 'bg-white/90 text-[#242723] border-[#DCD8CF] hover:border-[#B59A72]'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label="Favorite property"
            className={`p-2 rounded-lg backdrop-blur-sm border transition-colors cursor-pointer ${
              isFav
                ? 'bg-[#B59A72] text-white border-[#B59A72]'
                : 'bg-white/90 text-[#242723] border-[#DCD8CF] hover:border-[#B59A72]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#74796F]">
            <span className="text-[#B59A72] font-semibold">{developer?.name ?? 'Partner'}</span>
            <span>{property.category}</span>
          </div>

          <Link to={`/properties/${property.slug}`}>
            <h3 className="text-lg font-semibold text-[#242723] mt-1.5 group-hover:text-[#B59A72] transition-colors line-clamp-1">
              {property.name}
            </h3>
          </Link>

          <div className="flex items-center gap-1.5 text-xs text-[#74796F] mt-1">
            <MapPin className="w-3.5 h-3.5 text-[#B59A72] shrink-0" />
            <span className="truncate">
              {community?.name ?? property.neighborhood}, {property.city}
            </span>
          </div>
        </div>

        <div className="pt-3.5 border-t border-[#EAE5DC] flex items-end justify-between gap-2">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#74796F]">
              {t(language, 'startingFrom')}
            </div>
            <div className="text-base font-semibold text-[#242723]">{priceText}</div>
          </div>
          <div className="text-right text-[11px] text-[#74796F]">
            <div>
              {property.bedrooms === 0
                ? `${property.areaSqFt.toLocaleString()} sq.ft`
                : `${property.bedrooms}${property.maxBedrooms ? `–${property.maxBedrooms}` : ''} Beds`}
            </div>
            <div>{property.handover}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
