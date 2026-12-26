import MonthCurriculumSection from '@/components/courses/MonthCurriculumSection';

const FULLSTACK_SHARED = [
  {
    month: 1,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Frontend Engineering',
    kicker: 'MONTH 1 — FRONTEND ARCHITECTURE & MODERN UI',
    description:
      'Build responsive, high-performance web applications using component-driven React.js, modern JavaScript, and accessible CSS architecture.',
    skills: [
      'React 19 & Hooks',
      'Modern ES6+ JavaScript',
      'CSS Grid & Flexbox',
      'Responsive & Accessible UI'
    ],
    tech: [
      { label: 'HTML5', icon: '/assets/icons/tech/html5.svg' },
      { label: 'CSS3', icon: '/assets/icons/tech/css3.svg' },
      { label: 'JavaScript', icon: '/assets/icons/tech/javascript.svg' },
      { label: 'React.js', icon: '/assets/icons/tech/react.svg' }
    ],
    chromeTitle: 'Month 1 Output: Interactive React Analytics Dashboard',
    statusPill: 'Verified UI',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage1-frontend-ui.jpg',
    imageAlt: 'Month 1 Production React UI Dashboard'
  },
  {
    month: 2,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Backend Architecture & APIs',
    kicker: 'MONTH 2 — BACKEND & REST APIS MILESTONE',
    description:
      'Engineer secure, scalable RESTful microservices, business logic routing, and token authentication with Node.js and Express.',
    skills: [
      'RESTful API Architecture',
      'Node.js & Express Routing',
      'JWT & Role-Based Auth',
      'Middleware & Security'
    ],
    tech: [
      { label: 'Node.js', icon: '/assets/icons/tech/nodejs.svg' },
      { label: 'Express.js', icon: '/assets/icons/tech/express.svg' },
      { label: 'Python / APIs', icon: '/assets/icons/tech/python.svg' },
      { label: 'SQL & Auth', icon: '/assets/icons/tech/sql.svg' }
    ],
    chromeTitle: 'Month 2 Output: RESTful API Gateway & Microservices',
    statusPill: 'API Engine',
    statusColor: 'blue',
    image: '/assets/images/curriculum/stage2-backend-architecture.jpg',
    imageAlt: 'Month 2 Backend Architecture Diagram'
  },
  {
    month: 3,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Database Engineering & Modeling',
    kicker: 'MONTH 3 — RELATIONAL & NOSQL ARCHITECTURE',
    description:
      'Design relational schemas in PostgreSQL and flexible document stores in MongoDB with index optimization and data integrity.',
    skills: [
      'PostgreSQL Relational Tables',
      'MongoDB Collections & Aggregations',
      'Indexing & Query Optimization',
      'ACID Compliance & ORMs'
    ],
    tech: [
      { label: 'PostgreSQL', icon: '/assets/icons/tech/postgresql.svg' },
      { label: 'MongoDB', icon: '/assets/icons/tech/mongodb.svg' },
      { label: 'SQL Tables', icon: '/assets/icons/tech/sql.svg' },
      { label: 'ORMs & Schemas', icon: '/assets/icons/tech/javascript.svg' }
    ],
    chromeTitle: 'Month 3 Output: Relational & Document Data Model',
    statusPill: 'Schema Verified',
    statusColor: 'purple',
    image: '/assets/images/curriculum/stage3-database-schema.jpg',
    imageAlt: 'Month 3 Database Schema Modeling'
  }
];

const FULLSTACK_MONTH_4_DEPLOY = {
  month: 4,
  scope: '5- & 6-Month Tracks',
  scopeTone: 'cloud',
  title: 'DevOps, Cloud & CI/CD Pipelines',
  kicker: 'MONTH 4 — CLOUD & DOCKER DEPLOYMENT',
  description:
    'Containerize full-stack applications with Docker and build automated deployment pipelines pushing code to cloud servers.',
  skills: [
    'Docker Containerization',
    'GitHub Actions CI/CD',
    'AWS / Cloud Server Hosting',
    'Nginx Reverse Proxy & SSL'
  ],
  tech: [
    { label: 'Docker', icon: '/assets/icons/tech/docker.svg' },
    { label: 'GitHub Actions', icon: '/assets/icons/tech/git.svg' },
    { label: 'AWS Cloud', icon: '/assets/icons/tech/aws.svg' },
    { label: 'Linux / Nginx', icon: '/assets/icons/tech/linux.svg' }
  ],
  chromeTitle: 'Month 4 Output: Automated Docker CI/CD Cloud Pipeline',
  statusPill: 'Cloud Ready',
  statusColor: 'cyan',
  image: '/assets/images/curriculum/stage4-devops-ci-cd.jpg',
  imageAlt: 'Month 4 DevOps CI/CD Pipeline'
};

const FULLSTACK_CAPSTONE = (month, scope) => ({
  month,
  scope,
  scopeTone: 'peak',
  title: 'Production Capstone Projects',
  kicker: `MONTH ${month} — PRODUCTION CAPSTONE DEPLOYMENT`,
  description:
    'Deliver complete, industry-standard full-stack web applications live to production with monitoring and GitHub portfolio presentation.',
  skills: [
    'Full Stack MERN Capstones',
    'Live Production Deployment',
    'System Design & Architecture',
    'Verified Portfolio Presentation'
  ],
  tech: [
    { label: 'MERN Stack', icon: '/assets/icons/tech/mern.svg' },
    { label: 'Next.js', icon: '/assets/icons/tech/nextjs.svg' },
    { label: 'Cloud Host', icon: '/assets/icons/tech/docker.svg' },
    { label: 'Live Portfolio', icon: '/assets/icons/tech/git.svg' }
  ],
  chromeTitle: `Month ${month} Output: Live MerchantOS Full-Stack SaaS Product`,
  statusPill: 'Live Capstone',
  statusColor: 'orange',
  image: '/assets/images/curriculum/stage5-fullstack-capstone.jpg',
  imageAlt: 'Full-Stack Capstone Web Application'
});

const FULLSTACK_MONTH_5_NEXT = {
  month: 5,
  scope: '6-Month Track',
  scopeTone: 'cloud',
  title: 'Next.js SSR, Testing & System Design',
  kicker: 'MONTH 5 — MODERN FULL STACK ARCHITECTURE & INTERVIEW PREP',
  description:
    'Build SEO-ready Next.js applications with server actions, automated API testing, caching strategies, and interview-focused system design walkthroughs.',
  skills: [
    'Next.js App Router & SSR',
    'Server Actions & Caching',
    'API Integration Testing',
    'Scalable System Design'
  ],
  tech: [
    { label: 'Next.js', icon: '/assets/icons/tech/nextjs.svg' },
    { label: 'React.js', icon: '/assets/icons/tech/react.svg' },
    { label: 'PostgreSQL', icon: '/assets/icons/tech/postgresql.svg' },
    { label: 'Git / GitHub', icon: '/assets/icons/tech/git.svg' }
  ],
  chromeTitle: 'Month 5 Output: SSR Web App & Architecture Review',
  statusPill: 'Pro Track',
  statusColor: 'blue',
  image: '/assets/images/curriculum/stage5-fullstack-nextjs-design.jpg',
  imageAlt: 'Month 5 Next.js SSR Architecture'
};

const FULLSTACK_TRACKS = [
  {
    id: 4,
    label: '4-Month Track',
    sub: 'Core Frontend + Backend',
    summary:
      'Months 1–3 shared full-stack core finished with a live MERN capstone and GitHub portfolio.',
    months: [...FULLSTACK_SHARED, FULLSTACK_CAPSTONE(4, '4-Month Track Finale')]
  },
  {
    id: 5,
    label: '5-Month Track',
    sub: 'Full Stack + Docker & Cloud',
    summary:
      'Adds Docker containerization, GitHub Actions CI/CD, and AWS/Nginx deployment before the capstone.',
    months: [
      ...FULLSTACK_SHARED,
      FULLSTACK_MONTH_4_DEPLOY,
      FULLSTACK_CAPSTONE(5, '5-Month Track Finale')
    ]
  },
  {
    id: 6,
    label: '6-Month Track',
    sub: 'Complete Pro + Next.js & Design',
    badge: 'Complete Pro Track',
    summary:
      'Our flagship path: shared core, Docker & cloud deployment, Next.js SSR & system design, plus production capstone & interview prep.',
    months: [
      ...FULLSTACK_SHARED,
      FULLSTACK_MONTH_4_DEPLOY,
      FULLSTACK_MONTH_5_NEXT,
      FULLSTACK_CAPSTONE(6, '6-Month Track Capstone')
    ]
  }
];

export default function FullStackCurriculum() {
  return (
    <MonthCurriculumSection
      sectionIdPrefix="fs"
      subtitle="Months 1–3 are shared across all three tracks. Choose the 4-, 5-, or 6-month track to explore each month's skills, tools, and capstone."
      tracks={FULLSTACK_TRACKS}
      defaultTrackId={6}
      endRoleLabel="FULL STACK DEVELOPER ROLES"
      milestoneTitle="Not Sure Between 4, 5, or 6 Months?"
      milestoneDesc="Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your current skills directly to the ideal Full Stack track."
    />
  );
}
