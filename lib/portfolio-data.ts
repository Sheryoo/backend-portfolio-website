export const profile = {
  name: 'Sherif Shaaban',
  role: 'Backend Engineer / Systems Architect',
  email: 'sherifzayan5@gmail.com',
  phone: '+20 109 155 0478',
  location: 'Cairo, Egypt',
  github: 'https://github.com/sheryoo',
  linkedin: 'https://www.linkedin.com/in/sherif-shaaban-377217224/',
}

export const experiences = [
  {
    company: 'Swiss Devs',
    role: 'Backend Engineer',
    period: 'May 2025 — Present',
    location: 'Switzerland · Remote',
    summary: 'Building and extending production Strapi backends, payment flows, integrations, and asynchronous services.',
    details: [
      'Build Strapi v5 / TypeScript backends: custom controllers, services, routes, plugins, content models, and permissions.',
      'Integrate SAP OData v2 through an OAuth 2.0 client-credentials service with token caching.',
      'Extend the Strapi database layer with raw Knex / PostgreSQL queries for complex relation filtering, deduplication, and computed sorting.',
      'Address discount-usage race conditions with transactions and row-level locking.',
      'Improve case-insensitive search with PostgreSQL trigram GIN indexes.',
      'Design template data models for Polotno and Unlayer; implement background processing with BullMQ.',
    ],
    stack: ['Strapi', 'Node.js', 'TypeScript', 'PostgreSQL', 'BullMQ', 'Wallee', 'Saferpay', 'seats.io', 'Apple Wallet', 'Google Wallet', 'GitLab CI/CD', 'AWS ECS'],
  },
  {
    company: 'Your Project',
    role: 'Backend Engineer',
    period: 'August 2023 — May 2025',
    location: 'Switzerland · Remote',
    summary: 'Developed and maintained backend services for a Swiss SaaS platform across payments, ticketing, CI/CD, and cloud deployment.',
    details: [
      'Developed custom Strapi APIs and plugins for a Swiss SaaS platform.',
      'Integrated Saferpay and Wallee payment gateways and seats.io for seat selection and ticketing.',
      'Implemented Apple Wallet and Google Wallet passes.',
      'Built GitLab CI/CD pipelines and deployed containerized services to AWS ECS.',
    ],
    stack: ['Strapi', 'Node.js', 'TypeScript', 'PostgreSQL', 'Wallee', 'Saferpay', 'seats.io', 'Apple Wallet', 'Google Wallet', 'GitLab CI/CD', 'AWS ECS'],
  },
  {
    company: 'Independent',
    role: 'Freelance Backend Engineer',
    period: '2025 — Present',
    location: 'Cairo, Egypt',
    summary: 'Owning backend delivery across independent products and client work, from API design through cloud deployment.',
    details: [
      'Deadline — expiry tracking and inventory for restaurants, shops, and pharmacies.',
      'Salahia — inventory and expiry-tracking platform.',
      'Fasarly — dream interpretation application backend, including user accounts and subscription management.',
      'Other client work across REST / GraphQL APIs, microservices, payments, messaging, and cloud deployments.',
    ],
    stack: ['REST / GraphQL', 'Microservices', 'Payments', 'Messaging', 'Cloud deployments'],
  },
]

export const skillGroups = [
  { name: 'Languages', mark: '01', skills: ['TypeScript', 'JavaScript', 'Python', 'PHP · basic'] },
  { name: 'Backend', mark: '02', skills: ['Node.js', 'NestJS', 'Strapi', 'Koa.js', 'Express.js'] },
  { name: 'Architecture', mark: '03', skills: ['OOP', 'SOLID', 'Dependency injection', 'Microservices', 'Modular design', 'MVC'] },
  { name: 'Data', mark: '04', skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Prisma', 'TypeORM'] },
  { name: 'Messaging', mark: '05', skills: ['BullMQ', 'RabbitMQ', 'Kafka', 'Socket.IO'] },
  { name: 'Integrations', mark: '06', skills: ['Stripe', 'Saferpay', 'Wallee', 'Neoleap', 'Paylink', 'Twilio', 'OurSMS', 'seats.io', 'Apple Wallet', 'Google Wallet', 'SAP OData'] },
  { name: 'Infrastructure', mark: '07', skills: ['Docker', 'Nginx', 'PM2', 'Git', 'GitLab CI/CD', 'AWS ECS', 'EC2', 'S3', 'DigitalOcean'] },
  { name: 'Testing', mark: '08', skills: ['Jest', 'Playwright', 'Vitest'] },
]

export const principles = [
  { title: 'Backend architecture', text: 'Design modular, maintainable systems that can grow without turning change into risk.' },
  { title: 'Database engineering', text: 'Shape efficient schemas, tune queries, and make complex relationships predictable.' },
  { title: 'Integrations', text: 'Connect products to payment providers, third-party services, and external systems.' },
  { title: 'Distributed processing', text: 'Move slow or unreliable work into asynchronous workflows, queues, and workers.' },
  { title: 'Performance & reliability', text: 'Find the source of contention, improve database operations, and build dependable flows.' },
  { title: 'Open source', text: 'Contribute fixes and features back to the ecosystems that make software better.' },
]

export const repositories = [
  { name: 'strapi-cache', description: 'An LRU-Cache plugin for Strapi v5', language: 'TypeScript', href: 'https://github.com/Sheryoo/strapi-cache', kind: 'Strapi ecosystem' },
  { name: 'strapi-plugin-multi-enum-select', description: 'A Strapi custom field for a multi ENUM select input.', language: 'TypeScript', href: 'https://github.com/Sheryoo/strapi-plugin-multi-enum-select', kind: 'Strapi ecosystem' },
  { name: 'Chaty-Real-time', description: 'Real-time chat app using Node.js, React, Socket.io, Sqlite3', language: 'JavaScript', href: 'https://github.com/Sheryoo/Chaty-Real-time', kind: 'Personal project' },
  { name: 'EShop-API', description: 'EShop-API', language: 'TypeScript', href: 'https://github.com/Sheryoo/EShop-API', kind: 'Personal project' },
  { name: 'Social-Media-API', description: 'Full Social media API', language: 'JavaScript', href: 'https://github.com/Sheryoo/Social-Media-API', kind: 'Personal project' },
  { name: 'Todo-List', description: 'A ToDo list app using Node.js and MongoDB', language: 'EJS', href: 'https://github.com/Sheryoo/Todo-List', kind: 'Personal project' },
]
