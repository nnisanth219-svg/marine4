'use client';

import React, { useEffect, useRef } from 'react';

const breachIncidents = [
  {
    id: 'IR-2024-041',
    organization: 'Mid-Size SaaS Provider — Healthcare Vertical',
    industry: 'Healthcare Technology',
    situation:
      'CTO engaged Sentinel following a security alert about unusual API access patterns. Deep inspection revealed their encryption key rotation policy hadn\'t been updated since 2021 — a period in which their customer data volume increased 340%. The organization was protecting 12TB of PHI with policies designed for 3TB, leaving significant gaps in access controls.',
    metrics: [
      { label: 'Original Security Spend', value: '$340,000', unit: '/yr', neutral: true },
      { label: 'Restructured Security', value: '$520,000', unit: '/yr', neutral: true },
      { label: 'Protection Gap', value: '+$47M', unit: 'data value', positive: true },
      { label: 'Encryption Gap Closed', value: '9TB', unit: 'unprotected', positive: true },
      { label: 'Subsequent Incident (API breach)', value: '$2,400,000', unit: 'potential loss' },
      { label: 'Blocked Under New Policy', value: '100%', unit: 'threats', positive: true },
      { label: 'Exposure Under Old Policy', value: '$1,800,000', unit: 'estimated', negative: true },
      { label: 'Avoided Loss', value: '$1,800,000', unit: '', positive: true },
    ],
    finding:
      'The security alert was an early warning signal. The encryption gap had existed for three years undetected. A targeted API attack was fully blocked three months post-restructure.',
  },
  {
    id: 'IR-2024-078',
    organization: 'FinTech Payment Processor — Regional Operator',
    industry: 'Financial Services',
    situation:
      'CISO contacted Sentinel 72 hours before a PCI-DSS audit with concerns about their compliance documentation. Existing security controls had a cloud configuration exclusion that had been silently introduced during a platform migration — a change that was not flagged in the vendor\'s migration report. The organization was processing payments in a non-compliant environment.',
    metrics: [
      { label: 'Compliance Gap (existing)', value: 'PCI-DSS v3', unit: 'outdated', negative: true },
      { label: 'Compliance Level (achieved)', value: 'PCI-DSS v4', unit: 'full', positive: true },
      { label: 'Transaction Volume', value: '$847M', unit: '/yr', neutral: true },
      { label: 'Risk Coverage Secured', value: '$847M', unit: 'transactions', positive: true },
      { label: 'Audit Findings Identified', value: '14 critical', unit: 'issues', negative: true },
      { label: 'Remediation Completed', value: '96 hours', unit: 'turnaround', positive: true },
      { label: 'Audit Result', value: 'Pass', unit: 'certified', positive: true },
      { label: 'Prior MSP Flagged Issues', value: 'No', unit: '', negative: true },
    ],
    finding:
      'The configuration drift had been introduced during cloud migration. The organization\'s prior managed service provider had not flagged it. The organization had been processing payments in a non-compliant state for eight months.',
  },
  {
    id: 'IR-2023-119',
    organization: 'Manufacturing Enterprise — 8 Production Facilities',
    industry: 'Industrial Manufacturing',
    situation:
      'IT Director approached Sentinel after a ransomware attempt resulted in partial network compromise. Investigation revealed their endpoint protection policies had not been updated to reflect a shift from on-premise to hybrid cloud infrastructure, creating coverage gaps. Across the 8 facilities, 5 had security mismatches between actual network topology and deployed protection agents.',
    metrics: [
      { label: 'Facilities with Security Gaps', value: '5 / 8', unit: 'locations', negative: true },
      { label: 'Blocked Ransomware Attempt', value: '$4,200,000', unit: 'demand', positive: true },
      { label: 'Security Restructure Cost', value: '$890,000', unit: '/yr', neutral: true },
      { label: 'Prior Annual Security Spend', value: '$420,000', unit: '/yr', neutral: true },
      { label: 'Budget Increase', value: '+$470,000', unit: '/yr', neutral: true },
      { label: 'Protection Gap Closed', value: '$23M', unit: 'infrastructure value', positive: true },
      { label: 'Subsequent Attack Prevention', value: '12 incidents', unit: 'blocked', positive: true },
      { label: 'Recovery Cost Avoided', value: '$3,200,000', unit: 'estimated', positive: true },
    ],
    finding:
      'A $470K security investment closed a $23M infrastructure exposure gap across the enterprise. The ransomware attempt was contained within two hours. Five facilities had been operating with inadequate endpoint protection for six months.',
  },
];

export default function CaseStudiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.reveal-on-scroll').forEach((child, i) => {
              setTimeout(() => {
                (child as HTMLElement).classList.add('revealed');
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="case-studies" className="py-20 md:py-28 px-6 md:px-10 border-t border-deep-light/50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal-on-scroll mb-16">
          <p className="overline mb-4">Chapter 02 — Security Gap Analysis</p>
          <h2
            className="font-sans font-800 text-pearl mb-4"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            Three enterprises. Three gaps their providers hadn&apos;t found.
            <br />
            <span style={{ color: '#14B8A6' }}>All discovered before disaster struck.</span>
          </h2>
          <p className="text-mist leading-relaxed max-w-2xl" style={{ fontSize: '1.05rem' }}>
            These are anonymized files from Sentinel&apos;s security audit practice. Organization names
            and identifying details have been removed. The impact metrics have not.
          </p>
        </div>

        {/* Breach incident cards */}
        <div className="space-y-0">
          {breachIncidents.map((incident, idx) => (
            <div key={incident.id} className="case-card reveal-on-scroll py-12">
              {/* Incident header */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span
                      className="font-mono text-[10px] tracking-[0.15em] uppercase"
                      style={{ fontFamily: 'Space Mono, monospace', color: '#94A3B8' }}
                    >
                      {incident.id}
                    </span>
                    <span
                      className="font-mono text-[10px] tracking-[0.15em] uppercase px-2 py-0.5 rounded"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        color: '#14B8A6',
                        border: '1px solid rgba(20,184,166,0.35)',
                        background: 'rgba(20,184,166,0.08)',
                      }}
                    >
                      Security Gap Identified
                    </span>
                  </div>
                  <h3
                    className="font-sans text-pearl mb-1"
                    style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}
                  >
                    {incident.organization}
                  </h3>
                  <p
                    className="font-mono text-mist"
                    style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, letterSpacing: '0.05em' }}
                  >
                    Industry: {incident.industry}
                  </p>
                </div>
                <div
                  className="font-mono text-[10px] tracking-[0.1em] uppercase"
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    color: '#94A3B8',
                    flexShrink: 0,
                  }}
                >
                  Incident {idx + 1} of {breachIncidents.length}
                </div>
              </div>

              {/* Situation */}
              <p
                className="font-sans text-mist leading-relaxed mb-8 max-w-3xl"
                style={{ fontSize: 14, lineHeight: 1.8 }}
              >
                {incident.situation}
              </p>

              {/* Metrics grid */}
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-px mb-8 rounded-lg overflow-hidden"
                style={{ background: '#334155' }}
              >
                {incident.metrics.map((m: any) => (
                  <div
                    key={m.label}
                    className="p-4"
                    style={{ background: '#0F172A' }}
                  >
                    <span
                      className="font-mono block mb-1.5"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 9,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#94A3B8',
                      }}
                    >
                      {m.label}
                    </span>
                    <span
                      className="font-mono tabular-num block"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 15,
                        fontWeight: 700,
                        color: m.positive
                          ? '#10B981'
                          : m.negative
                          ? '#EF4444' : '#F1F5F9',
                        lineHeight: 1.3,
                      }}
                    >
                      {m.value}
                    </span>
                    {m.unit && (
                      <span
                        className="font-mono"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 9,
                          color: '#94A3B8',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {m.unit}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Finding */}
              <div
                style={{
                  borderLeft: '2px solid #14B8A6',
                  paddingLeft: 16,
                }}
              >
                <span
                  className="font-mono text-[10px] tracking-[0.15em] uppercase block mb-1"
                  style={{ fontFamily: 'Space Mono, monospace', color: '#14B8A6' }}
                >
                  Sentinel Finding
                </span>
                <p
                  className="font-sans text-pearl"
                  style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.7 }}
                >
                  {incident.finding}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA after incidents */}
        <div className="reveal-on-scroll mt-16 pt-10 border-t border-deep-light/50" id="security-audit-inline">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex-1">
              <p
                className="font-sans text-pearl mb-1"
                style={{ fontSize: 18, fontWeight: 700 }}
              >
                Is your organization carrying a gap like these?
              </p>
              <p className="text-mist" style={{ fontSize: 14 }}>
                Sentinel&apos;s security audit takes 5 business days. We review your security posture
                against current threat models, compliance requirements, and infrastructure topology.
              </p>
            </div>
            <a href="#security-audit" className="btn-primary" style={{ flexShrink: 0 }}>
              Schedule Security Assessment
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}