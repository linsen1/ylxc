import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ModuleGrid } from './components/ModuleGrid';
import { KnowledgeBase } from './components/KnowledgeBase';
import { Quiz } from './components/Quiz';
import { LearningPath } from './components/LearningPath';
import { LeadForm } from './components/LeadForm';
import { CourseSection } from './components/CourseSection';
import { FAQ } from './components/FAQ';
import { ModuleType } from './types';

const App: React.FC = () => {
  
  const handleModuleClick = (id: ModuleType) => {
    // Scroll to knowledge base section
    const el = document.getElementById('knowledge');
    if (el) {
       el.scrollIntoView({ behavior: 'smooth' });
       // Note: interacting with internal state of KnowledgeBase from here 
       // would require context or prop drilling. For this V1, we just scroll.
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <ModuleGrid onModuleClick={handleModuleClick} />
        <KnowledgeBase />
        <Quiz />
        <LearningPath />
        <LeadForm />
        <CourseSection />
        <FAQ />
      </main>
    </div>
  );
};

export default App;