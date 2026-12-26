import CourseAudienceSection from '@/components/courses/CourseAudienceSection';

const DATA_ANALYTICS_PROFILES = [
  {
    icon: 'graduation',
    badge: 'College Students',
    title: 'CS / IT / BCA Students',
    description:
      'Overcome textbook database theory. Master complex SQL queries, database indexing, and interactive Power BI dashboards during your semester.',
    perks: [
      'Minor & Major Project Support',
      'Flexible Morning & Evening Batches',
      'Power BI Portfolio Creation'
    ]
  },
  {
    icon: 'finance',
    badge: 'Commerce & BBA',
    title: 'Commerce & Finance Grads',
    description:
      'Leverage your business and accounting instincts into high-growth Data Analyst & Business Intelligence Consultant roles.',
    perks: [
      'Financial & KPI Modeling',
      'Zero Heavy Coding Required',
      'Corporate Report Automation'
    ]
  },
  {
    icon: 'briefcase',
    badge: 'Job Seekers',
    title: 'Recent Graduates',
    description:
      'Graduated with a degree but missing hands-on corporate analytical skills? Build end-to-end dashboards using SQL, Python, and Power BI.',
    perks: [
      'Technical SQL Interview Desk',
      '5+ Production Ready Dashboards',
      'Resume & Profile Alignment'
    ]
  },
  {
    icon: 'layers',
    badge: 'Skill Upgrade',
    title: 'Excel & Ops Specialists',
    description:
      'Tired of slow manual spreadsheets and repetitive reporting? Transition to automated SQL pipelines, Power Query ETL, and dynamic Power BI.',
    perks: [
      'Advanced Power Query & DAX',
      'Automated Business Workflows',
      'Executive Presentation Skills'
    ]
  },
  {
    icon: 'trending',
    badge: 'Career Switchers',
    title: 'Career Switchers to Tech',
    description:
      'Looking to transition into analytics from non-tech, sales, or operations roles with step-by-step practical guidance and transparent milestones.',
    perks: [
      'Zero Prior Coding Required',
      'Daily Mentor Availability',
      'Structured Industry Roadmap'
    ]
  }
];

export default function DataAnalyticsAudience() {
  return (
    <CourseAudienceSection
      subtitle="Explore the right learning path based on your current background and data analytics career goals."
      profiles={DATA_ANALYTICS_PROFILES}
    />
  );
}
