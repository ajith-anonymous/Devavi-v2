import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { cameFromSite } from '@/lib/nav-history';
import Nav from '@/v2/nav';
import { Contact, Footer } from '@/v2/sections-c';
import { CaseCover } from '@/v2/sections-b';
import { Reveal, Arrow, useThemeEngine, gsap, useIso, reduced } from '@/v2/motion';
import { caseStudies } from '@/content/site';
import { cn } from '@/lib/utils';

/** All case studies as a poster grid. The first (featured) case spans the full width. */
export default function CaseStudies() {
  const [, navigate] = useLocation();
  useThemeEngine();

  useEffect(() => {
    document.title = 'Case Studies | Devavi Media';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Case studies from Devavi Media: how D2C and consumer brands grew with Meta and Google Ads.');
    const l = (window as any).__lenis;
    window.scrollTo(0, 0);
    l?.scrollTo(0, { immediate: true, force: true });
  }, []);

  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.cs-card').forEach((el) => {
        gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Nav />
      <main id="main-content">
        <section data-theme="ink" className="pt-36 md:pt-44 pb-14 md:pb-20">
          <div className="wrap">
            <button
              type="button"
              onClick={() => (cameFromSite() ? window.history.back() : navigate('/'))}
              className="label text-fg-mute u-link"
            >
              ← Home
            </button>
            <div className="mt-10 grid md:grid-cols-12 gap-8 items-end">
              <p className="label text-fg-mute md:col-span-3">Case studies · {String(caseStudies.length).padStart(2, '0')}</p>
              <Reveal as="h1" immediate className="md:col-span-9 display-xxl font-display">
                The work, in full.
              </Reveal>
            </div>
          </div>
        </section>

        <section data-theme="paper" className="py-16 md:py-24">
          <div className="wrap grid gap-x-6 gap-y-14 md:grid-cols-2">
            {caseStudies.map((c, i) => {
              const wide = i === 0;
              return (
                <Link
                  key={c.slug}
                  href={`/work/${c.slug}`}
                  data-cursor="View"
                  className={cn('cs-card group block', wide && 'md:col-span-2')}
                >
                  <div className="overflow-hidden rounded-[24px]">
                    <CaseCover
                      c={c}
                      className={cn(
                        'w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]',
                        wide ? 'aspect-[16/10] md:aspect-[21/9]' : 'aspect-[16/11]',
                      )}
                    />
                  </div>
                  <div className="mt-6 grid grid-cols-12 items-start gap-4">
                    <span className="col-span-2 md:col-span-1 mono text-sm text-fg-mute pt-2">{String(i + 1).padStart(2, '0')}</span>
                    <div className="col-span-8 md:col-span-9">
                      <h2 className="display-m font-display">
                        {c.brand}
                        {c.featured && <sup className="ml-2 align-super label text-blue">Featured</sup>}
                      </h2>
                      <p className="mt-2 text-lg text-fg-mute max-w-xl">{c.headline}</p>
                      <p className="mt-4 label text-fg-mute">
                        {c.industry} · {c.channels.join(' + ')}
                      </p>
                    </div>
                    <span className="col-span-2 flex justify-end">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-fg transition-all duration-500 group-hover:bg-blue group-hover:border-blue group-hover:text-white group-hover:rotate-45">
                        <Arrow />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
