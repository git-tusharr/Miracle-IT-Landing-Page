import './course.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import CounsellingForm from '@/components/common/CounsellingForm';

import FullStackHero from '@/components/courses/fullstack/FullStackHero';
import FullStackAudience from '@/components/courses/fullstack/FullStackAudience';
import FullStackCurriculum from '@/components/courses/fullstack/FullStackCurriculum';
import FullStackLearningMethod from '@/components/courses/fullstack/FullStackLearningMethod';
import FullStackProjects from '@/components/courses/fullstack/FullStackProjects';
import HiringCompaniesSection from '@/components/courses/HiringCompaniesSection';
import CareerPathSection from '@/components/courses/CareerPathSection';
import FullStackCareerSupport from '@/components/courses/fullstack/FullStackCareerSupport';
import FullStackSpecs from '@/components/courses/fullstack/FullStackSpecs';
import FullStackExperience from '@/components/courses/fullstack/FullStackExperience';
import FullStackFAQ from '@/components/courses/fullstack/FullStackFAQ';
import FullStackLocation from '@/components/courses/fullstack/FullStackLocation';

export const metadata = {
  title: "Full Stack Web Development Course in Bhopal",
  description: "Build Frontend + Backend Skills With Practical Learning in Bhopal. Master HTML5, CSS3, JavaScript, React, Node.js, Express, MongoDB & PostgreSQL with live capstones at M.P. Nagar.",
  alternates: {
    canonical: 'https://miracleitindia.com/full-stack-course-bhopal/'
  }
};

export default function FullStackPage() {
  return (
    <div className="course-landing-page course-theme-fullstack" data-theme="dark">
      <Header />
      <main id="mainContent">
        <FullStackHero />
        <HiringCompaniesSection course="fullstack" />
        <FullStackAudience />
        <FullStackCurriculum />
        <FullStackLearningMethod />
        <FullStackProjects />
        <CareerPathSection course="fullstack" />
        <FullStackCareerSupport />
        <FullStackSpecs />
        <FullStackExperience />
        <FullStackFAQ />
        <FullStackLocation />

        {/* Section: In-Person Counselling Booking Form */}
        <section className="section course-counselling-section" id="counselling-form" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
          <div className="container" style={{ maxWidth: '780px' }}>
            <div className="section-head text-center" style={{ marginBottom: '2rem' }}>
              <span className="section-tag-pill">Next Steps</span>
              <h2>Book Free Career Counselling Visit</h2>
              <p>Reserve your in-person session at our M.P. Nagar, Bhopal center. Discuss projects, curriculum roadmaps &amp; placements with senior faculty.</p>
            </div>
            <CounsellingForm initialCourse="Full Stack" />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
