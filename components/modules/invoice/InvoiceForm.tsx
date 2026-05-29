'use client';

import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';
import { InvoiceData, InvoiceLineItem, PaymentStatus } from '@/types';
import FloatingInput from '@/components/ui/FloatingInput';
import FloatingSelect from '@/components/ui/FloatingSelect';
import FloatingTextarea from '@/components/ui/FloatingTextarea';
import Button from '@/components/ui/Button';
import { Receipt, Plus, Trash2 } from 'lucide-react';

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (d: InvoiceData) => void;
  onGenerate: () => void;
}

export default function InvoiceForm({ data, onChange, onGenerate }: InvoiceFormProps) {
  const { language } = useApp();
  const set = (field: keyof InvoiceData, value: any) => onChange({ ...data, [field]: value });

  const addItem = () => {
    const newItem: InvoiceLineItem = { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0 };
    set('lineItems', [...data.lineItems, newItem]);
  };

  const removeItem = (id: string) => set('lineItems', data.lineItems.filter((i) => i.id !== id));

  const updateItem = (id: string, field: keyof InvoiceLineItem, value: string | number) => {
    set('lineItems', data.lineItems.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const subtotal = data.lineItems.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const gst = data.gstPercentage || 18;
  const gstAmt = (subtotal * gst) / 100;
  const total = subtotal + gstAmt;
  const due = total - (data.advancePaid || 0);

  return (
    <div className="module-form">
      <div className="form-section-title">
        <Receipt size={16} />
        {t(language, 'invoiceTitle')}
      </div>

      <div className="form-grid-2">
        <FloatingInput id="inv-num" label={t(language, 'invoiceNumber')} value={data.invoiceNumber} onChange={(e) => set('invoiceNumber', e.target.value)} />
        <FloatingInput id="inv-client" label={t(language, 'clientName')} value={data.clientName} onChange={(e) => set('clientName', e.target.value)} />
        <FloatingInput id="inv-project" label={t(language, 'projectName')} value={data.projectName} onChange={(e) => set('projectName', e.target.value)} />
        <FloatingInput id="inv-date" label={t(language, 'invoiceDate')} type="date" value={data.invoiceDate} onChange={(e) => set('invoiceDate', e.target.value)} />
        <FloatingInput id="inv-due" label={t(language, 'dueDate')} type="date" value={data.dueDate} onChange={(e) => set('dueDate', e.target.value)} />
        <FloatingSelect
          id="inv-status"
          label={t(language, 'paymentStatus')}
          value={data.paymentStatus}
          onChange={(e) => set('paymentStatus', e.target.value as PaymentStatus)}
          options={[
            { value: 'pending', label: t(language, 'pending') },
            { value: 'paid', label: t(language, 'paid') },
            { value: 'partial', label: t(language, 'partial') },
          ]}
        />
        <FloatingInput id="inv-gst" label={t(language, 'gstPercentage')} type="number" value={data.gstPercentage} onChange={(e) => set('gstPercentage', parseFloat(e.target.value) || 18)} />
        <FloatingInput id="inv-advance" label={t(language, 'advancePaid')} type="number" value={data.advancePaid} onChange={(e) => set('advancePaid', parseFloat(e.target.value) || 0)} />
      </div>

      {/* Line Items */}
      <div className="line-items-section">
        <div className="line-items-header">
          <span>{t(language, 'services')}</span>
        </div>
        {data.lineItems.map((item, idx) => (
          <div key={item.id} className="line-item-row">
            <FloatingInput
              id={`item-desc-${item.id}`}
              label={`${t(language, 'description')} ${idx + 1}`}
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
              className="flex-1"
            />
            <FloatingInput
              id={`item-qty-${item.id}`}
              label={t(language, 'quantity')}
              type="number"
              value={item.quantity}
              onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
              className="w-20"
            />
            <FloatingInput
              id={`item-price-${item.id}`}
              label={t(language, 'price')}
              type="number"
              value={item.unitPrice}
              onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
              className="w-32"
            />
            <button className="remove-item-btn" onClick={() => removeItem(item.id)} title={t(language, 'removeItem')}>
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        <Button variant="ghost" size="sm" icon={<Plus size={14} />} onClick={addItem}>
          {t(language, 'addItem')}
        </Button>
      </div>

      {/* Totals */}
      <div className="calc-summary">
        <div className="calc-row"><span>{t(language, 'subtotal')}</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
        <div className="calc-row"><span>GST ({gst}%)</span><span>₹{gstAmt.toLocaleString('en-IN')}</span></div>
        <div className="calc-row"><span>Advance Paid</span><span>₹{(data.advancePaid || 0).toLocaleString('en-IN')}</span></div>
        <div className="calc-row total-row"><span>{t(language, 'total')}</span><span>₹{total.toLocaleString('en-IN')}</span></div>
        <div className="calc-row due-row"><span>{t(language, 'dueAmount')}</span><span>₹{due.toLocaleString('en-IN')}</span></div>
      </div>

      <FloatingInput id="inv-address" label={t(language, 'companyAddress')} value={data.companyAddress} onChange={(e) => set('companyAddress', e.target.value)} />
      <FloatingInput id="inv-social" label={t(language, 'socialLinks')} value={data.socialLinks} onChange={(e) => set('socialLinks', e.target.value)} />

      <Button variant="gold" size="lg" fullWidth icon={<Receipt size={16} />} onClick={onGenerate}>
        {t(language, 'generateDocument')}
      </Button>
    </div>
  );
}
