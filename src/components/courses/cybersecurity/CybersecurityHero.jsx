'use client';

import CourseHeroSection from '@/components/courses/CourseHeroSection';

const CYBERSECURITY_STATS = [
  { value: '4 - 5', accent: 'Mo', spaceBeforeAccent: true, label: 'Verified Duration' },
  { value: '100', accent: '%', label: 'Lab Practice' },
  { value: '5', accent: '+', label: 'Attack/Defend Labs' },
  { value: '1 : 1', label: 'Daily Mentorship' }
];

const CYBERSECURITY_CARDS = [
  {
    tech: 'kali',
    themeClass: 'card-theme-kali',
    ariaLabel: 'Kali Linux Card',
    dotAriaLabel: 'Spotlight Kali Linux',
    pill: 'KALI LINUX',
    icon: '/assets/icons/tech/kali.svg',
    iconAlt: 'Kali Linux Logo',
    title: 'Kali Linux',
    role: 'Offensive Pentesting',
    frameworks: 'Nmap • Hydra • Red Team Labs'
  },
  {
    tech: 'wireshark',
    themeClass: 'card-theme-wireshark',
    ariaLabel: 'Wireshark Card',
    dotAriaLabel: 'Spotlight Wireshark',
    pill: 'WIRESHARK',
    icon: '/assets/icons/tech/wireshark.svg',
    iconAlt: 'Wireshark Logo',
    title: 'Wireshark',
    role: 'Packet Analysis',
    frameworks: 'TCP/IP • Protocol Audits • Sniffing'
  },
  {
    tech: 'metasploit',
    themeClass: 'card-theme-metasploit',
    ariaLabel: 'Metasploit Card',
    dotAriaLabel: 'Spotlight Metasploit',
    pill: 'METASPLOIT',
    icon: '/assets/icons/tech/metasploit.svg',
    iconAlt: 'Metasploit Logo',
    title: 'Metasploit',
    role: 'Exploit Verification',
    frameworks: 'Payloads • Listeners • MSFvenom'
  },
  {
    tech: 'linux',
    themeClass: 'card-theme-linux',
    ariaLabel: 'Linux Hardening Card',
    dotAriaLabel: 'Spotlight Linux Security',
    pill: 'LINUX',
    icon: '/assets/icons/tech/linux.svg',
    iconAlt: 'Linux Logo',
    title: 'Linux Security',
    role: 'Server Hardening',
    frameworks: 'Bash Recon • iptables • SSH Keys'
  },
  {
    tech: 'docker',
    themeClass: 'card-theme-docker',
    ariaLabel: 'Docker Security Card',
    dotAriaLabel: 'Spotlight Security Labs',
    pill: 'SECURITY LAB',
    icon: '/assets/icons/tech/docker.svg',
    iconAlt: 'Docker Logo',
    title: 'Isolated Labs',
    role: 'Vulnerability Sandboxes',
    frameworks: 'SIEM Logs • Capture The Flag • SOC'
  }
];

export default function CybersecurityHero() {
  return (
    <CourseHeroSection
      tag="CYBER SECURITY & ETHICAL HACKING"
      titleLead="Cyber Security & Ethical Hacking"
      titleHighlight="Course in Central India"
      subtitle="Defend Networks & Master Penetration Testing"
      description="Master Linux system hardening, network packet analysis with Wireshark, vulnerability assessments with Kali Linux & Metasploit, web app security (OWASP Top 10), and SOC incident monitoring in our dedicated M.P. Nagar security lab."
      stats={CYBERSECURITY_STATS}
      stageAriaLabel="Interactive Cyber Security Technology Stacks"
      stageBadge="5 Offensive & Defensive Security Stacks"
      cards={CYBERSECURITY_CARDS}
    />
  );
}
