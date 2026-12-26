import MonthCurriculumSection from '@/components/courses/MonthCurriculumSection';

const CLOUD_SHARED = [
  {
    month: 1,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Linux Administration, Shell Scripting & Networking',
    kicker: 'MONTH 1 — FOUNDATIONAL SYSTEMS & BASH',
    description:
      'Master the Linux operating system from the terminal up. Learn file permissions, systemd service management, automated Bash shell scripting, SSH key security, Nginx reverse proxies, and TCP/IP networking fundamentals.',
    skills: [
      'Linux File System & Permissions',
      'Automated Bash Shell Scripts',
      'SSH Keys & Bastion Host Security',
      'Nginx Reverse Proxy & SSL Certificates',
      'systemd, Cron Jobs & Process Monitoring'
    ],
    tech: [
      { label: 'Linux OS', icon: '/assets/icons/tech/linux.svg' },
      { label: 'Git & GitHub', icon: '/assets/icons/tech/git.svg' }
    ],
    chromeTitle: 'Month 1 Output: Automated Server Health Monitor & Nginx Proxy',
    statusPill: 'Linux Hardened',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage1-cloud-linux-terminal.jpg',
    imageAlt: 'Month 1 Linux Administration Bash Automation and Nginx Reverse Proxy'
  },
  {
    month: 2,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Docker Containerization & Microservice Packaging',
    kicker: 'MONTH 2 — CONTAINER INFRASTRUCTURE',
    description:
      'Eliminate environment discrepancies permanently. Write high-performance Dockerfiles with multi-stage builds, manage persistent data with volumes, link isolated container networks, and orchestrate full-stack apps with Docker Compose.',
    skills: [
      'Docker Architecture & Container Lifecycle',
      'Multi-Stage Dockerfile Optimization',
      'Docker Compose Multi-Container Stacks',
      'Container Networking & Bridge Modes',
      'Docker Hub & AWS ECR Container Registries'
    ],
    tech: [
      { label: 'Docker Engine', icon: '/assets/icons/tech/docker.svg' },
      { label: 'Containers', icon: '/assets/icons/tech/linux.svg' }
    ],
    chromeTitle: 'Month 2 Output: Multi-Service Microservices Stack on Docker',
    statusPill: 'Docker Optimized',
    statusColor: 'blue',
    image: '/assets/images/curriculum/stage2-cloud-docker-containers.jpg',
    imageAlt: 'Month 2 Docker Multi-Container Compose Architecture and Microservices'
  }
];

const CLOUD_K8S = (month, scope, tone = 'build') => ({
  month,
  scope,
  scopeTone: tone,
  title: 'Kubernetes Cluster Orchestration & Scaling',
  kicker: `MONTH ${month} — PRODUCTION ORCHESTRATION`,
  description:
    'Scale containers across clusters like modern engineering giants. Master Pods, Deployments, ReplicaSets, ClusterIP & LoadBalancer services, Ingress controllers, Helm chart packaging, and zero-downtime rolling updates.',
  skills: [
    'K8s Control Plane & Worker Architecture',
    'Pods, Deployments & ReplicaSets',
    'ClusterIP, NodePort & LoadBalancer Services',
    'Nginx Ingress Controllers & Routing',
    'ConfigMaps, Secrets & Helm Package Management',
    'Horizontal Pod Autoscaler (HPA)'
  ],
  tech: [
    { label: 'Kubernetes', icon: '/assets/icons/tech/kubernetes.svg' },
    { label: 'Helm', icon: '/assets/icons/tech/docker.svg' }
  ],
  chromeTitle: `Month ${month} Output: Kubernetes Multi-Node Cluster with Ingress & Helm`,
  statusPill: 'K8s Orchestrated',
  statusColor: 'purple',
  image: '/assets/images/curriculum/stage3-cloud-kubernetes-cluster.jpg',
  imageAlt: 'Kubernetes Multi-Node Cluster Orchestration HPA and Ingress'
});

const CLOUD_AWS_TF = (month, scope, tone = 'cloud') => ({
  month,
  scope,
  scopeTone: tone,
  title: 'AWS Cloud Architecture & Terraform Infrastructure as Code',
  kicker: `MONTH ${month} — ENTERPRISE CLOUD & TERRAFORM IAC`,
  description:
    'Design scalable, fault-tolerant enterprise cloud environments on Amazon Web Services. Provision complete VPCs, EC2 auto-scaling groups, ALB load balancers, S3 buckets, and RDS databases programmatically with HashiCorp Terraform.',
  skills: [
    'AWS VPC, Subnets, NAT Gateways & Route Tables',
    'EC2 Compute, Security Groups & Key Pairs',
    'Application Load Balancers (ALB) & Auto-Scaling',
    'S3 Storage, IAM Roles & CloudWatch Metrics',
    'Terraform Syntax (HCL), State Files & Reusable Modules'
  ],
  tech: [
    { label: 'AWS Cloud', icon: '/assets/icons/tech/aws.svg' },
    { label: 'Terraform IaC', icon: '/assets/icons/tech/terraform.svg' }
  ],
  chromeTitle: `Month ${month} Output: Multi-AZ AWS Infrastructure via Terraform IaC`,
  statusPill: 'AWS Provisioned',
  statusColor: 'amber',
  image: '/assets/images/curriculum/stage4-cloud-aws-terraform.jpg',
  imageAlt: 'AWS Cloud Architecture and Terraform Infrastructure as Code'
});

const CLOUD_GITOPS = {
  month: 5,
  scope: '5-Month Track Capstone',
  scopeTone: 'peak',
  title: 'Automated CI/CD Pipelines, GitOps & Observability',
  kicker: 'MONTH 5 — PRODUCTION GITOPS & SRE CAPSTONE',
  description:
    'Complete the DevOps lifecycle. Build end-to-end automated pipelines with GitHub Actions and Jenkins, execute zero-downtime rolling deployments to AWS/Kubernetes, and monitor production reliability with Prometheus and Grafana dashboards.',
  skills: [
    'GitHub Actions Workflows & Secrets Management',
    'Jenkins Declarative Multibranch Pipelines',
    'Automated Testing & Docker Image Scanning',
    'Zero-Downtime Blue/Green & Canary Rollouts',
    'Prometheus Metrics Ingestion & AlertManager',
    'Grafana Visual Telemetry & System Health Dashboards'
  ],
  tech: [
    { label: 'GitHub Actions', icon: '/assets/icons/tech/git.svg' },
    { label: 'AWS ECR', icon: '/assets/icons/tech/aws.svg' }
  ],
  chromeTitle: 'Month 5 Output: Zero-Downtime Pipeline & Grafana Telemetry',
  statusPill: 'GitOps Verified',
  statusColor: 'emerald',
  image: '/assets/images/curriculum/stage5-cloud-cicd-observability.jpg',
  imageAlt: 'Month 5 Automated CI/CD Pipeline and Grafana Production Observability'
};

const CLOUD_TRACKS = [
  {
    id: 3,
    label: '3-Month Track',
    sub: 'Linux, Docker & AWS Core',
    summary:
      'Months 1–2 Linux and Docker foundations finished with AWS cloud networking and Terraform IaC.',
    months: [...CLOUD_SHARED, CLOUD_AWS_TF(3, '3-Month Track Finale', 'peak')]
  },
  {
    id: 4,
    label: '4-Month Track',
    sub: 'Cloud + Kubernetes Clusters',
    summary:
      'Adds multi-node Kubernetes cluster orchestration, Helm, and Ingress alongside AWS & Terraform.',
    months: [
      ...CLOUD_SHARED,
      CLOUD_K8S(3, '4- & 5-Month Tracks'),
      CLOUD_AWS_TF(4, '4-Month Track Finale', 'peak')
    ]
  },
  {
    id: 5,
    label: '5-Month Track',
    sub: 'Complete Cloud + GitOps SRE',
    badge: 'Complete SRE Track',
    summary:
      'Our flagship path: Linux, Docker, Kubernetes, AWS/Terraform IaC, plus automated CI/CD & Grafana observability.',
    months: [
      ...CLOUD_SHARED,
      CLOUD_K8S(3, '4- & 5-Month Tracks'),
      CLOUD_AWS_TF(4, '5-Month Track', 'cloud'),
      CLOUD_GITOPS
    ]
  }
];

export default function CloudDevOpsCurriculum() {
  return (
    <MonthCurriculumSection
      sectionIdPrefix="cloud"
      subtitle="Months 1–2 are shared across all three tracks. Choose the 3-, 4-, or 5-month track to explore each month's skills, labs, and capstone."
      tracks={CLOUD_TRACKS}
      defaultTrackId={5}
      endRoleLabel="CLOUD & DEVOPS ROLES"
      milestoneTitle="Not Sure Between 3, 4, or 5 Months?"
      milestoneDesc="Visit our M.P. Nagar campus for a personalized counselling session. We'll map your background directly to the ideal AWS, Docker, Kubernetes, and DevOps track."
    />
  );
}
