import React, { useId } from 'react';

/**
 * DocuSearch brand mark: a document page with a magnifying lens.
 * The gradient ids are unique per instance so it can render many times.
 */
export function LogoMark({ className = 'w-9 h-9' }) {
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="DocuSearch logo"
    >
      <defs>
        <linearGradient id={`dsBg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="55%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`dsShine${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="40" height="40" rx="11" fill={`url(#dsBg${id})`} />
      <circle cx="9" cy="7" r="15" fill={`url(#dsShine${id})`} />

      {/* Document page with folded corner */}
      <path
        d="M11 9.5a2 2 0 0 1 2-2h7.2L24 11.3V22a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z"
        fill="#ffffff"
        fillOpacity="0.96"
      />
      <path d="M20.2 7.5 24 11.3h-2.9a.9.9 0 0 1-.9-.9z" fill="#c7d2fe" />

      {/* Text lines on the page */}
      <rect x="13" y="12.6" width="6.4" height="1.4" rx="0.7" fill="#4f46e5" fillOpacity="0.55" />
      <rect x="13" y="15.6" width="8" height="1.4" rx="0.7" fill="#4f46e5" fillOpacity="0.4" />
      <rect x="13" y="18.6" width="4.4" height="1.4" rx="0.7" fill="#4f46e5" fillOpacity="0.3" />

      {/* Search lens */}
      <circle cx="25.5" cy="25.5" r="6" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeWidth="2.2" />
      <path d="m30 30 3.4 3.4" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Full lockup: mark + "DocuSearch" wordmark, with optional subtitle and badge.
 */
export default function Logo({
  markClassName = 'w-9 h-9',
  subtitle,
  badge,
  dark = true,
  className = ''
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-xl bg-indigo-500/40 blur-lg" aria-hidden="true" />
        <LogoMark className={`relative ${markClassName} drop-shadow`} />
      </div>
      <div className="min-w-0">
        <div className={`flex items-center gap-1.5 font-extrabold tracking-tight leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>
          <span className="text-[15px]">Docu</span>
          <span className="text-[15px] bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Search
          </span>
          {badge}
        </div>
        {subtitle ? (
          <p className={`text-[11px] mt-1 leading-none ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
