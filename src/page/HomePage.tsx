import AboutSection from '@/components/organism/AboutSection';
import CatalogSection from '@/components/organism/CatalogSection';
import ContactFormSection from '@/components/organism/ContactFormSection';
import FacilitySection from '@/components/organism/FacilitySection';
import FaqSection from '@/components/organism/FaqSection';
import HeroSection from '@/components/organism/HeroSection';
import LatestPostSection from '@/components/organism/LatestPostSection';
import MaterialSection from '@/components/organism/MaterialSection';
import PartnerSection from '@/components/organism/PartnerSection';
import ProcessSection from '@/components/organism/ProcessSection';
import ServiceSection from '@/components/organism/ServiceSection';
import StatsStrip from '@/components/organism/StatsStrip';

export default function HomePage() {
  return (
    <div className="w-full">
      <HeroSection />
      <StatsStrip />
      <CatalogSection />
      <ServiceSection />
      <ProcessSection />
      <MaterialSection />
      <FacilitySection />
      <AboutSection />
      <PartnerSection />
      <LatestPostSection />
      <FaqSection />
      <ContactFormSection />
    </div>
  );
}
