import { useEffect } from 'react';
import Skills from '../components/Skills';
import { portfolioData } from '../data';

export default function SkillsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Skills skills={portfolioData.skills} />
    </>
  );
}
