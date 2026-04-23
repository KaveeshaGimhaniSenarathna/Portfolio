import { useEffect } from 'react';
import Contact from '../components/Contact';
import { portfolioData } from '../data';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Contact contact={portfolioData.contact} />
    </>
  );
}
