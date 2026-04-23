import { useEffect } from 'react';
import AcademicEngagement from '../components/AcademicEngagement';
import { portfolioData } from '../data';

export default function CertificationsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AcademicEngagement research={[]} certifications={portfolioData.certifications} />
    </>
  );
}
