export type Language = 'en' | 'hi' | 'gu';
export type FontFamily = 'inter' | 'manrope' | 'poppins';
export type Module = 'dashboard' | 'contract' | 'welcome' | 'invoice' | 'portal' | 'thankyou';

export type ContractTone = 'luxury' | 'startup' | 'corporate' | 'shopkeeper';
export type WelcomeTone = 'corporate' | 'luxury' | 'startup';
export type WelcomeFormat = 'whatsapp' | 'email';
export type ThankYouTone = 'luxury' | 'corporate' | 'friendly';
export type ThankYouFormat = 'whatsapp' | 'email';
export type PaymentStatus = 'paid' | 'pending' | 'partial';

export interface ContractData {
  clientName: string;
  clientCompany: string;
  projectName: string;
  projectType: string;
  projectCost: number;
  advanceAmount: number;
  remainingAmount: number;
  deadline: string;
  revisions: number;
  gstPercentage: number;
  scopeOfWork: string;
  additionalNotes: string;
  companyAddress: string;
  socialLinks: string;
  tone: ContractTone;
}

export interface WelcomeData {
  clientName: string;
  projectType: string;
  estimatedTimeline: string;
  companyName: string;
  contactDetails: string;
  notes: string;
  tone: WelcomeTone;
  format: WelcomeFormat;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  clientName: string;
  projectName: string;
  lineItems: InvoiceLineItem[];
  gstPercentage: number;
  paymentStatus: PaymentStatus;
  advancePaid: number;
  companyAddress: string;
  socialLinks: string;
  invoiceDate: string;
  dueDate: string;
}

export interface PortalFile {
  id: string;
  name: string;
  status: 'delivered' | 'pending' | 'revision';
}

export interface PortalTimelineEvent {
  id: string;
  label: string;
  date: string;
  done: boolean;
}

export interface PortalData {
  clientName: string;
  projectName: string;
  progressPercentage: number;
  timeline: PortalTimelineEvent[];
  files: PortalFile[];
  notes: string;
  contactDetails: string;
}

export interface ThankYouData {
  clientName: string;
  projectName: string;
  deliveryDate: string;
  notes: string;
  tone: ThankYouTone;
  format: ThankYouFormat;
}

export interface AppState {
  language: Language;
  fontFamily: FontFamily;
  logoUrl: string | null;
  activeModule: Module;
  setLanguage: (lang: Language) => void;
  setFontFamily: (font: FontFamily) => void;
  setLogoUrl: (url: string | null) => void;
  setActiveModule: (mod: Module) => void;
}
