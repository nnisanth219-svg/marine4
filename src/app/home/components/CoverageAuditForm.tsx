'use client';

import React, { useState } from 'react';

const complianceFrameworks = [
  'ISO 27001 / 27002',
  'SOC 2 Type II',
  'PCI-DSS',
  'GDPR / Data Protection',
  'NIST Cybersecurity Framework',
  'CIS Controls',
  'HIPAA',
  'NIS2 Directive',
  'CCPA / State Privacy Laws',
  'Multiple / Custom Requirements',
];

const infrastructureTypes = [
  'Cloud-native (AWS/Azure/GCP)',
  'Hybrid Cloud',
  'On-premise Data Centers',
  'Multi-cloud Environment',
  'Container / Kubernetes',
  'Serverless Architecture',
  'Legacy with Cloud Migration',
  'SaaS-based Infrastructure',
];

export default function CoverageAuditForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    orgSize: '',
    compliance: '',
    infrastructure: '',
    lastAssessment: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend/CRM here
    setSubmitted(true);
  };

  return (
    <section id="security-audit" className="py-20 md:py-28 px-6 md:px-10 border-t border-deep-light/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-start">

          {/* Left — copy */}
          <div>
            <p className="overline mb-6">Security Assessment</p>
            <h2
              className="font-sans text-pearl mb-6"
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
              }}
            >
              Your data deserves a partner who understands
              the threat, not just the checklist.
            </h2>
            <p className="text-mist leading-relaxed mb-8" style={{ fontSize: '1rem', lineHeight: 1.8 }}>
              Sentinel&apos;s security audit is a systematic review of your security posture
              against current threat models, compliance frameworks, infrastructure topology,
              and emerging attack vectors. We deliver a written findings report within 5 business days.
            </p>

            {/* What you get */}
            <div className="space-y-4 mb-10">
              {[
                'Comprehensive asset discovery and risk profiling',
                'Vulnerability assessment with exploitability scoring',
                'Compliance gap analysis (SOC 2, ISO 27001, PCI-DSS, GDPR)',
                'Threat modeling for critical business workflows',
                'Prioritized remediation roadmap with cost estimates',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  >
                    <rect x="0.5" y="0.5" width="15" height="15" stroke="#14B8A6" strokeOpacity="0.4" rx="3"/>
                    <path d="M4 8l3 3 5-5" stroke="#14B8A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span
                    className="font-sans text-mist"
                    style={{ fontSize: 13, lineHeight: 1.6 }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Resource download card */}
            <div id="security-report" className="resource-card p-6">
              <div className="flex items-start gap-4">
                <div
                  className="rounded-lg"
                  style={{
                    flexShrink: 0,
                    width: 40,
                    height: 48,
                    background: '#334155',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 2h9l4 4v13H4V2z" stroke="#94A3B8" strokeWidth="1.2"/>
                    <path d="M13 2v4h4" stroke="#94A3B8" strokeWidth="1.2"/>
                    <path d="M7 9h6M7 12h6M7 15h4" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <span
                    className="font-mono text-[10px] tracking-[0.15em] uppercase block mb-1"
                    style={{ fontFamily: 'Space Mono, monospace', color: '#14B8A6' }}
                  >
                    Free Download
                  </span>
                  <h4
                    className="font-sans text-pearl mb-1"
                    style={{ fontSize: 14, fontWeight: 600 }}
                  >
                    2024 Enterprise Security Threat Report
                  </h4>
                  <p className="text-mist mb-3" style={{ fontSize: 12, lineHeight: 1.6 }}>
                    48-page analysis covering emerging threat vectors, breach cost analysis,
                    compliance landscape changes, and security investment ROI benchmarks.
                  </p>
                  <a
                    href="#report-download"
                    className="btn-ghost"
                    style={{ fontSize: 11, padding: '8px 16px' }}
                  >
                    Download PDF — Company name + email required
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v7M2 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            <div
              className="rounded-lg"
              style={{
                background: '#1E293B',
                border: '1px solid #334155',
                padding: '32px',
              }}
            >
              {submitted ? (
                <div className="text-center py-8">
                  <div
                    className="rounded-lg mx-auto mb-5"
                    style={{
                      width: 48,
                      height: 48,
                      background: 'rgba(20,184,166,0.1)',
                      border: '1px solid rgba(20,184,166,0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <path d="M4 11l5 5 9-9" stroke="#14B8A6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3
                    className="font-sans text-pearl mb-2"
                    style={{ fontSize: 18, fontWeight: 700 }}
                  >
                    Assessment request received.
                  </h3>
                  <p className="text-mist" style={{ fontSize: 13, lineHeight: 1.7 }}>
                    A Sentinel security engineer will contact you within one business day to confirm
                    the scope and schedule your environment review. You will receive a
                    written findings report within 5 business days of access provisioning.
                  </p>
                </div>
              ) : (
                <>
                  <div
                    className="font-mono text-[10px] tracking-[0.15em] uppercase mb-6"
                    style={{ fontFamily: 'Space Mono, monospace', color: '#94A3B8' }}
                  >
                    Security Assessment Request Form
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Organization size */}
                    <div>
                      <label
                        className="font-mono block mb-1.5"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#94A3B8',
                        }}
                      >
                        Organization Size (employees)
                      </label>
                      <select
                        className="form-select"
                        value={form.orgSize}
                        onChange={(e) => setForm({ ...form, orgSize: e.target.value })}
                        required
                        suppressHydrationWarning
                      >
                        <option value="">Select size range</option>
                        <option value="1-50">1–50 employees</option>
                        <option value="51-250">51–250 employees</option>
                        <option value="251-1000">251–1,000 employees</option>
                        <option value="1001-5000">1,001–5,000 employees</option>
                        <option value="5001+">5,001+ employees</option>
                      </select>
                    </div>

                    {/* Compliance requirements */}
                    <div>
                      <label
                        className="font-mono block mb-1.5"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#94A3B8',
                        }}
                      >
                        Primary Compliance Framework
                      </label>
                      <select
                        className="form-select"
                        value={form.compliance}
                        onChange={(e) => setForm({ ...form, compliance: e.target.value })}
                        required
                        suppressHydrationWarning
                      >
                        <option value="">Select framework</option>
                        {complianceFrameworks.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>

                    {/* Infrastructure type */}
                    <div>
                      <label
                        className="font-mono block mb-1.5"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#94A3B8',
                        }}
                      >
                        Infrastructure Type
                      </label>
                      <select
                        className="form-select"
                        value={form.infrastructure}
                        onChange={(e) => setForm({ ...form, infrastructure: e.target.value })}
                        required
                        suppressHydrationWarning
                      >
                        <option value="">Select infrastructure</option>
                        {infrastructureTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Last assessment */}
                    <div>
                      <label
                        className="font-mono block mb-1.5"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#94A3B8',
                        }}
                      >
                        Last Security Assessment
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. March 2023 or Never"
                        value={form.lastAssessment}
                        onChange={(e) => setForm({ ...form, lastAssessment: e.target.value })}
                        required
                        suppressHydrationWarning
                      />
                    </div>

                    {/* Work email */}
                    <div>
                      <label
                        className="font-mono block mb-1.5"
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          fontSize: 10,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: '#94A3B8',
                        }}
                      >
                        Work Email
                      </label>
                      <input
                        type="email"
                        className="form-input"
                        placeholder="your@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        suppressHydrationWarning
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center mt-6" suppressHydrationWarning>
                      Schedule Security Assessment
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    <p
                      className="font-mono text-center"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 10,
                        color: '#64748B',
                        letterSpacing: '0.05em',
                        lineHeight: 1.6,
                      }}
                    >
                      No obligation. Confidential findings report delivered within 5 business days.
                      <br />
                      Sentinel is a registered cybersecurity assessment provider.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}