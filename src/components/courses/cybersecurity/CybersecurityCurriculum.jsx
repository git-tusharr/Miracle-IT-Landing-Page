import MonthCurriculumSection from '@/components/courses/MonthCurriculumSection';

const CYBER_SHARED = [
  {
    month: 1,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Computer Networking & Packet Analysis',
    kicker: 'MONTH 1 — PROTOCOLS & PACKET AUDIT',
    description:
      'Dissect live network traffic down to the byte level with Wireshark. Master the TCP/IP stack, 3-way handshakes, subnetting, ARP spoofing detection, and Nmap port discovery.',
    skills: [
      'TCP/IP & OSI 7-Layer Protocol',
      'Wireshark Deep Packet Inspection',
      'Subnetting & CIDR Addressing',
      'Nmap Port & Service Fingerprinting'
    ],
    tech: [
      { label: 'Wireshark', icon: '/assets/icons/tech/wireshark.svg' },
      { label: 'Networking', icon: '/assets/icons/tech/linux.svg' },
      { label: 'Nmap', icon: '/assets/icons/tech/kali.svg' }
    ],
    chromeTitle: 'Month 1 Output: Wireshark Packet Capture & Port Scan Audit',
    statusPill: 'Verified Traffic',
    statusColor: 'green',
    image: '/assets/images/curriculum/stage1-cyber-wireshark-network.jpg',
    imageAlt: 'Month 1 Network Traffic Audit'
  },
  {
    month: 2,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'core',
    title: 'Linux Security & Bash Recon Automation',
    kicker: 'MONTH 2 — SYSTEM DEFENSE & RECON',
    description:
      'Harden Linux distributions against unauthorized access. Master file permissions, sudoers configuration, iptables/UFW firewalls, SSH key security, and automated Bash recon scripts.',
    skills: [
      'Linux File Permissions & chroot',
      'iptables & UFW Firewall Rules',
      'SSH Hardening & Key Pair Auth',
      'Automated Bash Reconnaissance Scripts'
    ],
    tech: [
      { label: 'Linux OS', icon: '/assets/icons/tech/linux.svg' },
      { label: 'Bash Scripting', icon: '/assets/icons/tech/git.svg' },
      { label: 'UFW / iptables', icon: '/assets/icons/tech/kali.svg' }
    ],
    chromeTitle: 'Month 2 Output: Hardened Bastion Host & Recon Script',
    statusPill: 'Linux Hardened',
    statusColor: 'blue',
    image: '/assets/images/curriculum/stage2-cyber-linux-hardening.jpg',
    imageAlt: 'Month 2 Linux Hardening Architecture'
  }
];

const CYBER_RED_TEAM = (month, scope, tone = 'build') => ({
  month,
  scope,
  scopeTone: tone,
  title: 'Ethical Hacking & Metasploit Exploits',
  kicker: `MONTH ${month} — OFFENSIVE PENTESTING MILESTONE`,
  description:
    'Execute authorized penetration testing in isolated sandbox labs. Perform vulnerability scans, exploit unpatched software with Metasploit, configure reverse listeners, and test password entropy.',
  skills: [
    'Vulnerability Scanning (Nessus)',
    'Metasploit Exploit Execution',
    'Reverse Shells & Multi-Handler',
    'Password Cracking (John / Hashcat)'
  ],
  tech: [
    { label: 'Kali Linux', icon: '/assets/icons/tech/kali.svg' },
    { label: 'Metasploit', icon: '/assets/icons/tech/metasploit.svg' },
    { label: 'MSFvenom', icon: '/assets/icons/tech/linux.svg' }
  ],
  chromeTitle: `Month ${month} Output: Full Vulnerability Assessment & Penetration Audit`,
  statusPill: 'VAPT Verified',
  statusColor: 'purple',
  image: '/assets/images/curriculum/stage3-cyber-metasploit-pentest.jpg',
  imageAlt: 'VAPT Report Schema'
});

const CYBER_WEB_APPSEC = (month, scope, tone = 'cloud') => ({
  month,
  scope,
  scopeTone: tone,
  title: 'Web Security & OWASP Top 10 Testing',
  kicker: `MONTH ${month} — WEB APPLICATION SECURITY`,
  description:
    'Identify and exploit the most critical web vulnerabilities. Intercept HTTP traffic with Burp Suite, execute SQL injection queries, demonstrate Cross-Site Scripting (XSS), and write defensive remediations.',
  skills: [
    'Burp Suite Proxy & Repeater',
    'SQL Injection (Error & Blind)',
    'Cross-Site Scripting (Reflected/Stored)',
    'CSRF, SSRF & Broken Authentication'
  ],
  tech: [
    { label: 'Burp Suite', icon: '/assets/icons/tech/wireshark.svg' },
    { label: 'OWASP ZAP', icon: '/assets/icons/tech/kali.svg' },
    { label: 'SQLmap', icon: '/assets/icons/tech/linux.svg' }
  ],
  chromeTitle: `Month ${month} Output: Burp Suite Web Vulnerability Exploitation Report`,
  statusPill: 'OWASP Top 10',
  statusColor: 'red',
  image: '/assets/images/curriculum/stage4-cyber-burp-owasp.jpg',
  imageAlt: 'Web Application Penetration'
});

const CYBER_SOC = {
  month: 5,
  scope: '5-Month Track Capstone',
  scopeTone: 'peak',
  title: 'SOC Operations, SIEM & Threat Hunting',
  kicker: 'MONTH 5 — BLUE TEAM SOC & INCIDENT RESPONSE',
  description:
    'Step into a modern Security Operations Center environment. Collect and correlate security telemetry with SIEM platforms, identify brute-force attacks, and execute incident response playbooks.',
  skills: [
    'SIEM Log Telemetry Analysis',
    'Brute-Force & Anomaly Detection',
    'Incident Handling & Escalation',
    'Security Playbook Documentation'
  ],
  tech: [
    { label: 'SIEM Platform', icon: '/assets/icons/tech/docker.svg' },
    { label: 'SOC Telemetry', icon: '/assets/icons/tech/linux.svg' },
    { label: 'Threat Hunting', icon: '/assets/icons/tech/wireshark.svg' },
    { label: 'Portfolio', icon: '/assets/icons/tech/git.svg' }
  ],
  chromeTitle: 'Month 5 Output: Live SIEM SOC Telemetry & Response Playbook',
  statusPill: 'Live Capstone',
  statusColor: 'orange',
  image: '/assets/images/curriculum/stage5-cyber-siem-soc.jpg',
  imageAlt: 'Month 5 SOC Incident Playbook'
};

const CYBER_TRACKS = [
  {
    id: 3,
    label: '3-Month Track',
    sub: 'Foundation + Ethical Hacking',
    summary:
      'Months 1–2 networking and Linux hardening finished with authorized Kali Linux & Metasploit pentesting.',
    months: [...CYBER_SHARED, CYBER_RED_TEAM(3, '3-Month Track Finale', 'peak')]
  },
  {
    id: 4,
    label: '4-Month Track',
    sub: 'Red Team + OWASP Web AppSec',
    summary:
      'Adds Burp Suite interception, SQL injection, XSS, and OWASP Top 10 remediation reporting.',
    months: [
      ...CYBER_SHARED,
      CYBER_RED_TEAM(3, '4- & 5-Month Tracks'),
      CYBER_WEB_APPSEC(4, '4-Month Track Finale', 'peak')
    ]
  },
  {
    id: 5,
    label: '5-Month Track',
    sub: 'Complete Red + Blue Team SOC',
    badge: 'Complete SOC Track',
    summary:
      'Our flagship path: networking, Linux hardening, Metasploit, OWASP Top 10, plus live SIEM & SOC incident response.',
    months: [
      ...CYBER_SHARED,
      CYBER_RED_TEAM(3, '4- & 5-Month Tracks'),
      CYBER_WEB_APPSEC(4, '5-Month Track', 'cloud'),
      CYBER_SOC
    ]
  }
];

export default function CybersecurityCurriculum() {
  return (
    <MonthCurriculumSection
      sectionIdPrefix="cyber"
      subtitle="Months 1–2 are shared across all three tracks. Choose the 3-, 4-, or 5-month track to explore each month's skills, labs, and capstone."
      tracks={CYBER_TRACKS}
      defaultTrackId={5}
      endRoleLabel="CYBER SECURITY ROLES"
      milestoneTitle="Not Sure Between 3, 4, or 5 Months?"
      milestoneDesc="Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your background directly to the ideal offensive or SOC security track."
    />
  );
}
