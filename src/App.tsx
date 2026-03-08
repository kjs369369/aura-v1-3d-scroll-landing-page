import React from 'react';
import Navbar from './components/Navbar';
import ScrollFrameHero from './components/ScrollFrameHero';
import ExhibitionInfo from './components/ExhibitionInfo';
import VRTour from './components/VRTour';
import PosterGallery from './components/PosterGallery';
import Timeline from './components/Timeline';
import Incentives from './components/Incentives';
import Instructor from './components/Instructor';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <ScrollFrameHero />
        <div className="section-divider" />
        <ExhibitionInfo />
        <VRTour />
        <div className="section-divider" />
        <PosterGallery />
        <div className="section-divider" />
        <Timeline />
        <div className="section-divider" />
        <Incentives />
        <Instructor />
        <div className="section-divider" />
        <Benefits />
        <div className="section-divider" />
        <Pricing />
        <FAQ />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
