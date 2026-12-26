import CourseAudienceSection from '@/components/courses/CourseAudienceSection';

const CYBERSECURITY_PROFILES = [
  {
    icon: 'graduation',
    badge: 'College Students',
    title: 'CS / IT / BCA Students',
    description:
      'Overcome theoretical networking textbooks. Build hands-on offensive penetration testing and packet analysis skills in our dedicated security lab.',
    perks: [
      'Minor & Major Project Support',
      'Flexible Morning & Evening Batches',
      'Capture-The-Flag (CTF) Practice'
    ]
  },
  {
    icon: 'server',
    badge: 'SysAdmin Upgrade',
    title: 'Network & SysAdmins',
    description:
      'Level up your routing and hardware experience into vulnerability management, bastion host hardening, and automated threat hunting.',
    perks: [
      'Advanced Linux Security',
      'Firewall & iptables Hardening',
      'SIEM Log Architecture'
    ]
  },
  {
    icon: 'briefcase',
    badge: 'Job Seekers',
    title: 'Recent Tech Graduates',
    description:
      'Graduated with a degree but feeling underprepared for security analyst rounds? Build verified VAPT audit reports and vulnerability assessments.',
    perks: [
      'Technical Mock Interview Desk',
      '5+ Production Security Labs',
      'VAPT Report Portfolio'
    ]
  },
  {
    icon: 'shield',
    badge: 'Career Shift',
    title: 'IT Support & Helpdesk',
    description:
      'Tired of routine ticketing and basic desktop troubleshooting? Pivot into corporate SOC Tier-1 analyst and vulnerability assessment roles.',
    perks: [
      'SOC Tier-1 Playbooks',
      'Incident Response Flow',
      'Malware Analysis Basics'
    ]
  },
  {
    icon: 'info',
    badge: 'Hands-On Hacking',
    title: 'Ethical Hacking Aspirants',
    description:
      'Passionate about ethical hacking and cybersecurity tools? Master Kali Linux, Metasploit, and OWASP Top 10 with authorized, legal lab environments.',
    perks: [
      '100% Authorized Security Lab',
      'Daily Mentor Guidance',
      'Ethical Standards & Laws'
    ]
  }
];

export default function CybersecurityAudience() {
  return (
    <CourseAudienceSection
      subtitle="Explore the right learning path based on your current background and cyber security career goals."
      profiles={CYBERSECURITY_PROFILES}
    />
  );
}
