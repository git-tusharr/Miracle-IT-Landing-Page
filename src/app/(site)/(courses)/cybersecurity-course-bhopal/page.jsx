import './course.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import CounsellingForm from '@/components/common/CounsellingForm';

import CybersecurityHero from '@/components/courses/cybersecurity/CybersecurityHero';
import CybersecurityAudience from '@/components/courses/cybersecurity/CybersecurityAudience';
import CybersecurityCurriculum from '@/components/courses/cybersecurity/CybersecurityCurriculum';
import CybersecurityLearningMethod from '@/components/courses/cybersecurity/CybersecurityLearningMethod';
import CybersecurityProjects from '@/components/courses/cybersecurity/CybersecurityProjects';
import HiringCompaniesSection from '@/components/courses/HiringCompaniesSection';
import CareerPathSection from '@/components/courses/CareerPathSection';
import CybersecurityCareerSupport from '@/components/courses/cybersecurity/CybersecurityCareerSupport';
import CybersecuritySpecs from '@/components/courses/cybersecurity/CybersecuritySpecs';
import CybersecurityExperience from '@/components/courses/cybersecurity/CybersecurityExperience';
import CybersecurityFAQ from '@/components/courses/cybersecurity/CybersecurityFAQ';
import CybersecurityLocation from '@/components/courses/cybersecurity/CybersecurityLocation';

export const metadata = {
  title: "Cybersecurity Fundamentals Course in Bhopal",
  description: "Learn defensive cybersecurity, network forensics, server hardening, OWASP Top 10 defense, and ethical hacking fundamentals in Bhopal.",
  alternates: {
    canonical: 'https://miracleitindia.com/cybersecurity-course-bhopal/'
  }
};

export default function CybersecurityPage() {
  return (
    <div className="course-landing-page course-theme-cybersecurity" data-theme="dark">
      <Header />
      <main id="mainContent">
        <CybersecurityHero />
        <HiringCompaniesSection course="cybersecurity" />
        <CybersecurityAudience />
        <CybersecurityCurriculum />
        <CybersecurityLearningMethod />
        <CybersecurityProjects />
        <CareerPathSection course="cybersecurity" />
        <CybersecurityCareerSupport />
        <CybersecuritySpecs />
        <CybersecurityExperience />
        <CybersecurityFAQ />
        <CybersecurityLocation />

        {/* Section: In-Person Counselling Booking Form */}
        <section className="section course-counselling-section" id="counselling-form" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
          <div className="container" style={{ maxWidth: '780px' }}>
            <div className="section-head text-center" style={{ marginBottom: '2rem' }}>
              <span className="section-tag-pill">Next Steps</span>
              <h2>Book Free Career Counselling Visit</h2>
              <p>Reserve your in-person session at our M.P. Nagar, Bhopal center. Discuss projects, curriculum roadmaps &amp; placements with senior faculty.</p>
            </div>
            <CounsellingForm initialCourse="Cybersecurity" />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
