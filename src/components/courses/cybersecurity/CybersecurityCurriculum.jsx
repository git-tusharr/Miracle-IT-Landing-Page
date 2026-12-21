import Link from 'next/link';
import CurriculumTimelineController from '@/components/courses/CurriculumTimelineController';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CybersecurityCurriculum() {
  return (
    <>
      <section className="curriculum-section" id="curriculum" data-theme="bright">
  <div className="container curriculum-container">
    
    
    <div className="section-head curriculum-section-head">
      <div className="section-tag-pill">
        <span className="pill-dot"></span>
        <span>STRUCTURED LEARNING PATH</span>
      </div>
      <h2 className="curriculum-main-title">Structured 5-Stage Mastery Flow</h2>
      <p className="curriculum-main-subtitle">
        A structured learning flow from TCP/IP packet protocol analysis to live enterprise SIEM threat hunting and SOC incident response.
      </p>
      <div className="curriculum-interaction-hint">
        <span className="hint-mouse-icon" aria-hidden="true">
          <span className="hint-mouse-wheel"></span>
        </span>
        <span>Scroll to explore the 5 stages</span>
      </div>
    </div>

    
    <div className="curriculum-timeline" id="curriculumTimeline" aria-label="Curriculum Progression Timeline">
      
      
      <div className="timeline-spine" id="timelineSpine" aria-hidden="true">
        <div className="timeline-track-inactive"></div>
        <div className="timeline-track-progress" id="timelineProgressBar">
          <div className="timeline-head-beacon"></div>
        </div>
      </div>

      
      <div className="timeline-stage-zone is-active" id="stage-zone-1" data-stage="1">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint is-active" data-target-stage="1" aria-label="Jump to Stage 1: Computer Networking & Packet Analysis">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">01</div>
              <h3 className="panel-stage-title">Computer Networking &amp; Packet Analysis</h3>
              <div className="panel-milestone-kicker">• WEEKS 1–3 — PROTOCOLS &amp; PACKET AUDIT MILESTONE</div>
              <p className="panel-stage-description">
                Dissect live network traffic down to the byte level with Wireshark. Master the TCP/IP stack, 3-way handshakes, subnetting, ARP spoofing detection, and Nmap port discovery.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">TCP/IP &amp; OSI 7-Layer Protocol</span>
                <span className="skill-chip">Wireshark Deep Packet Inspection</span>
                <span className="skill-chip">Subnetting &amp; CIDR Addressing</span>
                <span className="skill-chip">Nmap Port &amp; Service Fingerprinting</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/wireshark.svg" alt="Wireshark" width="18" height="18" loading="lazy" />
                    <span>Wireshark</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="Linux" width="18" height="18" loading="lazy" />
                    <span>Networking</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/kali.svg" alt="Nmap" width="18" height="18" loading="lazy" />
                    <span>Nmap</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 1 Output: Wireshark Packet Capture &amp; Port Scan Audit</div>
                <div className="card-status-pill green">Verified Traffic</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage1-frontend-ui.jpg" alt="Stage 1 Network Traffic Audit" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-2" data-stage="2">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="2" aria-label="Jump to Stage 2: Linux Security & Hardening">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 2 Output: Hardened Bastion Host &amp; Recon Script</div>
                <div className="card-status-pill blue">Linux Hardened</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage2-backend-architecture.jpg" alt="Stage 2 Linux Hardening Architecture" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">02</div>
              <h3 className="panel-stage-title">Linux Security &amp; Bash Recon Automation</h3>
              <div className="panel-milestone-kicker">• WEEKS 4–7 — SYSTEM DEFENSE &amp; RECON MILESTONE</div>
              <p className="panel-stage-description">
                Harden Linux distributions against unauthorized access. Master file permissions, sudoers configuration, iptables/UFW firewalls, SSH key security, and automated Bash recon scripts.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Linux File Permissions &amp; chroot</span>
                <span className="skill-chip">iptables &amp; UFW Firewall Rules</span>
                <span className="skill-chip">SSH Hardening &amp; Key Pair Auth</span>
                <span className="skill-chip">Automated Bash Reconnaissance Scripts</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="Linux" width="18" height="18" loading="lazy" />
                    <span>Linux OS</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Bash" width="18" height="18" loading="lazy" />
                    <span>Bash Scripting</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/kali.svg" alt="Hardening" width="18" height="18" loading="lazy" />
                    <span>UFW / iptables</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-3" data-stage="3">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="3" aria-label="Jump to Stage 3: Ethical Hacking & Metasploit">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">03</div>
              <h3 className="panel-stage-title">Ethical Hacking &amp; Metasploit Exploits</h3>
              <div className="panel-milestone-kicker">• WEEKS 8–11 — OFFENSIVE PENTESTING MILESTONE</div>
              <p className="panel-stage-description">
                Execute authorized penetration testing in isolated sandbox labs. Perform vulnerability scans, exploit unpatched software with Metasploit, configure reverse listeners, and test password entropy.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Vulnerability Scanning (Nessus)</span>
                <span className="skill-chip">Metasploit Exploit Execution</span>
                <span className="skill-chip">Reverse Shells &amp; Multi-Handler</span>
                <span className="skill-chip">Password Cracking (John / Hashcat)</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/kali.svg" alt="Kali Linux" width="18" height="18" loading="lazy" />
                    <span>Kali Linux</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/metasploit.svg" alt="Metasploit" width="18" height="18" loading="lazy" />
                    <span>Metasploit</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="Exploits" width="18" height="18" loading="lazy" />
                    <span>MSFvenom</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 3 Output: Full Vulnerability Assessment &amp; Penetration Audit</div>
                <div className="card-status-pill purple">VAPT Verified</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage3-database-schema.jpg" alt="Stage 3 VAPT Report Schema" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-4" data-stage="4">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="4" aria-label="Jump to Stage 4: Web Application Security">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 4 Output: Burp Suite Web Vulnerability Exploitation Report</div>
                <div className="card-status-pill red">OWASP Top 10</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage4-devops-ci-cd.jpg" alt="Stage 4 Web Application Penetration" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">04</div>
              <h3 className="panel-stage-title">Web Security &amp; OWASP Top 10 Testing</h3>
              <div className="panel-milestone-kicker">• WEEKS 12–14 — WEB APPLICATION SECURITY MILESTONE</div>
              <p className="panel-stage-description">
                Identify and exploit the most critical web vulnerabilities. Intercept HTTP traffic with Burp Suite, execute SQL injection queries, demonstrate Cross-Site Scripting (XSS), and write defensive remediations.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Burp Suite Proxy &amp; Repeater</span>
                <span className="skill-chip">SQL Injection (Error &amp; Blind)</span>
                <span className="skill-chip">Cross-Site Scripting (Reflected/Stored)</span>
                <span className="skill-chip">CSRF, SSRF &amp; Broken Authentication</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/wireshark.svg" alt="Burp Suite" width="18" height="18" loading="lazy" />
                    <span>Burp Suite</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/kali.svg" alt="OWASP ZAP" width="18" height="18" loading="lazy" />
                    <span>OWASP ZAP</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="SQLmap" width="18" height="18" loading="lazy" />
                    <span>SQLmap</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-5" data-stage="5">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="5" aria-label="Jump to Stage 5: SOC Operations & SIEM">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">05</div>
              <h3 className="panel-stage-title">SOC Operations, SIEM &amp; Threat Hunting</h3>
              <div className="panel-milestone-kicker">• WEEKS 15–18 — BLUE TEAM SOC &amp; INCIDENT RESPONSE MILESTONE</div>
              <p className="panel-stage-description">
                Step into a modern Security Operations Center environment. Collect and correlate security telemetry with SIEM platforms, identify brute-force attacks, and execute incident response playbooks.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">SIEM Log Telemetry Analysis</span>
                <span className="skill-chip">Brute-Force &amp; Anomaly Detection</span>
                <span className="skill-chip">Incident Handling &amp; Escalation</span>
                <span className="skill-chip">Security Playbook Documentation</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/docker.svg" alt="SIEM" width="18" height="18" loading="lazy" />
                    <span>SIEM Platform</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="Linux" width="18" height="18" loading="lazy" />
                    <span>SOC Telemetry</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/wireshark.svg" alt="Wireshark" width="18" height="18" loading="lazy" />
                    <span>Threat Hunting</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Portfolio" width="18" height="18" loading="lazy" />
                    <span>Portfolio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 5 Output: Live SIEM SOC Telemetry &amp; Response Playbook</div>
                <div className="card-status-pill orange">Live Capstone</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage5-fullstack-capstone.jpg" alt="Stage 5 SOC Incident Playbook" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-end-node-wrapper" aria-hidden="true">
        <div className="timeline-end-node">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="end-node-label">5 STAGES COMPLETED — READY FOR HIGH-DEMAND CYBER SECURITY ROLES</span>
      </div>

    </div>

    
    <div className="curriculum-bottom-milestone-card">
      <div className="milestone-content">
        <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
        <h3 className="milestone-title">Ready to Master All 5 Security Stages?</h3>
        <p className="milestone-desc">
          Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your technical background directly to this ethical hacking and defensive security syllabus.
        </p>
      </div>
      <div className="milestone-actions">
        <a href="#counselling-form" className="btn btn-primary" data-track-cta="curriculum_milestone_book">
          <span>Book Free Counselling Visit</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
        <a href="tel:+917880003127" className="btn btn-outline" data-track-cta="curriculum_milestone_call">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call: +91 78800 03127</span>
        </a>
      </div>
    </div>

  </div>
</section>


<div className="seam-horizon-divider seam-bright-to-dark" aria-hidden="true">
  <svg className="seam-horizon-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
    <path className="seam-dark-fill" d="M 0,28 Q 720,86 1440,28 L 1440,96 L 0,96 Z" fill="#07090E"/>
    <path className="seam-energy-rim" d="M 0,28 Q 720,86 1440,28" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>

  <div className="seam-conduit-hub">
    <div className="conduit-spine-stem"></div>
    <div className="conduit-chip">
      <span className="conduit-dot pulse"></span>
      <span className="conduit-tag">TRANSITION TO PRACTICE</span>
      <span className="conduit-sep">•</span>
      <span className="conduit-title">How You Learn In The Lab</span>
      <svg className="conduit-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  </div>
</div>
      <CurriculumTimelineController />
    </>
  );
}
