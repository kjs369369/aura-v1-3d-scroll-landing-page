import React from 'react';
import ScrollFrameHero from '../components/ScrollFrameHero';
import ExhibitionInfo from '../components/ExhibitionInfo';
import VRTour from '../components/VRTour';
import PosterGallery from '../components/PosterGallery';
import Timeline from '../components/Timeline';
import Incentives from '../components/Incentives';
import Instructor from '../components/Instructor';
import Benefits from '../components/Benefits';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

export default function ExhibitionPage() {
  return (
    <>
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
      <div className="section-divider" />
      <Contact />
    </>
  );
}
