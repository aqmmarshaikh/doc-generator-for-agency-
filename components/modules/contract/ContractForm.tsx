'use client';

import { useState } from 'react';
import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { ContractData, ContractTone } from '@/types';
import FloatingInput from '@/components/ui/FloatingInput';
import FloatingTextarea from '@/components/ui/FloatingTextarea';
import FloatingSelect from '@/components/ui/FloatingSelect';
import Button from '@/components/ui/Button';
import { FileSignature } from 'lucide-react';

interface ContractFormProps {
  data: ContractData;
  onChange: (d: ContractData) => void;
  onGenerate: () => void;
}

const tones: ContractTone[] = ['luxury', 'startup', 'corporate', 'shopkeeper'];

export default function ContractForm({ data, onChange, onGenerate }: ContractFormProps) {
  const { language } = useApp();

  const set = (field: keyof ContractData, value: string | number | ContractTone) =>
    onChange({ ...data, [field]: value });

  const gst = data.gstPercentage || 18;
  const gstAmount = (data.projectCost * gst) / 100;
  const totalWithGst = data.projectCost + gstAmount;

  return (
    <div className="module-form">
      <div className="form-section-title">
        <FileSignature size={16} />
        {t(language, 'contractTitle')}
      </div>

      <div className="form-grid-2">
        <FloatingInput
          id="client-name"
          label={t(language, 'clientName')}
          value={data.clientName}
          onChange={(e) => set('clientName', e.target.value)}
        />
        <FloatingInput
          id="client-company"
          label={t(language, 'companyName')}
          value={data.clientCompany}
          onChange={(e) => set('clientCompany', e.target.value)}
        />
        <FloatingInput
          id="project-name"
          label={t(language, 'projectName')}
          value={data.projectName}
          onChange={(e) => set('projectName', e.target.value)}
        />
        <FloatingInput
          id="project-type"
          label={t(language, 'projectType')}
          value={data.projectType}
          onChange={(e) => set('projectType', e.target.value)}
        />
        <FloatingInput
          id="project-cost"
          label={t(language, 'projectCost')}
          type="number"
          value={data.projectCost || ''}
          onChange={(e) => set('projectCost', parseFloat(e.target.value) || 0)}
        />
        <FloatingInput
          id="advance-amount"
          label={t(language, 'advanceAmount')}
          type="number"
          value={data.advanceAmount || ''}
          onChange={(e) => {
            const adv = parseFloat(e.target.value) || 0;
            onChange({ ...data, advanceAmount: adv, remainingAmount: data.projectCost - adv });
          }}
        />
        <FloatingInput
          id="remaining-amount"
          label={t(language, 'remainingAmount')}
          type="number"
          value={data.remainingAmount || ''}
          readOnly
        />
        <FloatingInput
          id="deadline"
          label={t(language, 'deadline')}
          type="date"
          value={data.deadline}
          onChange={(e) => set('deadline', e.target.value)}
        />
        <FloatingInput
          id="revisions"
          label={t(language, 'revisions')}
          type="number"
          value={data.revisions || ''}
          onChange={(e) => set('revisions', parseInt(e.target.value) || 0)}
        />
        <FloatingInput
          id="gst"
          label={t(language, 'gstPercentage')}
          type="number"
          value={data.gstPercentage || 18}
          onChange={(e) => set('gstPercentage', parseFloat(e.target.value) || 18)}
        />
      </div>

      {/* GST Summary */}
      <div className="calc-summary">
        <div className="calc-row">
          <span>Project Cost</span>
          <span>₹{data.projectCost.toLocaleString('en-IN')}</span>
        </div>
        <div className="calc-row">
          <span>GST ({gst}%)</span>
          <span>₹{gstAmount.toLocaleString('en-IN')}</span>
        </div>
        <div className="calc-row total-row">
          <span>{t(language, 'total')}</span>
          <span>₹{totalWithGst.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <FloatingSelect
        id="tone"
        label={t(language, 'tone')}
        value={data.tone}
        onChange={(e) => set('tone', e.target.value as ContractTone)}
        options={[
          { value: 'luxury', label: t(language, 'luxury') },
          { value: 'startup', label: t(language, 'startup') },
          { value: 'corporate', label: t(language, 'corporate') },
          { value: 'shopkeeper', label: t(language, 'shopkeeperFriendly') },
        ]}
      />

      <FloatingTextarea
        id="scope"
        label={t(language, 'scopeOfWork')}
        value={data.scopeOfWork}
        onChange={(e) => set('scopeOfWork', e.target.value)}
      />
      <FloatingTextarea
        id="notes"
        label={t(language, 'additionalNotes')}
        value={data.additionalNotes}
        onChange={(e) => set('additionalNotes', e.target.value)}
      />
      <FloatingInput
        id="address"
        label={t(language, 'companyAddress')}
        value={data.companyAddress}
        onChange={(e) => set('companyAddress', e.target.value)}
      />
      <FloatingInput
        id="social"
        label={t(language, 'socialLinks')}
        value={data.socialLinks}
        onChange={(e) => set('socialLinks', e.target.value)}
      />

      <Button variant="gold" size="lg" fullWidth icon={<FileSignature size={16} />} onClick={onGenerate}>
        {t(language, 'generateDocument')}
      </Button>
    </div>
  );
}
