import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { formatPrice } from '../../utils/currency';
import { PropertyCard } from '../../components/property/PropertyCard';

export const PropertyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    properties,
    publicProperties,
    currency,
    favorites,
    toggleFavorite,
    getDeveloperById,
    getCommunityById,
    addLead,
  } = usePlatform();

  const property = properties.find((p) => p.slug === slug);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFloorPlan, setActiveFloorPlan] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [enquiry, setEnquiry] = useState({ name: '', email: '', phone: '', country: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!property) {
    return (
      <div className="pt-32 pb-24 max-w-xl mx-auto px-5 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#242723]">Property Not Found</h1>
        <p className="text-sm text-[#74796F]">
          This listing may have been archived or moved.
        </p>
        <Link
          to="/properties"
          className="inline-block px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium"
        >
          Browse All Properties
        </Link>
      </div>
    );
  }

  const developer = getDeveloperById(property.developerId);
  const community = getCommunityById(property.communityId);
  const isFav = favorites.includes(property.id);
  const related = publicProperties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.communityId === property.communityId ||
          p.developerId === property.developerId ||
          p.category === property.category)
    )
    .slice(0, 4);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      country: enquiry.country || 'United Arab Emirates',
      propertyId: property.id,
      propertyName: property.name,
      source: 'Property Enquiry',
      message: enquiry.message || `Requesting details for ${property.name}`,
    });
    setSubmitted(true);
  };

  const floorPlanObj = property.floorPlans.find((f) => f.id === activeFloorPlan);

  return (
    <div className="pt-24 pb-24">
      {/* Breadcrumb */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between text-xs text-[#74796F]">
        <div className="flex items-center gap-2">
          <Link to="/properties" className="inline-flex items-center gap-1 hover:text-[#242723]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Properties</span>
          </Link>
          <span>/</span>
          <span>{property.city}</span>
          <span>/</span>
          <span className="text-[#242723] font-medium">{property.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs cursor-pointer ${
              isFav
                ? 'bg-[#B59A72]/15 border-[#B59A72] text-[#B59A72]'
                : 'bg-white border-[#DCD8CF] text-[#242723]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
            <span>{isFav ? 'Saved' : 'Save'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DCD8CF] text-xs text-[#242723] cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* SECTION 1 & 2: HERO & GALLERY */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 rounded-2xl overflow-hidden">
          <div
            onClick={() => setLightboxIndex(0)}
            className="lg:col-span-8 relative h-[340px] sm:h-[480px] bg-[#EAE5DC] cursor-pointer group overflow-hidden"
          >
            <img
              src={property.images[0]}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <button
              type="button"
              className="absolute bottom-4 right-4 px-3.5 py-2 rounded-lg bg-[#242723]/85 text-[#F8F7F3] text-xs font-medium flex items-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Gallery ({property.images.length})</span>
            </button>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
            {(property.images.slice(1, 3).length > 0
              ? property.images.slice(1, 3)
              : [property.images[0], property.images[0]]
            ).map((img, i) => (
              <div
                key={i}
                onClick={() => setLightboxIndex(i + 1)}
                className="h-[160px] lg:h-[234px] bg-[#EAE5DC] cursor-pointer overflow-hidden group"
              >
                <img
                  src={img}
                  alt={`${property.name} ${i + 2}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT + STICKY ENQUIRY */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-12">
          {/* Title & Price Header */}
          <div className="pb-8 border-b border-[#DCD8CF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                <span>{property.listingType}</span>
                <span>·</span>
                <span>{property.category}</span>
                <span>·</span>
                <span>{property.referenceId}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-2">
                {property.name}
              </h1>
              <div className="flex items-center gap-2 text-sm text-[#74796F] mt-2">
                <MapPin className="w-4 h-4 text-[#B59A72]" />
                <span>
                  {community?.name ?? property.neighborhood}, {property.city}, {property.country}
                </span>
              </div>
            </div>

            <div className="sm:text-right">
              <div className="text-[11px] uppercase tracking-wider text-[#74796F]">
                Starting Price
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#242723]">
                {formatPrice(property.startingPrice, property.currency, currency)}
              </div>
            </div>
          </div>

          {/* SECTION 3: KEY SPECS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                icon: BedDouble,
                label: 'Bedrooms',
                val: property.bedrooms === 0 ? 'Commercial' : `${property.bedrooms} BR`,
              },
              { icon: Bath, label: 'Bathrooms', val: `${property.bathrooms}` },
              {
                icon: Maximize2,
                label: 'Built-up Area',
                val: `${property.areaSqFt.toLocaleString()} sq.ft`,
              },
              { icon: Calendar, label: 'Handover', val: property.handover },
            ].map((spec) => (
              <div
                key={spec.label}
                className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF]"
              >
                <spec.icon className="w-4 h-4 text-[#B59A72] mb-2" />
                <div className="text-[11px] uppercase tracking-wider text-[#74796F]">
                  {spec.label}
                </div>
                <div className="text-base font-semibold text-[#242723] mt-0.5">{spec.val}</div>
              </div>
            ))}
          </div>

          {/* SECTION 4 & 5: OVERVIEW & HIGHLIGHTS */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Project Overview</h2>
            <p className="text-sm sm:text-base text-[#74796F] leading-relaxed">
              {property.description}
            </p>
            {property.highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {property.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] text-sm text-[#242723]"
                  >
                    <Check className="w-4 h-4 text-[#B59A72] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 6: AVAILABLE UNITS */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Available Units</h2>
            <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F8F7F3] border-b border-[#DCD8CF] text-[11px] uppercase tracking-wider text-[#74796F]">
                  <tr>
                    <th className="py-3 px-4">Unit Type</th>
                    <th className="py-3 px-4">Bedrooms</th>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Starting Price</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DC]">
                  {property.units.map((u) => (
                    <tr key={u.id} className={selectedUnit === u.id ? 'bg-[#E9EEE8]/40' : ''}>
                      <td className="py-3.5 px-4 font-medium text-[#242723]">{u.unitType}</td>
                      <td className="py-3.5 px-4">{u.bedrooms === 0 ? '—' : u.bedrooms}</td>
                      <td className="py-3.5 px-4">{u.sizeSqFt.toLocaleString()} sq.ft</td>
                      <td className="py-3.5 px-4 font-medium">
                        {formatPrice(u.startingPriceAED, 'AED', currency)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded text-xs bg-[#E9EEE8] text-[#45544A]">
                          {u.availability}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => setSelectedUnit(u.id)}
                          className="text-xs font-medium text-[#B59A72] hover:underline cursor-pointer"
                        >
                          {selectedUnit === u.id ? 'Selected' : 'Select'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 7: FLOOR PLANS */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Floor Plans</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {property.floorPlans.map((fp) => (
                <div
                  key={fp.id}
                  className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden"
                >
                  <img
                    src={fp.image}
                    alt={fp.title}
                    className="w-full h-44 object-cover bg-[#EAE5DC]"
                  />
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-sm text-[#242723]">{fp.title}</div>
                      <div className="text-xs text-[#74796F] mt-0.5">
                        {fp.bedrooms} · {fp.areaSqFt.toLocaleString()} sq.ft
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveFloorPlan(fp.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs font-medium hover:border-[#B59A72] cursor-pointer"
                    >
                      View Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 8: PAYMENT PLAN */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Payment Plan</h2>
            <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-5">
              <div className="text-sm font-medium text-[#242723]">{property.paymentPlan.name}</div>
              {/* Visual Bar */}
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-[#EAE5DC]">
                <div
                  style={{ width: `${property.paymentPlan.bookingPct}%` }}
                  className="bg-[#242723]"
                  title={`Booking: ${property.paymentPlan.bookingPct}%`}
                />
                <div
                  style={{ width: `${property.paymentPlan.constructionPct}%` }}
                  className="bg-[#B59A72]"
                  title={`Construction: ${property.paymentPlan.constructionPct}%`}
                />
                <div
                  style={{ width: `${property.paymentPlan.handoverPct}%` }}
                  className="bg-[#45544A]"
                  title={`Handover: ${property.paymentPlan.handoverPct}%`}
                />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 rounded-lg bg-[#F8F7F3]">
                  <div className="text-lg font-semibold text-[#242723]">
                    {property.paymentPlan.bookingPct}%
                  </div>
                  <div className="text-xs text-[#74796F]">On Booking</div>
                </div>
                <div className="p-3 rounded-lg bg-[#F8F7F3]">
                  <div className="text-lg font-semibold text-[#B59A72]">
                    {property.paymentPlan.constructionPct}%
                  </div>
                  <div className="text-xs text-[#74796F]">During Construction</div>
                </div>
                <div className="p-3 rounded-lg bg-[#F8F7F3]">
                  <div className="text-lg font-semibold text-[#45544A]">
                    {property.paymentPlan.handoverPct}%
                  </div>
                  <div className="text-xs text-[#74796F]">On Handover</div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 9: AMENITIES */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Amenities & Features</h2>
            <div className="flex flex-wrap gap-2.5">
              {property.amenities.map((am) => (
                <span
                  key={am}
                  className="px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-xs font-medium text-[#242723]"
                >
                  {am}
                </span>
              ))}
            </div>
          </div>

          {/* SECTION 10: LOCATION & MAP SIMULATION */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#242723]">Location & Connectivity</h2>
            <div className="p-6 rounded-xl bg-[#EAE5DC]/60 border border-[#DCD8CF] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-[#242723]">
                  <MapPin className="w-4 h-4 text-[#B59A72]" />
                  <span>{property.coordinates.label}</span>
                </div>
                <span className="text-[11px] text-[#74796F]">Illustrative Map Preview</span>
              </div>
              <div className="h-56 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF] relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#B59A72_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#242723] text-[#B59A72] flex items-center justify-center shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="mt-2 px-3 py-1 rounded-md bg-white border border-[#DCD8CF] text-xs font-medium shadow-sm">
                    {property.name} — {property.city}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 11: DEVELOPER PROFILE */}
          {developer && (
            <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                  Master Developer
                </div>
                <div className="text-xl font-semibold text-[#242723] flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#B59A72]" />
                  <span>{developer.name}</span>
                </div>
                <p className="text-xs text-[#74796F] max-w-lg">{developer.shortDescription}</p>
              </div>
              <Link
                to={`/developers/${developer.slug}`}
                className="px-5 py-2.5 rounded-lg border border-[#DCD8CF] text-xs font-medium hover:border-[#B59A72] shrink-0 text-center"
              >
                View Developer Profile
              </Link>
            </div>
          )}
        </div>

        {/* SECTION 13: STICKY ENQUIRY PANEL */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl p-6 space-y-5 shadow-sm">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
                Private Advisory
              </span>
              <h3 className="text-xl font-semibold text-[#242723] mt-1">Request Property Details</h3>
              <p className="text-xs text-[#74796F] mt-1">
                Receive floor plans, availability sheet, and payment schedule.
              </p>
            </div>

            {submitted ? (
              <div className="p-5 rounded-xl bg-[#E9EEE8] text-[#45544A] text-center space-y-2">
                <CheckCircle2 className="w-6 h-6 mx-auto" />
                <div className="text-sm font-semibold">Enquiry Received</div>
                <p className="text-xs">
                  Your request has been logged in our advisory desk (visible in Admin Leads).
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Full Name *"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp *"
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={enquiry.country}
                  onChange={(e) => setEnquiry({ ...enquiry, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                />
                <textarea
                  rows={3}
                  placeholder={`I'm interested in ${property.name}...`}
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#242723] text-[#F8F7F3] text-sm font-medium hover:bg-[#45544A] transition-colors cursor-pointer"
                >
                  Request Property Details
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-[#EAE5DC] flex gap-2">
              <a
                href={`https://wa.me/971500000000?text=${encodeURIComponent(
                  `Hello, I'm interested in learning more about ${property.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-lg bg-[#45544A] text-white text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#242723]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => alert(`Simulated brochure download for ${property.name}.pdf`)}
                className="flex-1 py-2.5 rounded-lg border border-[#DCD8CF] text-xs font-medium flex items-center justify-center gap-1.5 hover:border-[#B59A72] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Brochure</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* SECTION 12: RELATED PROPERTIES */}
      {related.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-20 pt-14 border-t border-[#DCD8CF]">
          <h2 className="text-2xl font-semibold text-[#242723] mb-6">Related Developments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-[#242723]/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2 rounded-lg bg-white/10 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex - 1 + property.images.length) % property.images.length)
            }
            className="p-2 rounded-lg bg-white/10 text-white mr-3 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <img
            src={property.images[lightboxIndex]}
            alt={property.name}
            className="max-h-[82vh] max-w-[85vw] object-contain rounded-lg"
          />
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % property.images.length)}
            className="p-2 rounded-lg bg-white/10 text-white ml-3 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Floor Plan Modal */}
      {floorPlanObj && (
        <div className="fixed inset-0 z-50 bg-[#242723]/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{floorPlanObj.title}</h3>
              <button
                type="button"
                onClick={() => setActiveFloorPlan(null)}
                className="p-2 rounded-lg border border-[#DCD8CF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={floorPlanObj.image}
              alt={floorPlanObj.title}
              className="w-full max-h-[60vh] object-contain rounded-lg bg-[#F8F7F3]"
            />
            <div className="flex items-center justify-between text-sm text-[#74796F]">
              <span>
                {floorPlanObj.bedrooms} · {floorPlanObj.areaSqFt.toLocaleString()} sq.ft
              </span>
              <span className="font-semibold text-[#242723]">
                {formatPrice(floorPlanObj.priceAED, 'AED', currency)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
