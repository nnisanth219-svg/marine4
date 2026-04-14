'use client';

import React, { useEffect, useState } from 'react';

export default function StickyCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trigger = document.getElementById('security-audit-inline');
    if (!trigger) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Show sticky bar once the inline CTA has scrolled past
          setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        });
      },
      { threshold: 0 }
    );

    observer?.observe(trigger);
    return () => observer?.disconnect();
  }, []);

  return (
    <div
      className={`sticky-cta ${visible ? 'visible' : ''}`}
      style={{
        background: 'rgba(15,23,42,0.98)',
        borderTop: '1px solid rgba(20,184,166,0.35)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div
            className="rounded"
            style={{
              width: 20,
              height: 20,
              background: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#0F172A" strokeWidth="2"/>
            </svg>
          </div>
          <p
            className="font-mono text-mist"
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              letterSpacing: '0.05em',
            }}
          >
            Sentinel — Cybersecurity Assessment &nbsp;·&nbsp; Registered Provider
          </p>
        </div>
        <a href="#security-audit" className="btn-primary" style={{ padding: '10px 22px' }}>
          Schedule Assessment
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  );
}