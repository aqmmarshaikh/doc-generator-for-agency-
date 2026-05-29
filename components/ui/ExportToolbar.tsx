'use client';

import { useState } from 'react';
import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { exportToPdf } from '@/lib/exportPdf';
import { exportToPng } from '@/lib/exportPng';
import { shareOnWhatsApp } from '@/lib/whatsapp';
import Button from './Button';
import { FileDown, Image, MessageCircle, Loader2 } from 'lucide-react';

interface ExportToolbarProps {
  previewId: string;
  filename?: string;
  whatsappText?: string;
}

export default function ExportToolbar({ previewId, filename = 'techyboy-doc', whatsappText }: ExportToolbarProps) {
  const { language } = useApp();
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pngLoading, setPngLoading] = useState(false);

  const handlePdf = async () => {
    setPdfLoading(true);
    await exportToPdf(previewId, `${filename}.pdf`);
    setPdfLoading(false);
  };

  const handlePng = async () => {
    setPngLoading(true);
    await exportToPng(previewId, `${filename}.png`);
    setPngLoading(false);
  };

  return (
    <div className="export-toolbar">
      <Button
        variant="secondary"
        size="sm"
        icon={pdfLoading ? <Loader2 size={14} className="animate-spin" /> : <FileDown size={14} />}
        onClick={handlePdf}
        loading={pdfLoading}
      >
        {t(language, 'downloadPdf')}
      </Button>
      <Button
        variant="secondary"
        size="sm"
        icon={pngLoading ? <Loader2 size={14} className="animate-spin" /> : <Image size={14} />}
        onClick={handlePng}
        loading={pngLoading}
      >
        {t(language, 'downloadPng')}
      </Button>
      {whatsappText && (
        <Button
          variant="gold"
          size="sm"
          icon={<MessageCircle size={14} />}
          onClick={() => shareOnWhatsApp(whatsappText)}
        >
          {t(language, 'shareWhatsApp')}
        </Button>
      )}
    </div>
  );
}
