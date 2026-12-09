import React, { useState } from 'react';
import { Search, UploadCloud, Loader2, Cloud, Command } from 'lucide-react';

export default function Header({
  onQuickSearch,
  onQuickUpload,
  queueState,
  activeTabTitle,
  isCloudActive
}) {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onQuickSearch(searchInput.trim());
    }
  };

  return (
    <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-slate-200/70 px-6 flex items-center justify-between gap-4 shrink-0 relative z-20">
      {/* Section title */}
      <div className="flex items-center gap-3 min-w-0">
        <h2 className="text-[15px] font-bold text-slate-900 tracking-tight truncate">
          {activeTabTitle}
        </h2>

        {queueState?.isProcessing && (
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200/70 text-[11px] font-semibold text-indigo-700 shrink-0">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
            <span className="hidden sm:inline">
              Indexing {queueState.totalProcessing + queueState.totalPending} file(s)
            </span>
          </div>
        )}
      </div>

      {/* Quick search + actions */}
      <div className="flex items-center gap-2.5">
        <form onSubmit={handleSearchSubmit} className="relative w-44 md:w-80 group">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search all PDFs..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-9 pr-12 py-2 text-xs bg-slate-100/80 border border-transparent rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10 transition"
          />
          <kbd className="hidden md:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center gap-0.5 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded-md px-1.5 py-0.5">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </form>

        <button
          onClick={onQuickUpload}
          className="ui-btn-primary px-3.5 py-2"
        >
          <UploadCloud className="w-4 h-4" />
          <span className="hidden sm:inline">Upload PDF</span>
        </button>

        <div className="hidden lg:flex items-center pl-2.5 border-l border-slate-200">
          <div
            className={`ui-badge ${
              isCloudActive
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200'
                : 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isCloudActive ? 'bg-emerald-500 animate-pulse' : 'bg-indigo-500'}`} />
            <Cloud className="w-3.5 h-3.5" />
            {isCloudActive ? 'Live Cloud Sync' : 'Local Mode'}
          </div>
        </div>
      </div>
    </header>
  );
}
