'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Education from '@/components/Education';
import ProfessionalExperience from '@/components/ProfessionalExperience';
import AIProjects from '@/components/AIProjects';
import Contact from '@/components/Contact';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero />;
      case 'education':
        return <Education />;
      case 'experience':
        return <ProfessionalExperience />;
      case 'projects':
        return <AIProjects />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <main className="min-h-screen pt-20">
      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      {renderSection()}
    </main>
  );
}
