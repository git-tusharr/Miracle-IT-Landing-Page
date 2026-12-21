import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CybersecurityProjects() {
  return (
    <>
      <section className="projects-section" id="projects">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Practical Competence</span>
        <h2>Build With Real Security Labs</h2>
        <p>Proof of practical competence. Attack, defend, and document real cyber security audits on your verified portfolio.</p>
      </div>

      <div className="projects-grid">
        
        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/project-development.webp" alt="Network Intrusion Detection Lab at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live Security Lab</span>
            </span>
            <span className="project-type-tag">Wireshark + Snort IDS</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">NetShield — Network Intrusion &amp; Traffic Analysis Sandbox</h3>
            <p className="project-desc">
              Network monitoring infrastructure simulating SYN flood attacks, ARP poisoning, and automated port sweeps with Snort IDS alert creation and Wireshark forensics.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Packet capture analysis, TCP handshake disassembly, custom Snort rule writing, and network traffic baseline reporting.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Wireshark</span>
              <span className="tech-chip highlight">Snort</span>
              <span className="tech-chip highlight">Linux</span>
              <span className="tech-chip highlight">TCP/IP</span>
              <span className="tech-chip">Nmap</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/computer-lab.webp" alt="Web Application Penetration Testing in Bhopal Lab" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Verified VAPT Report</span>
            </span>
            <span className="project-type-tag">Burp Suite + OWASP</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">VulnAudit — Comprehensive Web Application Security Audit</h3>
            <p className="project-desc">
              Full-scope penetration testing against mock banking web applications, intercepting tokens, exploiting SQLi and XSS vulnerabilities, and drafting enterprise remediation roadmaps.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Burp Suite Repeater/Intruder, manual payload injection, session token tampering, and professional VAPT report drafting.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Kali Linux</span>
              <span className="tech-chip highlight">Burp Suite</span>
              <span className="tech-chip highlight">OWASP Top 10</span>
              <span className="tech-chip highlight">SQLi &amp; XSS</span>
              <span className="tech-chip">VAPT Report</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/classroom.webp" alt="SOC Incident Management at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Blue Team SOC Lab</span>
            </span>
            <span className="project-type-tag">SIEM + Bash + Defense</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">SocSentinel — SIEM Threat Monitoring &amp; Incident Playbook</h3>
            <p className="project-desc">
              Centralized security telemetry dashboard ingesting authentication logs, detecting rapid brute-force attempts, and executing automated Bash firewall IP-drop responses.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>SIEM log aggregation, regex anomaly correlation, automated iptables responses, and formal incident documentation.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">SIEM</span>
              <span className="tech-chip highlight">Bash</span>
              <span className="tech-chip highlight">Linux</span>
              <span className="tech-chip highlight">iptables</span>
              <span className="tech-chip">SOC Playbook</span>
            </div>
          </div>
        </div>

      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="projects_discuss">
          <span>Discuss Cyber Defense Projects</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
