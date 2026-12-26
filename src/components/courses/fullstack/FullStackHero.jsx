'use client';

import CourseHeroSection from '@/components/courses/CourseHeroSection';

const FULLSTACK_STATS = [
  { value: '4 - 6', accent: 'Mo', spaceBeforeAccent: true, label: 'Verified Duration' },
  { value: '100', accent: '%', label: 'Lab Practice' },
  { value: '5', accent: '+', label: 'Live Capstones' },
  { value: '1 : 1', label: 'Daily Mentorship' }
];

const FULLSTACK_CARDS = [
  {
    tech: 'python',
    themeClass: 'card-theme-python',
    ariaLabel: 'Python Full Stack Card',
    dotAriaLabel: 'Spotlight Python',
    pill: 'PYTHON',
    icon: '/assets/icons/tech/python-badge.svg',
    iconAlt: 'Python Logo',
    title: 'Python',
    role: 'Full Stack Path',
    frameworks: 'Django • FastAPI • PostgreSQL'
  },
  {
    tech: 'java',
    themeClass: 'card-theme-java',
    ariaLabel: 'Java Full Stack Card',
    dotAriaLabel: 'Spotlight Java',
    pill: 'JAVA',
    icon: '/assets/icons/tech/java-badge.svg',
    iconAlt: 'Java Logo',
    title: 'Java',
    role: 'Enterprise Architecture',
    frameworks: 'Spring Boot • Microservices • SQL'
  },
  {
    tech: 'mern',
    themeClass: 'card-theme-mern',
    ariaLabel: 'MERN Stack Card',
    dotAriaLabel: 'Spotlight MERN Stack',
    pill: 'MERN STACK',
    icon: '/assets/icons/tech/mern.svg',
    iconAlt: 'MERN Stack Logo',
    title: 'MERN Stack',
    role: 'Modern Cloud Stack',
    frameworks: 'MongoDB • Express • React • Node'
  },
  {
    tech: 'nextjs',
    themeClass: 'card-theme-nextjs',
    ariaLabel: 'Next.js Full Stack Card',
    dotAriaLabel: 'Spotlight Next.js',
    pill: 'NEXT.JS',
    icon: '/assets/icons/tech/nextjs-badge.svg',
    iconAlt: 'Next.js Logo',
    title: 'Next.js',
    role: 'Modern React SSR',
    frameworks: 'React 19 • App Router • Server Actions'
  },
  {
    tech: 'nodejs',
    themeClass: 'card-theme-nodejs',
    ariaLabel: 'Node.js Full Stack Card',
    dotAriaLabel: 'Spotlight Node.js',
    pill: 'NODE.JS',
    icon: '/assets/icons/tech/nodejs-badge.svg',
    iconAlt: 'Node.js Logo',
    title: 'Node.js',
    role: 'Backend & Runtimes',
    frameworks: 'REST APIs • Middleware • Cloud Apps'
  }
];

export default function FullStackHero() {
  return (
    <CourseHeroSection
      tag="FULL STACK WEB DEVELOPMENT"
      titleLead="Full Stack Web Development"
      titleHighlight="Course in Central India"
      subtitle="Build Frontend + Backend Skills With Practical Learning"
      description="Explore the right learning path based on your current level and career goal. Master client-side interfaces, server runtimes, databases, REST APIs, and live project deployments with daily mentor support."
      stats={FULLSTACK_STATS}
      stageAriaLabel="Interactive Full Stack Technology Stacks"
      stageBadge="5 In-Demand Full Stack Career Tracks"
      cards={FULLSTACK_CARDS}
    />
  );
}
