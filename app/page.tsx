'use client';

import { LanguageProvider } from '@/components/LanguageContext';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Education from '@/components/Education';
import ProfessionalExperience from '@/components/ProfessionalExperience';
import AIProjects from '@/components/AIProjects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="bg-cream-50">
        <Navigation />
        <Hero />
        <Education />
        <ProfessionalExperience />
        <AIProjects />
        <Contact />
      </main>
    </LanguageProvider>
  );
}
