import { useEffect } from 'react';
import Projects from '../components/Projects';
import { portfolioData } from '../data';

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Projects projects={portfolioData.projects} />
    </>
  );
}
