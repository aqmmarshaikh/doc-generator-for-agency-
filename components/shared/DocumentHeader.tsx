'use client';

import { useApp } from '@/components/layout/ThemeProvider';

interface DocumentHeaderProps {
  title?: string;
  subtitle?: string;
  docNumber?: string;
  date?: string;
}

export default function DocumentHeader({ title, subtitle, docNumber, date }: DocumentHeaderProps) {
  const { logoUrl } = useApp();

  return (
    <div className="doc-header">
      <div className="doc-header-left">
        {logoUrl ? (
          <img src={logoUrl} alt="TechyBoy Logo" className="doc-logo" />
        ) : (
          <div className="doc-logo-placeholder">
            <span className="doc-logo-text">TB</span>
          </div>
        )}
        <div className="doc-brand">
          <div className="doc-brand-name">TechyBoy</div>
          <div className="doc-brand-owner">AMMAR SHAIKH</div>
        </div>
      </div>
      <div className="doc-header-right">
        {title && <div className="doc-title">{title}</div>}
        {subtitle && <div className="doc-subtitle">{subtitle}</div>}
        {docNumber && <div className="doc-number">{docNumber}</div>}
        {date && <div className="doc-date">{date}</div>}
      </div>
    </div>
  );
}
