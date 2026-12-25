import React, { useState } from 'react';
import { CheckCircle2, Download, Upload } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const ImportExportPage: React.FC = () => {
  const { properties, addProperty } = usePlatform();
  const [imported, setImported] = useState(false);

  const handleExportCsv = () => {
    const headers = ['ReferenceID', 'Name', 'City', 'Country', 'Category', 'Price', 'Currency', 'Status'];
    const rows = properties.map((p) => [
      p.referenceId,
      `"${p.name}"`,
      p.city,
      p.country,
      p.category,
      p.startingPrice,
      p.currency,
      p.status,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meridian-properties-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSimulateImport = () => {
    addProperty({
      ...properties[0],
      id: `prop-imp-${Date.now()}`,
      referenceId: `MRD-IMP-${Math.floor(100 + Math.random() * 900)}`,
      name: 'Creekside Residences (Imported)',
      slug: `creekside-residences-imported-${Date.now().toString().slice(-4)}`,
      status: 'Published',
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    setImported(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#242723]">Bulk Import & Export</h1>
        <p className="text-xs text-[#74796F] mt-1">
          Export the live property dataset to CSV or simulate bulk CSV/XLSX imports.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-4">
          <Upload className="w-6 h-6 text-[#B59A72]" />
          <h2 className="text-lg font-semibold text-[#242723]">Bulk Import (Simulation)</h2>
          <p className="text-xs text-[#74796F]">
            Upload a CSV, XLSX, or XML feed to preview, validate, and append listings to the shared
            dataset.
          </p>
          {imported ? (
            <div className="p-3 rounded-lg bg-[#E9EEE8] text-[#45544A] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sample record imported and published to the public catalog.</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSimulateImport}
              className="px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A] cursor-pointer"
            >
              Simulate CSV Import (+1 Property)
            </button>
          )}
        </div>

        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#DCD8CF] space-y-4">
          <Download className="w-6 h-6 text-[#B59A72]" />
          <h2 className="text-lg font-semibold text-[#242723]">Export Current Dataset</h2>
          <p className="text-xs text-[#74796F]">
            Download all {properties.length} properties currently in state as a structured CSV file.
          </p>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-5 py-2.5 rounded-lg bg-[#45544A] text-white text-xs font-medium hover:bg-[#242723] cursor-pointer"
          >
            Download CSV Export
          </button>
        </div>
      </div>
    </div>
  );
};
