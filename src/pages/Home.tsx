import { useEffect } from 'react';
import Hero from '../components/Hero';
import { portfolioData } from '../data';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero data={portfolioData.personalInfo} />
    </>
  );
}
