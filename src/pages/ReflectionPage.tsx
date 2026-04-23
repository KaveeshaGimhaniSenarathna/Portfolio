import { useEffect } from 'react';
import Reflections from '../components/Reflections';
import { portfolioData } from '../data';

export default function ReflectionPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Reflections reflections={portfolioData.reflections} />
    </>
  );
}
