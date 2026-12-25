import React from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { formatPrice } from '../../utils/currency';

export const ComparisonDrawer: React.FC = () => {
  const {
    properties,
    compareIds,
    toggleCompare,
    clearCompare,
    currency,
    getDeveloperById,
    getCommunityById,
  } = usePlatform();
  const [open, setOpen] = React.useState(false);

  if (compareIds.length === 0) return null;

  const selected = properties.filter((p) => compareIds.includes(p.id));

  return (
    <>
      {/* Floating Bar */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 bg-[#242723] text-[#F8F7F3] px-5 py-3 rounded-xl shadow-xl border border-[#B59A72]/40 flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-medium">
          <GitCompare className="w-4 h-4 text-[#B59A72]" />
          <span>{selected.length} / 3 Properties Selected</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-3.5 py-1.5 rounded-lg bg-[#B59A72] text-[#242723] text-xs font-semibold hover:bg-[#EAE5DC] transition-colors cursor-pointer"
        >
          Compare Now
        </button>
        <button
          type="button"
          onClick={clearCompare}
          aria-label="Clear comparison"
          className="text-white/60 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Comparison Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[#242723]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#EAE5DC]">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
                  Side-by-Side
                </span>
                <h3 className="text-xl font-semibold text-[#242723]">Property Comparison</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg border border-[#DCD8CF] hover:border-[#242723] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#EAE5DC]">
                    <th className="py-3 pr-4 text-xs uppercase tracking-wider text-[#74796F] w-36">
                      Attribute
                    </th>
                    {selected.map((p) => (
                      <th key={p.id} className="py-3 px-3 min-w-[200px]">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/properties/${p.slug}`}
                            onClick={() => setOpen(false)}
                            className="font-semibold text-[#242723] hover:text-[#B59A72]"
                          >
                            {p.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCompare(p.id)}
                            className="text-[#74796F] hover:text-[#242723] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DC]">
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Starting Price</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3 font-semibold text-[#242723]">
                        {formatPrice(p.startingPrice, p.currency, currency)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Developer</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        {getDeveloperById(p.developerId)?.name ?? '—'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Location</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        {getCommunityById(p.communityId)?.name ?? p.city}, {p.city}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Property Type</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        {p.category} ({p.listingType})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Bedrooms</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        {p.bedrooms === 0 ? 'Commercial' : `${p.bedrooms} BR`}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#74796F]">Handover</td>
                    {selected.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        {p.handover}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
