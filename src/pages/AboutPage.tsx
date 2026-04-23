import { useEffect } from 'react';
import About from '../components/About';
import { portfolioData } from '../data';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <About data={portfolioData.about} />
    </>
  );
}
