import { useEffect } from 'react';
import Leadership from '../components/Leadership';
import { portfolioData } from '../data';

export default function LeadershipPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Leadership activities={portfolioData.clubActivities} />
    </>
  );
}
