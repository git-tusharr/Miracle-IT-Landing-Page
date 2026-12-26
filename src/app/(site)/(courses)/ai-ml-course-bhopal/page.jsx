import './course.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import CounsellingForm from '@/components/common/CounsellingForm';

import AimlHero from '@/components/courses/aiml/AimlHero';
import AimlAudience from '@/components/courses/aiml/AimlAudience';
import AimlCurriculum from '@/components/courses/aiml/AimlCurriculum';
import AimlLearningMethod from '@/components/courses/aiml/AimlLearningMethod';
import AimlProjects from '@/components/courses/aiml/AimlProjects';
import HiringCompaniesSection from '@/components/courses/HiringCompaniesSection';
import CareerPathSection from '@/components/courses/CareerPathSection';
import AimlCareerSupport from '@/components/courses/aiml/AimlCareerSupport';
import AimlSpecs from '@/components/courses/aiml/AimlSpecs';
import AimlExperience from '@/components/courses/aiml/AimlExperience';
import AimlFAQ from '@/components/courses/aiml/AimlFAQ';
import AimlLocation from '@/components/courses/aiml/AimlLocation';

export const metadata = {
  title: "AI & Machine Learning Course in Bhopal",
  description: "Master Modern AI, Deep Learning, PyTorch, TensorFlow & Generative AI web apps with real lab deployments at Miracle IT M.P. Nagar, Bhopal.",
  alternates: {
    canonical: 'https://miracleitindia.com/ai-ml-course-bhopal/'
  }
};

export default function AimlPage() {
  return (
    <div className="course-landing-page course-theme-aiml" data-theme="dark">
      <Header />
      <main id="mainContent">
        <AimlHero />
        <HiringCompaniesSection course="ai-ml" />
        <AimlAudience />
        <AimlCurriculum />
        <AimlLearningMethod />
        <AimlProjects />
        <CareerPathSection course="ai-ml" />
        <AimlCareerSupport />
        <AimlSpecs />
        <AimlExperience />
        <AimlFAQ />
        <AimlLocation />

        {/* Section: In-Person Counselling Booking Form */}
        <section className="section course-counselling-section" id="counselling-form" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
          <div className="container" style={{ maxWidth: '780px' }}>
            <div className="section-head text-center" style={{ marginBottom: '2rem' }}>
              <span className="section-tag-pill">Next Steps</span>
              <h2>Book Free Career Counselling Visit</h2>
              <p>Reserve your in-person session at our M.P. Nagar, Bhopal center. Discuss projects, curriculum roadmaps &amp; placements with senior faculty.</p>
            </div>
            <CounsellingForm initialCourse="AI / ML" />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
