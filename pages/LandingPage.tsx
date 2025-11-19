import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import MaterialSection from '../components/MaterialSection';
import MissionSection from '../components/MissionSection';
import BlogSection from '../components/BlogSection';
import Footer from '../components/Footer';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-white overflow-x-hidden font-sans">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <MaterialSection />
      <MissionSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default LandingPage;