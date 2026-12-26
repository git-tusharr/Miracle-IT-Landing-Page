'use client';

import CourseHeroSection from '@/components/courses/CourseHeroSection';

const CLOUD_DEVOPS_STATS = [
  { value: '4 - 5', accent: 'Mo', spaceBeforeAccent: true, label: 'Verified Duration' },
  { value: '100', accent: '%', label: 'Lab Practice' },
  { value: '6', accent: '+', label: 'Production Deployments' },
  { value: '1 : 1', label: 'Daily Mentorship' }
];

const CLOUD_DEVOPS_CARDS = [
  {
    tech: 'aws',
    themeClass: 'card-theme-aws',
    ariaLabel: 'AWS Cloud Card',
    dotAriaLabel: 'Spotlight AWS Cloud',
    pill: 'AMAZON WEB SERVICES',
    icon: '/assets/icons/tech/aws.svg',
    iconAlt: 'AWS Cloud Logo',
    title: 'AWS Cloud',
    role: 'Cloud Infrastructure',
    frameworks: 'EC2 • VPC • S3 • IAM • RDS'
  },
  {
    tech: 'docker',
    themeClass: 'card-theme-docker',
    ariaLabel: 'Docker Card',
    dotAriaLabel: 'Spotlight Docker',
    pill: 'CONTAINERS',
    icon: '/assets/icons/tech/docker.svg',
    iconAlt: 'Docker Logo',
    title: 'Docker',
    role: 'Containerization',
    frameworks: 'Dockerfile • Compose • Multi-Stage'
  },
  {
    tech: 'kubernetes',
    themeClass: 'card-theme-kubernetes',
    ariaLabel: 'Kubernetes Card',
    dotAriaLabel: 'Spotlight Kubernetes',
    pill: 'ORCHESTRATION',
    icon: '/assets/icons/tech/kubernetes.svg',
    iconAlt: 'Kubernetes Logo',
    title: 'Kubernetes',
    role: 'Cluster Management',
    frameworks: 'Pods • Deployments • Helm • Ingress'
  },
  {
    tech: 'terraform',
    themeClass: 'card-theme-terraform',
    ariaLabel: 'Terraform Card',
    dotAriaLabel: 'Spotlight Terraform',
    pill: 'INFRASTRUCTURE AS CODE',
    icon: '/assets/icons/tech/terraform.svg',
    iconAlt: 'Terraform Logo',
    title: 'Terraform',
    role: 'Cloud Automation',
    frameworks: 'IaC • Modules • State Management'
  },
  {
    tech: 'linux',
    themeClass: 'card-theme-linux',
    ariaLabel: 'Linux and CI/CD Card',
    dotAriaLabel: 'Spotlight Linux and CI/CD',
    pill: 'AUTOMATION PIPELINES',
    icon: '/assets/icons/tech/linux.svg',
    iconAlt: 'Linux and CI/CD Logo',
    title: 'Linux & CI/CD',
    role: 'Pipelines & GitOps',
    frameworks: 'Bash • GitHub Actions • Jenkins'
  }
];

export default function CloudDevOpsHero() {
  return (
    <CourseHeroSection
      tag="CLOUD & DEVOPS ENGINEERING"
      titleLead="Cloud Computing & DevOps"
      titleHighlight="Course in Central India"
      description="Hands-on training in AWS Cloud architecture, Docker containers, Kubernetes clusters, and automated CI/CD pipelines in our dedicated M.P. Nagar lab."
      stats={CLOUD_DEVOPS_STATS}
      stageAriaLabel="Interactive Cloud and DevOps Technology Stacks"
      stageBadge="5 Industry Cloud & DevOps Stacks"
      cards={CLOUD_DEVOPS_CARDS}
    />
  );
}
