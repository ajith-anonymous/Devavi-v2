import { useEffect, useRef, useState } from 'react';
import { gsap, useIso, reduced, PillButton, Arrow, scrollToId } from './motion';
import { BOOK_CALL_URL } from '@/content/site';
import { SIG_W, SIG_H, SIG_DOT, SIG_STROKES } from './signature';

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
    const N = isMobile ? 900 : 2300;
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

    // on phones the canvas spans the whole hero, so the stream runs through the headline
    // phones: the funnel's throat sits on the headline, so the stream runs behind it
    const title = canvas.closest('section')?.querySelector<HTMLElement>('.h-title');
    let mobMid = 0.55;
    const midY = () => H * (isMobile ? mobMid : 0.4);
    const SPREAD = isMobile ? 0.34 : 0.4;
    function pos(p: P, time: number) {
      const t = p.t;
      const spread = 0.03 + 0.97 * (1 - smooth(0.04, THROAT, t));
      const rise = t > THROAT ? ((t - THROAT) / (1 - THROAT)) ** 1.7 : 0;
      const cy = midY() - rise * H * (isMobile ? 0.58 : 0.34);
      const wob = Math.sin(time * 0.0012 + p.ph + t * 9) * (6 + 22 * (1 - smooth(0, THROAT, t)));
      return { x: t * W * 1.04 - W * 0.02, y: cy + p.o * spread * H * SPREAD + wob };
    }

    function loop(time: number) {
      if (!running) return;
      if (isMobile && title && H) {
        const t = title.getBoundingClientRect();
        const c = canvas.getBoundingClientRect();
        mobMid = (t.top + t.height * 0.55 - c.top) / H;
      }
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
   The founder's signature is written on screen as the count climbs to 100. The blue
   dot of the "i" lands last, grows until it covers the viewport, and a hole opens in
   it onto the home page. */
let preloaderDone = false;
const SIG_TOTAL = SIG_STROKES.reduce((s, [, l]) => s + l, 0);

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
    const pens = Array.from(root.querySelectorAll<SVGPathElement>('.pl-pen'));
    const o = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          preloaderDone = true;
          setGone(true);
        },
      });
      tl.from('.pl-sig, .pl-num', { autoAlpha: 0, duration: 0.5, ease: 'power2.out' })
        .to(
          o,
          {
            v: 100,
            duration: 2.6,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0');
              // the pen moves at a constant speed along the strokes, in order
              let at = (o.v / 100) * SIG_TOTAL;
              pens.forEach((p, i) => {
                const len = SIG_STROKES[i][1];
                const k = Math.min(1, Math.max(0, at / len));
                at -= len;
                p.style.strokeDashoffset = String(1 - k);
              });
            },
          },
          '<0.15',
        )
        // the dot of the "i" goes down last
        .fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' }, '+=0.05')
        .to('.pl-num', { autoAlpha: 0, duration: 0.3 }, '+=0.15')
        .to('.pl-ink', { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '<')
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
  const [dx, dy, dr] = SIG_DOT;
  return (
    <div ref={ref} aria-hidden className="pl fixed inset-0 z-[95] overflow-hidden bg-ink text-paper" style={{ ['--hole' as any]: '0px' }}>
      <div className="flex h-full flex-col items-center justify-center gap-10 sm:gap-14 px-6">
        <div className="pl-sig relative w-[min(86vw,760px)]">
        <svg viewBox={`0 0 ${SIG_W} ${SIG_H}`} className="block w-full h-auto overflow-visible">
          <defs>
            <mask id="pl-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={SIG_W} height={SIG_H}>
              {SIG_STROKES.map(([d], i) => (
                <path
                  key={i}
                  d={d}
                  pathLength={1}
                  className="pl-pen"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={46}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ strokeDasharray: '1 1', strokeDashoffset: 1 }}
                />
              ))}
            </mask>
          </defs>
          <image className="pl-ink" href={`${import.meta.env.BASE_URL}devavi-signature-ink.png`} width={SIG_W} height={SIG_H} mask="url(#pl-mask)" />
        </svg>
          <span
            className="pl-dot absolute block rounded-full bg-blue will-change-transform"
            style={{
              left: `${(dx / SIG_W) * 100}%`,
              top: `${(dy / SIG_H) * 100}%`,
              width: `${((dr * 2.7) / SIG_W) * 100}%`,
              aspectRatio: '1',
              translate: '-50% -50%',
              transform: 'scale(0)',
            }}
          />
        </div>
        <span ref={num} className="pl-num mono text-4xl sm:text-6xl tabular-nums leading-none text-paper/80">
          000
        </span>
      </div>
      <style>{`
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
    <section ref={ref} data-theme="ink" className="relative min-h-[84svh] md:min-h-[100svh] overflow-hidden pt-24 md:pt-28 pb-8 flex flex-col">
      <div className="h-canvas absolute inset-x-0 top-0 h-full md:h-[78%]">
        <FunnelCanvas />
      </div>

      <div className="wrap relative z-10 my-auto md:mb-0">
        <h1 className="h-title display-xxl max-md:text-[16vw] font-display">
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
