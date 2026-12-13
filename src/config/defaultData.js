/**
 * Default seed data for first-time visitors.
 * Stored in LocalStorage on initial load and never overwrites existing user edits.
 */
export const DEFAULT_WEBSITE_DATA = {
  settings: {
    websiteName: 'InkCraft Studio',
    logoText: 'IC',
    heroHeading: 'Professional Writing Services, Crafted for You',
    heroDescription:
      'From presentations to professional documents, we help turn your ideas into impactful content.',
    whatsappNumber: '919800157525',
    aboutHeading: 'Clear Thinking, Elevated Writing, Real Business Impact',
    aboutDescription:
      'InkCraft Studio is an independent editorial and presentation consultancy helping founders, teams, and professionals turn complex ideas into crisp, persuasive deliverables. From executive pitch decks to structured technical documentation, every piece is crafted for clarity, precision, and audience impact.',
    aboutHighlights: [
      {
        title: 'Tailored to Your Audience',
        description:
          'Every presentation, article, and document is structured around your goals, brand tone, and target readers.',
      },
      {
        title: 'Transparent INR Pricing',
        description:
          'Clear upfront service packages with zero hidden fees and direct scope alignment before work begins.',
      },
      {
        title: 'Direct WhatsApp Collaboration',
        description:
          'Start your order in one click and collaborate directly with our team on requirements, drafts, and revisions.',
      },
    ],
    contactEmail: 'hello@inkcraftstudio.in',
    contactPhone: '+91 9800157525',
    contactAddress: 'Kolkata, West Bengal — Serving Clients Globally',
    contactHours: 'Mon – Sat, 9:30 AM – 7:30 PM IST',
  },
  categories: [
    {
      id: 'cat-presentation',
      name: 'Presentation Services',
      description:
        'Compelling slide decks engineered for executive clarity, storytelling, and visual polish.',
      icon: 'Presentation',
    },
    {
      id: 'cat-writing',
      name: 'Writing Services',
      description:
        'Well-researched, engaging written content tailored to build authority and connect with readers.',
      icon: 'PenTool',
    },
    {
      id: 'cat-documentation',
      name: 'Documentation Services',
      description:
        'Cleanly structured, accurate technical and project documentation ready for stakeholders.',
      icon: 'FileText',
    },
  ],
  services: [
    {
      id: 'srv-ppt-presentation',
      categoryId: 'cat-presentation',
      name: 'PPT Presentation',
      description:
        'Professionally designed PowerPoint presentations with attractive layouts, clear content, and engaging visuals.',
      price: 5000,
      available: true,
    },
    {
      id: 'srv-business-presentation',
      categoryId: 'cat-presentation',
      name: 'Business Presentation',
      description:
        'Professional business presentations for meetings, proposals, and corporate purposes.',
      price: 3000,
      available: true,
    },
    {
      id: 'srv-content-writing',
      categoryId: 'cat-writing',
      name: 'Content Writing',
      description:
        'High-quality, engaging, and well-structured written content.',
      price: 1500,
      available: true,
    },
    {
      id: 'srv-project-documentation',
      categoryId: 'cat-documentation',
      name: 'Project Documentation',
      description:
        'Professionally formatted and structured project documentation.',
      price: 2500,
      available: true,
    },
  ],
};

