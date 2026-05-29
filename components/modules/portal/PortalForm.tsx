'use client';

import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { PortalData, PortalFile, PortalTimelineEvent } from '@/types';
import FloatingInput from '@/components/ui/FloatingInput';
import FloatingTextarea from '@/components/ui/FloatingTextarea';
import Button from '@/components/ui/Button';
import FloatingSelect from '@/components/ui/FloatingSelect';
import { Globe, Plus, Trash2 } from 'lucide-react';

interface PortalFormProps {
  data: PortalData;
  onChange: (d: PortalData) => void;
  onGenerate: () => void;
}

export default function PortalForm({ data, onChange, onGenerate }: PortalFormProps) {
  const { language } = useApp();
  const set = (field: keyof PortalData, value: any) => onChange({ ...data, [field]: value });

  const addFile = () => {
    const f: PortalFile = { id: Date.now().toString(), name: '', status: 'pending' };
    set('files', [...data.files, f]);
  };

  const addMilestone = () => {
    const m: PortalTimelineEvent = { id: Date.now().toString(), label: '', date: '', done: false };
    set('timeline', [...data.timeline, m]);
  };

  const removeFile = (id: string) => set('files', data.files.filter((f) => f.id !== id));
  const removeMs = (id: string) => set('timeline', data.timeline.filter((m) => m.id !== id));

  const updateFile = (id: string, field: keyof PortalFile, value: any) =>
    set('files', data.files.map((f) => (f.id === id ? { ...f, [field]: value } : f)));

  const updateMs = (id: string, field: keyof PortalTimelineEvent, value: any) =>
    set('timeline', data.timeline.map((m) => (m.id === id ? { ...m, [field]: value } : m)));

  return (
    <div className="module-form">
      <div className="form-section-title">
        <Globe size={16} />
        {t(language, 'portalTitle')}
      </div>

      <div className="form-grid-2">
        <FloatingInput id="p-client" label={t(language, 'clientName')} value={data.clientName} onChange={(e) => set('clientName', e.target.value)} />
        <FloatingInput id="p-project" label={t(language, 'projectName')} value={data.projectName} onChange={(e) => set('projectName', e.target.value)} />
        <FloatingInput id="p-progress" label={t(language, 'progressPercentage')} type="number" min={0} max={100} value={data.progressPercentage} onChange={(e) => set('progressPercentage', parseInt(e.target.value) || 0)} />
        <FloatingInput id="p-contact" label={t(language, 'contactDetails')} value={data.contactDetails} onChange={(e) => set('contactDetails', e.target.value)} />
      </div>

      <FloatingTextarea id="p-notes" label={t(language, 'notes')} value={data.notes} onChange={(e) => set('notes', e.target.value)} />

      {/* Timeline */}
      <div className="line-items-section">
        <div className="line-items-header"><span>Project Timeline</span></div>
        {data.timeline.map((ms, idx) => (
          <div key={ms.id} className="line-item-row">
            <FloatingInput
              id={`ms-label-${ms.id}`}
              label={`${t(language, 'milestoneLabel')} ${idx + 1}`}
              value={ms.label}
              onChange={(e) => updateMs(ms.id, 'label', e.target.value)}
              className="flex-1"
            />
            <FloatingInput
              id={`ms-date-${ms.id}`}
              label={t(language, 'milestoneDate')}
              type="date"
              value={ms.date}
              onChange={(e) => updateMs(ms.id, 'date', e.target.value)}
              className="w-40"
            />
            <label className="ms-done-label">
              <input type="checkbox" checked={ms.done} onChange={(e) => updateMs(ms.id, 'done', e.target.checked)} />
              Done
            </label>
            <button className="remove-item-btn" onClick={() => removeMs(ms.id)}><Trash2 size={14} /></button>
          </div>
        ))}
        <Button variant="ghost" size="sm" icon={<Plus size={14} />} onClick={addMilestone}>{t(language, 'addMilestone')}</Button>
      </div>

      {/* Files */}
      <div className="line-items-section">
        <div className="line-items-header"><span>Deliverables / Files</span></div>
        {data.files.map((file, idx) => (
          <div key={file.id} className="line-item-row">
            <FloatingInput
              id={`file-name-${file.id}`}
              label={`${t(language, 'fileName')} ${idx + 1}`}
              value={file.name}
              onChange={(e) => updateFile(file.id, 'name', e.target.value)}
              className="flex-1"
            />
            <FloatingSelect
              id={`file-status-${file.id}`}
              label={t(language, 'fileStatus')}
              value={file.status}
              onChange={(e) => updateFile(file.id, 'status', e.target.value)}
              className="w-36"
              options={[
                { value: 'delivered', label: t(language, 'deliveredStatus') },
                { value: 'pending', label: t(language, 'pendingStatus') },
                { value: 'revision', label: t(language, 'revisionStatus') },
              ]}
            />
            <button className="remove-item-btn" onClick={() => removeFile(file.id)}><Trash2 size={14} /></button>
          </div>
        ))}
        <Button variant="ghost" size="sm" icon={<Plus size={14} />} onClick={addFile}>{t(language, 'addFile')}</Button>
      </div>

      <Button variant="gold" size="lg" fullWidth icon={<Globe size={16} />} onClick={onGenerate}>
        {t(language, 'generateDocument')}
      </Button>
    </div>
  );
}
