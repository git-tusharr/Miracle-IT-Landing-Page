'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import styles from './OurMentorsSection.module.css';

const PORTRAITS_BASE = '/assets/images/OurMentors/portraits';

const MENTORS = [
  {
    id: 'rajesh-kumar-mishra',
    name: 'Rajesh Kumar Mishra',
    role: 'Full Stack & Database Mentor',
    track: 'Full Stack & Web',
    experience: '21+ Yrs',
    tone: 'toneOrange',
    image: `${PORTRAITS_BASE}/rajesh-kumar-mishra.jpg`,
    imageAlt: 'Portrait of Rajesh Kumar Mishra, Full Stack & Database Mentor',
    bio: 'Over two decades of experience across modern JavaScript ecosystems, full-stack web architecture, and enterprise relational databases — mentoring students to build production-grade applications from the ground up.',
    quote: 'Let’s build something amazing side by side.',
    skills: [
      'React.js',
      'Node.js',
      'MERN Stack',
      'Next.js',
      'MongoDB',
      'SQL',
      'PL-SQL',
      'HTML5',
      'CSS3',
      'Oracle',
      'ES6',
      'JavaScript',
      '.NET'
    ],
    courseLabel: 'Explore Full Stack Track',
    courseHref: '/full-stack-course-bhopal/'
  },
  {
    id: 'neeraj-kumar',
    name: 'Neeraj Kumar',
    role: 'Full Stack & Data Analysis Mentor',
    track: 'Python & Data Analysis',
    experience: '16+ Yrs',
    tone: 'toneEmerald',
    image: `${PORTRAITS_BASE}/neeraj-kumar.jpg`,
    imageAlt: 'Portrait of Neeraj Kumar, Full Stack & Data Analysis Mentor',
    bio: '16+ years of experience in building robust, scalable and high-performance web applications. Expert in Data Analysis to turn raw data into actionable insights and drive data-driven decisions.',
    quote: 'Let’s build something amazing side by side.',
    skillGroups: [
      {
        title: 'Full Stack Development',
        items: ['Python', 'Django', 'DRF', 'Git & GitHub', 'Jira', 'Database Integration']
      },
      {
        title: 'Data Analysis',
        items: ['Data Collection', 'Data Cleaning', 'Analysis', 'Visualization', 'Reporting & Business Insights']
      }
    ],
    courseLabel: 'Explore Data Analytics Track',
    courseHref: '/data-analytics-course-bhopal/'
  },
  {
    id: 'deepak-patel',
    name: 'Deepak Patel',
    qualification: 'B.Tech',
    role: 'Lead ML Engineer',
    track: 'AI, ML & Gen AI',
    experience: '7+ Yrs',
    tone: 'toneCyan',
    image: `${PORTRAITS_BASE}/deepak-patel.jpg`,
    imageAlt: 'Portrait of Deepak Patel, Lead ML Engineer',
    bio: 'Leading applied machine learning, generative AI, and agentic automation tracks — helping learners bridge data science fundamentals with practical AI engineering workflows.',
    skills: [
      'AI & ML',
      'Data Science',
      'Data Analytics',
      'Gen AI',
      'AI Automation (Agentic AI)'
    ],
    courseLabel: 'Explore AI & ML Track',
    courseHref: '/ai-ml-course-bhopal/'
  },
  {
    id: 'alok-singh',
    name: 'Alok Singh',
    role: 'Chief Technology Officer (CTO)',
    track: 'Cloud, DevOps & Systems',
    experience: '7+ Yrs',
    tone: 'toneBlue',
    image: `${PORTRAITS_BASE}/alok-singh.jpg`,
    imageAlt: 'Portrait of Alok Singh, Chief Technology Officer (CTO)',
    bio: 'Guiding system architecture, cloud deployment, DevOps practices, and core problem-solving across engineering cohorts so graduates step into real software teams with confidence.',
    quote: 'Let’s build something amazing together.',
    skills: [
      'Java & Python',
      'MERN Stack Development',
      'Cloud Computing',
      'SQL & Database Management',
      'DevOps',
      'DSA',
      'Frameworks & Technologies',
      'System Design',
      'Automation'
    ],
    courseLabel: 'Explore Cloud & DevOps Track',
    courseHref: '/cloud-devops-course-bhopal/'
  }
];

export default function OurMentorsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMentor = MENTORS[activeIndex];

  const selectMentor = (index) => {
    setActiveIndex(index);
    trackEvent('mentor_select', {
      mentor_id: MENTORS[index].id,
      mentor_name: MENTORS[index].name,
      section: 'our_mentors'
    });
  };

  const handlePrev = () => {
    selectMentor((activeIndex - 1 + MENTORS.length) % MENTORS.length);
  };

  const handleNext = () => {
    selectMentor((activeIndex + 1) % MENTORS.length);
  };

  const handleTabKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectMentor((index + 1) % MENTORS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectMentor((index - 1 + MENTORS.length) % MENTORS.length);
    }
  };

  return (
    <section
      className={styles.section}
      id="our-mentors"
      data-theme="obsidian"
      aria-labelledby="our-mentors-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true"></span>
            OUR MENTORS &amp; LEADERSHIP
          </span>
          <h2 id="our-mentors-heading" className={styles.title}>
            Learn Directly From Industry Veterans
          </h2>
          <p className={styles.subtitle}>
            Hands-on classroom mentorship led by experienced engineers, analysts, ML leads, and architects committed to real-world project mastery.
          </p>
          <div className={styles.summaryRow} aria-label="Mentor highlights">
            <span className={styles.summaryChip}>
              <strong>51+ Yrs</strong> Combined Experience
            </span>
            <span className={styles.summaryChip}>
              <strong>4 Core</strong> Industry Mentors
            </span>
            <span className={styles.summaryChip}>
              Full Stack · Data · AI/ML · Cloud
            </span>
          </div>
        </div>

        {/* Interactive Mentor Selector Tabs */}
        <div
          className={styles.roster}
          role="tablist"
          aria-label="Select a mentor to view profile"
        >
          {MENTORS.map((mentor, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={mentor.id}
                type="button"
                role="tab"
                id={`mentor-tab-${mentor.id}`}
                aria-selected={isActive}
                aria-controls={`mentor-panel-${mentor.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`${styles.tabCard} ${styles[mentor.tone]}${isActive ? ` ${styles.tabCardActive}` : ''}`}
                onClick={() => selectMentor(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                <div className={styles.tabAvatarWrap}>
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className={styles.tabAvatar}
                    loading="lazy"
                  />
                </div>
                <div className={styles.tabInfo}>
                  <span className={styles.tabExp}>{mentor.experience} Exp</span>
                  <span className={styles.tabName}>{mentor.name}</span>
                  <span className={styles.tabTrack}>{mentor.track}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Mentor Spotlight Panel */}
        <div
          key={activeMentor.id}
          id={`mentor-panel-${activeMentor.id}`}
          role="tabpanel"
          aria-labelledby={`mentor-tab-${activeMentor.id}`}
          className={`${styles.spotlight} ${styles[activeMentor.tone]}`}
        >
          <div className={styles.portraitCol}>
            <div className={styles.portraitFrame}>
              <img
                src={activeMentor.image}
                alt={activeMentor.imageAlt}
                className={styles.portraitImg}
              />
              <div className={styles.portraitScrim} aria-hidden="true"></div>
              <span className={styles.expBadge}>
                {activeMentor.experience} Experience
              </span>
              <div className={styles.portraitCaption}>
                <span className={styles.portraitCaptionLabel}>{activeMentor.track}</span>
                <span className={styles.portraitCaptionRole}>{activeMentor.role}</span>
              </div>
            </div>
          </div>

          <div className={styles.detailsCol}>
            <div className={styles.topBar}>
              <span className={styles.trackPill}>
                {activeMentor.track}
              </span>
              <div className={styles.navControls}>
                <span className={styles.navCounter} aria-hidden="true">
                  0{activeIndex + 1} / 0{MENTORS.length}
                </span>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={handlePrev}
                  aria-label="Previous mentor"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={handleNext}
                  aria-label="Next mentor"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>

            <div className={styles.nameRow}>
              <h3 className={styles.mentorName}>{activeMentor.name}</h3>
              {activeMentor.qualification && (
                <span className={styles.qualification}>{activeMentor.qualification}</span>
              )}
            </div>
            <p className={styles.mentorRole}>{activeMentor.role}</p>

            <p className={styles.bio}>{activeMentor.bio}</p>

            {activeMentor.quote && (
              <blockquote className={styles.quote}>
                “{activeMentor.quote}”
              </blockquote>
            )}

            <div className={styles.expertiseBlock}>
              <p className={styles.expertiseHeading}>Areas of Expertise</p>

              {activeMentor.skillGroups ? (
                <div className={styles.skillGroups}>
                  {activeMentor.skillGroups.map((group) => (
                    <div key={group.title} className={styles.skillGroupCard}>
                      <p className={styles.skillGroupTitle}>{group.title}</p>
                      <div className={styles.skillsList}>
                        {group.items.map((skill) => (
                          <span key={skill} className={styles.skillChip}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.skillsList}>
                  {activeMentor.skills.map((skill) => (
                    <span key={skill} className={styles.skillChip}>
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.actions}>
              <Link
                href="#counselling-form"
                className={styles.primaryCta}
                onClick={() =>
                  trackEvent('cta_click', {
                    cta_type: 'mentor_book_counselling',
                    mentor_id: activeMentor.id,
                    section: 'our_mentors'
                  })
                }
              >
                <span>Book Free Counselling Session</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={activeMentor.courseHref}
                className={styles.secondaryCta}
                onClick={() =>
                  trackEvent('cta_click', {
                    cta_type: 'mentor_explore_course',
                    mentor_id: activeMentor.id,
                    section: 'our_mentors'
                  })
                }
              >
                <span>{activeMentor.courseLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
