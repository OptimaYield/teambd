// BANIk AI — Complete 11-Section Privacy Policy, Table, Carousel & Corporate Nav Data
export const LEGAL_SECTIONS = [
  {
    num: '01',
    title: 'Collection of Personal Data',
    subs: [
      { id: '01_01', title: 'Personal data you provide to us directly' },
      { id: '01_02', title: 'Personal data we receive automatically from your use of the Services' },
      { id: '01_03', title: 'Personal data we collect or receive to train our models' }
    ],
    body: 'BANIk is an AI safety and research platform founded by Sottojit Banik working to build reliable, interpretable, and helpful AI systems. This Privacy Policy explains how we collect, use, disclose, and process your personal data when you use BANIk.ai and connected services. Account information such as your name, email, payment details, and prompts is collected to deliver and secure the Services.'
  },
  {
    num: '02',
    title: 'Uses of Personal Data Permitted Under Applicable Data Protection Laws',
    body: 'We process personal data to provide, maintain, and improve BANIk, enforce our Terms of Service and Usage Policy, detect fraud or abuse, and conduct safety research. You may control whether your conversations help improve BANIk models anytime inside Settings.'
  },
  {
    num: '03',
    title: 'Recipients and Third-Party Data Sources',
    body: 'BANIk discloses personal data only to trusted infrastructure providers, payment processors, legal authorities when required by law, and connected integrations you explicitly enable (such as Google Workspace).'
  },
  {
    num: '04',
    title: 'Rights and Choices',
    body: 'Depending on your jurisdiction, you have the right to access, correct, export, restrict, or delete your personal data, and to withdraw consent free of charge at any time.'
  },
  {
    num: '05',
    title: 'Data Transfers',
    body: 'When transferring personal data internationally, BANIk relies on standard contractual clauses, adequacy decisions, and strong encryption in transit and at rest to protect your information.'
  },
  {
    num: '06',
    title: 'Data Retention, Data Lifecycle, and Security Controls',
    body: 'BANIk retains personal data only as long as reasonably necessary to provide the Services, comply with legal obligations, and maintain platform safety. All sessions are protected with TLS encryption and row-level isolation.'
  },
  {
    num: '07',
    title: 'Children',
    body: 'Our Services are not directed to children under 18. If you believe a child has provided personal data to BANIk without proper consent, please contact privacy@banik.ai so we can promptly investigate and delete it.'
  },
  {
    num: '08',
    title: 'Changes to Our Privacy Policy',
    body: 'BANIk may update this Privacy Policy from time to time. Material changes will be notified appropriately, and the Effective Date at the top of this page will always reflect the latest version.'
  },
  {
    num: '09',
    title: 'Contact Information',
    body: 'For any questions, complaints, or privacy requests regarding your personal data, you may contact the BANIk Privacy Team at privacy@banik.ai or through our Support Center.'
  },
  {
    num: '10',
    title: 'Legal Bases for Processing',
    body: 'Below is a summary of the purposes for which BANIk processes personal data and the corresponding categories of data involved.'
  },
  {
    num: '11',
    title: 'Regional Supplemental Disclosures',
    body: 'Residents of the EEA, UK, Brazil (LGPD), South Korea (PIPA), Canada, and Australia have supplemental statutory privacy rights, including requesting human review of automated decisions and lodging complaints with local data protection authorities.'
  }
];
export const LEGAL_BASES_TABLE = [
  { purpose: 'To create and administer your BANIk account', types: ['Identity and Contact Data', 'Payment Information', 'Feedback', 'Verification Data'] },
  { purpose: 'To provide, maintain, and facilitate BANIk products and services', types: ['Identity and Contact Data', 'Inputs and Outputs', 'Technical Information'] },
  { purpose: 'To facilitate payments for products and services', types: ['Identity and Contact Data', 'Payment Information'] },
  { purpose: 'To prevent and investigate fraud, abuse, and Usage Policy violations', types: ['Identity and Contact Data', 'Inputs and Outputs', 'Technical Information', 'Verification Data'] },
  { purpose: 'To improve the Services and conduct safety research', types: ['Feedback', 'Inputs and Outputs', 'Study Participation Data'] },
  { purpose: 'To provide service updates and tailored recommendations', types: ['Identity and Contact Data', 'Communication Information', 'Technical Information'] }
];

export const DARK_DRAWER_NAV = [
  { title: 'Research', items: ['Overview', 'Alignment', 'Interpretability', 'Engineering', 'Science', 'The BANIk Institute', 'Economics', 'Frontier Red Team', 'Societal Impacts'] },
  { title: 'Policy', items: ['Overview', 'Policy on the AI Exponential'] },
  { title: 'Commitments', items: ["BANIk's Constitution", 'Beneficial Deployments', 'Responsible Scaling Policy', 'Frontier Safety Roadmap', 'Transparency', 'Threat Intelligence'] },
  { title: 'Company', items: ['About BANIk', 'Leadership', 'Careers', 'Newsroom'] }
];

export const RESEARCH_CARDS = [
  { date: 'Dec 2, 2026', title: 'Wellbeing and AI use: A study of 2,000 BANIk users', bg: 'linear-gradient(135deg,#6E7F74,#3E4D45)', accent: '#4ADE80' },
  { date: 'Nov 30, 2026', title: 'Finding and fixing an 18-year-old vulnerability in server firmware', bg: 'linear-gradient(135deg,#8E6B5E,#4A352F)', accent: '#F59E0B' },
  { date: 'Nov 28, 2026', title: 'Evaluating safe reasoning without general-purpose scaffolds', bg: 'linear-gradient(135deg,#C8A96B,#785D2F)', accent: '#FDE047' },
  { date: 'Nov 25, 2026', title: 'Migrating high-throughput APIs cleanly to modern runtimes', bg: 'linear-gradient(135deg,#7EA89A,#3D6357)', accent: '#FB7185' },
  { date: 'Nov 23, 2026', title: 'Working with AI: Field notes from everyday builders', bg: 'linear-gradient(135deg,#7D869C,#363B48)', accent: '#A5B4FC' }
];

export const DARK_FOOTER_GROUPS = [
  { title: 'Research', items: ['Overview', 'Alignment', 'Interpretability', 'Engineering', 'Science', 'The BANIk Institute', 'Economics', 'Frontier Red Team', 'Societal Impacts'] },
  { title: 'Policy', items: ['Privacy Policy', 'Usage Policy', 'Policy on the AI Exponential'] },
  { title: 'Commitments', items: ["BANIk's Constitution", 'Responsible Scaling Policy', 'Transparency', 'Threat Intelligence'] },
  { title: 'Company', items: ['About BANIk', 'Careers', 'Newsroom'] },
  { title: 'Products', items: ['BANIk AI', 'BANIk Code', 'BANIk Enterprise'] },
  { title: 'Models', items: ['Mythos', 'Fable', 'Opus', 'Sonnet', 'Haiku'] },
  { title: 'Solutions', items: ['Engineering', 'Small Business', 'Education'] },
  { title: 'Help and security', items: ['Support Center', 'System Status', 'Report Abuse'] },
  { title: 'Terms and policies', items: ['Consumer Terms', 'Commercial Terms', 'Privacy Choices'] }
];
