'use client';

import { WelcomeData, Language } from '@/types';
import DocumentHeader from '@/components/shared/DocumentHeader';

function generateWelcomeText(data: WelcomeData, language: Language): string {
  const name = data.clientName || 'Valued Client';
  const project = data.projectType || 'your project';
  const timeline = data.estimatedTimeline || 'the agreed timeline';
  const company = data.companyName || 'your company';
  const contact = data.contactDetails || '';
  const notes = data.notes || '';

  if (data.format === 'whatsapp') {
    if (data.tone === 'luxury') {
      return `Dear ${name},\n\nWelcome to TechyBoy — where excellence meets execution. 🌟\n\nWe are truly honoured to be trusted with ${project} for ${company}. Our team is fully committed to delivering a world-class result that exceeds your expectations.\n\n📋 *Project:* ${project}\n⏱️ *Timeline:* ${timeline}\n\n${notes ? `📝 *Notes:* ${notes}\n\n` : ''}Should you require anything, please don't hesitate to reach out.\n\n${contact ? `📞 ${contact}\n\n` : ''}With sincere regards,\n*AMMAR SHAIKH*\n_TechyBoy — Digital Agency_`;
    }
    if (data.tone === 'startup') {
      return `Hey ${name}! 🚀\n\nSuper excited to have you on board at TechyBoy! Let's build something incredible together.\n\n🎯 *Project:* ${project}\n⏱️ *Timeline:* ${timeline}\n\n${notes ? `💡 *Notes:* ${notes}\n\n` : ''}We move fast and ship quality. You're in great hands!\n\n${contact ? `📲 ${contact}\n\n` : ''}Cheers,\n*Ammar @ TechyBoy* ✌️`;
    }
    return `Dear ${name},\n\nThank you for choosing TechyBoy for ${project}.\n\nWe have received your project brief and are ready to begin. Our team will maintain transparent communication throughout the engagement.\n\n📋 Project: ${project}\n📅 Timeline: ${timeline}\n${notes ? `📝 Notes: ${notes}\n` : ''}\n${contact ? `📞 ${contact}\n` : ''}\nBest regards,\nAMMAR SHAIKH | TechyBoy`;
  }

  // Email format
  if (data.tone === 'luxury') {
    return `Subject: Welcome to TechyBoy — ${project}\n\nDear ${name},\n\nIt is with great pleasure that we welcome you to TechyBoy. We are honoured to have been selected to execute ${project} for ${company}.\n\nOur agency operates with an unwavering commitment to excellence. Every detail of your project will be handled with the utmost care and professionalism.\n\nProject Overview:\n• Service: ${project}\n• Estimated Timeline: ${timeline}\n• Account Manager: AMMAR SHAIKH\n${notes ? `• Additional Notes: ${notes}\n` : ''}\nShould you have any questions or require immediate assistance, please do not hesitate to contact us.\n\n${contact ? `Contact: ${contact}\n` : ''}\nYours sincerely,\n\nAMMAR SHAIKH\nFounder & Creative Director\nTechyBoy Digital Agency`;
  }
  if (data.tone === 'startup') {
    return `Subject: 🚀 Welcome to TechyBoy!\n\nHey ${name}!\n\nWelcome! We're absolutely thrilled to have ${company} working with us. This is going to be epic.\n\nHere's what's happening:\n→ Project: ${project}\n→ Timeline: ${timeline}\n${notes ? `→ Notes: ${notes}\n` : ''}\nWe keep things fast, transparent, and fun. Expect regular updates and quick responses.\n\n${contact ? `Reach us anytime: ${contact}\n` : ''}\nLet's crush it! 🎯\n\nAmmar\nTechyBoy`;
  }
  return `Subject: Welcome — ${project}\n\nDear ${name},\n\nThank you for choosing TechyBoy. We look forward to working with you on ${project}.\n\nProject Details:\n• Service: ${project}\n• Timeline: ${timeline}\n• Client: ${company}\n${notes ? `• Notes: ${notes}\n` : ''}\nWe will keep you updated at every stage. Please feel free to reach out with any queries.\n\n${contact ? `Contact: ${contact}\n` : ''}\nBest regards,\nAMMAR SHAIKH\nTechyBoy`;
}

interface WelcomePreviewProps {
  data: WelcomeData;
  language: Language;
}

export default function WelcomePreview({ data, language }: WelcomePreviewProps) {
  const text = generateWelcomeText(data, language);

  return (
    <div id="welcome-preview" className="document-preview">
      <DocumentHeader title="WELCOME MESSAGE" />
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

export { generateWelcomeText };
