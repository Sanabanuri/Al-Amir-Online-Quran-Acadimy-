import React from 'react';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import TrustIndicators from './components/sections/TrustIndicators';
import AboutSection from './components/sections/AboutSection';
import CoursesSection from './components/sections/CoursesSection';
import HowItWorks from './components/sections/HowItWorks';
import FeaturesSection from './components/sections/FeaturesSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import PricingSection from './components/sections/PricingSection';
import FAQSection from './components/sections/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloatButton from './components/common/WhatsAppFloatButton';

function App() {
  return (
    <div className="app-root">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Responsive Navbar */}
      <Navbar />

      {/* 3. Main Content Flow */}
      <main id="main-content">
        {/* 3.1 Hero Section */}
        <HeroSection />

        {/* 3.2 Trust Indicators */}
        <TrustIndicators />

        {/* 3.3 About Section */}
        <AboutSection />

        {/* 3.4 Courses Section */}
        <CoursesSection />

        {/* 3.5 How It Works Section */}
        <HowItWorks />

        {/* 3.6 Why Choose Us / Features Section */}
        <FeaturesSection />

        {/* 3.7 Testimonials Section */}
        <TestimonialsSection />

        {/* 3.8 Pricing Section */}
        <PricingSection />

        {/* 3.9 FAQ Section */}
        <FAQSection />

        {/* 3.10 Contact Section */}
        <ContactSection />
      </main>

      {/* 4. Academy Footer */}
      <Footer />

      {/* 5. Fixed WhatsApp Floating Action Button */}
      <WhatsAppFloatButton />
    </div>
  );
}

export default App;