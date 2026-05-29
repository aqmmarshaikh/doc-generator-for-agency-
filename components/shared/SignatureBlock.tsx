'use client';

import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';

export default function SignatureBlock() {
  const { language } = useApp();
  return (
    <div className="signature-block">
      <div className="signature-row">
        <div className="signature-col">
          <div className="signature-line" contentEditable suppressContentEditableWarning />
          <div className="signature-meta">
            <div className="signature-name">{t(language, 'clientSignature')}</div>
            <div className="signature-date">{t(language, 'date')}: _______________</div>
          </div>
        </div>
        <div className="signature-col">
          <div className="signature-line" contentEditable suppressContentEditableWarning />
          <div className="signature-meta">
            <div className="signature-name">{t(language, 'agencySignature')}</div>
            <div className="signature-subname">AMMAR SHAIKH — TechyBoy</div>
            <div className="signature-date">{t(language, 'date')}: _______________</div>
          </div>
        </div>
      </div>
    </div>
  );
}
