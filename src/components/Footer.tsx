import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-deep-light/50 py-10 px-6 md:px-10 pb-24 md:pb-28">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + links */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div
                className="flex items-center justify-center rounded"
                style={{
                  width: 24,
                  height: 24,
                  background: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-sans text-mist text-base font-bold">Sentinel</span>
            </div>
            <nav className="flex items-center gap-6">
              {[
                { label: 'Assessment', href: '#security-audit' },
                { label: 'Threat Report', href: '#security-report' },
                { label: 'Privacy', href: '#' },
                { label: 'Terms', href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-mono text-[11px] tracking-[0.08em] uppercase text-mist hover:text-pearl transition-colors duration-200"
                  style={{ fontFamily: 'Space Mono, monospace' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <p
            className="font-mono text-[11px] text-mist/50 tracking-[0.06em]"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            2026 Sentinel Cybersecurity Inc. Registered Assessment Provider.
          </p>
        </div>
      </div>
    </footer>
  );
}