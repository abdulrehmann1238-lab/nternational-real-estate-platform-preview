import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  LayoutDashboard,
  MapPin,
  Menu,
  PlusCircle,
  Settings,
  Sparkles,
  Users,
  X,
  Home,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/admin/properties', label: 'Properties', icon: Home },
  { to: '/admin/properties/new', label: 'Add Property', icon: PlusCircle },
  { to: '/admin/developers', label: 'Developers', icon: Building2 },
  { to: '/admin/locations', label: 'Locations', icon: MapPin },
  { to: '/admin/leads', label: 'Leads', icon: Users },
  { to: '/admin/import-export', label: 'Import / Export', icon: FileSpreadsheet },
  { to: '/admin/ai-listing', label: 'AI Listing Assistant', icon: Sparkles },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#242723] text-[#F8F7F3]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
        <div>
          <div className="font-display text-sm font-semibold tracking-[0.22em]">MERIDIAN</div>
          <div className="text-[9px] uppercase tracking-[0.28em] text-[#B59A72]">
            Admin Ecosystem
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded text-white/70 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.to, item.exact);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#B59A72] text-[#242723]'
                  : 'text-[#EAE5DC]/80 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-white/10 text-xs font-medium hover:bg-white/15 transition-colors"
        >
          <span>View Public Website</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#B59A72]" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8F7F3] text-[#242723]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 h-full">{SidebarContent}</div>
          <div className="flex-1 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-[#FFFFFF] border-b border-[#DCD8CF] px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#DCD8CF]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs uppercase tracking-[0.18em] text-[#74796F] font-semibold">
              Property Management & Advisory Desk
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/properties/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium hover:bg-[#45544A]"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#B59A72]" />
              <span>Add Property</span>
            </Link>
            <div className="flex items-center gap-2 pl-3 border-l border-[#DCD8CF]">
              <div className="w-7 h-7 rounded-full bg-[#45544A] text-white text-xs font-semibold flex items-center justify-center">
                MR
              </div>
              <span className="hidden sm:inline text-xs font-medium">Demo Admin</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
