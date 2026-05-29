'use client';

import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { ThankYouData, ThankYouTone, ThankYouFormat } from '@/types';
import FloatingInput from '@/components/ui/FloatingInput';
import FloatingTextarea from '@/components/ui/FloatingTextarea';
import FloatingSelect from '@/components/ui/FloatingSelect';
import Button from '@/components/ui/Button';
import { Heart } from 'lucide-react';

interface ThankYouFormProps {
  data: ThankYouData;
  onChange: (d: ThankYouData) => void;
  onGenerate: () => void;
}

export default function ThankYouForm({ data, onChange, onGenerate }: ThankYouFormProps) {
  const { language } = useApp();
  const set = (field: keyof ThankYouData, value: string) => onChange({ ...data, [field]: value });

  return (
    <div className="module-form">
      <div className="form-section-title">
        <Heart size={16} />
        {t(language, 'thankYouTitle')}
      </div>

      <div className="form-grid-2">
        <FloatingInput id="ty-client" label={t(language, 'clientName')} value={data.clientName} onChange={(e) => set('clientName', e.target.value)} />
        <FloatingInput id="ty-project" label={t(language, 'projectName')} value={data.projectName} onChange={(e) => set('projectName', e.target.value)} />
        <FloatingInput id="ty-delivery" label={t(language, 'deliveryDate')} type="date" value={data.deliveryDate} onChange={(e) => set('deliveryDate', e.target.value)} />
      </div>

      <FloatingTextarea id="ty-notes" label={t(language, 'notes')} value={data.notes} onChange={(e) => set('notes', e.target.value)} />

      <div className="form-grid-2">
        <FloatingSelect
          id="ty-tone"
          label={t(language, 'tone')}
          value={data.tone}
          onChange={(e) => set('tone', e.target.value as ThankYouTone)}
          options={[
            { value: 'luxury', label: t(language, 'luxury') },
            { value: 'corporate', label: t(language, 'corporate') },
            { value: 'friendly', label: t(language, 'friendly') },
          ]}
        />
        <FloatingSelect
          id="ty-format"
          label={t(language, 'format')}
          value={data.format}
          onChange={(e) => set('format', e.target.value as ThankYouFormat)}
          options={[
            { value: 'whatsapp', label: t(language, 'whatsapp') },
            { value: 'email', label: t(language, 'email') },
          ]}
        />
      </div>

      <Button variant="gold" size="lg" fullWidth icon={<Heart size={16} />} onClick={onGenerate}>
        {t(language, 'generateDocument')}
      </Button>
    </div>
  );
}
