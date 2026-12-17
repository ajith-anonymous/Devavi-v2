import { useEffect, useLayoutEffect, useState } from 'react';
import Nav from '@/v2/nav';
import Hero, { Preloader } from '@/v2/hero';
import { Manifesto, Logos, Services } from '@/v2/sections-a';
import { Work } from '@/v2/sections-b';
import { Voices, Faq, Contact, Footer } from '@/v2/sections-c';
import { useThemeEngine, ScrollTrigger } from '@/v2/motion';
import { faqs } from '@/content/site';
import { takePendingSection } from '@/lib/nav-history';

const DESCRIPTION =
  'Co-founder-led performance marketing agency in Gurugram. Meta and Google Ads for D2C brands, with clear strategy, creative testing and tracking you can trust.';

// Where the visitor was on the home page when they left it, and whether they came back with the
// browser's back button, so a case study opened from (04) returns them to (04), not the top.
let homeY: number | null = null;
let backNav = false;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => { backNav = true; });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
}

export default function Home() {
  const [ready, setReady] = useState(false);
  useThemeEngine();

  useLayoutEffect(() => {
    const save = () => { homeY = window.scrollY; };
    document.addEventListener('click', save, true);
    return () => document.removeEventListener('click', save, true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const section = takePendingSection();
    const back = backNav ? homeY : null;
    backNav = false;
    const target = () => {
      const el = section ? document.getElementById(section) : null;
      return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : back;
    };
    if (target() == null || (target() as number) < 2) return;
    // The page is still growing (pinned sections, images) right after it mounts, so keep
    // re-applying the position until it holds.
    let tries = 0;
    let t: ReturnType<typeof setTimeout>;
    const go = () => {
      ScrollTrigger.refresh();
      const y = target() as number;
      const l = (window as any).__lenis;
      l ? l.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y);
      ScrollTrigger.update();
      if (Math.abs(window.scrollY - y) > 2 && ++tries < 25) t = setTimeout(go, 80);
    };
    t = setTimeout(go, 60);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  useEffect(() => {
    document.title = 'Devavi Media | Performance Marketing Agency for D2C Brands';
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
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
