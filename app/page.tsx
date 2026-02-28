import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/jobs/SearchBar';
import HeroSection from '@/components/home/HeroSection';
import OfficeSection from '@/components/home/OfficeSection';
import ServicesSection from '@/components/home/ServicesSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import ContactSection from '@/components/home/ContactSection';

export const metadata: Metadata = {
  title: 'The Placement Hub — Career Placement & HR Services in Pakistan',
  description: 'Expert job placements, interview coaching, skill training, payroll management, and statutory compliance services across Pakistan.',
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <OfficeSection />
        <ServicesSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
