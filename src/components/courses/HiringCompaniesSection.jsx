'use client';

import { useMemo, useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import styles from './HiringCompaniesSection.module.css';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'big-tech', label: 'Big Tech & AI' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'it-services', label: 'IT Services' }
];

const BASE_COMPANIES = [
  { id: 'deloitte', name: 'Deloitte', category: 'consulting', sector: 'Consulting & Advisory', logo: '/assets/icons/companies/deloitte.svg' },
  { id: 'accenture', name: 'Accenture', category: 'consulting', sector: 'Global Consulting', logo: '/assets/icons/companies/accenture.svg' },
  { id: 'google', name: 'Google', category: 'big-tech', sector: 'Big Tech & Cloud', logo: '/assets/icons/companies/google.svg' },
  { id: 'meta', name: 'Meta', category: 'big-tech', sector: 'Consumer Tech & AI', logo: '/assets/icons/companies/meta.svg' },
  { id: 'nvidia', name: 'NVIDIA', category: 'big-tech', sector: 'AI & Accelerated Computing', logo: '/assets/icons/companies/nvidia.svg' },
  { id: 'tcs', name: 'TCS', category: 'it-services', sector: 'IT Services', logo: '/assets/icons/companies/tcs.svg' },
  { id: 'infosys', name: 'Infosys', category: 'it-services', sector: 'IT Services', logo: '/assets/icons/companies/infosys.svg' },
  { id: 'capgemini', name: 'Capgemini', category: 'consulting', sector: 'IT & Consulting', logo: '/assets/icons/companies/capgemini.svg' },
  { id: 'wipro', name: 'Wipro', category: 'it-services', sector: 'IT Services', logo: '/assets/icons/companies/wipro.svg' },
  { id: 'hcl', name: 'HCLTech', category: 'it-services', sector: 'IT Services', logo: '/assets/icons/companies/hcl.svg' }
];

const COURSE_PROFILES = {
  'data-analytics': {
    eyebrow: 'Industry Recruiters',
    title: 'Companies That Hire Data Analytics Talent',
    subtitle: 'Select a company below to view typical data analytics roles and the core tools they look for.',
    rolesByCompany: {
      deloitte: ['Business Analyst', 'Data Analyst', 'BI Developer'],
      accenture: ['Data Analytics Specialist', 'Reporting Analyst', 'BI Analyst'],
      google: ['Data Analyst', 'Product Analyst', 'Operations Analyst'],
      meta: ['Product Data Analyst', 'Marketing Analyst', 'Data Scientist (Analytics)'],
      nvidia: ['Business Data Analyst', 'Operations Analyst', 'BI Developer'],
      tcs: ['Data Analyst', 'MIS & BI Executive', 'SQL Developer'],
      infosys: ['Data Analyst', 'Tableau Developer', 'BI Associate'],
      capgemini: ['Data Analyst', 'BI Engineer', 'Analytics Consultant'],
      wipro: ['Data Analyst', 'BI Developer', 'Analytics Trainee'],
      hcl: ['Data Analyst', 'BI Reporting Analyst', 'SQL Data Specialist']
    },
    skillsByCompany: {
      deloitte: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python'],
      accenture: ['SQL', 'Python', 'Power BI', 'Pandas', 'Excel'],
      google: ['SQL', 'Python', 'Statistics', 'A/B Testing'],
      meta: ['SQL', 'Python', 'Pandas', 'Hypothesis Testing'],
      nvidia: ['Python', 'SQL', 'Power BI', 'Tableau', 'NumPy'],
      tcs: ['Excel', 'SQL', 'Power BI', 'Python'],
      infosys: ['SQL', 'Tableau', 'Power BI', 'Python', 'Excel'],
      capgemini: ['SQL', 'Python', 'Power BI', 'Tableau', 'Excel'],
      wipro: ['Excel', 'SQL', 'Power BI', 'Python'],
      hcl: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python']
    },
    descByCompany: {
      deloitte: 'Hires analysts to build executive KPI dashboards, financial reporting, and business insights across global client engagements.',
      accenture: 'Recruits analytics talent across banking, retail, and telecom to clean datasets, automate reports, and support decision making.',
      google: 'Uses data analysts and product analysts to evaluate experiments, track user metrics, and guide product and marketing decisions.',
      meta: 'Focuses on SQL experimentation, funnel analysis, and clear business storytelling across consumer and advertising products.',
      nvidia: 'Hires analysts for sales operations, supply-chain forecasting, developer telemetry, and business intelligence.',
      tcs: 'Deploys data analysts on banking, insurance, and retail BI engagements across delivery centers in India and worldwide.',
      infosys: 'Runs dedicated data and analytics teams migrating spreadsheets to automated cloud dashboards and self-service BI.',
      capgemini: 'Partners with global brands on customer analytics, supply-chain visibility, and enterprise reporting.',
      wipro: 'Maintains reporting suites, SQL data workflows, and executive scorecards across enterprise client accounts.',
      hcl: 'Recruits analysts for KPI tracking, automated reporting pipelines, and modern BI platform migrations.'
    }
  },
  'ai-ml': {
    eyebrow: 'Industry Recruiters',
    title: 'Companies That Hire AI & ML Talent',
    subtitle: 'Select a company below to explore common AI and machine learning roles and the stack they hire for.',
    rolesByCompany: {
      deloitte: ['AI/ML Consultant', 'Applied Data Scientist', 'Gen AI Analyst'],
      accenture: ['ML Engineer', 'Applied AI Analyst', 'NLP Associate'],
      google: ['Machine Learning Engineer', 'Applied Scientist', 'AI Engineer'],
      meta: ['ML Engineer', 'Research Engineer', 'Applied AI Scientist'],
      nvidia: ['Deep Learning Engineer', 'AI Solutions Architect', 'Computer Vision Engineer'],
      tcs: ['AI/ML Developer', 'Python ML Engineer', 'Gen AI Trainee'],
      infosys: ['AI Engineer', 'Data Scientist', 'NLP Developer'],
      capgemini: ['AI/ML Engineer', 'Data Scientist', 'Gen AI Specialist'],
      wipro: ['ML Associate', 'Applied AI Engineer', 'Data Scientist'],
      hcl: ['AI/ML Engineer', 'Computer Vision Developer', 'Gen AI Engineer']
    },
    skillsByCompany: {
      deloitte: ['Python', 'Scikit-learn', 'SQL', 'Gen AI', 'LLMs'],
      accenture: ['Python', 'PyTorch', 'NLP', 'RAG', 'APIs'],
      google: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'Statistics'],
      meta: ['PyTorch', 'Python', 'Deep Learning', 'NLP', 'LLMs'],
      nvidia: ['PyTorch', 'Deep Learning', 'Computer Vision', 'Python'],
      tcs: ['Python', 'Scikit-learn', 'TensorFlow', 'Gen AI'],
      infosys: ['Python', 'NLP', 'TensorFlow', 'SQL', 'LLMs'],
      capgemini: ['Python', 'PyTorch', 'Gen AI', 'Scikit-learn'],
      wipro: ['Python', 'Machine Learning', 'NLP', 'SQL'],
      hcl: ['Python', 'TensorFlow', 'OpenCV', 'Gen AI']
    },
    descByCompany: {
      deloitte: 'Advises enterprises on predictive modeling, document automation, and practical generative AI deployments.',
      accenture: 'Builds production ML models, conversational assistants, and applied AI workflows for global clients.',
      google: 'Develops large-scale search, recommendation, multimodal, and cloud AI systems across products.',
      meta: 'Invests heavily in PyTorch, recommendation engines, open-source LLMs, and multimodal AI research.',
      nvidia: 'Drives GPU-accelerated deep learning, computer vision, and generative AI platforms worldwide.',
      tcs: 'Trains and deploys ML and Gen AI engineers across banking, manufacturing, and healthcare transformation programs.',
      infosys: 'Builds enterprise AI assistants, forecasting solutions, and NLP automation suites.',
      capgemini: 'Delivers applied AI, computer vision, and generative AI integrations for European and global clients.',
      wipro: 'Hires ML associates to support predictive analytics, model monitoring, and automation projects.',
      hcl: 'Works on industrial AI, intelligent automation, computer vision, and LLM-powered engineering tools.'
    }
  },
  fullstack: {
    eyebrow: 'Industry Recruiters',
    title: 'Companies That Hire Full Stack Developers',
    subtitle: 'Select a company below to see typical web engineering roles and the core stack they look for.',
    rolesByCompany: {
      deloitte: ['Full Stack Developer', 'Web Application Analyst', 'UI Engineer'],
      accenture: ['Full Stack Engineer', 'React/Node Developer', 'Application Developer'],
      google: ['Software Engineer (Web)', 'Frontend Engineer', 'Full Stack Engineer'],
      meta: ['Frontend Engineer', 'Software Engineer (Web)', 'Full Stack Engineer'],
      nvidia: ['Full Stack Web Engineer', 'Internal Tools Developer', 'Frontend Engineer'],
      tcs: ['Full Stack Developer', 'MERN Stack Developer', 'JavaScript Engineer'],
      infosys: ['Systems Engineer (Web)', 'React Developer', 'Full Stack Associate'],
      capgemini: ['Full Stack Engineer', 'Node.js Developer', 'Web Developer'],
      wipro: ['Project Engineer (Web)', 'Full Stack Developer', 'Frontend Developer'],
      hcl: ['Software Engineer', 'React & Node Developer', 'API Developer']
    },
    skillsByCompany: {
      deloitte: ['React', 'Node.js', 'SQL', 'REST APIs', 'Git'],
      accenture: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'],
      google: ['JavaScript', 'TypeScript', 'React/Next.js', 'APIs', 'Performance'],
      meta: ['React', 'JavaScript', 'GraphQL/REST', 'Testing'],
      nvidia: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
      tcs: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'SQL'],
      infosys: ['JavaScript', 'React', 'Express', 'PostgreSQL', 'Git'],
      capgemini: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
      wipro: ['HTML/CSS', 'JavaScript', 'React', 'Node.js'],
      hcl: ['React', 'Node.js', 'Express', 'SQL', 'Git']
    },
    descByCompany: {
      deloitte: 'Builds client-facing portals, internal web applications, and cloud-hosted digital platforms.',
      accenture: 'Hires full stack developers to modernize enterprise web apps using React, Node.js, and REST APIs.',
      google: 'Recruits web engineers focused on fast, accessible frontends and reliable distributed APIs.',
      meta: 'Created React and hires frontend and full stack engineers for large-scale consumer and developer apps.',
      nvidia: 'Develops developer portals, telemetry dashboards, and web tools supporting AI ecosystems.',
      tcs: 'Continuously recruits full stack developers for banking, retail, and enterprise web platforms.',
      infosys: 'Builds responsive customer portals and microservice-backed web applications across industries.',
      capgemini: 'Delivers end-to-end digital products combining modern JavaScript frontends with scalable backends.',
      wipro: 'Deploys web developers on application modernization, UI engineering, and API integration teams.',
      hcl: 'Hires software engineers to build and maintain enterprise web applications and REST backends.'
    }
  },
  'cloud-devops': {
    eyebrow: 'Industry Recruiters',
    title: 'Companies That Hire Cloud & DevOps Talent',
    subtitle: 'Select a company below to explore typical cloud engineering roles and infrastructure skills.',
    rolesByCompany: {
      deloitte: ['Cloud Engineer', 'DevOps Analyst', 'Cloud Security Associate'],
      accenture: ['Cloud & DevOps Engineer', 'AWS Associate', 'Site Reliability Analyst'],
      google: ['Site Reliability Engineer', 'Cloud Engineer', 'DevOps Engineer'],
      meta: ['Production Engineer', 'Infrastructure Engineer', 'Release Engineer'],
      nvidia: ['DevOps Engineer', 'Cloud Infrastructure Engineer', 'CI/CD Engineer'],
      tcs: ['Cloud Support Engineer', 'DevOps Trainee', 'AWS/Linux Engineer'],
      infosys: ['Cloud Engineer', 'Kubernetes Associate', 'DevOps Engineer'],
      capgemini: ['Cloud Native Engineer', 'DevOps Consultant', 'Terraform Engineer'],
      wipro: ['Cloud Ops Engineer', 'DevOps Associate', 'Linux Administrator'],
      hcl: ['Cloud Engineer', 'CI/CD Engineer', 'Infrastructure Specialist']
    },
    skillsByCompany: {
      deloitte: ['AWS', 'Docker', 'Terraform', 'CI/CD', 'Linux'],
      accenture: ['AWS', 'Kubernetes', 'Docker', 'GitHub Actions', 'Linux'],
      google: ['Linux', 'Kubernetes', 'CI/CD', 'Monitoring', 'Terraform'],
      meta: ['Linux', 'Automation', 'Networking', 'Containers'],
      nvidia: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'],
      tcs: ['Linux', 'AWS', 'Docker', 'Git', 'CI/CD'],
      infosys: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      capgemini: ['AWS', 'Kubernetes', 'Terraform', 'GitHub Actions'],
      wipro: ['Linux', 'AWS', 'Docker', 'CI/CD'],
      hcl: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Terraform']
    },
    descByCompany: {
      deloitte: 'Supports enterprise cloud migrations, infrastructure-as-code setups, and automated deployment pipelines.',
      accenture: 'Operates large cloud transformation teams spanning AWS, containerization, and DevOps automation.',
      google: 'Pioneered SRE and Kubernetes, hiring engineers to operate reliable cloud-scale systems.',
      meta: 'Employs production engineers to manage global server fleets, CI/CD, and system reliability.',
      nvidia: 'Uses DevOps and container engineers to keep AI build clusters and developer platforms reliable.',
      tcs: 'Deploys cloud and DevOps engineers on migration, monitoring, and automation engagements worldwide.',
      infosys: 'Helps global enterprises containerize legacy workloads onto AWS and Kubernetes platforms.',
      capgemini: 'Builds cloud-native platforms and GitOps workflows for enterprise engineering teams.',
      wipro: 'Hires cloud operations and DevOps associates for 24/7 infrastructure and CI/CD support.',
      hcl: 'Delivers managed cloud infrastructure, automation scripts, and hybrid DevOps engineering.'
    }
  },
  cybersecurity: {
    eyebrow: 'Industry Recruiters',
    title: 'Companies That Hire Cybersecurity Talent',
    subtitle: 'Select a company below to view common security roles and defensive fundamentals they test for.',
    rolesByCompany: {
      deloitte: ['Cyber Risk Analyst', 'SOC Analyst', 'Vulnerability Analyst'],
      accenture: ['Security Analyst', 'Application Security Associate', 'SOC L1'],
      google: ['Security Engineer', 'Cloud Security Analyst', 'Incident Responder'],
      meta: ['Security Engineer', 'AppSec Analyst', 'Threat Analyst'],
      nvidia: ['Product Security Engineer', 'Security Operations Analyst', 'AppSec Engineer'],
      tcs: ['Cybersecurity Analyst', 'SOC Analyst', 'Network Security Associate'],
      infosys: ['Cyber Defense Analyst', 'VAPT Trainee', 'InfoSec Associate'],
      capgemini: ['SOC Analyst', 'Security Consultant', 'IAM Associate'],
      wipro: ['Cybersecurity Associate', 'SOC Engineer', 'Security Monitoring Analyst'],
      hcl: ['InfoSec Engineer', 'Network Security Analyst', 'Vulnerability Analyst']
    },
    skillsByCompany: {
      deloitte: ['Network Security', 'OWASP Top 10', 'Risk Audits', 'Linux'],
      accenture: ['SOC Operations', 'Wireshark', 'Nmap', 'Linux', 'OWASP'],
      google: ['AppSec', 'Linux', 'Networking', 'Threat Analysis'],
      meta: ['Web Security', 'Networking', 'OWASP Top 10', 'Incident Response'],
      nvidia: ['Linux Hardening', 'Network Security', 'AppSec', 'Scanning'],
      tcs: ['Networking', 'Linux', 'Wireshark', 'SIEM Basics', 'OWASP'],
      infosys: ['VAPT', 'Burp Suite', 'Nmap', 'OWASP Top 10', 'Linux'],
      capgemini: ['SOC', 'Network Forensics', 'Linux', 'Hardening'],
      wipro: ['Security Monitoring', 'Networking', 'Wireshark', 'Linux'],
      hcl: ['Network Security', 'Nmap', 'Server Hardening', 'OWASP']
    },
    descByCompany: {
      deloitte: 'Operates global cyber risk and advisory teams protecting enterprise networks and cloud workloads.',
      accenture: 'Runs dedicated cyber defense centers covering SOC monitoring, VAPT, and application security.',
      google: 'Hires security engineers to defend cloud infrastructure, web applications, and user accounts.',
      meta: 'Focuses on application security, abuse prevention, and rapid incident response at scale.',
      nvidia: 'Secures hardware-software stacks, developer services, and enterprise cloud infrastructure.',
      tcs: 'Staffs large cybersecurity practices handling SOC operations, network defense, and compliance.',
      infosys: 'Provides managed security, vulnerability testing, and cyber defense services for enterprises.',
      capgemini: 'Delivers cloud security, identity management, and SOC monitoring for global clients.',
      wipro: 'Maintains cyber defense centers protecting banking, telecom, and healthcare networks.',
      hcl: 'Hires security analysts for threat monitoring, server hardening, and network forensics.'
    }
  }
};

export default function HiringCompaniesSection({ course = 'data-analytics' }) {
  const profile = COURSE_PROFILES[course] || COURSE_PROFILES['data-analytics'];
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedId, setSelectedId] = useState('deloitte');

  const filteredCompanies = useMemo(() => {
    if (activeCategory === 'all') return BASE_COMPANIES;
    return BASE_COMPANIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeCompany = useMemo(() => {
    return (
      filteredCompanies.find((c) => c.id === selectedId) ||
      filteredCompanies[0] ||
      BASE_COMPANIES[0]
    );
  }, [filteredCompanies, selectedId]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextList =
      catId === 'all' ? BASE_COMPANIES : BASE_COMPANIES.filter((c) => c.category === catId);
    if (nextList.length && !nextList.some((c) => c.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
    trackEvent('course_hiring_filter', { course, category: catId });
  };

  const handleSelectCompany = (id) => {
    setSelectedId(id);
    trackEvent('course_hiring_company_select', { course, company: id });
  };

  const getCount = (catId) =>
    catId === 'all'
      ? BASE_COMPANIES.length
      : BASE_COMPANIES.filter((c) => c.category === catId).length;

  const roles = profile.rolesByCompany[activeCompany.id] || [];
  const skills = profile.skillsByCompany[activeCompany.id] || [];
  const desc = profile.descByCompany[activeCompany.id] || '';

  return (
    <section
      id="hiring-companies"
      className={styles.section}
      aria-label={profile.title}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{profile.eyebrow}</span>
          <h2 className={styles.title}>{profile.title}</h2>
          <p className={styles.subtitle}>{profile.subtitle}</p>
        </div>

        {/* Simple Underline Filter Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Filter companies by sector">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.tabActive : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                <span className={styles.tabCount}>{getCount(cat.id)}</span>
              </button>
            );
          })}
        </div>

        {/* Single Clean Logo Grid */}
        <div className={styles.logoGrid} role="list">
          {filteredCompanies.map((company) => {
            const isActive = company.id === activeCompany.id;
            return (
              <button
                key={company.id}
                type="button"
                role="listitem"
                aria-pressed={isActive}
                aria-label={`${company.name} — view typical roles`}
                className={`${styles.logoCard} ${isActive ? styles.logoCardActive : ''}`}
                onClick={() => handleSelectCompany(company.id)}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className={styles.logoImg}
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>

        {/* Selected Company Detail Row */}
        <div className={styles.detailPanel} aria-live="polite">
          <div className={styles.detailInner} key={`${course}-${activeCompany.id}`}>
            <div className={styles.companyIdentity}>
              <div className={styles.detailLogoWrap}>
                <img src={activeCompany.logo} alt={`${activeCompany.name} logo`} />
              </div>
              <div>
                <h3 className={styles.companyName}>{activeCompany.name}</h3>
                <span className={styles.companySector}>{activeCompany.sector}</span>
              </div>
            </div>

            <div className={styles.detailBody}>
              <p className={styles.detailDesc}>{desc}</p>
              <div className={styles.metaRows}>
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>Roles</span>
                  {roles.map((role) => (
                    <span key={role} className={styles.tag}>
                      {role}
                    </span>
                  ))}
                </div>
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>Skills</span>
                  {skills.map((skill) => (
                    <span key={skill} className={`${styles.tag} ${styles.tagSkill}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.ctaWrap}>
              <a
                href="#counselling-form"
                className={styles.ctaLink}
                onClick={() =>
                  trackEvent('cta_click', {
                    cta_type: 'course_hiring_counselling',
                    course,
                    company: activeCompany.id
                  })
                }
              >
                <span>Talk to Counsellor</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <p className={styles.note}>
          Representative employers that regularly hire for these roles. Logos are shown for reference only and belong to their respective owners.
        </p>
      </div>
    </section>
  );
}
