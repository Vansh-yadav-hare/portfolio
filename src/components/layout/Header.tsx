'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SOCIAL_LINKS, SITE_NAME } from '@/lib/constants';
import TextScramble from '@/components/ui/TextScramble';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'default' | 'cyber' | 'matrix'>('default');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Initial theme check
    const storedTheme = localStorage.getItem('portfolio-theme') as 'default' | 'cyber' | 'matrix';
    if (storedTheme) {
      setTheme(storedTheme);
      applyTheme(storedTheme);
    }

    // Sync theme change event
    const handleThemeEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setTheme(customEvent.detail);
        applyTheme(customEvent.detail);
      }
    };
    window.addEventListener('portfolio-theme-change', handleThemeEvent);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('portfolio-theme-change', handleThemeEvent);
    };
  }, []);

  const applyTheme = (t: 'default' | 'cyber' | 'matrix') => {
    const root = document.documentElement;
    root.classList.remove('theme-cyber', 'theme-matrix');
    if (t === 'cyber') root.classList.add('theme-cyber');
    if (t === 'matrix') root.classList.add('theme-matrix');
  };

  const handleThemeChange = (t: 'default' | 'cyber' | 'matrix') => {
    setTheme(t);
    applyTheme(t);
    localStorage.setItem('portfolio-theme', t);
  };

  const cycleTheme = () => {
    const nextTheme =
      theme === 'default' ? 'cyber' :
      theme === 'cyber' ? 'matrix' :
      'default';
    handleThemeChange(nextTheme);
  };

  const handleMobileLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/80 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="font-space-mono text-lg font-bold text-white tracking-wider flex items-center gap-1 group">
          <span className="text-primary">&lt;</span>
          <TextScramble text={SITE_NAME} className="group-hover:text-primary transition-colors" />
          <span className="text-primary">/&gt;</span>
        </Link>

        {/* Desktop navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-space-mono text-xs font-medium uppercase tracking-widest transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <TextScramble text={link.label} />
              </Link>
            );
          })}
        </nav>

        {/* Action button & Theme Switcher */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={cycleTheme}
            className="px-3 py-1.5 text-[9px] font-space-mono font-bold uppercase tracking-wider border border-white/10 bg-slate-950/20 rounded flex items-center gap-2 hover:border-primary/40 transition-colors"
            title="Toggle theme mode"
          >
            <span className={`w-2 h-2 rounded-full ${
              theme === 'default' ? 'bg-purple-500 shadow-[0_0_8px_#8b5cf6]' :
              theme === 'cyber' ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' :
              'bg-green-500 shadow-[0_0_8px_#22c55e]'
            }`} />
            {theme === 'default' ? 'Violet' : theme === 'cyber' ? 'Cyber' : 'Matrix'}
          </button>

          <a
            href="/#contact"
            className="px-4 py-2 text-xs font-space-mono font-medium uppercase tracking-widest border border-white/10 rounded hover:bg-white hover:text-dark transition-all duration-300"
          >
            Deploy signal
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded border border-white/10 bg-white/5"
          aria-label="Toggle Navigation Menu"
        >
          <span
            className={`w-4 h-0.5 bg-white transition-transform duration-300 ${
              isOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
            }`}
          />
          <span
            className={`w-4 h-0.5 bg-white transition-opacity duration-300 my-0.5 ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`w-4 h-0.5 bg-white transition-transform duration-300 ${
              isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] bg-dark/95 backdrop-blur-lg z-40 md:hidden flex flex-col p-8 animate-fade-in border-t border-white/5">
          <nav className="flex flex-col gap-6 mb-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="font-space-mono text-xl font-bold uppercase tracking-widest text-slate-300 hover:text-white"
              >
                <TextScramble text={link.label} />
              </Link>
            ))}
          </nav>
          
          <div className="border-t border-white/5 pt-6 mb-8">
            <p className="font-space-mono text-xs uppercase text-slate-500 tracking-wider mb-3">Theme Matrix</p>
            <button
              onClick={cycleTheme}
              className="px-4 py-2 text-[10px] font-space-mono font-bold uppercase tracking-wider border border-white/10 bg-slate-950/20 rounded flex items-center gap-2.5 hover:border-primary/40 transition-colors w-full justify-between"
            >
              <span>Current Theme</span>
              <span className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  theme === 'default' ? 'bg-purple-500' :
                  theme === 'cyber' ? 'bg-amber-500' :
                  'bg-green-500'
                }`} />
                {theme === 'default' ? 'Violet' : theme === 'cyber' ? 'Cyber' : 'Matrix'}
              </span>
            </button>
          </div>

          <div className="mt-auto">
            <p className="font-space-mono text-xs uppercase text-slate-500 tracking-wider mb-4">Channels</p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-space-mono text-xs uppercase tracking-wider text-slate-400 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
