import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  Copy,
  Edit3,
  ExternalLink,
  PlusCircle,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { PropertyStatus } from '../../types';

export const AdminPropertiesPage: React.FC = () => {
  const {
    properties,
    developers,
    communities,
    updateProperty,
    deleteProperty,
    addProperty,
    bulkUpdateProperties,
  } = usePlatform();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [devFilter, setDevFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.referenceId.toLowerCase().includes(query.toLowerCase())) {
        return false;
      }
      if (statusFilter && p.status !== statusFilter) return false;
      if (devFilter && p.developerId !== devFilter) return false;
      return true;
    });
  }, [properties, query, statusFilter, devFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleDuplicate = (id: string) => {
    const orig = properties.find((p) => p.id === id);
    if (!orig) return;
    const copyId = `prop-${Date.now()}`;
    addProperty({
      ...orig,
      id: copyId,
      referenceId: `${orig.referenceId}-COPY`,
      name: `${orig.name} (Copy)`,
      slug: `${orig.slug}-copy-${Date.now().toString().slice(-4)}`,
      status: 'Draft',
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#242723]">Property Management</h1>
          <p className="text-xs text-[#74796F] mt-1">
            {properties.length} total properties · Changes sync immediately with the public site.
          </p>
        </div>
        <Link
          to="/admin/properties/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A]"
        >
          <PlusCircle className="w-4 h-4 text-[#B59A72]" />
          <span>Add Property</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-[#74796F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or reference ID..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
        >
          <option value="">All Statuses</option>
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Archived">Archived</option>
        </select>
        <select
          value={devFilter}
          onChange={(e) => setDevFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-[#F8F7F3] border border-[#DCD8CF] text-xs"
        >
          <option value="">All Developers</option>
          {developers.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <div className="p-3 rounded-xl bg-[#242723] text-[#F8F7F3] flex flex-wrap items-center justify-between gap-3 text-xs">
          <span>{selectedIds.length} properties selected</span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                bulkUpdateProperties(selectedIds, { status: 'Published' });
                setSelectedIds([]);
              }}
              className="px-3 py-1.5 rounded bg-[#45544A] hover:bg-[#B59A72] hover:text-[#242723] cursor-pointer"
            >
              Publish
            </button>
            <button
              type="button"
              onClick={() => {
                bulkUpdateProperties(selectedIds, { status: 'Archived' });
                setSelectedIds([]);
              }}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => {
                bulkUpdateProperties(selectedIds, { featured: true });
                setSelectedIds([]);
              }}
              className="px-3 py-1.5 rounded bg-[#B59A72] text-[#242723] cursor-pointer"
            >
              Mark Featured
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#F8F7F3] border-b border-[#DCD8CF] text-[10px] uppercase tracking-wider text-[#74796F]">
            <tr>
              <th className="py-3 px-4 w-8">
                <input
                  type="checkbox"
                  checked={selectedIds.length === filtered.length && filtered.length > 0}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? filtered.map((p) => p.id) : [])
                  }
                />
              </th>
              <th className="py-3 px-4">Property</th>
              <th className="py-3 px-4">Developer</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Starting Price</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE5DC]">
            {filtered.map((p) => {
              const dev = developers.find((d) => d.id === p.developerId);
              const comm = communities.find((c) => c.id === p.communityId);
              return (
                <tr key={p.id} className="hover:bg-[#F8F7F3]/60">
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(p.id)}
                      onChange={() => toggleSelect(p.id)}
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-[#EAE5DC] shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-[#242723]">{p.name}</div>
                        <div className="text-[10px] text-[#74796F]">{p.referenceId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">{dev?.name ?? '—'}</td>
                  <td className="py-3 px-4">
                    {comm?.name ?? p.city}, {p.city}
                  </td>
                  <td className="py-3 px-4">{p.category}</td>
                  <td className="py-3 px-4 font-medium">
                    {p.currency} {p.startingPrice.toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        updateProperty(p.id, { status: e.target.value as PropertyStatus })
                      }
                      className={`px-2 py-1 rounded text-[11px] font-medium border border-[#DCD8CF] cursor-pointer ${
                        p.status === 'Published'
                          ? 'bg-[#E9EEE8] text-[#45544A]'
                          : p.status === 'Draft'
                          ? 'bg-[#EAE5DC] text-[#242723]'
                          : 'bg-white text-[#74796F]'
                      }`}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                      <option value="Upcoming">Upcoming</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateProperty(p.id, { featured: !p.featured })}
                        title="Toggle Featured"
                        className={`p-1.5 rounded border cursor-pointer ${
                          p.featured
                            ? 'bg-[#B59A72]/20 border-[#B59A72] text-[#B59A72]'
                            : 'border-[#DCD8CF] text-[#74796F]'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        to={`/admin/properties/${p.id}/edit`}
                        title="Edit"
                        className="p-1.5 rounded border border-[#DCD8CF] text-[#242723] hover:border-[#B59A72]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(p.id)}
                        title="Duplicate"
                        className="p-1.5 rounded border border-[#DCD8CF] text-[#74796F] hover:text-[#242723] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateProperty(p.id, { status: 'Archived' })}
                        title="Archive"
                        className="p-1.5 rounded border border-[#DCD8CF] text-[#74796F] hover:text-[#242723] cursor-pointer"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProperty(p.id)}
                        title="Delete"
                        className="p-1.5 rounded border border-[#DCD8CF] text-red-700/70 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        to={`/properties/${p.slug}`}
                        title="View Public Page"
                        className="p-1.5 rounded border border-[#DCD8CF] text-[#45544A]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
