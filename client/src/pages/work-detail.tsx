import { useEffect } from 'react';
import { Link, useParams, useLocation } from 'wouter';
import { stepsOutOfCaseStudies, openHomeAt } from '@/lib/nav-history';
import Nav from '@/v2/nav';
import { Contact, Footer } from '@/v2/sections-c';
import { CaseCover } from '@/v2/sections-b';
import { Reveal, Rise, Arrow, useThemeEngine, gsap, useIso, reduced } from '@/v2/motion';
import { caseStudies } from '@/content/site';
import NotFound from './not-found';

export default function WorkDetail() {
  const { slug } = useParams();
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const c = caseStudies[idx];
  const [, navigate] = useLocation();
  useThemeEngine([slug]);
  // Steps back past every case study opened in a row (including ones reached with "Next
  // case"), to the page the visitor first opened a case study from; if they landed directly
  // on a case study, opens the home page at the case studies section.
  const allWork = () => {
    const steps = stepsOutOfCaseStudies();
    if (steps > 0) return window.history.go(-steps);
    openHomeAt('work');
    navigate('/');
  };

  useEffect(() => {
    if (!c) return;
    document.title = `${c.brand}: ${c.headline.replace(/\.$/, "")} | Devavi Media`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.summary);
    const l = (window as any).__lenis;
    window.scrollTo(0, 0);
    l?.scrollTo(0, { immediate: true, force: true });
  }, [c]);

  useIso(() => {
    if (!c || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.cs-cover', { clipPath: 'inset(18% 8% 18% 8% round 28px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: '.cs-cover', start: 'top 85%', end: 'top 15%', scrub: true },
      });
    });
    return () => ctx.revert();
  }, [slug]);

  if (!c) return <NotFound />;
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <Nav />
      <main id="main-content" key={slug}>
        <section data-theme="ink" className="pt-36 md:pt-44 pb-16">
          <div className="wrap">
            <button type="button" onClick={allWork} className="label text-fg-mute u-link">← All work</button>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 label text-fg-mute">
              <span>{c.industry}</span>
              <span>{c.channels.join(' + ')}</span>
              {c.stat && <span className="text-blue-soft">{c.stat.value} · {c.stat.label}</span>}
            </div>
            <Reveal as="h1" immediate className="mt-6 display-xxl font-display">
              {c.brand}
            </Reveal>
            <p className="mt-8 max-w-3xl display-m font-display !font-normal text-fg-mute">{c.headline}</p>
          </div>
        </section>

        <section data-theme="ink">
          <CaseCover c={c} size="lg" className="cs-cover h-[70vh] md:h-[90vh] w-full" />
        </section>

        {c.metrics && (
          <section data-theme="blue" className="py-20">
            <div className="wrap grid sm:grid-cols-3 gap-10">
              {c.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-display font-bold tracking-[-0.05em] leading-none text-7xl md:text-8xl">{m.value}</p>
                  <p className="mt-3 label opacity-80">{m.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section data-theme="paper" className="pt-28 pb-12 md:pt-40 md:pb-14">
          <div className="wrap space-y-20 md:space-y-28">
            {[
              ['The challenge', c.challenge],
              ['Our approach', c.approach],
              ['The outcome', c.outcome],
            ].map(([k, v], i) => (
              <div key={k} className="grid md:grid-cols-12 gap-6">
                <p className="md:col-span-3 label text-fg-mute">0{i + 1} — {k}</p>
                <Rise className="md:col-span-9">
                  <p className="display-m font-display !font-medium">{v}</p>
                </Rise>
              </div>
            ))}
            {c.quote && (
              <figure className="grid md:grid-cols-12 gap-6 border-t border-fg pt-16">
                <p className="md:col-span-3 label text-fg-mute">In their words</p>
                <div className="md:col-span-9">
                  <blockquote className="serif-i text-4xl md:text-6xl leading-[1.02]">“{c.quote.text}”</blockquote>
                  <figcaption className="mt-8 font-medium">{c.quote.author}, <span className="text-fg-mute">{c.quote.role}</span></figcaption>
                </div>
              </figure>
            )}
            {c.note && <p className="!mt-8 md:!mt-14 text-sm text-fg-mute">{c.note}</p>}
          </div>
        </section>

        <section data-theme="ink">
          <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block">
            <div className="wrap pt-14 md:pt-16 pb-10 flex items-end justify-between gap-6">
              <div>
                <p className="label text-fg-mute">Next case</p>
                <p className="mt-4 display-xl font-display transition-transform duration-700 group-hover:translate-x-4">{next.brand}</p>
              </div>
              <span className="flex h-20 w-20 md:h-28 md:w-28 shrink-0 items-center justify-center rounded-full bg-blue text-white transition-transform duration-700 group-hover:rotate-45">
                <Arrow className="h-8 w-8" />
              </span>
            </div>
            <div className="overflow-hidden">
              <CaseCover c={next} className="h-[40vh] w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]" size="lg" />
            </div>
          </Link>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
