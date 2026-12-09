import React from 'react';
import {
  LayoutDashboard,
  UploadCloud,
  Files,
  Search,
  History,
  Settings,
  Database,
  ShieldCheck
} from 'lucide-react';
import Logo from './Logo';

export default function Sidebar({ activeTab, setActiveTab, storageStats, isCloudActive }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'Upload Documents', icon: UploadCloud },
    { id: 'documents', label: 'All Documents', icon: Files },
    { id: 'search', label: 'Search Documents', icon: Search },
    { id: 'history', label: 'Search History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const usagePercent = Math.min(100, Math.max(2, storageStats?.usagePercent || 2));

  return (
    <aside className="w-64 relative bg-slate-950 border-r border-white/5 text-slate-300 flex flex-col shrink-0 select-none">
      {/* Soft brand glow */}
      <div className="pointer-events-none absolute -top-24 -left-16 h-56 w-56 rounded-full bg-indigo-600/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 -right-20 h-56 w-56 rounded-full bg-violet-700/20 blur-3xl" aria-hidden="true" />

      {/* Brand */}
      <div className="relative h-[72px] flex items-center px-5 border-b border-white/5">
        <Logo
          subtitle={isCloudActive ? 'Multi-Device Live Sync' : 'Client-Side PDF Engine'}
          badge={
            <span
              className={`ml-0.5 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border ${
                isCloudActive
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
                  : 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25'
              }`}
            >
              {isCloudActive ? 'Cloud' : 'Local'}
            </span>
          }
        />
      </div>

      {/* Navigation */}
      <nav className="relative flex-1 py-5 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-glow'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-white/80" aria-hidden="true" />
              )}
              <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-300'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Storage + status */}
      <div className="relative p-4 border-t border-white/5 space-y-3">
        <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="flex items-center gap-1.5 text-slate-400 font-medium">
              <Database className="w-3.5 h-3.5 text-indigo-400" />
              {isCloudActive ? 'Cloud Storage' : 'Storage Budget'}
            </span>
            <span className="font-mono text-slate-300 text-[10px]">
              {storageStats?.formattedUsage || '0 MB'} / {storageStats?.formattedQuota || '2 GB'}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                storageStats?.isStorageCritical
                  ? 'bg-gradient-to-r from-rose-500 to-red-400'
                  : storageStats?.isStorageWarning
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                  : 'bg-gradient-to-r from-indigo-500 to-violet-400'
              }`}
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 font-mono">
            <span>{storageStats?.formattedAvailable || '2 GB'} free</span>
            <span>{storageStats?.remainingDocCapacity ?? 500} docs left</span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-1 text-[11px] text-slate-400">
          <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${isCloudActive ? 'text-emerald-400' : 'text-indigo-400'}`} />
          <span className="leading-tight">
            {isCloudActive ? 'Private cloud · RLS protected' : 'Local IndexedDB · on-device'}
          </span>
        </div>
      </div>
    </aside>
  );
}
