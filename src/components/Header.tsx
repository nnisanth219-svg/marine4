'use client';

import React, { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-deep/95 backdrop-blur-sm border-b border-deep-light/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-lg"
              style={{
                width: 32,
                height: 32,
                background: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17l10 5 10-5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12l10 5 10-5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span
              className="font-sans text-pearl text-lg font-bold tracking-tight hidden sm:block"
            >
              Sentinel
            </span>
            <span
              className="font-mono text-mist text-[10px] tracking-[0.2em] uppercase hidden sm:block"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              Cybersecurity
            </span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: 'Threat Intel', href: '#market-data' },
              { label: 'Incidents', href: '#case-studies' },
              { label: 'Compliance', href: '#regulatory' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-[11px] tracking-[0.12em] uppercase text-mist hover:text-pearl transition-colors duration-200"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#security-audit"
            className="btn-primary text-[11px] hidden sm:inline-flex"
          >
            Security Assessment
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}