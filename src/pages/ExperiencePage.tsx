import { useEffect } from 'react';
import Experience from '../components/Experience';
import { portfolioData } from '../data';

export default function ExperiencePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Experience experiences={portfolioData.experiences} />
    </>
  );
}
