import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { gsap, Reveal, Arrow } from './motion';
import { caseStudies, type CaseStudy } from '@/content/site';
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

export function CaseCover({ c, className, size = 'md' }: { c: CaseStudy; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const k = COVERS[c.slug];
  const big = size === 'lg';
  const sm = size === 'sm'; // mobile case-card banners
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ background: k.bg, color: k.fg }}>
      {k.layout === 'stat' && (
        <>
          <span className={cn('absolute -bottom-[0.12em] -left-[0.04em] font-display font-bold leading-none tracking-[-0.07em]', big ? 'text-[38vw] lg:text-[26vw]' : sm ? 'text-[9rem]' : 'text-[15rem]')}>
            18X
          </span>
          <span className={cn('absolute right-5 top-5 serif-i', sm ? 'text-xl' : 'text-2xl md:text-3xl')}>ROAS, reported</span>
        </>
      )}
      {k.layout === 'word' && (
        <>
          <div className="absolute inset-0 flex flex-col justify-center">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cn('whitespace-nowrap font-display font-bold uppercase leading-[0.82] tracking-[-0.05em]', big ? 'text-[16vw]' : sm ? 'text-[2.5rem]' : 'text-[6.5rem]', i === 1 ? 'pl-[18%]' : '')} style={{ color: i === 1 ? k.accent : k.fg }}>
                {i === 1 ? 'from zero' : 'goat life'}
              </span>
            ))}
          </div>
        </>
      )}
      {k.layout === 'circle' && (
        <>
          <div className={cn('absolute rounded-full', big ? 'h-[70vw] w-[70vw] lg:h-[46vw] lg:w-[46vw]' : sm ? 'h-56 w-56' : 'h-80 w-80')} style={{ background: k.accent, right: '-10%', top: '-25%' }} />
          <span className={cn('absolute left-6 bottom-4 serif-i leading-[0.9]', big ? 'text-[12vw]' : sm ? 'text-5xl' : 'text-7xl')}>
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
          <span className={cn('absolute left-6 top-5 font-display font-bold tracking-tight', big ? 'text-[9vw]' : sm ? 'text-4xl' : 'text-5xl')}>ekatra</span>
        </>
      )}
      {k.layout === 'stack' && (
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {['five agencies.', 'one brief.', 'trust, rebuilt.'].map((t, i) => (
            <span key={t} className={cn('font-display font-semibold leading-[0.95] tracking-[-0.04em]', big ? 'text-[8vw]' : sm ? 'text-3xl' : 'text-5xl')} style={{ opacity: 0.35 + i * 0.32 }}>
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
    <section id="work" data-theme="paper" className="relative py-14 md:py-28">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-6 md:mb-16 items-end">
          <p className="label text-fg-mute md:col-span-3">(04) Case studies</p>
          <Reveal as="h2" className="md:col-span-9 display-xl font-display">
            The work speaks.
          </Reveal>
        </div>

        <ul className="space-y-3 md:space-y-0 md:border-t border-fg" onMouseLeave={() => setHover(null)}>
          {caseStudies.map((c, i) => (
            <li key={c.slug} onMouseEnter={() => setHover(i)}>
              <Link
                href={`/work/${c.slug}`}
                data-cursor="View"
                className={cn(
                  'group grid grid-cols-12 items-center gap-4 transition-colors md:border-b border-fg md:py-10',
                  // phones: each case is a poster card, its cover as the background
                  'max-md:relative max-md:isolate max-md:min-h-[250px] max-md:content-end max-md:gap-x-3 max-md:gap-y-2 max-md:overflow-hidden max-md:rounded-[22px] max-md:ring-1 max-md:ring-black/10 max-md:p-5 max-md:text-[#F4F3EE]',
                )}
              >
                <span className="md:hidden absolute inset-0 -z-10 bg-[#0B0B10]" aria-hidden>
                  <span className="absolute inset-x-0 top-0 h-[64%]">
                    <CaseCover c={c} size="sm" className="h-full w-full" />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#0B0B10] to-[#0B0B10]/0 to-70%" />
                  </span>
                </span>
                <span className="col-span-2 md:col-span-1 mono text-sm text-fg-mute max-md:text-white/70">{String(i + 1).padStart(2, '0')}</span>
                <span className="col-span-10 md:col-span-5 display-l font-display transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-4">
                  {c.brand}
                  {c.featured && <sup className="ml-2 align-super label text-blue max-md:text-white">Featured</sup>}
                </span>
                <span className="col-span-12 md:col-span-3 text-[15px] text-fg-mute max-md:text-white/80 md:text-lg">{c.headline}</span>
                <span className="hidden md:block md:col-span-2 label text-fg-mute">{c.channels.join(' + ')}</span>
                <span className="hidden md:flex md:col-span-1 justify-end">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-fg transition-all duration-500 group-hover:bg-blue group-hover:border-blue group-hover:text-white group-hover:rotate-45">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 md:mt-16 flex justify-center">
          <Link
            href="/work"
            data-cursor="Explore"
            onMouseEnter={() => setHover(null)}
            className="group relative inline-flex min-h-[56px] items-center gap-3 overflow-hidden rounded-full border border-fg px-8 py-4 text-[15px] font-medium"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-blue transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-white">
              Explore more case studies <Arrow />
            </span>
          </Link>
        </div>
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
