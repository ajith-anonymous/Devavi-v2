import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { gsap, useIso, reduced, Reveal, Arrow } from './motion';
import { caseStudies, processSteps, type CaseStudy } from '@/content/site';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------ Case covers
   Each case gets its own typographic poster built from the brand system. */
export const COVERS: Record<string, { bg: string; fg: string; accent: string; layout: 'stat' | 'word' | 'grid' | 'circle' | 'stack' }> = {
  lecrec: { bg: '#4A2BFF', fg: '#F4F3EE', accent: '#0B0B10', layout: 'stat' },
  'goat-life': { bg: '#ECECE7', fg: '#0B0B10', accent: '#4A2BFF', layout: 'word' },
  'a-toddler-thing': { bg: '#B9AEFF', fg: '#0B0B10', accent: '#4A2BFF', layout: 'circle' },
  ekatra: { bg: '#16161E', fg: '#ECECE7', accent: '#B9AEFF', layout: 'grid' },
  aquave: { bg: '#2A14C9', fg: '#F4F3EE', accent: '#B9AEFF', layout: 'stack' },
};

export function CaseCover({ c, className, size = 'md' }: { c: CaseStudy; className?: string; size?: 'md' | 'lg' }) {
  const k = COVERS[c.slug];
  const big = size === 'lg';
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ background: k.bg, color: k.fg }}>
      {k.layout === 'stat' && (
        <>
          <span className={cn('absolute -bottom-[0.12em] -left-[0.04em] font-display font-bold leading-none tracking-[-0.07em]', big ? 'text-[38vw] lg:text-[26vw]' : 'text-[15rem]')}>
            18X
          </span>
          <span className="absolute right-5 top-5 serif-i text-2xl md:text-3xl">ROAS, reported</span>
        </>
      )}
      {k.layout === 'word' && (
        <>
          <div className="absolute inset-0 flex flex-col justify-center">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cn('whitespace-nowrap font-display font-bold uppercase leading-[0.82] tracking-[-0.05em]', big ? 'text-[16vw]' : 'text-[6.5rem]', i === 1 ? 'pl-[18%]' : '')} style={{ color: i === 1 ? k.accent : k.fg }}>
                {i === 1 ? 'from zero' : 'goat life'}
              </span>
            ))}
          </div>
        </>
      )}
      {k.layout === 'circle' && (
        <>
          <div className={cn('absolute rounded-full', big ? 'h-[70vw] w-[70vw] lg:h-[46vw] lg:w-[46vw]' : 'h-80 w-80')} style={{ background: k.accent, right: '-10%', top: '-25%' }} />
          <span className={cn('absolute left-6 bottom-4 serif-i leading-[0.9]', big ? 'text-[12vw]' : 'text-7xl')}>
            the <br />why.
          </span>
        </>
      )}
      {k.layout === 'grid' && (
        <>
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="border-r border-b" style={{ borderColor: 'rgba(236,236,231,.08)' }} />
            ))}
          </div>
          <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0 300 L120 290 L200 300 L280 292 L340 240 L420 180 L500 120 L600 50" fill="none" stroke={k.accent} strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className={cn('absolute left-6 top-5 font-display font-bold tracking-tight', big ? 'text-[9vw]' : 'text-5xl')}>ekatra</span>
        </>
      )}
      {k.layout === 'stack' && (
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {['five agencies.', 'one brief.', 'trust, rebuilt.'].map((t, i) => (
            <span key={t} className={cn('font-display font-semibold leading-[0.95] tracking-[-0.04em]', big ? 'text-[8vw]' : 'text-5xl')} style={{ opacity: 0.35 + i * 0.32 }}>
              {t}
            </span>
          ))}
        </div>
      )}
      <span className="absolute bottom-4 right-5 label" style={{ color: k.fg, opacity: 0.7 }}>
        {c.brand}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------ Work index */
export function Work() {
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const xt = gsap.quickTo(preview.current, 'x', { duration: 0.7, ease: 'power3' });
    const yt = gsap.quickTo(preview.current, 'y', { duration: 0.7, ease: 'power3' });
    const move = (e: MouseEvent) => {
      xt(e.clientX);
      yt(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useEffect(() => {
    gsap.to(preview.current, { scale: hover === null ? 0 : 1, autoAlpha: hover === null ? 0 : 1, duration: 0.5, ease: 'expo.out' });
  }, [hover]);

  return (
    <section id="work" data-theme="paper" className="relative py-28 md:py-40">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <p className="label text-fg-mute md:col-span-3">(04) Selected work</p>
          <Reveal as="h2" className="md:col-span-9 display-xl font-display">
            The work speaks.
          </Reveal>
        </div>

        <ul className="border-t border-fg" onMouseLeave={() => setHover(null)}>
          {caseStudies.map((c, i) => (
            <li key={c.slug} onMouseEnter={() => setHover(i)}>
              <Link
                href={`/work/${c.slug}`}
                data-cursor="View"
                className="group grid grid-cols-12 items-center gap-4 border-b border-fg py-7 md:py-10 transition-colors"
              >
                <span className="col-span-2 md:col-span-1 mono text-sm text-fg-mute">{String(i + 1).padStart(2, '0')}</span>
                <span className="col-span-10 md:col-span-5 display-l font-display transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-4">
                  {c.brand}
                  {c.featured && <sup className="ml-2 align-super label text-blue">Featured</sup>}
                </span>
                <span className="col-span-12 md:col-span-3 text-fg-mute md:text-lg">{c.headline}</span>
                <span className="hidden md:block md:col-span-2 label text-fg-mute">{c.channels.join(' + ')}</span>
                <span className="hidden md:flex md:col-span-1 justify-end">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-fg transition-all duration-500 group-hover:bg-blue group-hover:border-blue group-hover:text-white group-hover:rotate-45">
                    <Arrow />
                  </span>
                </span>
                {/* mobile cover */}
                <CaseCover c={c} className="md:hidden col-span-12 mt-3 aspect-[16/10] rounded-2xl" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* hover preview */}
      <div
        ref={preview}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block opacity-0"
        style={{ transform: 'scale(0)' }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 h-[300px] w-[420px] overflow-hidden rounded-2xl shadow-2xl">
          {caseStudies.map((c, i) => (
            <div
              key={c.slug}
              className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ clipPath: hover === i ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
            >
              <CaseCover c={c} className="h-full w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Results band */
export function Results() {
  const ref = useRef<HTMLElement>(null);
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);

  useIso(() => {
    const ctx = gsap.context(() => {
      const o = { s: 0, r: 0 };
      const render = () => {
        if (a.current) a.current.textContent = `₹${o.s.toFixed(1)}L`;
        if (b.current) b.current.textContent = `₹${Math.round(o.r)}L`;
      };
      if (reduced()) {
        o.s = 1.8;
        o.r = 31;
        render();
        return;
      }
      gsap.to(o, {
        s: 1.8,
        r: 31,
        ease: 'power2.out',
        onUpdate: render,
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 45%', scrub: 1 },
      });
      gsap.fromTo('.r-arrow', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'center 45%', scrub: 1 } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-theme="blue" className="relative py-28 md:py-40 overflow-hidden">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-4 label opacity-80">
          <span>Le Crec · Women’s watches · Meta Ads</span>
          <span>Launch campaign, no historical data</span>
        </div>
        <div className="mt-14 md:mt-20 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
          <div>
            <p className="label opacity-70 mb-2">Ad spend</p>
            <span ref={a} className="block font-display font-bold tracking-[-0.06em] leading-[0.85] text-[22vw] lg:text-[13vw] tabular-nums">
              ₹0.0L
            </span>
          </div>
          <div className="r-arrow origin-left hidden lg:block h-[3px] flex-1 bg-current relative">
            <span className="absolute -right-1 -top-[9px] h-5 w-5 rotate-45 border-r-[3px] border-t-[3px] border-current" />
          </div>
          <div>
            <p className="label opacity-70 mb-2">Reported revenue</p>
            <span ref={b} className="block font-display font-bold tracking-[-0.06em] leading-[0.85] text-[22vw] lg:text-[13vw] tabular-nums">
              ₹0L
            </span>
          </div>
        </div>
        <div className="mt-14 grid md:grid-cols-12 gap-8 items-end">
          <p className="md:col-span-7 serif-i text-3xl md:text-5xl leading-[1.05]">
            “I thought I understood performance marketing. Turns out I’d never seen it done like this.”
          </p>
          <div className="md:col-span-4 md:col-start-9">
            <p className="font-medium">Lakshya Jain, Founder, Le Crec</p>
            <p className="mt-2 text-sm opacity-70">
              18X ROAS reported by the founder (≈17.2x on our own calculation). Campaign figures, not audited financials.
            </p>
            <Link href="/work/lecrec" data-cursor="Read" className="mt-6 inline-flex items-center gap-2 u-link font-medium">
              Read the case study <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Process (stacking cards) */
const CARD_STYLES = [
  { bg: '#ECECE7', fg: '#0B0B10' },
  { bg: '#B9AEFF', fg: '#0B0B10' },
  { bg: '#4A2BFF', fg: '#F4F3EE' },
  { bg: '#1B1B24', fg: '#ECECE7' },
  { bg: '#ECECE7', fg: '#0B0B10' },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.p-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.querySelector('.p-inner'), {
          scale: 0.9 + i * 0.015,
          filter: 'brightness(0.72)',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 80%', end: 'top 15%', scrub: true },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="process" data-theme="ink" className="relative py-28 md:py-40">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <p className="label text-fg-mute md:col-span-3">(05) Process</p>
          <div className="md:col-span-9">
            <Reveal as="h2" className="display-xl font-display">
              Less talk. Better execution.
            </Reveal>
            <p className="mt-8 max-w-xl text-lg text-fg-mute">
              From first click to loyal customer: a clear rhythm from our first conversation to compounding scale.
            </p>
          </div>
        </div>

        <div className="relative">
          {processSteps.map((p, i) => {
            const st = CARD_STYLES[i];
            return (
              <div key={p.no} className="p-card sticky" style={{ top: `calc(12vh + ${i * 26}px)` }}>
                <div
                  className="p-inner mb-8 origin-top rounded-[28px] p-7 md:p-12 lg:p-16 min-h-[62vh] md:min-h-[56vh] flex flex-col"
                  style={{ background: st.bg, color: st.fg }}
                >
                  <div className="flex items-start justify-between label" style={{ opacity: 0.75 }}>
                    <span>Step {p.no} / 05</span>
                    <span>{p.meta}</span>
                  </div>
                  <div className="mt-auto grid md:grid-cols-12 gap-6 md:gap-10 items-end">
                    <span className="md:col-span-5 font-display font-bold leading-[0.8] tracking-[-0.06em] text-[30vw] md:text-[16vw] lg:text-[13vw]">
                      {p.no}
                    </span>
                    <div className="md:col-span-7">
                      <p className="serif-i text-2xl md:text-3xl" style={{ opacity: 0.8 }}>
                        {p.lead}
                      </p>
                      <h3 className="mt-1 display-l font-display">{p.title}</h3>
                      <p className="mt-5 text-lg leading-relaxed max-w-xl" style={{ opacity: 0.78 }}>
                        {p.body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
