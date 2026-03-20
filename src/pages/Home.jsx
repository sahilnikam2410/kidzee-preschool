import HeroSection from '../components/HeroSection';
import PartnersMarquee from '../components/PartnersMarquee';
import ProgramsSection from '../components/ProgramsSection';
import StatsSection from '../components/StatsSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import BlogSection from '../components/BlogSection';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PartnersMarquee />
      <ProgramsSection />
      <WhyChooseSection />
      <StatsSection />
      <TestimonialsSection />
      <BlogSection />
      <CTASection />
    </>
  );
}
