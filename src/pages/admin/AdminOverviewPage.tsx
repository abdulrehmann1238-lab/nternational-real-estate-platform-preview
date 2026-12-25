import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  FileSpreadsheet,
  Home,
  PlusCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const AdminOverviewPage: React.FC = () => {
  const { properties, publicProperties, developers, leads } = usePlatform();

  const draftCount = properties.filter((p) => p.status === 'Draft').length;
  const featuredCount = properties.filter((p) => p.featured).length;
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

  const stats = [
    { label: 'Total Properties', value: properties.length, icon: Home },
    { label: 'Active Public Listings', value: publicProperties.length, icon: Home },
    { label: 'Draft Listings', value: draftCount, icon: FileSpreadsheet },
    { label: 'Total Developers', value: developers.length, icon: Building2 },
    { label: 'New Enquiries', value: newLeadsCount, icon: Users },
    { label: 'Featured Properties', value: featuredCount, icon: Sparkles },
  ];

  // Category distribution
  const categories = ['Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Duplex', 'Commercial'];
  const catCounts = categories.map((c) => ({
    name: c,
    count: properties.filter((p) => p.category === c).length,
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#242723]">Dashboard Overview</h1>
          <p className="text-xs text-[#74796F] mt-1">
            Live state synchronized with the public Meridian Real Estate website.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/properties/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A]"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#B59A72]" />
            <span>Add Property</span>
          </Link>
          <Link
            to="/admin/ai-listing"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-xs font-medium hover:border-[#B59A72]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B59A72]" />
            <span>Create AI Listing</span>
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF]">
            <s.icon className="w-4 h-4 text-[#B59A72] mb-2" />
            <div className="text-2xl font-semibold text-[#242723]">{s.value}</div>
            <div className="text-[11px] text-[#74796F] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-4">
          <h2 className="text-base font-semibold text-[#242723]">
            Property Distribution by Category
          </h2>
          <div className="space-y-3">
            {catCounts.map((c) => {
              const pct = Math.round((c.count / Math.max(properties.length, 1)) * 100);
              return (
                <div key={c.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#242723]">{c.name}</span>
                    <span className="text-[#74796F]">
                      {c.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-[#EAE5DC] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-[#45544A] rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#242723]">Recent Leads</h2>
            <Link to="/admin/leads" className="text-xs text-[#B59A72] hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {leads.slice(0, 5).map((l) => (
              <div
                key={l.id}
                className="p-3 rounded-lg bg-[#F8F7F3] border border-[#EAE5DC] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#242723] truncate">{l.name}</div>
                  <div className="text-[11px] text-[#74796F] truncate">
                    {l.propertyName || l.source}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#E9EEE8] text-[#45544A] shrink-0">
                  {l.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
