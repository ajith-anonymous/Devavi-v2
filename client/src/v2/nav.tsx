import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { gsap, Arrow, scrollToId, useLenis } from './motion';
import { BOOK_CALL_URL, EMAIL, LINKEDIN_URL, INSTAGRAM_URL, caseStudies } from '@/content/site';
import { cn } from '@/lib/utils';

const LINKS = [
  { l: 'Services', id: 'services' },
  { l: 'Work', id: 'work' },
  { l: 'FAQ', id: 'faq' },
];

/** Text that rolls up to a duplicate on hover. */
function Roll({ children }: { children: string }) {
  return (
    <span className="group/roll relative inline-flex overflow-hidden">
      <span className="transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/roll:-translate-y-full">{children}</span>
      <span className="absolute left-0 top-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/roll:-translate-y-full">{children}</span>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [location, navigate] = useLocation();
  const lenis = useLenis();
  const menu = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = menu.current!;
    if (open) {
      lenis?.stop();
      gsap.set(el, { display: 'flex' });
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo(el.querySelectorAll('.mi > span'), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.35 });
      gsap.fromTo(el.querySelectorAll('.mf'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, delay: 0.6 });
    } else {
      lenis?.start();
      gsap.to(el, { clipPath: 'inset(100% 0 0 0)', duration: 0.8, ease: 'expo.inOut', onComplete: () => { gsap.set(el, { display: 'none' }); } });
    }
  }, [open, lenis]);

  const go = (id: string) => {
    setOpen(false);
    if (location !== '/') {
      navigate('/');
      setTimeout(() => scrollToId(id), 350);
    } else setTimeout(() => scrollToId(id), open ? 500 : 0);
  };

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 z-[99] bg-blue text-white px-4 py-2 rounded">
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[80] transition-[transform,color] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]',
          open ? 'text-white' : 'fg',
          hidden && !open && '-translate-y-full',
        )}
      >
        <div className="wrap flex items-center justify-between py-5 md:py-6">
          <Link href="/" className="font-display text-2xl md:text-[28px] font-bold tracking-[-0.05em]" aria-label="Devavi Media home">
            devavi<span>.</span>
            <span className="ml-2 align-top label font-normal tracking-[0.14em] opacity-70 hidden sm:inline">media</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-9 text-[15px]" aria-label="Primary">
            {LINKS.map((x) => (
              <button key={x.id} onClick={() => go(x.id)}>
                <Roll>{x.l}</Roll>
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-3 text-[15px]" aria-expanded={open} aria-label="Menu">
              <span className="hidden sm:inline"><Roll>{open ? 'Close' : 'Menu'}</Roll></span>
              <span className="relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-current/50" style={{ borderColor: 'color-mix(in srgb, currentColor 45%, transparent)' }}>
                <span className={cn('h-px w-4 bg-current transition-transform duration-500', open && 'translate-y-[3px] rotate-45')} />
                <span className={cn('h-px w-4 bg-current transition-transform duration-500', open && '-translate-y-[3px] -rotate-45')} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* full-screen menu */}
      <div ref={menu} className="fixed inset-0 z-[70] hidden flex-col overflow-y-auto bg-blue text-white" style={{ clipPath: 'inset(0 0 100% 0)' }}>
        {/* phones: sized to the screen height so everything, socials included, fits without scrolling */}
        <div className="wrap flex-1 grid lg:grid-cols-12 gap-[3svh] md:gap-10 pt-[max(5.5rem,11svh)] pb-[3svh] md:pt-28 md:pb-10">
          <nav className="lg:col-span-8 flex flex-col justify-center" aria-label="Menu">
            {LINKS.map((x, i) => (
              <button key={x.id} onClick={() => go(x.id)} className="mi group flex items-baseline gap-5 overflow-hidden text-left">
                <span className="flex items-baseline gap-5">
                  <span className="mono text-sm opacity-60">0{i + 1}</span>
                  <span className="font-display font-bold tracking-[-0.05em] leading-[0.95] text-[min(15vw,8svh)] sm:text-[min(11vw,9svh)] lg:text-[7.5vw] transition-all duration-500 group-hover:serif-i group-hover:translate-x-4">
                    {x.l}
                  </span>
                </span>
              </button>
            ))}
          </nav>
          <div className="lg:col-span-4 flex flex-col justify-end gap-[3svh] md:gap-10">
            <div className="mf">
              <p className="label opacity-60 mb-[1.5svh] md:mb-4">Case studies</p>
              <div className="flex flex-row flex-wrap gap-x-5 gap-y-1 text-base md:flex-col md:gap-2 md:text-lg">
                {caseStudies.map((c) => (
                  <Link key={c.slug} href={`/work/${c.slug}`} onClick={() => setOpen(false)} className="u-link w-fit">
                    {c.brand}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mf space-y-2">
              <p className="label opacity-60">Say hello</p>
              <p className="text-lg md:text-xl select-all">{EMAIL}</p>
              <div className="flex gap-5">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="u-link">LinkedIn ↗</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u-link">Instagram ↗</a>
              </div>
            </div>
            <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer" className="mf inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 md:px-7 md:py-4 font-medium text-blue">
              Book a 30-min strategy call <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
