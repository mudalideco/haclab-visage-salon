import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { SignatureService } from '@/components/sections/SignatureService';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { StatsBar } from '@/components/sections/StatsBar';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { AboutFounder } from '@/components/sections/AboutFounder';
import { Team } from '@/components/sections/Team';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { FAQ } from '@/components/sections/FAQ';
import { Location } from '@/components/sections/Location';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/sections/Footer';
import { SmoothScrollProvider } from '@/components/primitives/SmoothScrollProvider';

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="flex-1">
        <Header />
        <Hero />
        <ProblemSection />
        <SignatureService />
        <ServicesGrid />
        <HowItWorks />
        <StatsBar />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <AboutFounder />
        <Team />
        <ServiceAreas />
        <FAQ />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}