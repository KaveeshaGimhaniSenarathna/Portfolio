import { useEffect } from 'react';
import FutureDevelopment from '../components/FutureDevelopment';
import { portfolioData } from '../data';

export default function CareerGoalsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <FutureDevelopment data={portfolioData.futureDevelopment} />
    </>
  );
}
