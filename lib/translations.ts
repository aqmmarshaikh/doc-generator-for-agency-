import { Language } from '@/types';

type TranslationKey =
  | 'appName'
  | 'tagline'
  | 'dashboard'
  | 'contract'
  | 'welcome'
  | 'invoice'
  | 'portal'
  | 'thankyou'
  | 'generate'
  | 'preview'
  | 'downloadPdf'
  | 'downloadPng'
  | 'shareWhatsApp'
  | 'editAnywhere'
  | 'clientName'
  | 'companyName'
  | 'projectName'
  | 'projectType'
  | 'projectCost'
  | 'advanceAmount'
  | 'remainingAmount'
  | 'deadline'
  | 'revisions'
  | 'gstPercentage'
  | 'scopeOfWork'
  | 'additionalNotes'
  | 'companyAddress'
  | 'socialLinks'
  | 'tone'
  | 'estimatedTimeline'
  | 'contactDetails'
  | 'notes'
  | 'format'
  | 'invoiceNumber'
  | 'services'
  | 'quantity'
  | 'price'
  | 'paymentStatus'
  | 'advancePaid'
  | 'dueAmount'
  | 'invoiceDate'
  | 'dueDate'
  | 'progressPercentage'
  | 'deliveryDate'
  | 'addItem'
  | 'removeItem'
  | 'subtotal'
  | 'gstAmount'
  | 'total'
  | 'paid'
  | 'pending'
  | 'partial'
  | 'luxury'
  | 'startup'
  | 'corporate'
  | 'shopkeeperFriendly'
  | 'friendly'
  | 'whatsapp'
  | 'email'
  | 'contractTitle'
  | 'welcomeTitle'
  | 'invoiceTitle'
  | 'portalTitle'
  | 'thankYouTitle'
  | 'contractDesc'
  | 'welcomeDesc'
  | 'invoiceDesc'
  | 'portalDesc'
  | 'thankYouDesc'
  | 'poweredBy'
  | 'agreementIntro'
  | 'scopeSection'
  | 'timelineSection'
  | 'paymentSection'
  | 'revisionSection'
  | 'ownershipSection'
  | 'cancellationSection'
  | 'signatureSection'
  | 'clientSignature'
  | 'agencySignature'
  | 'date'
  | 'fileName'
  | 'fileStatus'
  | 'deliveredStatus'
  | 'pendingStatus'
  | 'revisionStatus'
  | 'addFile'
  | 'addMilestone'
  | 'milestoneLabel'
  | 'milestoneDate'
  | 'language'
  | 'font'
  | 'uploadLogo'
  | 'generateDocument'
  | 'description';

type Translations = Record<TranslationKey, string>;
type AllTranslations = Record<Language, Translations>;

const translations: AllTranslations = {
  en: {
    appName: 'TechyBoy Docs',
    tagline: 'Agency Operating System',
    dashboard: 'Dashboard',
    contract: 'Contract',
    welcome: 'Welcome',
    invoice: 'Invoice',
    portal: 'Client Portal',
    thankyou: 'Thank You',
    generate: 'Generate',
    preview: 'Preview',
    downloadPdf: 'Download PDF',
    downloadPng: 'Download PNG',
    shareWhatsApp: 'Share on WhatsApp',
    editAnywhere: 'Click any text to edit',
    clientName: 'Client Name',
    companyName: 'Company Name',
    projectName: 'Project Name',
    projectType: 'Project Type',
    projectCost: 'Project Cost (₹)',
    advanceAmount: 'Advance Amount (₹)',
    remainingAmount: 'Remaining Amount (₹)',
    deadline: 'Project Deadline',
    revisions: 'Number of Revisions',
    gstPercentage: 'GST (%)',
    scopeOfWork: 'Scope of Work',
    additionalNotes: 'Additional Notes',
    companyAddress: 'Company Address',
    socialLinks: 'Social Links / Website',
    tone: 'Document Tone',
    estimatedTimeline: 'Estimated Timeline',
    contactDetails: 'Contact Details',
    notes: 'Notes',
    format: 'Format',
    invoiceNumber: 'Invoice Number',
    services: 'Services',
    quantity: 'Qty',
    price: 'Unit Price (₹)',
    paymentStatus: 'Payment Status',
    advancePaid: 'Advance Paid (₹)',
    dueAmount: 'Due Amount (₹)',
    invoiceDate: 'Invoice Date',
    dueDate: 'Due Date',
    progressPercentage: 'Progress (%)',
    deliveryDate: 'Delivery Date',
    addItem: '+ Add Item',
    removeItem: 'Remove',
    subtotal: 'Subtotal',
    gstAmount: 'GST Amount',
    total: 'Total',
    paid: 'Paid',
    pending: 'Pending',
    partial: 'Partially Paid',
    luxury: 'Luxury',
    startup: 'Startup',
    corporate: 'Corporate',
    shopkeeperFriendly: 'Shopkeeper Friendly',
    friendly: 'Friendly',
    whatsapp: 'WhatsApp',
    email: 'Email',
    contractTitle: 'Client Contract Generator',
    welcomeTitle: 'Welcome Message Generator',
    invoiceTitle: 'Invoice Generator',
    portalTitle: 'Client Portal Generator',
    thankYouTitle: 'Thank You Message Generator',
    contractDesc: 'Generate professional legal contracts with auto GST calculations',
    welcomeDesc: 'Create warm, professional welcome messages for new clients',
    invoiceDesc: 'Create premium invoices with auto tax calculations',
    portalDesc: 'Generate a client portal preview with progress tracking',
    thankYouDesc: 'Send luxury thank you messages upon project delivery',
    poweredBy: 'Powered by TechyBoy',
    agreementIntro: 'Agreement Introduction',
    scopeSection: 'Scope of Work',
    timelineSection: 'Project Timeline',
    paymentSection: 'Payment Terms',
    revisionSection: 'Revision Policy',
    ownershipSection: 'Ownership Rights',
    cancellationSection: 'Cancellation Policy',
    signatureSection: 'Signatures',
    clientSignature: 'Client Signature',
    agencySignature: 'Agency Signature',
    date: 'Date',
    fileName: 'File Name',
    fileStatus: 'Status',
    deliveredStatus: 'Delivered',
    pendingStatus: 'Pending',
    revisionStatus: 'Under Revision',
    addFile: '+ Add File',
    addMilestone: '+ Add Milestone',
    milestoneLabel: 'Milestone',
    milestoneDate: 'Date',
    language: 'Language',
    font: 'Font',
    uploadLogo: 'Upload Logo',
    generateDocument: 'Generate Document',
    description: 'Description',
  },
  hi: {
    appName: 'TechyBoy डॉक्स',
    tagline: 'एजेंसी ऑपरेटिंग सिस्टम',
    dashboard: 'डैशबोर्ड',
    contract: 'कॉन्ट्रैक्ट',
    welcome: 'वेलकम',
    invoice: 'इनवॉइस',
    portal: 'क्लाइंट पोर्टल',
    thankyou: 'धन्यवाद',
    generate: 'जनरेट करें',
    preview: 'प्रीव्यू',
    downloadPdf: 'PDF डाउनलोड करें',
    downloadPng: 'PNG डाउनलोड करें',
    shareWhatsApp: 'WhatsApp पर शेयर करें',
    editAnywhere: 'किसी भी टेक्स्ट पर क्लिक करके एडिट करें',
    clientName: 'क्लाइंट का नाम',
    companyName: 'कंपनी का नाम',
    projectName: 'प्रोजेक्ट का नाम',
    projectType: 'प्रोजेक्ट का प्रकार',
    projectCost: 'प्रोजेक्ट की लागत (₹)',
    advanceAmount: 'एडवांस राशि (₹)',
    remainingAmount: 'बकाया राशि (₹)',
    deadline: 'प्रोजेक्ट की डेडलाइन',
    revisions: 'रिवीजन की संख्या',
    gstPercentage: 'GST (%)',
    scopeOfWork: 'कार्य का दायरा',
    additionalNotes: 'अतिरिक्त नोट्स',
    companyAddress: 'कंपनी का पता',
    socialLinks: 'सोशल लिंक / वेबसाइट',
    tone: 'दस्तावेज़ का टोन',
    estimatedTimeline: 'अनुमानित समयरेखा',
    contactDetails: 'संपर्क विवरण',
    notes: 'नोट्स',
    format: 'फॉर्मेट',
    invoiceNumber: 'इनवॉइस नंबर',
    services: 'सेवाएं',
    quantity: 'मात्रा',
    price: 'इकाई मूल्य (₹)',
    paymentStatus: 'भुगतान स्थिति',
    advancePaid: 'एडवांस भुगतान (₹)',
    dueAmount: 'बकाया राशि (₹)',
    invoiceDate: 'इनवॉइस तिथि',
    dueDate: 'नियत तिथि',
    progressPercentage: 'प्रगति (%)',
    deliveryDate: 'डिलीवरी तिथि',
    addItem: '+ आइटम जोड़ें',
    removeItem: 'हटाएं',
    subtotal: 'उप-कुल',
    gstAmount: 'GST राशि',
    total: 'कुल',
    paid: 'भुगतान हो गया',
    pending: 'बकाया',
    partial: 'आंशिक भुगतान',
    luxury: 'लक्जरी',
    startup: 'स्टार्टअप',
    corporate: 'कॉर्पोरेट',
    shopkeeperFriendly: 'दुकानदार अनुकूल',
    friendly: 'मित्रवत',
    whatsapp: 'WhatsApp',
    email: 'ईमेल',
    contractTitle: 'क्लाइंट कॉन्ट्रैक्ट जनरेटर',
    welcomeTitle: 'वेलकम मैसेज जनरेटर',
    invoiceTitle: 'इनवॉइस जनरेटर',
    portalTitle: 'क्लाइंट पोर्टल जनरेटर',
    thankYouTitle: 'धन्यवाद मैसेज जनरेटर',
    contractDesc: 'स्वचालित GST गणना के साथ पेशेवर कानूनी कॉन्ट्रैक्ट बनाएं',
    welcomeDesc: 'नए क्लाइंट के लिए गर्म, पेशेवर वेलकम मैसेज बनाएं',
    invoiceDesc: 'स्वचालित कर गणना के साथ प्रीमियम इनवॉइस बनाएं',
    portalDesc: 'प्रगति ट्रैकिंग के साथ क्लाइंट पोर्टल प्रीव्यू जनरेट करें',
    thankYouDesc: 'प्रोजेक्ट डिलीवरी पर लक्जरी धन्यवाद संदेश भेजें',
    poweredBy: 'TechyBoy द्वारा संचालित',
    agreementIntro: 'अनुबंध परिचय',
    scopeSection: 'कार्य का दायरा',
    timelineSection: 'प्रोजेक्ट टाइमलाइन',
    paymentSection: 'भुगतान शर्तें',
    revisionSection: 'संशोधन नीति',
    ownershipSection: 'स्वामित्व अधिकार',
    cancellationSection: 'रद्दीकरण नीति',
    signatureSection: 'हस्ताक्षर',
    clientSignature: 'क्लाइंट हस्ताक्षर',
    agencySignature: 'एजेंसी हस्ताक्षर',
    date: 'तिथि',
    fileName: 'फ़ाइल नाम',
    fileStatus: 'स्थिति',
    deliveredStatus: 'डिलीवर किया',
    pendingStatus: 'बकाया',
    revisionStatus: 'संशोधन में',
    addFile: '+ फ़ाइल जोड़ें',
    addMilestone: '+ माइलस्टोन जोड़ें',
    milestoneLabel: 'माइलस्टोन',
    milestoneDate: 'तिथि',
    language: 'भाषा',
    font: 'फ़ॉन्ट',
    uploadLogo: 'लोगो अपलोड करें',
    generateDocument: 'दस्तावेज़ जनरेट करें',
    description: 'विवरण',
  },
  gu: {
    appName: 'TechyBoy ડૉક્સ',
    tagline: 'એજન્સી ઑપરેટિંગ સિસ્ટમ',
    dashboard: 'ડૅશબૉર્ડ',
    contract: 'કૉન્ટ્રૅક્ટ',
    welcome: 'સ્વાગત',
    invoice: 'ઇન્વૉઇસ',
    portal: 'ક્લાઇન્ટ પોર્ટલ',
    thankyou: 'આભાર',
    generate: 'જનરેટ કરો',
    preview: 'પ્રીવ્યૂ',
    downloadPdf: 'PDF ડાઉનલોડ કરો',
    downloadPng: 'PNG ડાઉનલોડ કરો',
    shareWhatsApp: 'WhatsApp પર શેર કરો',
    editAnywhere: 'કોઈ પણ ટેક્સ્ટ પર ક્લિક કરીને સંપાદિત કરો',
    clientName: 'ક્લાઇન્ટ નું નામ',
    companyName: 'કંપની નું નામ',
    projectName: 'પ્રોજૅક્ટ નું નામ',
    projectType: 'પ્રોજૅક્ટ નો પ્રકાર',
    projectCost: 'પ્રોજૅક્ટ ખર્ચ (₹)',
    advanceAmount: 'અૅડ્વાન્સ રકમ (₹)',
    remainingAmount: 'બાકી રકમ (₹)',
    deadline: 'પ્રોજૅક્ટ ડૅડલાઇન',
    revisions: 'સુધારાઓ ની સંખ્યા',
    gstPercentage: 'GST (%)',
    scopeOfWork: 'કાર્ય ની વ્યાપ્તિ',
    additionalNotes: 'વધારાની નોંધ',
    companyAddress: 'કંપની નું સરનામું',
    socialLinks: 'સૉશ્યલ લિંક / વૅબસાઇટ',
    tone: 'દસ્તાવેજ ટોન',
    estimatedTimeline: 'અંદાજિત સમયરેખા',
    contactDetails: 'સંપર્ક વિગતો',
    notes: 'નોંધ',
    format: 'ફૉર્મૅટ',
    invoiceNumber: 'ઇન્વૉઇસ નંબર',
    services: 'સેવાઓ',
    quantity: 'જથ્થો',
    price: 'એકક ભાવ (₹)',
    paymentStatus: 'ચુકવણી સ્થિતિ',
    advancePaid: 'અૅડ્વાન્સ ભુગતાન (₹)',
    dueAmount: 'બાકી રકમ (₹)',
    invoiceDate: 'ઇન્વૉઇસ તારીખ',
    dueDate: 'નિયત તારીખ',
    progressPercentage: 'પ્રગતિ (%)',
    deliveryDate: 'ડિલિવરી તારીખ',
    addItem: '+ આઇટમ ઉમેરો',
    removeItem: 'કાઢો',
    subtotal: 'પૅટા-કુલ',
    gstAmount: 'GST રકમ',
    total: 'કુલ',
    paid: 'ચૂકવ્યું',
    pending: 'બાકી',
    partial: 'આંશિક ચૂકવ્યું',
    luxury: 'લક્ઝ્ઝ્ઝ્ઝ',
    startup: 'સ્ટાર્ટઅપ',
    corporate: 'કૉર્પૉરૅટ',
    shopkeeperFriendly: 'દુકાનદાર અનુકૂળ',
    friendly: 'મિત્રભાવ',
    whatsapp: 'WhatsApp',
    email: 'ઇ-મેઇલ',
    contractTitle: 'ક્લાઇન્ટ કૉન્ટ્રૅક્ટ જનરેટર',
    welcomeTitle: 'સ્વાગત સંદેશ જનરેટર',
    invoiceTitle: 'ઇન્વૉઇસ જનરેટર',
    portalTitle: 'ક્લાઇન્ટ પોર્ટલ જનરેટર',
    thankYouTitle: 'આભાર સંદેશ જનરેટર',
    contractDesc: 'ઑટો GST ગણતરી સાથે વ્યાવસાયિક કાનૂની કૉન્ટ્રૅક્ટ બનાવો',
    welcomeDesc: 'નવા ક્લાઇન્ટ માટે ઉષ્ણ, વ્યાવસાયિક સ્વાગત સંદેશ બનાવો',
    invoiceDesc: 'ઑટો ટૅક્સ ગણતરી સાથે પ્રીમિયમ ઇન્વૉઇસ બનાવો',
    portalDesc: 'પ્રગતિ ટ્રૅકિંગ સાથે ક્લાઇન્ટ પોર્ટલ પ્રીવ્યૂ જનરેટ કરો',
    thankYouDesc: 'પ્રોજૅક્ટ ડિલિવરી પર લક્ઝ્ઝ્ઝ આભાર સંદેશ મોકલો',
    poweredBy: 'TechyBoy દ્વારા સંચાલિત',
    agreementIntro: 'કરાર પ્રસ્તાવના',
    scopeSection: 'કાર્ય ની વ્યાપ્તિ',
    timelineSection: 'પ્રોજૅક્ટ ટાઇમલાઇન',
    paymentSection: 'ચુકવણી શરતો',
    revisionSection: 'સુધારા નીતિ',
    ownershipSection: 'માલિકી હક',
    cancellationSection: 'રદ્દ કરવાની નીતિ',
    signatureSection: 'હસ્તાક્ષર',
    clientSignature: 'ક્લાઇન્ટ હસ્તાક્ષર',
    agencySignature: 'એજન્સી હસ્તાક્ષર',
    date: 'તારીખ',
    fileName: 'ફ़ाइल નામ',
    fileStatus: 'સ્થિતિ',
    deliveredStatus: 'ડિલિવર થયું',
    pendingStatus: 'બાકી',
    revisionStatus: 'સુધારા હેઠળ',
    addFile: '+ ફ઼ाइल ઉમેરો',
    addMilestone: '+ માઇલસ્ટોન ઉમેરો',
    milestoneLabel: 'માઇલસ્ટોન',
    milestoneDate: 'તારીખ',
    language: 'ભાષા',
    font: 'ફૉન્ટ',
    uploadLogo: 'લૉગો અપલોડ કરો',
    generateDocument: 'દસ્તાવેજ જનરેટ કરો',
    description: 'વર્ણન',
  },
};

export function t(lang: Language, key: TranslationKey): string {
  return translations[lang][key] ?? translations['en'][key] ?? key;
}

export default translations;
