import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, FileText, FolderOpen, Sparkles, Upload } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

const STAGES = [
  'Upload Documents',
  'Extract Information',
  'Generate Listing',
  'Review Content',
  'Create Draft',
];

export const AiListingAssistantPage: React.FC = () => {
  const { developers, communities, addProperty } = usePlatform();
  const navigate = useNavigate();

  const [stage, setStage] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [fileName, setFileName] = useState('Emaar_Bayview_Brochure_2027.pdf');

  const [extracted, setExtracted] = useState({
    name: 'Bayview by Address Resorts',
    developerId: developers[0]?.id || 'dev-emaar',
    communityId: communities[1]?.id || 'loc-palm-jumeirah',
    city: 'Dubai',
    country: 'United Arab Emirates',
    startingPrice: 3450000,
    bedrooms: 2,
    handover: 'Q3 2028',
    description:
      'Branded beachfront residences featuring panoramic Arabian Gulf views, private beach access, and bespoke hospitality services.',
    seoTitle: 'Bayview by Address Resorts | Beachfront Residences Dubai',
  });

  const handleExtract = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStage(2);
    }, 900);
  };

  const handleCreateDraft = () => {
    const slug = `${extracted.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()
      .toString()
      .slice(-4)}`;
    addProperty({
      id: `prop-ai-${Date.now()}`,
      referenceId: `MRD-AI-${Math.floor(100 + Math.random() * 900)}`,
      name: extracted.name,
      slug,
      developerId: extracted.developerId,
      country: extracted.country,
      city: extracted.city,
      communityId: extracted.communityId,
      category: 'Apartment',
      listingType: 'Off-Plan',
      startingPrice: Number(extracted.startingPrice),
      currency: 'AED',
      bedrooms: Number(extracted.bedrooms),
      bathrooms: 2,
      areaSqFt: 1420,
      handover: extracted.handover,
      completionYear: 2028,
      completionStatus: 'Off-Plan',
      furnishing: 'Furnished',
      parking: 1,
      availability: 'Available',
      status: 'Draft',
      featured: false,
      newLaunch: true,
      shortDescription: extracted.description,
      description: extracted.description,
      highlights: ['AI-extracted from brochure', 'Private beach access', 'Branded residence'],
      amenities: ['Private Beach', 'Swimming Pool', 'Concierge', 'Gym'],
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      ],
      floorPlans: [],
      units: [],
      paymentPlan: {
        name: '20/60/20 Developer Plan',
        bookingPct: 20,
        constructionPct: 60,
        handoverPct: 20,
        milestones: [],
      },
      coordinates: { lat: 25.1, lng: 55.14, label: 'Illustrative Pin: Dubai Coastline' },
      seo: {
        title: extracted.seoTitle,
        metaDescription: extracted.description,
        focusKeyword: extracted.name,
      },
      updatedAt: new Date().toISOString().slice(0, 10),
      views: 0,
    });
    setStage(4);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Simulated AI Workflow (Demo)</span>
        </div>
        <h1 className="text-2xl font-semibold text-[#242723] mt-1">
          Turn property documents into publish-ready listings.
        </h1>
        <p className="text-xs text-[#74796F] mt-1">
          Demonstrates Google Drive → AI extraction → Listing generation → Draft approval.
        </p>
      </div>

      {/* 5-Stage Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {STAGES.map((label, idx) => (
          <div
            key={label}
            className={`p-3 rounded-xl border text-xs font-medium text-center ${
              idx === stage
                ? 'bg-[#242723] text-[#F8F7F3] border-[#242723]'
                : idx < stage
                ? 'bg-[#E9EEE8] text-[#45544A] border-[#45544A]/30'
                : 'bg-white text-[#74796F] border-[#DCD8CF]'
            }`}
          >
            <div className="text-[10px] opacity-70 mb-0.5">Stage {idx + 1}</div>
            {label}
          </div>
        ))}
      </div>

      <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-2xl p-6 sm:p-8">
        {stage === 0 && (
          <div className="space-y-5">
            <div className="p-8 rounded-xl border-2 border-dashed border-[#DCD8CF] bg-[#F8F7F3] text-center space-y-3">
              <Upload className="w-8 h-8 text-[#B59A72] mx-auto" />
              <div className="text-sm font-medium text-[#242723]">
                Select a Developer Brochure or Pricing Sheet
              </div>
              <input
                type="file"
                onChange={(e) => {
                  if (e.target.files?.[0]) setFileName(e.target.files[0].name);
                }}
                className="text-xs mx-auto block"
              />
              <div className="text-xs text-[#74796F]">Selected: {fileName}</div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStage(1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCD8CF] text-xs font-medium hover:border-[#B59A72] cursor-pointer"
              >
                <FolderOpen className="w-4 h-4 text-[#B59A72]" />
                <span>Connect Google Drive (Simulated)</span>
              </button>
              <button
                type="button"
                onClick={() => setStage(1)}
                className="px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] cursor-pointer"
              >
                Proceed to Extraction →
              </button>
            </div>
          </div>
        )}

        {stage === 1 && (
          <div className="py-8 text-center space-y-4">
            <FileText className="w-10 h-10 text-[#B59A72] mx-auto" />
            <h3 className="text-lg font-semibold text-[#242723]">Ready to Extract: {fileName}</h3>
            <p className="text-xs text-[#74796F] max-w-md mx-auto">
              Simulated AI parser will extract project name, developer, pricing, handover, and
              amenities.
            </p>
            <button
              type="button"
              disabled={processing}
              onClick={handleExtract}
              className="px-6 py-3 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] cursor-pointer"
            >
              {processing ? 'Extracting Structured Fields...' : 'Extract Information'}
            </button>
          </div>
        )}

        {stage === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#242723]">
                Extracted & AI-Generated Content
              </h3>
              <span className="px-2.5 py-1 rounded bg-[#E9EEE8] text-[#45544A] text-[11px] font-medium">
                96% Confidence (Simulated)
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Project Name</label>
                <input
                  type="text"
                  value={extracted.name}
                  onChange={(e) => setExtracted({ ...extracted, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Starting Price (AED)</label>
                <input
                  type="number"
                  value={extracted.startingPrice}
                  onChange={(e) =>
                    setExtracted({ ...extracted, startingPrice: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">AI-Generated Description</label>
              <textarea
                rows={3}
                value={extracted.description}
                onChange={(e) => setExtracted({ ...extracted, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-sm"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStage(3)}
                className="px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium cursor-pointer"
              >
                Review Draft →
              </button>
            </div>
          </div>
        )}

        {stage === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#242723]">Review & Confirm Draft</h3>
            <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#DCD8CF] text-xs space-y-1.5">
              <div>
                <strong>Project:</strong> {extracted.name}
              </div>
              <div>
                <strong>Starting Price:</strong> AED {extracted.startingPrice.toLocaleString()}
              </div>
              <div>
                <strong>Handover:</strong> {extracted.handover}
              </div>
              <div>
                <strong>SEO Title:</strong> {extracted.seoTitle}
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setStage(2)}
                className="px-4 py-2 rounded-lg border border-[#DCD8CF] text-xs cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleCreateDraft}
                className="px-6 py-2.5 rounded-lg bg-[#45544A] text-white text-xs font-semibold cursor-pointer"
              >
                Create Draft in Property Manager
              </button>
            </div>
          </div>
        )}

        {stage === 4 && (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-[#45544A] mx-auto" />
            <h3 className="text-xl font-semibold text-[#242723]">
              Property draft successfully created.
            </h3>
            <p className="text-xs text-[#74796F]">
              “{extracted.name}” has been added to the shared property dataset with Draft status.
            </p>
            <button
              type="button"
              onClick={() => navigate('/admin/properties')}
              className="px-6 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium cursor-pointer"
            >
              Review in Property Manager
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
