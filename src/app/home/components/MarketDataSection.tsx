'use client';

import React, { useEffect, useRef, useState } from 'react';

const breachData = [
  { year: '2020', label: 'FY 2020', value: 100, change: 'baseline', pct: 0 },
  { year: '2021', label: 'FY 2021', value: 124, change: '+24.1%', pct: 24.1 },
  { year: '2022', label: 'FY 2022', value: 147, change: '+18.5%', pct: 18.5 },
  { year: '2023', label: 'FY 2023', value: 178, change: '+21.1%', pct: 21.1 },
  { year: '2024', label: 'FY 2024', value: 216, change: '+21.3%', pct: 21.3, highlight: true },
];

const maxValue = 216;

const threatVectors = [
  {
    vector: 'Ransomware Attacks',
    change: '+47.2%',
    driver: 'AI-powered social engineering, faster encryption algorithms',
    severity: 'critical',
  },
  {
    vector: 'Supply Chain Compromise',
    change: '+342%',
    driver: 'Third-party vendor breaches, compromised software updates',
    severity: 'critical',
  },
  {
    vector: 'Cloud Infrastructure Targeting',
    change: '+28.6%',
    driver: 'Misconfigured S3 buckets, weak IAM policies',
    severity: 'high',
  },
  {
    vector: 'API Security Breaches',
    change: '+137%',
    driver: 'Exploited authentication gaps, rate limit bypasses',
    severity: 'high',
  },
  {
    vector: 'Insider Threat Incidents',
    change: '+19.4%',
    driver: 'Credential misuse, data exfiltration by employees',
    severity: 'medium',
  },
];

export default function MarketDataSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimated(true);
            // Reveal children
            el.querySelectorAll('.reveal-on-scroll').forEach((child, i) => {
              setTimeout(() => {
                (child as HTMLElement).classList.add('revealed');
              }, i * 80);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="market-data" className="py-20 md:py-28 px-6 md:px-10 border-t border-deep-light/50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="reveal-on-scroll mb-16">
          <p className="overline mb-4">Chapter 01 — Threat Intelligence</p>
          <h2
            className="font-sans font-800 text-pearl mb-4"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            Global Data Breach Index:{' '}
            <span style={{ color: '#14B8A6' }}>+116% since 2020.</span>
            <br />
            Most organizations are still using last year&apos;s security playbook.
          </h2>
          <p className="text-mist leading-relaxed max-w-2xl" style={{ fontSize: '1.05rem' }}>
            The threat landscape has evolved beyond traditional perimeter defenses.
            Attackers are leveraging AI to automate reconnaissance. If your security
            assessment hasn&apos;t been updated in the last 12 months, you&apos;re operating
            on outdated assumptions.
          </p>
        </div>

        {/* Bar chart */}
        <div className="reveal-on-scroll mb-16">
          <div
            style={{
              background: '#1E293B',
              border: '1px solid #334155',
              padding: '32px',
              borderRadius: '8px',
            }}
          >
            <div
              className="font-mono text-[10px] tracking-[0.15em] uppercase mb-6"
              style={{ fontFamily: 'Space Mono, monospace', color: '#94A3B8' }}
            >
              Global Breach Severity Index — Enterprise Organizations (2020 = 100)
            </div>

            <div className="space-y-4">
              {breachData.map((row, i) => (
                <div key={row.year} className="chart-bar-row">
                  <div className="flex items-center gap-4 mb-1.5">
                    <span
                      className="font-mono bar-label tabular-num"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 11,
                        color: '#94A3B8',
                        width: 52,
                        flexShrink: 0,
                      }}
                    >
                      {row.label}
                    </span>
                    <div className="flex-1 relative" style={{ height: 28 }}>
                      {/* Background track */}
                      <div
                        className="absolute inset-y-0 left-0 right-0"
                        style={{ background: 'rgba(51,65,85,0.4)', borderRadius: '2px' }}
                      />
                      {/* Fill bar */}
                      <div
                        className={`bar-fill bar-fill-delayed-${i + 1} absolute inset-y-0 left-0`}
                        style={{
                          width: `${(row.value / maxValue) * 100}%`,
                          background: row.highlight
                            ? '#14B8A6'
                            : `rgba(148,163,184,${0.3 + (i / breachData.length) * 0.5})`,
                          animationPlayState: animated ? 'running' : 'paused',
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                    <span
                      className="font-mono tabular-num"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 12,
                        color: row.highlight ? '#14B8A6' : '#F1F5F9',
                        fontWeight: row.highlight ? 700 : 500,
                        width: 52,
                        textAlign: 'right',
                        flexShrink: 0,
                      }}
                    >
                      {row.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p
              className="font-mono mt-6"
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 10,
                color: '#64748B',
                letterSpacing: '0.05em',
              }}
            >
              Source: Sentinel Threat Research, Global Incident Response Database, Q4 2024. Indexed to baseline year 2020.
            </p>
          </div>
        </div>

        {/* Threat vector table */}
        <div className="reveal-on-scroll">
          <div
            className="font-mono text-[10px] tracking-[0.15em] uppercase mb-4"
            style={{ fontFamily: 'Space Mono, monospace', color: '#94A3B8' }}
          >
            Threat Vector Growth — Year over Year Comparison 2024
          </div>
          <div>
            {threatVectors.map((row) => (
              <div
                key={row.vector}
                className="risk-row flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 px-2"
              >
                <span
                  className="font-sans text-pearl flex-1"
                  style={{ fontSize: 14, fontWeight: 500 }}
                >
                  {row.vector}
                </span>
                <span
                  className="font-mono tabular-num"
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 16,
                    fontWeight: 700,
                    color:
                      row.severity === 'critical' ? '#EF4444'
                        : row.severity === 'high' ? '#F59E0B' : '#94A3B8',
                    flexShrink: 0,
                    width: 72,
                  }}
                >
                  {row.change}
                </span>
                <span
                  className="font-mono text-mist flex-1"
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    maxWidth: 380,
                  }}
                >
                  {row.driver}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}