'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative" style={{ minHeight: '100vh' }}>
      {/* Split panels */}
      <div className="hero-split" style={{ minHeight: '100vh' }}>

        {/* LEFT PANEL — Secure Infrastructure */}
        <div className="hero-panel relative">
          <AppImage
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
            alt="Global network visualization with secure data flows across interconnected nodes"
            fill
            className="object-cover" />
          
          {/* Gradient overlay */}
          <div
            className="gradient-overlay absolute inset-0 z-10"
            style={{
              background:
              'linear-gradient(to bottom, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.25) 40%, rgba(15,23,42,0.9) 100%)'
            }} />
          

          {/* Status badge */}
          <div className="absolute top-24 left-6 z-20">
            <span
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase px-4 py-2 rounded-md"
              style={{
                fontFamily: 'Space Mono, monospace',
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(20,184,166,0.3)',
                color: '#14B8A6'
              }}>
              
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#14B8A6',
                  display: 'inline-block',
                  boxShadow: '0 0 8px rgba(20,184,166,0.5)'
                }} />
              
              SYSTEM SECURED — ACTIVE MONITORING
            </span>
          </div>

          {/* Data overlay */}
          <div
            className="data-overlay absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8">
            
            <div
              className="rounded-lg"
              style={{
                background: 'rgba(15,23,42,0.95)',
                border: '1px solid rgba(51,65,85,0.8)',
                padding: '24px 28px'
              }}>
              
              <div
                className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4"
                style={{ fontFamily: 'Space Mono, monospace', color: '#14B8A6' }}>
                
                Security Profile 2024-ENT-0892
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {[
                { label: 'Infrastructure', value: 'Multi-Cloud / Hybrid' },
                { label: 'Data Volume', value: '47.3 TB processed' },
                { label: 'Endpoints', value: '2,847 devices' },
                { label: 'Compliance', value: 'SOC 2 Type II' },
                { label: 'Encryption', value: 'AES-256 / TLS 1.3' },
                { label: 'Threat Detection', value: 'AI-Powered' },
                { label: 'Uptime SLA', value: '99.99%' },
                { label: 'Last Assessment', value: 'Current' }].
                map((item) =>
                <div key={item.label}>
                    <span
                    className="font-mono"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 10,
                      color: '#94A3B8',
                      display: 'block',
                      marginBottom: '2px'
                    }}>
                    
                      {item.label}
                    </span>
                    <span
                    className="font-mono tabular-num"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 13,
                      color: '#F1F5F9',
                      fontWeight: 500
                    }}>
                    
                      {item.value}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className="hero-panel-divider" />

        {/* RIGHT PANEL — Breach Incident */}
        <div className="hero-panel relative">
          <AppImage
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5"
            alt="Cybersecurity threat visualization showing network intrusion patterns"
            fill
            className="object-cover"
            style={{ filter: 'saturate(0.7) contrast(1.15)' }} />
          
          {/* Gradient overlay */}
          <div
            className="gradient-overlay absolute inset-0 z-10"
            style={{
              background:
              'linear-gradient(to bottom, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.4) 40%, rgba(15,23,42,0.95) 100%)'
            }} />
          

          {/* Status badge */}
          <div className="absolute top-24 left-6 z-20">
            <span
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase px-4 py-2 rounded-md"
              style={{
                fontFamily: 'Space Mono, monospace',
                background: 'rgba(15,23,42,0.95)',
                border: '1px solid rgba(239,68,68,0.4)',
                color: '#EF4444'
              }}>
              
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#EF4444',
                  display: 'inline-block',
                  animation: 'pulse 2s infinite'
                }} />
              
              BREACH DETECTED — INCIDENT RESPONSE
            </span>
          </div>

          {/* Incident data overlay */}
          <div
            className="data-overlay absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8">
            
            <div
              className="rounded-lg"
              style={{
                background: 'rgba(15,23,42,0.98)',
                border: '1px solid rgba(239,68,68,0.35)',
                padding: '24px 28px'
              }}>
              
              <div
                className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4"
                style={{ fontFamily: 'Space Mono, monospace', color: '#EF4444' }}>
                
                Incident Report 2024-ENT-0892-I
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {[
                { label: 'Incident Type', value: 'Ransomware / Supply Chain', critical: true },
                { label: 'Records Exposed', value: '2.4M customer records', critical: true },
                { label: 'Initial Access', value: 'Compromised API Key', warn: true },
                { label: 'Dwell Time', value: '18 days undetected', critical: true },
                { label: 'Recovery Cost', value: '$4.8M direct + reputation', critical: true },
                { label: 'Business Impact', value: '72hr outage', warn: true },
                { label: 'Forensic Timeline', value: '14 weeks', neutral: true },
                { label: 'Regulatory Fine', value: '$2.1M pending', critical: true }].
                map((item) =>
                <div key={item.label}>
                    <span
                    className="font-mono"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 10,
                      color: '#94A3B8',
                      display: 'block',
                      marginBottom: '2px'
                    }}>
                    
                      {item.label}
                    </span>
                    <span
                    className="font-mono tabular-num"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 13,
                      color: (item as {critical?: boolean;warn?: boolean;neutral?: boolean;}).critical ?
                      '#EF4444' :
                      (item as {warn?: boolean;}).warn ?
                      '#F59E0B' : '#F1F5F9',
                      fontWeight: (item as {critical?: boolean;}).critical ? 700 : 500
                    }}>
                    
                      {item.value}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Headline below split */}
      <div
        className="bg-deep px-6 md:px-10 py-20 md:py-28 max-w-7xl mx-auto"
        ref={headlineRef}
        style={{
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)'
        }}>
        
        <div className="max-w-4xl">
          <p className="overline mb-6">Case Study — Anonymized</p>
          <h1
            className="font-sans font-800 text-pearl leading-tight mb-6"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 3.25rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.15
            }}>
            
            They lost{' '}
            <span
              className="tabular-num"
              style={{ color: '#EF4444' }}>
              
              $4.8M
            </span>{' '}
            to a breach their monitoring tools never flagged. Their last security review was 18 months ago.
          </h1>
          <p
            className="font-sans text-mist leading-relaxed max-w-2xl"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', fontWeight: 400 }}>
            
            The infrastructure was compliant. The audits passed. The vulnerabilities were real.
            Sentinel continuously benchmarks your security posture against emerging threats —
            not the threat landscape from your last assessment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <a href="#security-audit" className="btn-primary">
              Schedule Security Assessment
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#case-studies" className="btn-ghost">
              Review Incidents
            </a>
          </div>
        </div>
      </div>
    </section>);

}