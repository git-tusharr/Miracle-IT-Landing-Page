import './course.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import CounsellingForm from '@/components/common/CounsellingForm';

import DataAnalyticsHero from '@/components/courses/data-analytics/DataAnalyticsHero';
import DataAnalyticsAudience from '@/components/courses/data-analytics/DataAnalyticsAudience';
import DataAnalyticsCurriculum from '@/components/courses/data-analytics/DataAnalyticsCurriculum';
import DataAnalyticsLearningMethod from '@/components/courses/data-analytics/DataAnalyticsLearningMethod';
import DataAnalyticsProjects from '@/components/courses/data-analytics/DataAnalyticsProjects';
import DataAnalyticsCareerPath from '@/components/courses/data-analytics/DataAnalyticsCareerPath';
import DataAnalyticsHiringCompanies from '@/components/courses/data-analytics/DataAnalyticsHiringCompanies';
import DataAnalyticsCareerSupport from '@/components/courses/data-analytics/DataAnalyticsCareerSupport';
import DataAnalyticsSpecs from '@/components/courses/data-analytics/DataAnalyticsSpecs';
import DataAnalyticsExperience from '@/components/courses/data-analytics/DataAnalyticsExperience';
import DataAnalyticsFAQ from '@/components/courses/data-analytics/DataAnalyticsFAQ';
import DataAnalyticsLocation from '@/components/courses/data-analytics/DataAnalyticsLocation';

export const metadata = {
  title: "Data Analytics & Data Science Course in Bhopal",
  description: "Turn Raw Business Data into High-Impact Decisions. Master Excel, SQL, Python, Power BI & Tableau with practical workstation lab sessions in Bhopal.",
  alternates: {
    canonical: 'https://miracleitindia.com/data-analytics-course-bhopal/'
  }
};

export default function DataAnalyticsPage() {
  return (
    <div className="course-landing-page course-theme-data-analytics" data-theme="dark">
      <Header />
      <main id="mainContent">
        <DataAnalyticsHero />
        <DataAnalyticsAudience />
        <DataAnalyticsCurriculum />
        <DataAnalyticsLearningMethod />
        <DataAnalyticsProjects />
        <DataAnalyticsCareerPath />
        <DataAnalyticsHiringCompanies />
        <DataAnalyticsCareerSupport />
        <DataAnalyticsSpecs />
        <DataAnalyticsExperience />
        <DataAnalyticsFAQ />
        <DataAnalyticsLocation />

        {/* Section: In-Person Counselling Booking Form */}
        <section className="section course-counselling-section" id="counselling-form" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
          <div className="container" style={{ maxWidth: '780px' }}>
            <div className="section-head text-center" style={{ marginBottom: '2rem' }}>
              <span className="section-tag-pill">Next Steps</span>
              <h2>Book Free Career Counselling Visit</h2>
              <p>Reserve your in-person session at our M.P. Nagar, Bhopal center. Discuss projects, curriculum roadmaps &amp; placements with senior faculty.</p>
            </div>
            <CounsellingForm initialCourse="Data Analytics / Data Science" />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
