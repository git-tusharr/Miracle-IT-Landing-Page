import CourseAudienceSection from '@/components/courses/CourseAudienceSection';

const CLOUD_DEVOPS_PROFILES = [
  {
    icon: 'graduation',
    badge: 'College Students',
    title: 'CS / IT / BCA Students',
    description:
      'Overcome textbook theory. Build real production deployments with Docker, Kubernetes, and AWS cloud architecture on dedicated workstations.',
    perks: [
      'Minor & Major Project Support',
      'Flexible Morning & Evening Batches',
      'Hands-On Cloud & Docker Labs'
    ]
  },
  {
    icon: 'server',
    badge: 'SysAdmin Upgrade',
    title: 'Network & SysAdmins',
    description:
      'Upgrade manual server maintenance into automated Infrastructure as Code (Terraform), container orchestration, and multi-region AWS cloud provisioning.',
    perks: [
      'Linux Server Automation & Bash',
      'AWS VPC & Cloud Networking',
      'Docker Migration Pipelines'
    ]
  },
  {
    icon: 'code',
    badge: 'Dev Level-Up',
    title: 'Software Developers',
    description:
      'Tired of saying "it works on my machine"? Master Docker containerization, Kubernetes scaling, and GitHub Actions CI/CD to control production deployments.',
    perks: [
      'End-to-End Automated CI/CD',
      'Kubernetes Pod Orchestration',
      'Terraform Infrastructure as Code'
    ]
  },
  {
    icon: 'briefcase',
    badge: 'Job Seekers',
    title: 'Recent Tech Graduates',
    description:
      'Graduate with verified industry engineering competence. Build an undeniable GitHub portfolio featuring live AWS infrastructures and automated pipelines.',
    perks: [
      'Technical Mock Interview Desk',
      '6+ Production Capstone Projects',
      'Verified GitHub Portfolio'
    ]
  },
  {
    icon: 'shield',
    badge: 'Career Shift',
    title: 'IT Support & Ops Pros',
    description:
      'Move away from repetitive support tickets. Pivot into high-growth Cloud Associate and DevOps Engineer positions with structured guidance.',
    perks: [
      'Zero Coding Prerequisite Start',
      'Prometheus & Grafana Telemetry',
      'AWS Certification Roadmaps'
    ]
  }
];

export default function CloudDevOpsAudience() {
  return (
    <CourseAudienceSection
      subtitle="Explore the right learning path based on your current background and cloud engineering career goals."
      profiles={CLOUD_DEVOPS_PROFILES}
      footerNote="Not sure if Cloud & DevOps matches your career trajectory? Book a free 1-on-1 evaluation in M.P. Nagar."
      ctaLabel="Evaluate My Profile Free"
      ctaTrack="audience_evaluate_profile"
    />
  );
}
