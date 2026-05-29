'use client';

import { InvoiceData, Language } from '@/types';
import DocumentHeader from '@/components/shared/DocumentHeader';
import Badge from '@/components/ui/Badge';

interface InvoicePreviewProps {
  data: InvoiceData;
  language: Language;
}

export default function InvoicePreview({ data, language }: InvoicePreviewProps) {
  const subtotal = data.lineItems.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const gst = data.gstPercentage || 18;
  const gstAmt = (subtotal * gst) / 100;
  const total = subtotal + gstAmt;
  const due = total - (data.advancePaid || 0);

  return (
    <div id="invoice-preview" className="document-preview invoice-preview">
      {/* Invoice Top Bar */}
      <div className="invoice-top">
        <DocumentHeader
          title="TAX INVOICE"
          docNumber={`Invoice #${data.invoiceNumber || 'TB-001'}`}
          date={data.invoiceDate ? new Date(data.invoiceDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
        />
      </div>

      <div className="doc-divider-gold" />

      {/* Invoice Meta Row */}
      <div className="invoice-meta-row">
        <div className="invoice-bill-to">
          <div className="invoice-label">BILL TO</div>
          <div className="invoice-client-name" contentEditable suppressContentEditableWarning>{data.clientName || '—'}</div>
          <div className="invoice-project" contentEditable suppressContentEditableWarning>{data.projectName || '—'}</div>
        </div>
        <div className="invoice-status-col">
          <Badge status={data.paymentStatus} />
          {data.dueDate && (
            <div className="invoice-due-date">Due: {new Date(data.dueDate).toLocaleDateString('en-IN')}</div>
          )}
        </div>
      </div>

      {/* Line Items Table */}
      <table className="doc-table invoice-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.lineItems.length > 0 ? (
            data.lineItems.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1}</td>
                <td contentEditable suppressContentEditableWarning>{item.description || '—'}</td>
                <td contentEditable suppressContentEditableWarning>{item.quantity}</td>
                <td contentEditable suppressContentEditableWarning>₹{item.unitPrice.toLocaleString('en-IN')}</td>
                <td>₹{(item.quantity * item.unitPrice).toLocaleString('en-IN')}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan={5} className="text-center text-gray-400">No items added</td></tr>
          )}
        </tbody>
      </table>

      {/* Totals Block */}
      <div className="invoice-totals">
        <div className="totals-table">
          <div className="total-row-line">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="total-row-line">
            <span>GST ({gst}%)</span>
            <span>₹{gstAmt.toLocaleString('en-IN')}</span>
          </div>
          <div className="total-row-line grand-total">
            <span>TOTAL</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>
          <div className="total-row-line">
            <span>Advance Paid</span>
            <span>₹{(data.advancePaid || 0).toLocaleString('en-IN')}</span>
          </div>
          <div className="total-row-line due-total">
            <span>AMOUNT DUE</span>
            <span>₹{due.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="doc-footer">
        <span contentEditable suppressContentEditableWarning>{data.socialLinks || 'www.techyboy.in'}</span>
        <span>TechyBoy | AMMAR SHAIKH</span>
        <span contentEditable suppressContentEditableWarning>{data.companyAddress || 'India'}</span>
      </div>
    </div>
  );
}
