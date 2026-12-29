import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';

import HeroSection from '@/components/home/HeroSection';
import RecentCampaignsSection from '@/components/home/RecentCampaignsSection';
import PlacedStudentsSection from '@/components/home/PlacedStudentsSection';
import AccreditationsSection from '@/components/home/AccreditationsSection';
import InstituteTieupsSection from '@/components/home/InstituteTieupsSection';
import StudentVideoReviewSection from '@/components/home/StudentVideoReviewSection';
import CoursesSection from '@/components/home/CoursesSection';
import WhyMiracleSection from '@/components/home/WhyMiracleSection';
import OurMentorsSection from '@/components/home/OurMentorsSection';
import LearningExperienceSection from '@/components/home/LearningExperienceSection';
import WhoCanJoinSection from '@/components/home/WhoCanJoinSection';
import CounsellingProcessSection from '@/components/home/CounsellingProcessSection';
import ProofSection from '@/components/home/ProofSection';
import LocationSection from '@/components/home/LocationSection';
import FAQSection from '@/components/home/FAQSection';
import FinalCTASection from '@/components/home/FinalCTASection';

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <RecentCampaignsSection />
        <PlacedStudentsSection />
        <AccreditationsSection />
        <InstituteTieupsSection />
        <StudentVideoReviewSection />
        <CoursesSection />
        <WhyMiracleSection />
        <OurMentorsSection />
        <LearningExperienceSection />
        <WhoCanJoinSection />
        <CounsellingProcessSection />
        <ProofSection />
        <LocationSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
