import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Appointment } from './components/Appointment';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-salon-alabaster text-salon-ink">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Services onSelectService={setSelectedService} />
          <WhyChooseUs />
          <Gallery />
          <Reviews />
          <Appointment preselectedService={selectedService} />
          <Location />
        </main>
        <Footer onSelectService={setSelectedService} />
      </div>
    </MotionConfig>
  );
}
