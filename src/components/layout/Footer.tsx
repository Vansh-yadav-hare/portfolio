'use client';

import React from 'react';
import { SITE_NAME, SOCIAL_LINKS } from '@/lib/constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-slate-950/40 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left trademark details */}
        <div className="text-center md:text-left">
          <p className="font-space-mono text-sm font-semibold text-white tracking-wide">
            {SITE_NAME}
          </p>
          <p className="font-space-mono text-[10px] text-slate-500 uppercase tracking-widest mt-1">
            © {new Date().getFullYear()} All systems active.
          </p>
        </div>

        {/* Middle channels */}
        <div className="flex gap-6 items-center">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="font-space-mono text-[10px] uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right coordinates and triggers */}
        <div className="flex items-center gap-6">
          <span className="font-space-mono text-[10px] text-slate-500 uppercase tracking-widest">
            LOC: Noida, India
          </span>
          <button
            onClick={scrollToTop}
            className="font-space-mono text-[10px] uppercase tracking-widest text-slate-400 hover:text-white border border-white/10 hover:border-white/30 rounded px-2.5 py-1 transition-all"
          >
            Orbit Peak ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
