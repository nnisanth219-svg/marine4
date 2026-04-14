'use client';

import React, { useEffect, useRef } from 'react';

const complianceRisks = [
  {
    code: 'NIS2-2024',
    label: 'EU NIS2 Directive — Expanded Security Requirements',
    status: 'ENFORCEMENT BEGINS',
    severity: 'critical',
    detail:
      'The NIS2 Directive expands cybersecurity requirements to thousands of previously uncovered organizations. Non-compliance can result in fines up to €10M or 2% of global turnover. Management teams can be held personally liable for security failures. Your existing security framework may not meet the new mandatory incident reporting thresholds.',
    providerFlag: 'Many MSPs have not updated their service catalogs for NIS2',
  },
  {
    code: 'SEC-CYBER',
    label: 'SEC Cybersecurity Disclosure Rules — Material Incident Reporting',
    status: 'ACTIVE ENFORCEMENT',
    severity: 'critical',
    detail:
      'Public companies must disclose material cybersecurity incidents within 4 business days. Annual reports must include detailed cybersecurity governance disclosures. The SEC has brought enforcement actions against companies for inadequate disclosure of ransomware attacks. Your incident response plan may not include public disclosure protocols.',
    providerFlag: 'Incident response playbooks often omit disclosure requirements',
  },
  {
    code: 'PCI-DSS-v4',
    label: 'PCI-DSS Version 4.0 — Enhanced Authentication Requirements',
    status: 'EFFECTIVE MARCH 2025',
    severity: 'high',
    detail:
      'PCI-DSS v4.0 introduces new requirements for multi-factor authentication, enhanced password complexity, and continuous security testing. Organizations processing payment card data must demonstrate ongoing security validation rather than point-in-time compliance. Legacy security controls may not satisfy the new continuous validation requirements.',
    providerFlag: 'Many payment processors have not updated their compliance tooling',
  },
  {
    code: 'GDPR-ART32',
    label: 'GDPR Article 32 — Technical and Organizational Measures Review',
    status: 'ONGOING RISK',
    severity: 'high',
    detail:
      'Data protection authorities are conducting Article 32 assessments focused on encryption adequacy and breach detection capabilities. Organizations found to have inadequate security measures face fines averaging €2.8M. Your data protection impact assessments may not reflect current encryption standards.',
    providerFlag: 'Security audits rarely align with Article 32 specific requirements',
  },
  {
    code: 'DORA-2025',
    label: 'Digital Operational Resilience Act — Financial Sector Mandate',
    status: 'JAN 2025 DEADLINE',
    severity: 'medium',
    detail:
      'DORA requires financial entities and their critical ICT providers to maintain comprehensive operational resilience frameworks. Incident reporting windows are as short as 4 hours for major disruptions. Third-party vendor risk management requirements are significantly expanded. Non-EU providers serving EU financial firms must demonstrate DORA compliance.',
    providerFlag: 'Vendor management programs often lack DORA-aligned resilience testing',
  },
];

const severityColor: Record<string, string> = {
  critical: '#EF4444',
  high: '#F59E0B',
  medium: '#94A3B8',
};

export default function RegulatorySection() {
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
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="regulatory" className="py-20 md:py-28 px-6 md:px-10 border-t border-deep-light/50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal-on-scroll mb-16">
          <p className="overline mb-4">Chapter 03 — Compliance Horizon</p>
          <h2
            className="font-sans font-800 text-pearl mb-4"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            Five regulatory developments your provider
            <br />
            <span style={{ color: '#14B8A6' }}>may not have flagged at your last review.</span>
          </h2>
          <p className="text-mist leading-relaxed max-w-2xl" style={{ fontSize: '1.05rem' }}>
            The compliance landscape governing data security has shifted faster in the past
            24 months than in the prior decade. Each item below has direct implications for
            whether your current security posture will satisfy auditors and regulators.
          </p>
        </div>

        {/* Risk table */}
        <div className="reveal-on-scroll">
          {complianceRisks.map((risk: any) => (
            <div key={risk.code} className="risk-row group px-0 md:px-2">
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">

                {/* Code + status */}
                <div style={{ flexShrink: 0, width: 160 }}>
                  <span
                    className="font-mono block mb-1"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 11,
                      fontWeight: 700,
                      color: severityColor[risk.severity],
                      letterSpacing: '0.08em',
                    }}
                  >
                    {risk.code}
                  </span>
                  <span
                    className="font-mono text-[9px] tracking-[0.12em] uppercase px-2 py-0.5 inline-block rounded"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      color: severityColor[risk.severity],
                      border: `1px solid ${severityColor[risk.severity]}40`,
                      background: `${severityColor[risk.severity]}10`,
                    }}
                  >
                    {risk.status}
                  </span>
                </div>

                {/* Main content */}
                <div className="flex-1">
                  <h3
                    className="font-sans text-pearl mb-2"
                    style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}
                  >
                    {risk.label}
                  </h3>
                  <p
                    className="font-sans text-mist mb-3 leading-relaxed"
                    style={{ fontSize: 13, lineHeight: 1.75 }}
                  >
                    {risk.detail}
                  </p>
                  <div
                    className="inline-flex items-center gap-2 rounded"
                    style={{
                      background: 'rgba(20,184,166,0.08)',
                      border: '1px solid rgba(20,184,166,0.25)',
                      padding: '6px 12px',
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="6" r="5" stroke="#14B8A6" strokeWidth="1.2"/>
                      <path d="M6 4v3M6 8.5v.5" stroke="#14B8A6" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    <span
                      className="font-mono"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 10,
                        color: '#14B8A6',
                        letterSpacing: '0.06em',
                      }}
                    >
                      Provider Gap: {risk.providerFlag}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}