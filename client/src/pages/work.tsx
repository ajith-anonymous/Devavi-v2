import { useEffect } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Work as WorkGrid } from '@/components/home/work-process';
import { ContactCta } from '@/components/home/convert';

export default function Work() {
  useEffect(() => {
    document.title = 'Our Work | Devavi Media';
  }, []);
  return (
    <>
      <Header />
      <main id="main-content" className="relative z-[1] pt-16">
        <WorkGrid />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
