import Hero from '@/components/Hero';
import Education from '@/components/Education';
import ProfessionalExperience from '@/components/ProfessionalExperience';
import AIProjects from '@/components/AIProjects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Education />
      <ProfessionalExperience />
      <AIProjects />
      <Contact />
    </main>
  );
}
