'use client';

import CourseHeroSection from '@/components/courses/CourseHeroSection';

const DATA_ANALYTICS_STATS = [
  { value: '5/7/9', accent: 'Mo', spaceBeforeAccent: true, label: 'Flexible Tracks' },
  { value: '100', accent: '%', label: 'Lab Practice' },
  { value: '5', accent: '+', label: 'Live Dashboards' },
  { value: '1 : 1', label: 'Daily Mentorship' }
];

const DATA_ANALYTICS_CARDS = [
  {
    tech: 'excel',
    themeClass: 'card-theme-excel',
    ariaLabel: 'Advanced Excel Card',
    dotAriaLabel: 'Spotlight Excel',
    pill: 'EXCEL',
    icon: '/assets/icons/tech/excel.svg',
    iconAlt: 'Excel Logo',
    title: 'Excel & Power Query',
    role: 'Spreadsheet Analytics',
    frameworks: 'XLOOKUP • Pivot Tables • Data Models'
  },
  {
    tech: 'sql',
    themeClass: 'card-theme-sql',
    ariaLabel: 'SQL Databases Card',
    dotAriaLabel: 'Spotlight SQL',
    pill: 'SQL',
    icon: '/assets/icons/tech/sql.svg',
    iconAlt: 'SQL Logo',
    title: 'SQL Queries',
    role: 'Database Extraction',
    frameworks: 'Complex Joins • CTEs • Window Funcs'
  },
  {
    tech: 'python',
    themeClass: 'card-theme-python',
    ariaLabel: 'Python & Pandas Card',
    dotAriaLabel: 'Spotlight Python',
    pill: 'PYTHON',
    icon: '/assets/icons/tech/python.svg',
    iconAlt: 'Python Logo',
    title: 'Python & Pandas',
    role: 'Data Wrangling & EDA',
    frameworks: 'NumPy • Matplotlib • Seaborn'
  },
  {
    tech: 'powerbi',
    themeClass: 'card-theme-powerbi',
    ariaLabel: 'Power BI Card',
    dotAriaLabel: 'Spotlight Power BI',
    pill: 'POWER BI',
    icon: '/assets/icons/tech/powerbi.svg',
    iconAlt: 'Power BI Logo',
    title: 'Power BI',
    role: 'Business Intelligence',
    frameworks: 'DAX Measures • Star Schema • KPIs'
  },
  {
    tech: 'tableau',
    themeClass: 'card-theme-tableau',
    ariaLabel: 'Tableau Card',
    dotAriaLabel: 'Spotlight Tableau',
    pill: 'TABLEAU',
    icon: '/assets/icons/tech/tableau.svg',
    iconAlt: 'Tableau Logo',
    title: 'Tableau',
    role: 'Visual Storytelling',
    frameworks: 'Interactive Stories • Geo Maps • BI'
  }
];

export default function DataAnalyticsHero() {
  return (
    <CourseHeroSection
      tag="DATA ANALYTICS & BUSINESS INTELLIGENCE"
      titleLead="Data Analytics & Data Science"
      titleHighlight="Course in Central India"
      subtitle="Turn Raw Business Data into High-Impact Decisions"
      description="Master advanced Excel & Power Query, SQL databases, Python exploratory data analysis, Power BI business intelligence, and Tableau dashboards with hands-on workstation practice in M.P. Nagar."
      stats={DATA_ANALYTICS_STATS}
      stageAriaLabel="Interactive Data Analytics Technology Stacks"
      stageBadge="5 In-Demand Data & BI Tools"
      cards={DATA_ANALYTICS_CARDS}
    />
  );
}
