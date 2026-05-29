'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/components/layout/ThemeProvider';
import { t } from '@/lib/translations';

// Module components
import ContractForm from '@/components/modules/contract/ContractForm';
import ContractPreview from '@/components/modules/contract/ContractPreview';
import WelcomeForm from '@/components/modules/welcome/WelcomeForm';
import WelcomePreview, { generateWelcomeText } from '@/components/modules/welcome/WelcomePreview';
import InvoiceForm from '@/components/modules/invoice/InvoiceForm';
import InvoicePreview from '@/components/modules/invoice/InvoicePreview';
import PortalForm from '@/components/modules/portal/PortalForm';
import PortalPreview from '@/components/modules/portal/PortalPreview';
import ThankYouForm from '@/components/modules/thankyou/ThankYouForm';
import ThankYouPreview, { generateThankYouText } from '@/components/modules/thankyou/ThankYouPreview';
import ExportToolbar from '@/components/ui/ExportToolbar';

import {
  ContractData, WelcomeData, InvoiceData, PortalData, ThankYouData, Module,
} from '@/types';

// Dashboard cards
import {
  FileSignature, MessageSquareHeart, Receipt, Globe, Heart,
  ArrowRight, Sparkles,
} from 'lucide-react';

const moduleCards = [
  { id: 'contract' as Module, icon: FileSignature, color: '#7C6EFA', bg: 'rgba(124,110,250,0.1)', desc: 'contractDesc', title: 'contractTitle' },
  { id: 'welcome' as Module, icon: MessageSquareHeart, color: '#4ECDC4', bg: 'rgba(78,205,196,0.1)', desc: 'welcomeDesc', title: 'welcomeTitle' },
  { id: 'invoice' as Module, icon: Receipt, color: '#FF6B9D', bg: 'rgba(255,107,157,0.1)', desc: 'invoiceDesc', title: 'invoiceTitle' },
  { id: 'portal' as Module, icon: Globe, color: '#45B7D1', bg: 'rgba(69,183,209,0.1)', desc: 'portalDesc', title: 'portalTitle' },
  { id: 'thankyou' as Module, icon: Heart, color: '#F7D374', bg: 'rgba(247,211,116,0.1)', desc: 'thankYouDesc', title: 'thankYouTitle' },
] as const;

// Default data
const defaultContract: ContractData = {
  clientName: '', clientCompany: '', projectName: '', projectType: '',
  projectCost: 0, advanceAmount: 0, remainingAmount: 0, deadline: '',
  revisions: 2, gstPercentage: 18, scopeOfWork: '', additionalNotes: '',
  companyAddress: '', socialLinks: '', tone: 'luxury',
};
const defaultWelcome: WelcomeData = {
  clientName: '', projectType: '', estimatedTimeline: '', companyName: 'TechyBoy',
  contactDetails: '', notes: '', tone: 'luxury', format: 'whatsapp',
};
const defaultInvoice: InvoiceData = {
  invoiceNumber: `TB-${Date.now().toString().slice(-5)}`,
  clientName: '', projectName: '',
  lineItems: [{ id: '1', description: '', quantity: 1, unitPrice: 0 }],
  gstPercentage: 18, paymentStatus: 'pending', advancePaid: 0,
  companyAddress: '', socialLinks: '',
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
};
const defaultPortal: PortalData = {
  clientName: '', projectName: '', progressPercentage: 0,
  timeline: [], files: [], notes: '', contactDetails: '',
};
const defaultThankYou: ThankYouData = {
  clientName: '', projectName: '', deliveryDate: new Date().toISOString().split('T')[0],
  notes: '', tone: 'luxury', format: 'whatsapp',
};

export default function AppPage() {
  const { language, activeModule, setActiveModule } = useApp();
  const [generated, setGenerated] = useState(false);

  const [contractData, setContractData] = useState<ContractData>(defaultContract);
  const [welcomeData, setWelcomeData] = useState<WelcomeData>(defaultWelcome);
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultInvoice);
  const [portalData, setPortalData] = useState<PortalData>(defaultPortal);
  const [thankYouData, setThankYouData] = useState<ThankYouData>(defaultThankYou);

  const handleGenerate = () => setGenerated(true);

  // Dashboard
  if (activeModule === 'dashboard') {
    return (
      <div className="dashboard-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="dashboard-hero"
        >
          <div className="dashboard-greeting">
            <Sparkles size={20} className="sparkle-icon" />
            Welcome back, AMMAR SHAIKH
          </div>
          <h1 className="dashboard-title">TechyBoy Agency OS</h1>
          <p className="dashboard-subtitle">
            Generate premium professional documents instantly. Select a module to begin.
          </p>
        </motion.div>

        <div className="module-cards-grid">
          {moduleCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4, type: 'spring', stiffness: 200 }}
                onClick={() => { setActiveModule(card.id); setGenerated(false); }}
                className="module-card"
                style={{ '--card-accent': card.color, '--card-bg': card.bg } as any}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="module-card-icon" style={{ background: card.bg }}>
                  <Icon size={24} style={{ color: card.color }} />
                </div>
                <div className="module-card-body">
                  <div className="module-card-title">{t(language, card.title)}</div>
                  <div className="module-card-desc">{t(language, card.desc)}</div>
                </div>
                <ArrowRight size={16} className="module-card-arrow" style={{ color: card.color }} />
              </motion.button>
            );
          })}
        </div>

        <div className="dashboard-stats">
          <div className="stat-item">
            <div className="stat-number">5</div>
            <div className="stat-label">Document Modules</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">Languages</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <div className="stat-label">Exports</div>
          </div>
        </div>
      </div>
    );
  }

  // Module pages
  const getPreviewId = () => {
    const map: Record<string, string> = {
      contract: 'contract-preview',
      welcome: 'welcome-preview',
      invoice: 'invoice-preview',
      portal: 'portal-preview',
      thankyou: 'thankyou-preview',
    };
    return map[activeModule] || 'doc-preview';
  };

  const getWhatsAppText = () => {
    if (activeModule === 'welcome') return generateWelcomeText(welcomeData, language);
    if (activeModule === 'thankyou') return generateThankYouText(thankYouData);
    return undefined;
  };

  const getFilename = () => {
    const names: Record<string, string> = {
      contract: `contract-${contractData.clientName || 'client'}`,
      welcome: `welcome-${welcomeData.clientName || 'client'}`,
      invoice: `invoice-${invoiceData.invoiceNumber || 'TB'}`,
      portal: `portal-${portalData.clientName || 'client'}`,
      thankyou: `thankyou-${thankYouData.clientName || 'client'}`,
    };
    return names[activeModule] || 'techyboy-doc';
  };

  return (
    <div className="module-page">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
          className="module-layout"
        >
          {/* Left: Form Panel */}
          <div className="form-panel">
            {activeModule === 'contract' && (
              <ContractForm data={contractData} onChange={setContractData} onGenerate={handleGenerate} />
            )}
            {activeModule === 'welcome' && (
              <WelcomeForm data={welcomeData} onChange={setWelcomeData} onGenerate={handleGenerate} />
            )}
            {activeModule === 'invoice' && (
              <InvoiceForm data={invoiceData} onChange={setInvoiceData} onGenerate={handleGenerate} />
            )}
            {activeModule === 'portal' && (
              <PortalForm data={portalData} onChange={setPortalData} onGenerate={handleGenerate} />
            )}
            {activeModule === 'thankyou' && (
              <ThankYouForm data={thankYouData} onChange={setThankYouData} onGenerate={handleGenerate} />
            )}
          </div>

          {/* Right: Preview Panel */}
          <div className="preview-panel">
            <div className="preview-panel-header">
              <span className="preview-label">
                {t(language, 'preview')}
              </span>
              <span className="edit-hint">{t(language, 'editAnywhere')}</span>
            </div>

            {generated ? (
              <>
                <ExportToolbar
                  previewId={getPreviewId()}
                  filename={getFilename()}
                  whatsappText={getWhatsAppText()}
                />
                <div className="preview-scroll-area">
                  {activeModule === 'contract' && <ContractPreview data={contractData} language={language} />}
                  {activeModule === 'welcome' && <WelcomePreview data={welcomeData} language={language} />}
                  {activeModule === 'invoice' && <InvoicePreview data={invoiceData} language={language} />}
                  {activeModule === 'portal' && <PortalPreview data={portalData} language={language} />}
                  {activeModule === 'thankyou' && <ThankYouPreview data={thankYouData} language={language} />}
                </div>
              </>
            ) : (
              <div className="preview-empty">
                <div className="preview-empty-icon">📄</div>
                <div className="preview-empty-title">Document Preview</div>
                <div className="preview-empty-sub">Fill in the form and click Generate to see your document</div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
