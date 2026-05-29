'use client';

import DocumentHeader from '@/components/shared/DocumentHeader';
import SignatureBlock from '@/components/shared/SignatureBlock';
import { ContractData, Language } from '@/types';
import { t } from '@/lib/translations';

interface ContractPreviewProps {
  data: ContractData;
  language: Language;
}

function getContractContent(data: ContractData, language: Language) {
  const gstAmt = (data.projectCost * (data.gstPercentage || 18)) / 100;
  const total = data.projectCost + gstAmt;
  const toneIntros: Record<string, string> = {
    luxury: `This Service Agreement ("Agreement") is entered into as of ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} between TechyBoy (hereinafter "Agency"), represented by AMMAR SHAIKH, and ${data.clientName || '[Client Name]'}${data.clientCompany ? ` of ${data.clientCompany}` : ''} (hereinafter "Client"). Both parties agree to uphold the highest standards of professionalism and excellence throughout this engagement.`,
    startup: `Hey ${data.clientName || 'there'}! 👋 We're super excited to work with you${data.clientCompany ? ` at ${data.clientCompany}` : ''}! This agreement outlines the terms for your ${data.projectName || 'project'} with TechyBoy. Let's build something amazing together! This document was created on ${new Date().toLocaleDateString('en-IN')}.`,
    corporate: `SERVICE AGREEMENT dated ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}. This Agreement is between TechyBoy (Agency) and ${data.clientName || '[Client]'}${data.clientCompany ? `, ${data.clientCompany}` : ''} (Client), collectively referred to as "the Parties." This Agreement sets out the terms and conditions under which the Agency shall provide digital services to the Client.`,
    shopkeeper: `नमस्ते ${data.clientName || 'Ji'}! TechyBoy की तरफ से आपका स्वागत है। यह Agreement आपके ${data.projectName || 'project'} के लिए है। हम मिलकर काम करेंगे और आपको best service देंगे। Date: ${new Date().toLocaleDateString('en-IN')}.`,
  };
  return toneIntros[data.tone] || toneIntros.luxury;
}

export default function ContractPreview({ data, language }: ContractPreviewProps) {
  const gst = data.gstPercentage || 18;
  const gstAmt = (data.projectCost * gst) / 100;
  const total = data.projectCost + gstAmt;

  return (
    <div id="contract-preview" className="document-preview">
      <DocumentHeader
        title="CLIENT SERVICE AGREEMENT"
        docNumber={`Contract #TB-${Date.now().toString().slice(-6)}`}
        date={new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
      />

      <div className="doc-divider-gold" />

      {/* Agreement Intro */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'agreementIntro')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          {getContractContent(data, language)}
        </p>
      </section>

      {/* Parties Table */}
      <table className="doc-table">
        <tbody>
          <tr>
            <td className="doc-table-label">Client Name</td>
            <td contentEditable suppressContentEditableWarning>{data.clientName || '—'}</td>
            <td className="doc-table-label">Agency</td>
            <td>TechyBoy | AMMAR SHAIKH</td>
          </tr>
          <tr>
            <td className="doc-table-label">Company</td>
            <td contentEditable suppressContentEditableWarning>{data.clientCompany || '—'}</td>
            <td className="doc-table-label">Address</td>
            <td contentEditable suppressContentEditableWarning>{data.companyAddress || '—'}</td>
          </tr>
          <tr>
            <td className="doc-table-label">Project</td>
            <td contentEditable suppressContentEditableWarning>{data.projectName || '—'}</td>
            <td className="doc-table-label">Type</td>
            <td contentEditable suppressContentEditableWarning>{data.projectType || '—'}</td>
          </tr>
        </tbody>
      </table>

      {/* Scope */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'scopeSection')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          {data.scopeOfWork || 'The Agency shall provide the following services as mutually agreed upon by both parties. Any work outside this scope shall require a separate written agreement and additional payment.'}
        </p>
      </section>

      {/* Timeline */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'timelineSection')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          Project delivery deadline: <strong>{data.deadline || '_______________'}</strong>. The Agency shall work diligently to meet the agreed timeline. Delays caused by the Client's failure to provide required materials or feedback shall not be counted against the Agency.
        </p>
      </section>

      {/* Payment Terms */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'paymentSection')}
        </h2>
        <table className="doc-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td contentEditable suppressContentEditableWarning>Project Cost</td>
              <td contentEditable suppressContentEditableWarning>₹{data.projectCost.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td contentEditable suppressContentEditableWarning>Advance Payment</td>
              <td contentEditable suppressContentEditableWarning>₹{data.advanceAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td contentEditable suppressContentEditableWarning>Remaining Amount</td>
              <td contentEditable suppressContentEditableWarning>₹{data.remainingAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td contentEditable suppressContentEditableWarning>GST ({gst}%)</td>
              <td contentEditable suppressContentEditableWarning>₹{gstAmt.toLocaleString('en-IN')}</td>
            </tr>
            <tr className="table-total-row">
              <td><strong>Total (Incl. GST)</strong></td>
              <td><strong>₹{total.toLocaleString('en-IN')}</strong></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Revision Policy */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'revisionSection')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          This agreement includes <strong>{data.revisions || 2}</strong> round(s) of revisions. Additional revisions beyond this limit will be billed at the Agency's standard hourly rate. Revisions must be submitted in writing within 7 days of delivery.
        </p>
      </section>

      {/* Ownership Rights */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'ownershipSection')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          Full ownership of all deliverables shall transfer to the Client upon receipt of complete payment. Until then, TechyBoy retains all intellectual property rights. The Agency reserves the right to display the work in its portfolio unless otherwise agreed in writing.
        </p>
      </section>

      {/* Cancellation */}
      <section className="doc-section">
        <h2 className="doc-section-title" contentEditable suppressContentEditableWarning>
          {t(language, 'cancellationSection')}
        </h2>
        <p className="doc-body" contentEditable suppressContentEditableWarning>
          The advance payment is non-refundable. If the Client cancels the project after work has commenced, the Client shall pay for all work completed to date. The Agency may terminate this agreement with 7 days written notice if the Client fails to make timely payment.
        </p>
      </section>

      {/* Notes */}
      {data.additionalNotes && (
        <section className="doc-section">
          <h2 className="doc-section-title">Additional Notes</h2>
          <p className="doc-body" contentEditable suppressContentEditableWarning>
            {data.additionalNotes}
          </p>
        </section>
      )}

      {/* Signature */}
      <section className="doc-section">
        <h2 className="doc-section-title">{t(language, 'signatureSection')}</h2>
        <SignatureBlock />
      </section>

      {/* Footer */}
      <div className="doc-footer">
        <span>{data.socialLinks || 'www.techyboy.in'}</span>
        <span>TechyBoy | AMMAR SHAIKH</span>
        <span>{data.companyAddress || 'India'}</span>
      </div>
    </div>
  );
}
