// Edit this file to add verified work and real milestones. Empty entries stay hidden.
export const technologies = [
  { category: 'Backend', items: [{ name: 'Go', status: 'actively using' }, { name: 'Python', status: 'actively using' }] },
  { category: 'Frameworks', items: [{ name: 'Django', status: 'currently learning' }] },
  { category: 'Frontend', items: [{ name: 'HTML', status: 'actively using' }, { name: 'CSS', status: 'actively using' }, { name: 'JavaScript', status: 'actively using' }] },
  { category: 'Tools', items: [{ name: 'Git', status: 'actively using' }, { name: 'GitHub', status: 'actively using' }] }
];

// Verified against the public repositories. Update status/details as projects change.
export const projects = [
  {
    id: 'whatsapp-marketplace',
    title: 'WhatsApp Marketplace',
    featured: true,
    visual: 'marketmate',
    visualAlt: 'Custom diagram connecting personal and business messaging to marketplace discovery, AI-assisted ordering, and a simulated wallet.',
    description: 'An independent WhatsApp-inspired messaging and marketplace application that brings personal conversations, business discovery, AI-assisted ordering and wallet-based transactions into one integrated experience.',
    highlights: [
      'Personal and business messaging',
      'Multi-category marketplace, seller onboarding and product publishing',
      'AI-assisted product discovery and ordering',
      'Editable carts with server-calculated checkout',
      'Simulated wallet and username-based peer transfers',
      'Order fulfilment and tracking',
      'Prototype client-side encrypted messaging'
    ],
    status: 'Working prototype',
    statusNote: 'In development. Funds and payments are simulated; real WhatsApp integration and full feature parity are not implemented. Some encryption security capabilities remain incomplete.',
    technologies: ['Next.js', 'React', 'TypeScript', 'SQLite', 'OpenPGP.js', 'Playwright'],
    repository: 'https://github.com/Elaigwu-Ruth/-MarketMate-AI',
    verified: true
  },
  {
    id: 'heartanchor',
    title: 'HeartAnchor',
    visual: 'heartanchor',
    visualAlt: 'Illustration of help requests, donors, and volunteers connected through a mutual-aid platform.',
    description: 'A Django mutual-aid platform for role-based help requests, donation workflows, volunteer coordination, and payment handoff.',
    status: 'Development project',
    statusNote: 'No production deployment is claimed.',
    technologies: ['Python', 'Django', 'SQLite', 'PostgreSQL', 'Stripe', 'Twilio', 'Celery'],
    repository: 'https://github.com/JAKES010/heart_anchor',
    verified: true
  },
  {
    id: 'campusflow',
    title: 'CampusFlow',
    visual: 'campusflow',
    visualAlt: 'Illustration of a campus helpdesk ticket workflow and work queue.',
    description: 'A command-line campus helpdesk for prioritizing, assigning, and tracking support tickets, with reports and JSON persistence.',
    status: 'Completed',
    statusNote: 'Status follows the repository documentation; unittest coverage is included.',
    technologies: ['Python', 'JSON', 'unittest'],
    repository: 'https://github.com/JAKES010/campus_flow',
    verified: true
  },
  {
    id: 'go-reloaded',
    title: 'Go-Reloaded',
    visual: 'goreloaded',
    visualAlt: 'Illustration of text passing through transformation rules in a Go command-line tool.',
    description: 'A Go command-line text transformer for case directives, punctuation, quotation handling, and article correction.',
    status: 'In development',
    statusNote: 'Execution is unverified and repository documentation is incomplete.',
    technologies: ['Go', 'Regular expressions', 'File handling'],
    repository: 'https://github.com/JAKES010/go-reloaded',
    verified: true
  },
  {
    id: 'gigflow',
    title: 'GigFlow',
    visual: 'gigflow',
    visualAlt: 'Custom diagram of a Go Fiber server rendering sample gig listings with an HTML template and providing a health-check endpoint.',
    description: 'An early Go web prototype built with Fiber. It serves a gig-listing page from hard-coded sample data through HTML templates and exposes a health-check endpoint.',
    status: 'Early prototype',
    statusNote: 'Listings use sample data; the repository does not implement bidding or hiring workflows.',
    technologies: ['Go', 'Fiber', 'Go HTML Templates', 'Tailwind CSS', 'JavaScript'],
    repository: 'https://github.com/JAKES010/GIGFLOW',
    verified: true
  }
];

// Add education, learning milestones, events or development experience when details are supplied.
export const journey = [];

export const canonicalUrl = 'https://example.com/'; // Replace when the production domain is known.
