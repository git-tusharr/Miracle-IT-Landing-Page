import './course.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import CounsellingForm from '@/components/common/CounsellingForm';

import CloudDevOpsHero from '@/components/courses/cloud-devops/CloudDevOpsHero';
import CloudDevOpsAudience from '@/components/courses/cloud-devops/CloudDevOpsAudience';
import CloudDevOpsCurriculum from '@/components/courses/cloud-devops/CloudDevOpsCurriculum';
import CloudDevOpsLearningMethod from '@/components/courses/cloud-devops/CloudDevOpsLearningMethod';
import CloudDevOpsProjects from '@/components/courses/cloud-devops/CloudDevOpsProjects';
import HiringCompaniesSection from '@/components/courses/HiringCompaniesSection';
import CareerPathSection from '@/components/courses/CareerPathSection';
import CloudDevOpsCareerSupport from '@/components/courses/cloud-devops/CloudDevOpsCareerSupport';
import CloudDevOpsSpecs from '@/components/courses/cloud-devops/CloudDevOpsSpecs';
import CloudDevOpsExperience from '@/components/courses/cloud-devops/CloudDevOpsExperience';
import CloudDevOpsFAQ from '@/components/courses/cloud-devops/CloudDevOpsFAQ';
import CloudDevOpsLocation from '@/components/courses/cloud-devops/CloudDevOpsLocation';

export const metadata = {
  title: "Cloud & DevOps Engineering Course in Bhopal",
  description: "Automate modern cloud infrastructure with AWS, Docker, Kubernetes, CI/CD GitHub Actions & Terraform at Miracle IT Bhopal.",
  alternates: {
    canonical: 'https://miracleitindia.com/cloud-devops-course-bhopal/'
  }
};

export default function CloudDevOpsPage() {
  return (
    <div className="course-landing-page course-theme-cloud-devops" data-theme="dark">
      <Header />
      <main id="mainContent">
        <CloudDevOpsHero />
        <HiringCompaniesSection course="cloud-devops" />
        <CloudDevOpsAudience />
        <CloudDevOpsCurriculum />
        <CloudDevOpsLearningMethod />
        <CloudDevOpsProjects />
        <CareerPathSection course="cloud-devops" />
        <CloudDevOpsCareerSupport />
        <CloudDevOpsSpecs />
        <CloudDevOpsExperience />
        <CloudDevOpsFAQ />
        <CloudDevOpsLocation />

        {/* Section: In-Person Counselling Booking Form */}
        <section className="section course-counselling-section" id="counselling-form" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
          <div className="container" style={{ maxWidth: '780px' }}>
            <div className="section-head text-center" style={{ marginBottom: '2rem' }}>
              <span className="section-tag-pill">Next Steps</span>
              <h2>Book Free Career Counselling Visit</h2>
              <p>Reserve your in-person session at our M.P. Nagar, Bhopal center. Discuss projects, curriculum roadmaps &amp; placements with senior faculty.</p>
            </div>
            <CounsellingForm initialCourse="Cloud / DevOps" />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
