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
    id: 'orderdesk',
    title: 'OrderDesk',
    featured: true,
    visual: 'orderdesk',
    visualAlt: 'Illustration of a local marketplace connecting food discovery, server-priced quotes, and order tracking.',
    description: 'An AI-assisted local food marketplace connecting customers with vendors through meal suggestions, server-generated checkout quotes, order tracking, and customer-vendor messaging.',
    status: 'Working demo',
    statusNote: 'Wallet payments and deliveries are simulated.',
    technologies: ['Next.js', 'TypeScript', 'React', 'SQLite', 'Anthropic API'],
    repository: 'https://github.com/JAKES010/pocket_mall',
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
  }
];

// Add education, learning milestones, events or development experience when details are supplied.
export const journey = [];

export const canonicalUrl = 'https://example.com/'; // Replace when the production domain is known.
