import { useEffect, useRef, useState } from 'react';
import { gsap, useIso, reduced, PillButton, Arrow, scrollToId } from './motion';
import { BOOK_CALL_URL } from '@/content/site';

/* ------------------------------------------------------------------ Funnel canvas
   Grey "attention" particles enter scattered from the left, get narrowed through a
   funnel (strategy), and leave as a tight blue stream that climbs — revenue. */
function FunnelCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999 };
    const isMobile = window.innerWidth < 768;
    const N = isMobile ? 650 : 2300;
    const THROAT = 0.52;

    type P = { t: number; o: number; v: number; s: number; ph: number; dx: number; dy: number };
    const ps: P[] = Array.from({ length: N }, () => ({
      t: Math.random(),
      o: (Math.random() * 2 - 1) * Math.random() ** 0.35,
      v: 0.0009 + Math.random() * 0.0016,
      s: 0.6 + Math.random() * 1.5,
      ph: Math.random() * Math.PI * 2,
      dx: 0,
      dy: 0,
    }));

    const smooth = (a: number, b: number, x: number) => {
      const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return k * k * (3 - 2 * k);
    };

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      if (running) loop(performance.now());
    });
    io.observe(canvas);

    const midY = () => H * 0.4;
    function pos(p: P, time: number) {
      const t = p.t;
      const spread = 0.03 + 0.97 * (1 - smooth(0.04, THROAT, t));
      const rise = t > THROAT ? ((t - THROAT) / (1 - THROAT)) ** 1.7 : 0;
      const cy = midY() - rise * H * 0.34;
      const wob = Math.sin(time * 0.0012 + p.ph + t * 9) * (6 + 22 * (1 - smooth(0, THROAT, t)));
      return { x: t * W * 1.04 - W * 0.02, y: cy + p.o * spread * H * 0.4 + wob };
    }

    function loop(time: number) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);

      // funnel guide lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(236,236,231,0.07)';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const t = i / 60;
          const p = pos({ t, o: side, v: 0, s: 0, ph: 0, dx: 0, dy: 0 }, 0);
          i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
        }
        ctx.stroke();
      }

      for (const p of ps) {
        p.t += p.v * (p.t > THROAT ? 1.6 : 1);
        if (p.t > 1.02) {
          p.t = 0;
          p.o = (Math.random() * 2 - 1) * Math.random() ** 0.35;
        }
        const b = pos(p, time);
        // cursor repulsion (eased displacement)
        const mx = b.x + p.dx - mouse.x;
        const my = b.y + p.dy - mouse.y;
        const d2 = mx * mx + my * my;
        const R = 130;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 26;
          p.dx += (mx / d) * f;
          p.dy += (my / d) * f;
        }
        p.dx *= 0.9;
        p.dy *= 0.9;

        const k = smooth(THROAT - 0.12, THROAT + 0.1, p.t);
        const r = Math.round(190 + (185 - 190) * k);
        const g = Math.round(190 + (174 - 190) * k);
        const bl = Math.round(200 + (255 - 200) * k);
        const a = (0.5 + 0.45 * k) * Math.min(1, p.t * 12);
        ctx.fillStyle = `rgba(${r},${g},${bl},${a})`;
        const size = p.s * (1.15 + k * 0.5);
        ctx.fillRect(b.x + p.dx, b.y + p.dy, size, size);
      }

      raf = requestAnimationFrame(loop);
    }
    if (reduced()) {
      // draw a single still frame
      running = true;
      loop(0);
      running = false;
      cancelAnimationFrame(raf);
    } else raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/* ------------------------------------------------------------------ Preloader
   The wordmark fills with blue as the count climbs, the letters fall away, and the
   blue full stop grows into a circle that opens onto the home page. */
let preloaderDone = false;
const SPARK = 'M0 34 L14 31 L26 33 L38 26 L50 28 L62 19 L74 21 L86 11 L100 3';

export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(preloaderDone);

  useIso(() => {
    if (preloaderDone || reduced()) {
      preloaderDone = true;
      setGone(true);
      onDone();
      return;
    }
    const root = ref.current!;
    const dot = root.querySelector<HTMLElement>('.pl-dot')!;
    const o = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          preloaderDone = true;
          setGone(true);
        },
      });
      const byLetter = (each: number, reverse = false) => (_: number, el: Element) =>
        (reverse ? 5 - Number((el as HTMLElement).dataset.i) : Number((el as HTMLElement).dataset.i)) * each;
      tl.from('.pl-letter', { yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: byLetter(0.04) })
        .from('.pl-meta', { autoAlpha: 0, y: 10, duration: 0.6, ease: 'power2.out', stagger: 0.08 }, '<0.2')
        .to(
          o,
          {
            v: 100,
            duration: 1.7,
            ease: 'power2.inOut',
            onUpdate: () => {
              const v = o.v;
              if (num.current) num.current.textContent = String(Math.round(v)).padStart(3, '0');
              root.style.setProperty('--pl', `${v}%`);
            },
          },
          '<',
        )
        .to('.pl-spark', { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut' }, '<')
        // letters drop out, the full stop stays
        .to('.pl-letter', { yPercent: 110, rotate: 6, duration: 0.6, ease: 'expo.in', stagger: byLetter(0.035, true) }, '+=0.1')
        .to('.pl-meta', { autoAlpha: 0, duration: 0.35 }, '<')
        .add(() => {
          // the dot grows until it covers the viewport
          const r = dot.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
          root.style.setProperty('--cx', `${cx}px`);
          root.style.setProperty('--cy', `${cy}px`);
          gsap.to(dot, { scale: (far * 2.1) / r.width, duration: 0.75, ease: 'expo.in' });
        })
        .to({}, { duration: 0.72 })
        .add(() => {
          root.style.background = 'transparent';
          onDone();
        })
        // a hole opens from the centre of the blue disc and reveals the hero
        .fromTo(
          root,
          { '--hole': '0px' },
          { '--hole': `${Math.hypot(innerWidth, innerHeight)}px`, duration: 1.1, ease: 'expo.inOut' },
        );
    }, root);
    return () => ctx.revert();
  }, []);

  if (gone) return null;
  return (
    <div
      ref={ref}
      aria-hidden
      className="pl fixed inset-0 z-[95] overflow-hidden bg-ink text-paper"
      style={{ ['--pl' as any]: '0%', ['--hole' as any]: '0px' }}
    >
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-8 lg:p-12">
        <div className="flex items-start justify-between gap-6">
          <p className="pl-meta max-w-[15rem] text-sm sm:text-base leading-snug text-paper/70">
            Performance marketing, <span className="serif-i text-blue-soft text-lg sm:text-xl">minus the circus.</span>
          </p>
          <svg viewBox="0 0 100 38" className="pl-meta h-10 w-28 sm:h-12 sm:w-36 overflow-visible" fill="none">
            <path d={SPARK} pathLength={1} className="pl-spark" stroke="#B9AEFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} vectorEffect="non-scaling-stroke" />
            <circle cx="100" cy="3" r="2.4" fill="#4A2BFF" />
          </svg>
        </div>

        <p className="flex items-end font-display font-bold tracking-[-0.05em] leading-[0.85] text-[22vw] lg:text-[16vw]">
          <span className="relative inline-flex overflow-hidden pb-[0.06em]">
            {'devavi'.split('').map((c, i) => (
              <span key={i} data-i={i} className="pl-letter inline-block">
                {c}
              </span>
            ))}
            <span className="pl-fill absolute inset-0 flex text-blue" aria-hidden>
              {'devavi'.split('').map((c, i) => (
                <span key={i} data-i={i} className="pl-letter inline-block">
                  {c}
                </span>
              ))}
            </span>
          </span>
          <span className="pl-dot ml-[0.02em] mb-[0.12em] inline-block h-[0.17em] w-[0.17em] rounded-full bg-blue will-change-transform" />
        </p>

        <div className="pl-meta flex items-end gap-6">
          <div className="relative mb-3 h-px flex-1 bg-paper/15">
            <div className="absolute inset-y-0 left-0 bg-blue" style={{ width: 'var(--pl)' }} />
          </div>
          <span ref={num} className="mono text-5xl sm:text-7xl tabular-nums leading-none">
            000
          </span>
        </div>
      </div>
      <style>{`
        .pl-fill{ clip-path: inset(0 calc(100% - var(--pl)) 0 0); }
        .pl{ -webkit-mask: radial-gradient(circle at var(--cx,50%) var(--cy,50%), transparent var(--hole), #000 calc(var(--hole) + 1px)); mask: radial-gradient(circle at var(--cx,50%) var(--cy,50%), transparent var(--hole), #000 calc(var(--hole) + 1px)); }
      `}</style>
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */
export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const played = useRef(false);

  useIso(() => {
    if (!ready || played.current) return;
    played.current = true;
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from('.h-line > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.09 });
      gsap.from('.h-fade', { autoAlpha: 0, y: 20, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.5 });
      gsap.from('.h-canvas', { autoAlpha: 0, duration: 2, ease: 'power2.out' });
      // parallax out on scroll
      gsap.to('.h-title', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={ref} data-theme="ink" className="relative min-h-[100svh] overflow-hidden pt-28 pb-8 flex flex-col">
      <div className="h-canvas absolute inset-x-0 top-0 h-[78%]">
        <FunnelCanvas />
      </div>

      <div className="wrap relative z-10 mt-auto">
        <div className="h-fade mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 label text-paper/60">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue animate-pulse" /> Performance marketing
          </span>
        </div>

        <h1 className="h-title display-xxl font-display">
          <span className="h-line line-mask">
            <span className="block">We turn</span>
          </span>
          <span className="h-line line-mask">
            <span className="block">
              <span className="serif-i text-blue-soft">attention</span> into
            </span>
          </span>
          <span className="h-line line-mask">
            <span className="block">
              revenue<span className="text-blue">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="h-fade md:col-span-6 flex flex-wrap gap-3">
            <PillButton href={BOOK_CALL_URL} external>
              Book a strategy call <Arrow />
            </PillButton>
          </div>
          <button
            onClick={() => scrollToId('manifesto')}
            className="h-fade hidden md:flex md:col-span-2 md:col-start-11 justify-end items-center gap-3 label text-paper/60 hover:text-paper"
          >
            Scroll
            <span className="relative h-10 w-px overflow-hidden bg-paper/20">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-paper animate-[scrollcue_1.8s_ease-in-out_infinite]" />
            </span>
          </button>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
