import { useRef, useState } from 'react';
import { gsap, useIso, reduced, Reveal, Arrow } from './motion';
import { clientLogos, painPoints, services } from '@/content/site';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------ Manifesto */
const MANIFESTO =
  'Clicks are easy to buy. Growth isn’t. It takes understanding the numbers, the customer and the strategy behind every rupee you spend. That’s where we start, and why our clients stay.';

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.m-word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.m-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>('.m-pain').forEach((el, i) => {
        gsap.to(el.querySelector('.m-strike'), {
          scaleX: 1,
          duration: 0.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 75%', once: true },
          delay: (i % 3) * 0.08,
        });
        // phones: labels wrap, so the strike is drawn per line (see .m-line)
        gsap.to(el.querySelector('.m-line'), {
          '--s': '100%',
          duration: 0.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          delay: (i % 2) * 0.08,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="manifesto" data-theme="paper" className="relative pt-16 pb-10 md:pt-28 md:pb-16">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-5 md:gap-8">
          <p className="label text-fg-mute md:col-span-3">(01) The problem</p>
          <p className="m-text md:col-span-9 display-m max-sm:!text-[1.4rem] font-display !font-medium !leading-[1.08]">
            {MANIFESTO.split(' ').map((w, i) => (
              <span key={i} className="m-word">
                {w}{' '}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-10 md:mt-24 grid md:grid-cols-12 gap-5 md:gap-8">
          <div className="md:col-span-3">
            <p className="label text-fg-mute">What we fix</p>
          </div>
          <ul className="md:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-0 border-t border-fg">
            {painPoints.map((p, i) => (
              <li key={p} className="m-pain relative flex items-center justify-between gap-2 border-b border-fg py-4 sm:py-5 sm:pr-6">
                <span className="relative text-[15px] leading-tight sm:text-lg md:text-xl">
                  <span className="m-line">{p}</span>
                  <span className="m-strike hidden sm:block absolute left-0 right-0 top-1/2 h-[2px] origin-left scale-x-0 bg-blue" />
                </span>
                <span className="mono text-xs text-fg-mute">{String(i + 1).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Logos */
export function Logos() {
  return (
    <section data-theme="paper" className="pt-8 pb-12 md:pt-10 md:pb-14 overflow-hidden">
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        <p className="label text-fg-mute">(02) Good work. Great partnerships.</p>
        <p className="label text-fg-mute hidden sm:block">D2C · Wellness · Fashion · Kids · Beauty</p>
      </div>
      <div className="marquee-pause border-y border-fg">
        <div className="marquee" style={{ ['--dur' as any]: `${Math.round(clientLogos.length * 5.4)}s` }}>
          {[...clientLogos, ...clientLogos].map((l, i) => (
            <div key={i} className="flex h-24 md:h-40 w-[48vw] sm:w-[32vw] lg:w-[20vw] shrink-0 items-center justify-center border-r border-fg">
              <span className="relative inline-flex h-12 md:h-16 max-w-[70%] items-center justify-center transition-transform duration-500 hover:scale-110">
                {/* each logo keeps its brand colours; dark- or light-ink logos swap to a version whose black/white parts suit the section theme */}
                <img
                  src={l.src}
                  alt={`${l.name}, Devavi Media client`}
                  loading="lazy"
                  className="h-full w-auto max-w-full object-contain"
                  style={'ink' in l ? { opacity: l.ink === 'dark' ? 'calc(1 - var(--inv))' : 'var(--inv)' } : undefined}
                />
                {'alt' in l && (
                  <img
                    src={l.alt}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-contain"
                    style={{ opacity: l.ink === 'dark' ? 'var(--inv)' : 'calc(1 - var(--inv))' }}
                  />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Service glyphs */
function Glyph({ id }: { id: string }) {
  const c = 'stroke-current';
  switch (id) {
    case 'meta':
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          <path
            className={cn(c, 'glyph-draw')}
            strokeWidth="6"
            strokeLinecap="round"
            d="M20 70c10-40 35-55 55-30s45 60 70 30c18-22 10-55-12-50-28 6-45 60-75 62C35 84 22 78 20 70Z"
          />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          <rect x="10" y="30" width="180" height="40" rx="20" className={c} strokeWidth="3" />
          <circle cx="36" cy="50" r="8" className={c} strokeWidth="3" />
          <path d="M42 56l7 7" className={c} strokeWidth="3" strokeLinecap="round" />
          <rect x="60" y="45" width="0" height="10" rx="2" className="glyph-type fill-current" />
        </svg>
      );
    case 'strategy':
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={30 + i * 47} cy={50} r={6} className="fill-current" />
          ))}
          <path d="M30 50 C 60 10, 90 90, 124 50 S 171 20, 171 50" className={cn(c, 'glyph-draw')} strokeWidth="3" strokeDasharray="6 6" />
        </svg>
      );
    case 'creative':
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          <rect x="20" y="20" width="50" height="60" rx="6" className={cn(c, 'glyph-spin')} strokeWidth="3" />
          <circle cx="100" cy="50" r="28" className={cn(c, 'glyph-pulse')} strokeWidth="3" />
          <path d="M150 80 L180 20 L190 80 Z" className={c} strokeWidth="3" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          {[30, 55, 40, 70, 62, 90].map((h, i) => (
            <rect key={i} x={18 + i * 30} y={95 - h} width="18" height={h} className="glyph-bar fill-current" style={{ transformOrigin: `${27 + i * 30}px 95px` }} />
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 100" className="w-full h-full" fill="none">
          <path d="M10 90 C 70 88, 120 75, 190 8" className={cn(c, 'glyph-draw')} strokeWidth="6" strokeLinecap="round" />
          <circle cx="190" cy="8" r="7" className="fill-current" />
        </svg>
      );
  }
}

/* ------------------------------------------------------------ Services (pinned horizontal) */
export function Services() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useIso(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => setIdx(Math.min(services.length - 1, Math.floor(s.progress * services.length * 0.999))),
        },
      });
      gsap.utils.toArray<HTMLElement>('.svc-panel').forEach((p) => {
        gsap.from(p.querySelector('.svc-glyph'), {
          scale: 0.6,
          rotate: -8,
          autoAlpha: 0,
          ease: 'expo.out',
          duration: 1,
          scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 80%' },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="services" data-theme="ink" className="relative overflow-hidden lg:h-screen">
      <div className="wrap pt-16 lg:pt-24 lg:absolute lg:inset-x-0 lg:top-0 z-10 flex items-start justify-between pointer-events-none">
        <p className="label text-fg-mute">(03) Services</p>
        <div className="hidden lg:flex items-center gap-3 label text-fg-mute">
          <span className="text-fg">{String(idx + 1).padStart(2, '0')}</span>
          <span className="relative block h-px w-40 bg-current/30 overflow-hidden" style={{ background: 'color-mix(in srgb, var(--fg) 25%, transparent)' }}>
            <span className="absolute inset-y-0 left-0 bg-blue transition-all duration-300" style={{ width: `${((idx + 1) / services.length) * 100}%` }} />
          </span>
          <span>06</span>
        </div>
      </div>

      <div ref={track} className="flex flex-col lg:flex-row lg:h-full lg:items-stretch lg:w-max">
        {/* intro panel */}
        <div className="wrap lg:w-[50vw] lg:max-w-none shrink-0 flex flex-col justify-end pb-14 lg:pb-[8vh] pt-8 lg:pt-36">
          <Reveal as="h2" className="display-xl lg:display-fit font-display">
            The systems behind scalable growth.
          </Reveal>
          <p className="mt-6 lg:mt-[4vh] max-w-md text-lg text-fg-mute">
            Meta Ads, Google Ads, strategy, creative and tracking, run as one system. Every campaign has a purpose. Every decision has a reason.
          </p>
          <p className="mt-8 lg:mt-[4vh] hidden lg:flex items-center gap-3 label text-fg-mute">
            Keep scrolling <Arrow className="rotate-45" />
          </p>
        </div>

        {/* phones and tablets: a swipeable card rail; desktop: panels in the pinned horizontal track */}
        <p className="wrap lg:hidden -mt-8 mb-5 flex items-center gap-3 label text-fg-mute">
          Swipe <Arrow /> <span className="ml-auto mono">{String(services.length).padStart(2, '0')} services</span>
        </p>
        <div className="svc-rail flex gap-3 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 pb-16 lg:contents">
        {services.map((s, i) => (
          <article
            key={s.id}
            className={cn(
              'svc-panel group relative shrink-0 snap-start border lg:border-0 lg:border-l border-fg rounded-[24px] lg:rounded-none flex flex-col justify-between',
              'w-[84vw] sm:w-[58vw] lg:w-[38vw] xl:w-[34vw] p-6 sm:p-8 lg:px-12 lg:pt-44 lg:pb-24',
              i % 2 === 1 && 'lg:bg-[color:color-mix(in_srgb,var(--fg)_3%,transparent)]',
            )}
          >
            <div className="flex items-start justify-between gap-6">
              <span className="mono text-sm text-blue-soft">{s.no}</span>
              <span className="label text-fg-mute text-right">{s.tags.join(' / ')}</span>
            </div>
            <div className="svc-glyph my-6 lg:my-0 h-20 lg:h-36 w-full max-w-[280px] text-blue lg:mt-16">
              <Glyph id={s.id} />
            </div>
            <div>
              <h3 className="display-m font-display">{s.title}</h3>
              <p className="mt-3 lg:mt-4 text-lg leading-snug">{s.short}</p>
              <p className="mt-3 lg:mt-4 text-[15px] lg:text-base text-fg-mute leading-relaxed max-w-md">{s.body}</p>
            </div>
          </article>
        ))}
        </div>
        <div className="hidden lg:block w-[8vw] shrink-0" />
      </div>

      <style>{`
        .svc-rail{scrollbar-width:none;scroll-padding-inline:1.25rem}
        .svc-rail::-webkit-scrollbar{display:none}
        .glyph-draw{stroke-dasharray:400;stroke-dashoffset:400;animation:gdraw 3.2s cubic-bezier(.6,0,.2,1) infinite alternate}
        @keyframes gdraw{to{stroke-dashoffset:0}}
        .glyph-type{animation:gtype 2.6s steps(12) infinite}
        @keyframes gtype{0%{width:0}70%,100%{width:110px}}
        .glyph-spin{transform-origin:45px 50px;animation:gspin 6s linear infinite}
        @keyframes gspin{to{transform:rotate(360deg)}}
        .glyph-pulse{transform-origin:100px 50px;animation:gpulse 2s ease-in-out infinite}
        @keyframes gpulse{50%{transform:scale(.7)}}
        .glyph-bar{animation:gbar 2.4s ease-in-out infinite alternate}
        .glyph-bar:nth-child(2){animation-delay:.2s}.glyph-bar:nth-child(3){animation-delay:.4s}.glyph-bar:nth-child(4){animation-delay:.6s}.glyph-bar:nth-child(5){animation-delay:.8s}.glyph-bar:nth-child(6){animation-delay:1s}
        @keyframes gbar{from{transform:scaleY(.25)}}
      `}</style>
    </section>
  );
}

