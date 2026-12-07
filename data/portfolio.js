// Edit this file to add verified work and real milestones. Empty entries stay hidden.
export const technologies = [
  { category: 'Backend', items: [{ name: 'Go', status: 'actively using' }, { name: 'Python', status: 'actively using' }, { name: 'Node.js', status: 'familiar with' }, { name: 'SQLite', status: 'familiar with' }, { name: 'JSON', status: 'familiar with' }, { name: 'HTTP servers', status: 'familiar with' }, { name: 'Webhook handlers', status: 'familiar with' }] },
  { category: 'Frameworks', items: [{ name: 'Django', status: 'currently learning' }, { name: 'Next.js', status: 'familiar with' }, { name: 'React', status: 'familiar with' }] },
  { category: 'Frontend', items: [{ name: 'HTML', status: 'actively using' }, { name: 'CSS', status: 'familiar with' }, { name: 'JavaScript', status: 'currently learning' }, { name: 'TypeScript', status: 'familiar with' }] },
  { category: 'Tools', items: [{ name: 'Git', status: 'actively using' }, { name: 'GitHub', status: 'actively using' }, { name: 'Linux', status: 'familiar with' }, { name: 'VS Code', status: 'familiar with' }, { name: 'Unit, API & browser testing', status: 'actively using' }, { name: 'Debugging', status: 'actively using' }] }
];

// Verified against the public repositories. Update status/details as projects change.
export const projects = [
  {
    id: 'whatsapp-marketplace',
    title: 'WhatsApp Marketplace',
    featured: true,
    visual: 'marketmate',
    image: 'assets/images/projects/whatsapp-marketplace.jpg',
    imageLabel: 'APP SCREENSHOT',
    visualAlt: 'Screenshot of WhatsApp Marketplace showing its product search and category-based discovery cards.',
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
    demo: 'https://marketmate-ai-bmr9.onrender.com/',
    verified: true
  },
  {
    id: 'orderdesk',
    title: 'OrderDesk',
    visual: 'orderdesk',
    image: 'assets/images/projects/orderdesk.svg',
    imageLabel: 'SOURCE-BASED UI RENDER',
    visualAlt: 'Code-based rendering of the OrderDesk marketplace homepage, with its Otukpo food discovery hero and illustrated dish cards.',
    description: 'An AI-assisted fast-food marketplace demo for Otukpo. Customers discover vendors, get meal suggestions, review server-priced checkout quotes, pay with demo wallet funds, track orders and message vendors.',
    highlights: [
      'Vendor onboarding, storefronts, menus and delivery zones',
      'AI-assisted meal discovery with a local fallback',
      'Server-issued quotes with price revalidation',
      'Demo wallet ledger, order tracking and customer-vendor messaging'
    ],
    status: 'Working demo',
    statusNote: 'Demo data only: payments, payouts and food deliveries are simulated. Built for a single-process demo, not horizontal scale.',
    technologies: ['Next.js', 'React', 'TypeScript', 'SQLite', 'Anthropic API'],
    repository: 'https://github.com/JAKES010/pocket_mall',
    demo: 'https://pocket-mall.fly.dev/',
    verified: true
  },
  {
    id: 'heartanchor',
    title: 'HeartAnchor',
    visual: 'heartanchor',
    image: 'assets/images/projects/heartanchor.svg',
    imageLabel: 'CODE-BASED UI VISUAL',
    visualAlt: 'Illustrative view of the HeartAnchor homepage and its network status panel, with live metrics left blank.',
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
    image: 'assets/images/projects/campusflow.svg',
    imageLabel: 'CODE-BASED UI VISUAL',
    visualAlt: 'Illustrative terminal view of CampusFlow’s numbered ticket menu and JSON-backed helpdesk records.',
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
    image: 'assets/images/projects/go-reloaded.svg',
    imageLabel: 'CODE-BASED UI VISUAL',
    visualAlt: 'Illustrative terminal view comparing the repository’s sample.txt input and result.txt text transformation output.',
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
    image: 'assets/images/projects/gigflow.svg',
    imageLabel: 'CODE-BASED UI VISUAL',
    visualAlt: 'Illustrative view of GigFlow’s neon landing page and hard-coded gig listing template.',
    description: 'An early Go web prototype built with Fiber. It serves a gig-listing page from hard-coded sample data through HTML templates and exposes a health-check endpoint.',
    status: 'Early prototype',
    statusNote: 'Listings use sample data; the repository does not implement bidding or hiring workflows.',
    technologies: ['Go', 'Fiber', 'Go HTML Templates', 'Tailwind CSS', 'JavaScript'],
    repository: 'https://github.com/JAKES010/GIGFLOW',
    demo: 'https://gigflow.fly.dev/',
    verified: true
  }
];

// Confirmed experience and education from Elaigwu's CV. Keep entries editable here.
export const journey = [
  {
    date: 'ONGOING',
    title: 'Software Engineering Trainee',
    description: 'Learn2Earn / Talent Nation · Otukpo, Benue State, Nigeria. Project-based training in Python and Go, with practice in problem-solving, debugging and collaborative work using Git and GitHub.'
  },
  {
    date: '2024',
    title: 'Secondary School',
    description: 'Livingstone Academy.'
  }
];
