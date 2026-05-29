'use client';

import { ThankYouData, Language } from '@/types';
import DocumentHeader from '@/components/shared/DocumentHeader';

function generateThankYouText(data: ThankYouData): string {
  const name = data.clientName || 'Valued Client';
  const project = data.projectName || 'your project';
  const delivery = data.deliveryDate ? new Date(data.deliveryDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : 'today';
  const notes = data.notes || '';

  if (data.format === 'whatsapp') {
    if (data.tone === 'luxury') {
      return `Dear ${name}, 🌟\n\nIt has been an absolute honour working with you on *${project}*.\n\nYour project has been delivered on ${delivery}, crafted with the highest level of attention and care our agency can offer.\n\n${notes ? `✨ ${notes}\n\n` : ''}We truly value the trust you placed in TechyBoy. This is not the end — it's the beginning of a long and prosperous partnership.\n\nWith sincere gratitude,\n*AMMAR SHAIKH*\n_TechyBoy Digital Agency_ 🏆`;
    }
    if (data.tone === 'corporate') {
      return `Dear ${name},\n\nThank you for choosing TechyBoy for *${project}*.\n\nWe are pleased to confirm that the project has been successfully delivered on ${delivery}. It was a professional pleasure working with you.\n\n${notes ? `📋 ${notes}\n\n` : ''}We look forward to serving you again.\n\nRegards,\n*AMMAR SHAIKH | TechyBoy*`;
    }
    return `Hey ${name}! 🎉\n\nYour *${project}* is officially done and delivered on ${delivery}!\n\nHad so much fun working on this. You're an awesome client!\n\n${notes ? `💡 ${notes}\n\n` : ''}Can't wait for our next project together! 🚀\n\nCheers,\n*Ammar @ TechyBoy* 😊`;
  }

  // Email format
  if (data.tone === 'luxury') {
    return `Subject: Thank You — ${project} Successfully Delivered\n\nDear ${name},\n\nIt is with immense pride and gratitude that we write to you upon the successful delivery of ${project} on ${delivery}.\n\nWorking with you has been a remarkable privilege. At TechyBoy, we pour our craft and expertise into every engagement, and your project was no exception.\n\n${notes ? `Additional Notes:\n${notes}\n\n` : ''}We sincerely hope the deliverables exceed your expectations. Should you require any future services, modifications, or a new creative vision, we are always at your service.\n\nThank you for your trust and partnership.\n\nWith warmest regards,\n\nAMMAR SHAIKH\nFounder & Creative Director\nTechyBoy Digital Agency`;
  }
  if (data.tone === 'corporate') {
    return `Subject: Project Delivery Confirmation — ${project}\n\nDear ${name},\n\nThis is to formally confirm the successful delivery of ${project} on ${delivery}.\n\nOn behalf of TechyBoy, I would like to express our sincere appreciation for the opportunity to work with you. We are committed to maintaining the highest standards of service.\n\n${notes ? `Notes:\n${notes}\n\n` : ''}Should you have any feedback or require further assistance, please do not hesitate to reach out.\n\nBest regards,\nAMMAR SHAIKH\nTechyBoy`;
  }
  return `Subject: 🎉 Your ${project} is Delivered!\n\nHey ${name}!\n\nBig news — your ${project} is officially wrapped up and delivered on ${delivery}! 🎊\n\nIt was genuinely a pleasure working with you. You made the whole process smooth and enjoyable.\n\n${notes ? `Quick note: ${notes}\n\n` : ''}Don't hesitate to reach out if you need anything at all. Looking forward to working together again!\n\nWarmly,\nAmmar\nTechyBoy`;
}

interface ThankYouPreviewProps {
  data: ThankYouData;
  language: Language;
}

export default function ThankYouPreview({ data, language }: ThankYouPreviewProps) {
  const text = generateThankYouText(data);

  return (
    <div id="thankyou-preview" className="document-preview">
      <DocumentHeader title="THANK YOU MESSAGE" />
      <div className="doc-divider-gold" />

      <div className="message-preview-meta">
        <span className="message-badge">{data.format === 'whatsapp' ? '💬 WhatsApp Format' : '📧 Email Format'}</span>
        <span className="message-tone-badge">{data.tone?.toUpperCase()} TONE</span>
      </div>

      <div
        className="message-body"
        contentEditable
        suppressContentEditableWarning
        style={{ whiteSpace: 'pre-wrap' }}
      >
        {text}
      </div>

      <div className="doc-footer">
        <span>TechyBoy</span>
        <span>AMMAR SHAIKH</span>
        <span>{new Date().toLocaleDateString('en-IN')}</span>
      </div>
    </div>
  );
}

export { generateThankYouText };
