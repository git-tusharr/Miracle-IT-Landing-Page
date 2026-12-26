import CourseAudienceSection from '@/components/courses/CourseAudienceSection';

const FULLSTACK_PROFILES = [
  {
    icon: 'graduation',
    badge: 'College Students',
    title: 'CS / IT Students',
    description:
      'Overcome textbook theory. Build industry-grade React and Node.js applications during your semester to gain a competitive advantage.',
    perks: [
      'Minor & Major Project Support',
      'Flexible Morning & Evening Batches',
      'GitHub Portfolio Creation'
    ]
  },
  {
    icon: 'briefcase',
    badge: 'Job Seekers',
    title: 'Recent Graduates',
    description:
      'Graduated with a degree but feeling underprepared for full-stack developer technical rounds? Master real-world system architecture.',
    perks: [
      'Technical Mock Interview Desk',
      '5+ Production Ready Capstones',
      'Resume & Profile Alignment'
    ]
  },
  {
    icon: 'clock',
    badge: 'Zero Experience',
    title: 'Beginners in Web Dev',
    description:
      'Curious about building modern web applications but not sure where to start? Begin with structured logic and clean programming foundations.',
    perks: [
      'Zero Prior Coding Required',
      'Step-by-Step Logic Mentoring',
      'Hands-On Workstation Practice'
    ]
  },
  {
    icon: 'code',
    badge: 'End-to-End Skills',
    title: 'Frontend + Backend Learners',
    description:
      'Know HTML or basic styling, but need to master databases, server logic, and API communication? Connect the entire web stack end-to-end.',
    perks: [
      'REST API Architecture',
      'Relational SQL & NoSQL DBs',
      'Authentication & Deployment'
    ]
  },
  {
    icon: 'trending',
    badge: 'Career Switchers',
    title: 'Software Career Aspirants',
    description:
      'Exploring a career shift into software engineering from non-tech, commerce, arts, or support roles with practical milestone-based guidance.',
    perks: [
      'Foundation Logic Sprint',
      'Daily Mentor Availability',
      'Transparent Career Roadmap'
    ]
  }
];

export default function FullStackAudience() {
  return (
    <CourseAudienceSection
      subtitle="Explore the right learning path based on your current background and software career goal."
      profiles={FULLSTACK_PROFILES}
    />
  );
}
