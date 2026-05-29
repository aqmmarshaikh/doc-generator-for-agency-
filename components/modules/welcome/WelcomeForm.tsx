'use client';

import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { WelcomeData, WelcomeTone, WelcomeFormat } from '@/types';
import FloatingInput from '@/components/ui/FloatingInput';
import FloatingTextarea from '@/components/ui/FloatingTextarea';
import FloatingSelect from '@/components/ui/FloatingSelect';
import Button from '@/components/ui/Button';
import { MessageSquareHeart } from 'lucide-react';

interface WelcomeFormProps {
  data: WelcomeData;
  onChange: (d: WelcomeData) => void;
  onGenerate: () => void;
}

export default function WelcomeForm({ data, onChange, onGenerate }: WelcomeFormProps) {
  const { language } = useApp();
  const set = (field: keyof WelcomeData, value: string) => onChange({ ...data, [field]: value });

  return (
    <div className="module-form">
      <div className="form-section-title">
        <MessageSquareHeart size={16} />
        {t(language, 'welcomeTitle')}
      </div>

      <div className="form-grid-2">
        <FloatingInput id="w-client" label={t(language, 'clientName')} value={data.clientName} onChange={(e) => set('clientName', e.target.value)} />
        <FloatingInput id="w-project" label={t(language, 'projectType')} value={data.projectType} onChange={(e) => set('projectType', e.target.value)} />
        <FloatingInput id="w-timeline" label={t(language, 'estimatedTimeline')} value={data.estimatedTimeline} onChange={(e) => set('estimatedTimeline', e.target.value)} />
        <FloatingInput id="w-company" label={t(language, 'companyName')} value={data.companyName} onChange={(e) => set('companyName', e.target.value)} />
        <FloatingInput id="w-contact" label={t(language, 'contactDetails')} value={data.contactDetails} onChange={(e) => set('contactDetails', e.target.value)} />
      </div>

      <FloatingTextarea id="w-notes" label={t(language, 'notes')} value={data.notes} onChange={(e) => set('notes', e.target.value)} />

      <div className="form-grid-2">
        <FloatingSelect
          id="w-tone"
          label={t(language, 'tone')}
          value={data.tone}
          onChange={(e) => set('tone', e.target.value as WelcomeTone)}
          options={[
            { value: 'corporate', label: t(language, 'corporate') },
            { value: 'luxury', label: t(language, 'luxury') },
            { value: 'startup', label: t(language, 'startup') },
          ]}
        />
        <FloatingSelect
          id="w-format"
          label={t(language, 'format')}
          value={data.format}
          onChange={(e) => set('format', e.target.value as WelcomeFormat)}
          options={[
            { value: 'whatsapp', label: t(language, 'whatsapp') },
            { value: 'email', label: t(language, 'email') },
          ]}
        />
      </div>

      <Button variant="gold" size="lg" fullWidth icon={<MessageSquareHeart size={16} />} onClick={onGenerate}>
        {t(language, 'generateDocument')}
      </Button>
    </div>
  );
}
