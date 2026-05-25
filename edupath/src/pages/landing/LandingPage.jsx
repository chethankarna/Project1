import Navbar from '../../components/layout/Navbar';
import HeroSection from '../../components/landing/HeroSection';
import StatsBar from '../../components/landing/StatsBar';
import CoursesSection from '../../components/landing/CoursesSection';
import HowItWorksSection from '../../components/landing/HowItWorksSection';
import FeaturesSection from '../../components/landing/FeaturesSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import PricingSection from '../../components/landing/PricingSection';
import Footer from '../../components/landing/Footer';

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <StatsBar />
      <CoursesSection />
      <HowItWorksSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
    </div>
  );
}



