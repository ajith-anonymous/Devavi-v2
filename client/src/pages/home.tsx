import { useEffect, useState } from 'react';
import Nav from '@/v2/nav';
import Hero, { Preloader } from '@/v2/hero';
import { Manifesto, Logos, Services } from '@/v2/sections-a';
import { Work, Results, Process } from '@/v2/sections-b';
import { Principles, Lab, Voices, People, Calculator, Faq, Contact, Footer } from '@/v2/sections-c';
import { useThemeEngine, ScrollTrigger } from '@/v2/motion';
import { faqs } from '@/content/site';

const DESCRIPTION =
  'Devavi Media is a co-founder-led performance marketing agency in Gurugram. Meta & Google Ads, creative strategy and analytics that turn attention into revenue for D2C and consumer brands.';

export default function Home() {
  const [ready, setReady] = useState(false);
  useThemeEngine();

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  useEffect(() => {
    document.title = 'Devavi Media | Performance Marketing & Growth Partners';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', DESCRIPTION);
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Devavi Media',
        url: window.location.origin,
        description: DESCRIPTION,
        address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
        founders: [
          { '@type': 'Person', name: 'Swastik Dubey' },
          { '@type': 'Person', name: 'Anushka Sirohi' },
        ],
        sameAs: ['https://www.linkedin.com/company/devavimedia', 'https://www.instagram.com/devavimedia/'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ]);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Nav />
      <main id="main-content">
        <Hero ready={ready} />
        <Manifesto />
        <Logos />
        <Services />
        <Work />
        <Results />
        <Process />
        <Principles />
        <Lab />
        <Voices />
        <People />
        <Calculator />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
