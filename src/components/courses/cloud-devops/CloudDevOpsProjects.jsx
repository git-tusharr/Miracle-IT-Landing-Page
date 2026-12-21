import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsProjects() {
  return (
    <>
      <section className="projects-section" id="projects">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Practical Competence</span>
        <h2>Build With Real Cloud &amp; DevOps Labs</h2>
        <p>Proof of practical engineering competence. Provision, containerize, orchestrate, and document production architectures on your verified portfolio.</p>
      </div>

      <div className="projects-grid">
        
        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/project-development.webp" alt="AWS Cloud Infrastructure Lab at Miracle IT Bhopal" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live Cloud Infrastructure</span>
            </span>
            <span className="project-type-tag">AWS + Terraform IaC</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">CloudScale — High-Availability Multi-Tier AWS Infrastructure</h3>
            <p className="project-desc">
              Production-ready multi-tier cloud infrastructure provisioned programmatically using Terraform. Features customized VPC, private/public subnets, Application Load Balancer, auto-scaling EC2 web tiers, and managed RDS PostgreSQL with automated snapshot replication.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Terraform HCL modularization, remote state locking with S3 &amp; DynamoDB, security group isolation, and automated multi-AZ cloud failover.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">AWS</span>
              <span className="tech-chip highlight">Terraform</span>
              <span className="tech-chip highlight">VPC</span>
              <span className="tech-chip highlight">EC2 Auto-Scaling</span>
              <span className="tech-chip">RDS PostgreSQL</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/computer-lab.webp" alt="Kubernetes Cluster Deployment Lab in Bhopal" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Production K8s Cluster</span>
            </span>
            <span className="project-type-tag">Kubernetes + Helm</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">KubeFleet — Resilient Microservices Cluster with Ingress &amp; Helm</h3>
            <p className="project-desc">
              Containerized microservices application orchestrated on a production Kubernetes cluster. Features customized Helm charts, Nginx Ingress SSL routing, ConfigMaps, Secret injection, readiness/liveness probes, and Horizontal Pod Autoscaling (HPA) under CPU spikes.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Kubernetes declarative manifests, Helm chart templating, Ingress reverse proxy routing, and real-time pod autoscaling stress simulations.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Kubernetes</span>
              <span className="tech-chip highlight">Docker</span>
              <span className="tech-chip highlight">Helm</span>
              <span className="tech-chip highlight">Nginx Ingress</span>
              <span className="tech-chip">Auto-Scaling</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/classroom.webp" alt="Automated CI/CD Pipeline Engineering at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>GitOps CI/CD Pipeline</span>
            </span>
            <span className="project-type-tag">GitHub Actions + Docker</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">PipelineMaster — Zero-Downtime Automated CI/CD &amp; Observability</h3>
            <p className="project-desc">
              End-to-end continuous integration and deployment pipeline triggered via Git webhooks. Executes automated linting and unit tests, builds optimized multi-stage Docker images, runs vulnerability scans, pushes to container registry, and performs zero-downtime rolling updates.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>GitHub Actions workflow authoring, secret management, Docker multi-stage builds, zero-downtime deployment strategies, and Prometheus monitoring.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">GitHub Actions</span>
              <span className="tech-chip highlight">Docker</span>
              <span className="tech-chip highlight">CI/CD</span>
              <span className="tech-chip highlight">Prometheus</span>
              <span className="tech-chip">Grafana</span>
            </div>
          </div>
        </div>

      </div>

      
      <div className="projects-banner-cta">
        <div className="projects-banner-text">
          <h4>Inspect real student GitHub repositories and live deployments</h4>
          <p>Schedule a visit to our M.P. Nagar center to inspect actual student terminal work, view live running Kubernetes clusters, and see what you will build firsthand.</p>
        </div>
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="projects_inspect_work">
          <span>Book Lab Visit &amp; Demo</span>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
