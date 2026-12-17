import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type MouseEvent as RMouseEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
export const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- Lenis */
const LenisCtx = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisCtx);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  useEffect(() => {
    if (reduced()) return;
    const l = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    (window as any).__lenis = l;
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
    };
  }, []);
  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const l = (window as any).__lenis as Lenis | undefined;
  if (l) l.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

/* ------------------------------------------------- Section theme engine */
export const THEMES = {
  ink: { bg: '#000000', fg: '#ECECE7', inv: 1 },
  paper: { bg: '#ECECE7', fg: '#0B0B10', inv: 0 },
  blue: { bg: '#4A2BFF', fg: '#F4F3EE', inv: 1 },
} as const;
export type ThemeName = keyof typeof THEMES;

/** Tweens the page background/foreground as [data-theme] sections cross the middle of the viewport. */
export function useThemeEngine(deps: unknown[] = []) {
  useIso(() => {
    const root = document.documentElement;
    gsap.set(root, { '--bg': THEMES.ink.bg, '--fg': THEMES.ink.fg, '--inv': THEMES.ink.inv });
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-theme]').forEach((el) => {
        const t = THEMES[(el.dataset.theme as ThemeName) || 'ink'];
        ScrollTrigger.create({
          // a pinned section (Services) scrolls for longer than its own height, so measure
          // the spacer GSAP wraps it in; otherwise scrolling back up leaves the wrong colours
          trigger: el.closest<HTMLElement>('.pin-spacer') || el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) gsap.to(root, { '--bg': t.bg, '--fg': t.fg, '--inv': t.inv, duration: 0.7, ease: 'power2.out', overwrite: true });
          },
        });
      });
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(id);
      ctx.revert();
    };
  }, deps);
}

/* ----------------------------------------------------------- Cursor */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const xs = gsap.quickTo(dot.current, 'x', { duration: 0.18, ease: 'power3' });
    const ys = gsap.quickTo(dot.current, 'y', { duration: 0.18, ease: 'power3' });
    const xl = gsap.quickTo(label.current, 'x', { duration: 0.45, ease: 'power3' });
    const yl = gsap.quickTo(label.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e: MouseEvent) => {
      xs(e.clientX);
      ys(e.clientY);
      xl(e.clientX);
      yl(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>('a,button,[data-cursor]');
      dot.current?.classList.toggle('is-hover', !!t && !t.dataset.cursor);
      const lbl = t?.dataset.cursor || '';
      setText(lbl);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <>
      <div ref={dot} className="cursor">
        <div className="cursor-dot" />
      </div>
      <div ref={label} className={cn('cursor-label', text && 'on')}>
        {text}
      </div>
    </>
  );
}

/* ------------------------------------------------------ Text reveal */
/** Splits text into words that slide up from a mask when scrolled into view. */
export function Reveal({
  as: Tag = 'div',
  children,
  className,
  delay = 0,
  stagger = 0.035,
  start = 'top 88%',
  immediate,
}: {
  as?: ElementType;
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const words = ref.current!.querySelectorAll('.w > span');
      gsap.from(words, {
        yPercent: 115,
        rotate: 4,
        duration: 1.1,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start, once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {children.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="w inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <span className="inline-block will-change-transform">{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}

/** Fades + lifts any block into view. */
export function Rise({ children, className, delay = 0, y = 40 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y,
        autoAlpha: 0,
        duration: 1.2,
        delay,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* --------------------------------------------------------- Magnetic */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: RMouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - r.left - r.width / 2) * strength,
      y: (e.clientY - r.top - r.height / 2) * strength,
      duration: 0.6,
      ease: 'power3.out',
    });
  };
  const onLeave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.35)' });
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={cn('inline-block', className)}>
      {children}
    </div>
  );
}

/** Pill button with a fill that rises from below on hover. */
export function PillButton({
  href,
  children,
  variant = 'solid',
  className,
  external,
  onClick,
  cursor,
}: {
  href?: string;
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'light';
  className?: string;
  external?: boolean;
  onClick?: () => void;
  cursor?: string;
}) {
  const base =
    'group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[15px] font-medium transition-colors duration-500 min-h-[52px]';
  const styles = {
    solid: 'bg-blue text-white',
    outline: 'border border-fg fg',
    light: 'bg-paper text-ink',
  }[variant];
  const fill = { solid: 'bg-ink', outline: 'bg-blue', light: 'bg-blue' }[variant];
  const inner = (
    <>
      <span className={cn('absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0', fill)} />
      <span className="relative z-10 flex items-center gap-3 group-hover:text-white transition-colors duration-500">{children}</span>
    </>
  );
  const Comp: any = href ? 'a' : 'button';
  return (
    <Magnetic>
      <Comp
        href={href}
        onClick={onClick}
        data-cursor={cursor}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={cn(base, styles, className)}
      >
        {inner}
      </Comp>
    </Magnetic>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('h-4 w-4', className)} aria-hidden>
      <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

/** Live clock for Gurugram (IST). */
export function IstClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()),
      );
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} IST</span>;
}
