import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Upload } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { CurrencyCode, FurnishingStatus, ListingType, Property, PropertyCategory, PropertyStatus } from '../../types';

const WIZARD_STEPS = [
  'Basic Info',
  'Developer & Location',
  'Specifications',
  'Pricing & Payment',
  'Completion',
  'Media & Docs',
  'Amenities',
  'SEO Settings',
  'Preview & Publish',
];

const AMENITY_OPTIONS = [
  'Swimming Pool',
  'Gym',
  'Parking',
  'Landscaped Gardens',
  'Concierge',
  'Security',
  "Children's Area",
  'Balcony',
  'Sea View',
  'Smart Home',
  'Private Beach',
  'Retail',
];

export const PropertyWizardPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { properties, developers, communities, addProperty, updateProperty } = usePlatform();

  const existing = id ? properties.find((p) => p.id === id) : undefined;
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  const [name, setName] = useState(existing?.name || '');
  const [slug, setSlug] = useState(existing?.slug || '');
  const [referenceId, setReferenceId] = useState(
    existing?.referenceId || `MRD-DXB-${Math.floor(100 + Math.random() * 900)}`
  );
  const [listingType, setListingType] = useState<ListingType>(existing?.listingType || 'Off-Plan');
  const [shortDescription, setShortDescription] = useState(existing?.shortDescription || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [featured, setFeatured] = useState(existing?.featured || false);

  const [developerId, setDeveloperId] = useState(existing?.developerId || developers[0]?.id || '');
  const [country, setCountry] = useState(existing?.country || 'United Arab Emirates');
  const [city, setCity] = useState(existing?.city || 'Dubai');
  const [communityId, setCommunityId] = useState(existing?.communityId || communities[0]?.id || '');
  const [address, setAddress] = useState(existing?.address || '');

  const [category, setCategory] = useState<PropertyCategory>(existing?.category || 'Apartment');
  const [bedrooms, setBedrooms] = useState(existing?.bedrooms ?? 2);
  const [bathrooms, setBathrooms] = useState(existing?.bathrooms ?? 2);
  const [areaSqFt, setAreaSqFt] = useState(existing?.areaSqFt ?? 1450);
  const [furnishing, setFurnishing] = useState<FurnishingStatus>(
    existing?.furnishing || 'Semi-Furnished'
  );
  const [parking, setParking] = useState(existing?.parking ?? 1);

  const [startingPrice, setStartingPrice] = useState(existing?.startingPrice ?? 2400000);
  const [currency, setCurrency] = useState<CurrencyCode>(existing?.currency || 'AED');
  const [bookingPct, setBookingPct] = useState(existing?.paymentPlan.bookingPct ?? 20);
  const [constructionPct, setConstructionPct] = useState(
    existing?.paymentPlan.constructionPct ?? 50
  );
  const [handoverPct, setHandoverPct] = useState(existing?.paymentPlan.handoverPct ?? 30);

  const [completionStatus, setCompletionStatus] = useState<'Off-Plan' | 'Under Construction' | 'Ready'>(
    existing?.completionStatus || 'Off-Plan'
  );
  const [handover, setHandover] = useState(existing?.handover || 'Q4 2027');
  const [completionYear, setCompletionYear] = useState(existing?.completionYear ?? 2027);

  const [images, setImages] = useState<string[]>(
    existing?.images || [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    ]
  );
  const [amenities, setAmenities] = useState<string[]>(
    existing?.amenities || ['Swimming Pool', 'Gym', 'Concierge', 'Parking']
  );

  const [seoTitle, setSeoTitle] = useState(existing?.seo.title || '');
  const [metaDescription, setMetaDescription] = useState(existing?.seo.metaDescription || '');
  const [focusKeyword, setFocusKeyword] = useState(existing?.seo.focusKeyword || '');

  const availableCities = Array.from(
    new Set(communities.filter((c) => c.country === country).map((c) => c.city))
  );
  const availableCommunities = communities.filter((c) => c.city === city);

  const paymentTotal = Number(bookingPct) + Number(constructionPct) + Number(handoverPct);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const toggleAmenity = (am: string) => {
    setAmenities((prev) => (prev.includes(am) ? prev.filter((x) => x !== am) : [...prev, am]));
  };

  const handleSave = (targetStatus: PropertyStatus) => {
    if (!name.trim()) {
      setError('Property name is required.');
      setStep(0);
      return;
    }
    if (paymentTotal !== 100) {
      setError('Payment plan percentages must total 100%.');
      setStep(3);
      return;
    }

    const finalSlug =
      slug.trim() ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload: Property = {
      id: existing?.id || `prop-${Date.now()}`,
      referenceId,
      name: name.trim(),
      slug: finalSlug,
      developerId,
      country,
      city,
      communityId,
      address: address || `${city}, ${country}`,
      category,
      listingType,
      startingPrice: Number(startingPrice),
      currency,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      areaSqFt: Number(areaSqFt),
      handover,
      completionYear: Number(completionYear),
      completionStatus,
      furnishing,
      parking: Number(parking),
      availability: 'Available',
      status: targetStatus,
      featured,
      newLaunch: targetStatus === 'Published',
      shortDescription: shortDescription || `${category} residence in ${city}.`,
      description:
        description ||
        `${name} offers refined architectural living in ${city}, ${country} with curated amenities and flexible payment terms.`,
      highlights: existing?.highlights || [
        'Prime master-planned location',
        'Flexible developer payment plan',
        'High-specification architectural finishes',
      ],
      amenities,
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80'],
      floorPlans: existing?.floorPlans || [
        {
          id: `fp-${Date.now()}`,
          title: 'Standard Residence Plan',
          bedrooms: `${bedrooms} Bedrooms`,
          areaSqFt: Number(areaSqFt),
          priceAED: Number(startingPrice),
          image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        },
      ],
      units: existing?.units || [
        {
          id: `u-${Date.now()}`,
          unitType: `${bedrooms} Bedroom ${category}`,
          bedrooms: Number(bedrooms),
          sizeSqFt: Number(areaSqFt),
          startingPriceAED: Number(startingPrice),
          availability: 'Available',
        },
      ],
      paymentPlan: {
        name: `${bookingPct}/${constructionPct}/${handoverPct} Payment Plan`,
        bookingPct: Number(bookingPct),
        constructionPct: Number(constructionPct),
        handoverPct: Number(handoverPct),
        milestones: [
          { label: 'On Booking', percentage: Number(bookingPct), timing: 'Immediate' },
          { label: 'During Construction', percentage: Number(constructionPct), timing: 'Staged' },
          { label: 'On Handover', percentage: Number(handoverPct), timing: handover },
        ],
      },
      coordinates: existing?.coordinates || {
        lat: 25.2,
        lng: 55.27,
        label: `Illustrative Pin: ${city}`,
      },
      seo: {
        title: seoTitle || `${name} | Meridian Real Estate`,
        metaDescription: metaDescription || shortDescription || `Explore ${name} in ${city}.`,
        focusKeyword: focusKeyword || name,
      },
      updatedAt: new Date().toISOString().slice(0, 10),
      views: existing?.views ?? 1,
    };

    if (existing) {
      updateProperty(existing.id, payload);
    } else {
      addProperty(payload);
    }
    navigate('/admin/properties');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#242723]">
            {existing ? `Edit Property: ${existing.name}` : 'Add New Property'}
          </h1>
          <p className="text-xs text-[#74796F] mt-1">
            Step {step + 1} of {WIZARD_STEPS.length}: {WIZARD_STEPS[step]}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleSave('Draft')}
          className="px-4 py-2 rounded-lg border border-[#DCD8CF] bg-white text-xs font-medium hover:border-[#B59A72] cursor-pointer"
        >
          Save Draft
        </button>
      </div>

      {/* Stepper */}
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {WIZARD_STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap cursor-pointer ${
              idx === step
                ? 'bg-[#242723] text-[#F8F7F3]'
                : idx < step
                ? 'bg-[#E9EEE8] text-[#45544A]'
                : 'bg-white border border-[#DCD8CF] text-[#74796F]'
            }`}
          >
            {idx + 1}. {label}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Form Card */}
      <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl p-6 sm:p-8 space-y-5">
        {step === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Property Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Marina Vista Residences"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Reference ID</label>
                <input
                  type="text"
                  value={referenceId}
                  onChange={(e) => setReferenceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">URL Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Listing Category</label>
                <select
                  value={listingType}
                  onChange={(e) => setListingType(e.target.value as ListingType)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                >
                  <option value="Off-Plan">Off-Plan</option>
                  <option value="Resale">Resale</option>
                  <option value="Rental">Rental</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Short Description</label>
              <input
                type="text"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Full Description</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#242723]"
              />
              <span>Feature this property on the Homepage</span>
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Developer</label>
              <select
                value={developerId}
                onChange={(e) => setDeveloperId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                {developers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Country</label>
              <select
                value={country}
                onChange={(e) => {
                  const nextCountry = e.target.value;
                  setCountry(nextCountry);
                  const firstCity = communities.find((c) => c.country === nextCountry)?.city || '';
                  setCity(firstCity);
                  const firstComm = communities.find((c) => c.city === firstCity)?.id || '';
                  setCommunityId(firstComm);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                {Array.from(new Set(communities.map((c) => c.country))).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">City</label>
              <select
                value={city}
                onChange={(e) => {
                  const nextCity = e.target.value;
                  setCity(nextCity);
                  const firstComm = communities.find((c) => c.city === nextCity)?.id || '';
                  setCommunityId(firstComm);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Community</label>
              <select
                value={communityId}
                onChange={(e) => setCommunityId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                {availableCommunities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1">Address / Plot</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street or masterplan district"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Property Type</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Duplex">Duplex</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Bedrooms</label>
              <input
                type="number"
                min={0}
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Bathrooms</label>
              <input
                type="number"
                min={1}
                value={bathrooms}
                onChange={(e) => setBathrooms(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Built-up Area (sq.ft)</label>
              <input
                type="number"
                min={100}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Furnishing</label>
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value as FurnishingStatus)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                <option value="Unfurnished">Unfurnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Furnished">Furnished</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Parking Spaces</label>
              <input
                type="number"
                min={0}
                value={parking}
                onChange={(e) => setParking(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Starting Price</label>
                <input
                  type="number"
                  min={0}
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stored Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                >
                  <option value="AED">AED</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="SAR">SAR</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium mb-1">Booking %</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={bookingPct}
                  onChange={(e) => setBookingPct(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Construction %</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={constructionPct}
                  onChange={(e) => setConstructionPct(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Handover %</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={handoverPct}
                  onChange={(e) => setHandoverPct(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
            </div>
            <div
              className={`text-xs font-medium ${
                paymentTotal === 100 ? 'text-[#45544A]' : 'text-red-700'
              }`}
            >
              Total Payment Plan: {paymentTotal}% {paymentTotal !== 100 && '(Must equal 100%)'}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">Construction Status</label>
              <select
                value={completionStatus}
                onChange={(e) => setCompletionStatus(e.target.value as typeof completionStatus)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              >
                <option value="Off-Plan">Off-Plan</option>
                <option value="Under Construction">Under Construction</option>
                <option value="Ready">Ready</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Handover Quarter</label>
              <input
                type="text"
                value={handover}
                onChange={(e) => setHandover(e.target.value)}
                placeholder="e.g. Q4 2027"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Completion Year</label>
              <input
                type="number"
                value={completionYear}
                onChange={(e) => setCompletionYear(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-[#DCD8CF] bg-[#F8F7F3] cursor-pointer hover:border-[#B59A72]">
              <Upload className="w-6 h-6 text-[#B59A72] mb-2" />
              <span className="text-xs font-medium text-[#242723]">
                Upload Property Images (Local Preview)
              </span>
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative rounded-lg overflow-hidden border border-[#DCD8CF] h-24">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 bg-[#242723]/80 text-white text-[10px] px-1.5 py-0.5 rounded cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-3">
            <div className="text-xs font-medium text-[#74796F]">Select Amenities & Features</div>
            <div className="flex flex-wrap gap-2">
              {AMENITY_OPTIONS.map((am) => {
                const active = amenities.includes(am);
                return (
                  <button
                    key={am}
                    type="button"
                    onClick={() => toggleAmenity(am)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                      active
                        ? 'bg-[#242723] text-[#F8F7F3] border-[#242723]'
                        : 'bg-[#F8F7F3] text-[#242723] border-[#DCD8CF]'
                    }`}
                  >
                    {am}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">SEO Title</span>
                <span className="text-[#74796F]">{seoTitle.length} / 60</span>
              </div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={`${name || 'Property'} | Meridian Real Estate`}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">Meta Description</span>
                <span className="text-[#74796F]">{metaDescription.length} / 160</span>
              </div>
              <textarea
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Focus Keyword</label>
              <input
                type="text"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#242723]">Review & Publish</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF] text-xs">
              <div>
                <span className="text-[#74796F]">Name:</span>{' '}
                <strong className="text-[#242723]">{name || 'Untitled'}</strong>
              </div>
              <div>
                <span className="text-[#74796F]">Price:</span>{' '}
                <strong>
                  {currency} {startingPrice.toLocaleString()}
                </strong>
              </div>
              <div>
                <span className="text-[#74796F]">Location:</span>{' '}
                <strong>
                  {city}, {country}
                </strong>
              </div>
              <div>
                <span className="text-[#74796F]">Type:</span>{' '}
                <strong>
                  {category} ({listingType})
                </strong>
              </div>
              <div>
                <span className="text-[#74796F]">Payment Plan:</span>{' '}
                <strong>
                  {bookingPct}/{constructionPct}/{handoverPct}
                </strong>
              </div>
              <div>
                <span className="text-[#74796F]">Handover:</span> <strong>{handover}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="pt-5 border-t border-[#EAE5DC] flex items-center justify-between">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => {
              setError('');
              setStep((s) => s - 1);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCD8CF] text-xs font-medium disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {step < WIZARD_STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                setError('');
                setStep((s) => s + 1);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] cursor-pointer"
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSave('Published')}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#45544A] text-[#F8F7F3] text-xs font-semibold hover:bg-[#242723] cursor-pointer"
            >
              <Check className="w-4 h-4 text-[#B59A72]" />
              <span>Publish Property</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
