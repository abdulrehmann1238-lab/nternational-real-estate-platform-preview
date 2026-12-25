import React, { useState } from 'react';
import { RefreshCw, Search, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { Lead, LeadStatus } from '../../types';

export const AdminLeadsPage: React.FC = () => {
  const { leads, updateLeadStatus, updateLeadNotes } = usePlatform();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const filtered = leads.filter((l) => {
    if (query && !l.name.toLowerCase().includes(query.toLowerCase()) && !l.email.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (statusFilter && l.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#242723]">Lead Management</h1>
        <p className="text-xs text-[#74796F] mt-1">
          Enquiries from property pages, matching quiz, and contact forms appear here automatically.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-[#74796F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Converted">Converted</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F8F7F3] border-b border-[#DCD8CF] text-[10px] uppercase tracking-wider text-[#74796F]">
            <tr>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Source</th>
              <th className="py-3 px-4">Interested Property</th>
              <th className="py-3 px-4">Country</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE5DC]">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-[#F8F7F3]/60">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#242723]">{l.name}</div>
                  <div className="text-[11px] text-[#74796F]">{l.email}</div>
                </td>
                <td className="py-3 px-4">{l.source}</td>
                <td className="py-3 px-4">{l.propertyName || 'General'}</td>
                <td className="py-3 px-4">{l.country}</td>
                <td className="py-3 px-4">{l.createdAt}</td>
                <td className="py-3 px-4">
                  <select
                    value={l.status}
                    onChange={(e) => updateLeadStatus(l.id, e.target.value as LeadStatus)}
                    className="px-2 py-1 rounded border border-[#DCD8CF] bg-[#F8F7F3] text-[11px]"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Converted">Converted</option>
                    <option value="Closed">Closed</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => setActiveLead(l)}
                    className="text-[#B59A72] font-medium hover:underline cursor-pointer"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeLead && (
        <div className="fixed inset-0 z-50 bg-[#242723]/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{activeLead.name}</h3>
              <button
                type="button"
                onClick={() => setActiveLead(null)}
                className="p-1.5 rounded border border-[#DCD8CF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs space-y-1.5 text-[#74796F]">
              <div><strong>Email:</strong> {activeLead.email}</div>
              <div><strong>Phone:</strong> {activeLead.phone}</div>
              <div><strong>Source:</strong> {activeLead.source}</div>
              <div><strong>Message:</strong> {activeLead.message}</div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Internal Notes</label>
              <textarea
                rows={3}
                defaultValue={activeLead.notes || ''}
                onBlur={(e) => updateLeadNotes(activeLead.id, e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminDevelopersPage: React.FC = () => {
  const { developers, getPropertiesByDeveloper } = usePlatform();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#242723]">Developers</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {developers.map((d) => (
          <div key={d.id} className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-2">
            <div className="text-xs font-bold tracking-[0.2em] text-[#B59A72]">{d.logoText}</div>
            <div className="text-base font-semibold text-[#242723]">{d.name}</div>
            <div className="text-xs text-[#74796F]">{d.headquarters} · Est. {d.established}</div>
            <div className="pt-2 text-xs font-medium text-[#45544A]">
              {getPropertiesByDeveloper(d.id, false).length} Associated Properties
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminLocationsPage: React.FC = () => {
  const { communities, getPropertiesByCommunity } = usePlatform();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#242723]">Locations & Communities</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {communities.map((c) => (
          <div key={c.id} className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-[#B59A72] font-semibold">
              {c.city} · {c.country}
            </div>
            <div className="text-base font-semibold text-[#242723]">{c.name}</div>
            <div className="text-xs text-[#74796F]">Avg. Yield: {c.avgYield}</div>
            <div className="pt-1 text-xs font-medium text-[#45544A]">
              {getPropertiesByCommunity(c.id, false).length} Associated Properties
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminAnalyticsPage: React.FC = () => {
  const { properties, leads } = usePlatform();
  const totalViews = properties.reduce((acc, p) => acc + p.views, 0);
  const topProps = [...properties].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#242723]">Analytics</h1>
        <p className="text-xs text-[#74796F] mt-1">
          Illustrative performance metrics calculated from local platform state.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[#DCD8CF]">
          <div className="text-xs text-[#74796F]">Total Property Views</div>
          <div className="text-2xl font-semibold mt-1">{totalViews.toLocaleString()}</div>
        </div>
        <div className="p-5 rounded-xl bg-white border border-[#DCD8CF]">
          <div className="text-xs text-[#74796F]">Total Enquiries</div>
          <div className="text-2xl font-semibold mt-1">{leads.length}</div>
        </div>
        <div className="p-5 rounded-xl bg-white border border-[#DCD8CF]">
          <div className="text-xs text-[#74796F]">Illustrative Conversion Rate</div>
          <div className="text-2xl font-semibold mt-1">
            {((leads.length / Math.max(totalViews, 1)) * 100).toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-white border border-[#DCD8CF] space-y-4">
        <h2 className="text-base font-semibold">Top-Performing Properties</h2>
        <div className="space-y-3">
          {topProps.map((p) => (
            <div key={p.id} className="flex items-center justify-between text-xs py-2 border-b border-[#EAE5DC] last:border-0">
              <span className="font-medium text-[#242723]">{p.name}</span>
              <span className="text-[#74796F]">{p.views.toLocaleString()} views</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const { resetDemoData } = usePlatform();
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#242723]">Settings</h1>
        <p className="text-xs text-[#74796F] mt-1">Manage demo persistence and brand configuration.</p>
      </div>

      <div className="p-6 rounded-xl bg-white border border-[#DCD8CF] space-y-4">
        <h2 className="text-base font-semibold text-[#242723]">Reset Demo Data</h2>
        <p className="text-xs text-[#74796F]">
          Restore all properties, leads, favorites, and settings back to the initial Meridian
          Real Estate dataset.
        </p>
        {resetDone && (
          <div className="p-3 rounded-lg bg-[#E9EEE8] text-[#45544A] text-xs">
            Demo data has been restored.
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            resetDemoData();
            setResetDone(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#B59A72]" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );
};
