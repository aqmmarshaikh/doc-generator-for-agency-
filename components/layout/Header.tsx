'use client';

import { useApp } from './ThemeProvider';
import { t } from '@/lib/translations';
import { Language, FontFamily } from '@/types';
import { Upload, Globe, Type } from 'lucide-react';
import { useRef } from 'react';

const languages: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'hi', label: 'हि' },
  { value: 'gu', label: 'ગુ' },
];

const fonts: { value: FontFamily; label: string }[] = [
  { value: 'inter', label: 'Inter' },
  { value: 'manrope', label: 'Manrope' },
  { value: 'poppins', label: 'Poppins' },
];

export default function Header() {
  const { language, fontFamily, logoUrl, setLanguage, setFontFamily, setLogoUrl } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogoUrl(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="header-title-badge">INTERNAL TOOL</div>
      </div>

      <div className="header-controls">
        {/* Language Switcher */}
        <div className="control-group">
          <Globe size={14} className="control-icon" />
          <div className="toggle-group">
            {languages.map((l) => (
              <button
                key={l.value}
                onClick={() => setLanguage(l.value)}
                className={`toggle-btn ${language === l.value ? 'active' : ''}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Switcher */}
        <div className="control-group">
          <Type size={14} className="control-icon" />
          <div className="toggle-group">
            {fonts.map((f) => (
              <button
                key={f.value}
                onClick={() => setFontFamily(f.value)}
                className={`toggle-btn ${fontFamily === f.value ? 'active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logo Upload */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="logo-upload-btn"
          title={t(language, 'uploadLogo')}
        >
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="uploaded-logo-thumb" />
          ) : (
            <>
              <Upload size={14} />
              <span>{t(language, 'uploadLogo')}</span>
            </>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleLogoUpload}
        />
      </div>
    </header>
  );
}
