// BANIk AI — Complete 14-Category Mega Footer & Dynamic Page Metadata
export const FOOTER_COLUMNS = [
  {
    title: 'Products',
    links: ['BANIk', 'BANIk Code', '@BANIk', 'BANIk Science', 'BANIk Security', 'Download app', 'Pricing', 'Log in']
  },
  {
    title: 'Capabilities',
    links: ['Artifacts', 'Design', 'Connectors', 'Plugins', 'Skills']
  },
  {
    title: 'Extensions',
    links: ['BANIk in Chrome', 'BANIk for Google Workspace', 'BANIk for Microsoft 365']
  },
  {
    title: 'Models',
    links: ['Mythos', 'Fable', 'Opus', 'Sonnet', 'Haiku']
  },
  {
    title: 'Enterprise',
    links: ['Overview', 'BANIk Code for Enterprise']
  },
  {
    title: 'Departments',
    links: ['Customer support', 'Cybersecurity', 'Legal', 'Sales']
  },
  {
    title: 'Industries',
    links: [
      'Financial advisors', 'Financial services', 'Government', 'Healthcare',
      'Higher education', 'K-12 teachers', 'Life sciences', 'Nonprofits', 'Small business'
    ]
  },
  {
    title: 'Programs',
    links: ['Campus', 'Frontier Academy', 'Scientists', 'Startups']
  },
  {
    title: 'Developers',
    links: ['Developer docs', 'Developer blog', 'Community', 'Console', 'Engineering at BANIk']
  },
  {
    title: 'Platform',
    links: ['Overview', 'Marketplace', 'BANIk on AWS', 'Google Cloud', 'Microsoft Foundry']
  },
  {
    title: 'Resources',
    links: [
      'Overview', 'Articles', 'Webinars', 'BANIk partner network',
      'BANIk Academy', 'Customer stories', 'Events', 'Powered by BANIk', 'Service partners'
    ]
  },
  {
    title: 'Help and security',
    links: [
      'Availability', 'Check files', 'Regional compliance', 'Report abuse',
      'Security and compliance', 'Status', 'Support center'
    ]
  },
  {
    title: 'Company',
    links: [
      'BANIk', 'Careers', 'Policy', 'Research', 'BANIk news',
      'Policy on the AI Exponential', 'Responsible Scaling Policy', 'Transparency'
    ]
  },
  {
    title: 'Terms and policies',
    links: [
      'Privacy choices', 'Privacy policy', 'Responsible disclosure policy',
      'Terms of service: Commercial', 'Terms of service: Consumer',
      'Terms of service: US K-12', 'Data processing agreement: US K-12', 'Usage policy'
    ]
  }
];

export const LANDING_FAQS = [
  {
    q: 'What is BANIk and how does it work?',
    a: 'BANIk is a next-generation AI assistant designed to help you write, analyze data, build code, and organize complex projects securely across web and mobile.'
  },
  {
    q: 'What should I use BANIk for?',
    a: 'Use BANIk for drafting documents, creating interactive Artifacts, coding full applications, brainstorming strategies, summarizing research, and automating everyday workflows.'
  },
  {
    q: 'How much does it cost to use?',
    a: 'BANIk offers a generous Free plan for everyone. For higher usage limits, advanced models, and BANIk Code, you can upgrade to Pro ($17/mo billed annually or $20/mo monthly) or Max and Ultra plans.'
  }
];

export function getFooterPageDetail(category, label) {
  return {
    category,
    title: label,
    summary: `Explore how BANIk powers ${label} within our ${category} ecosystem—built for speed, reliability, and enterprise-grade safety.`,
    highlights: [
      `Dedicated ${label} workflows tailored for individuals and teams.`,
      'Seamless sync across web, mobile, and connected workspace tools.',
      'Protected by BANIk security standards and transparent privacy controls.'
    ]
  };
}
