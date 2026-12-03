import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'wouter';
import { gsap, useIso, reduced, Reveal, Arrow, PillButton, scrollToId } from './motion';
import {
  BOOK_CALL_URL,
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  caseStudies,
  faqs,
  testimonials,
} from '@/content/site';
import { contactFormSchema, type ContactForm } from '@shared/schema';
import { openContactEmail } from '@/lib/contact';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------ Lab (AI × performance) */
const LOG = [
  { t: 'scan', m: 'Reviewing 14 ad sets across Meta + Google…' },
  { t: 'alert', m: 'CPA +38% on Prospecting_Broad_07 (3-day trend)' },
  { t: 'act', m: 'Budget shifted to Retargeting_VC_30d · +₹12k/day' },
  { t: 'idea', m: '24 hook variants drafted from 1,200 customer reviews' },
  { t: 'test', m: 'Launching 6 creatives · split by angle: price / proof / problem' },
  { t: 'track', m: 'CAPI match quality 6.1 → 8.4 after server events' },
  { t: 'human', m: 'Anushka approved: scale winner #3, kill #1 and #5' },
  { t: 'report', m: 'Weekly: spend ↔ revenue, reconciled to Shopify orders' },
];

export function Lab() {
  const [n, setN] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let started = false;
    let id: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true;
        id = setInterval(() => setN((v) => (v >= LOG.length ? 1 : v + 1)), 1300);
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  return (
    <section data-theme="ink" className="py-14 md:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="label text-fg-mute mb-8">(05) AI × Performance</p>
          <h2 className="display-l font-display">
            Human judgement.
            <br />
            <span className="serif-i text-blue-soft">Machine speed.</span>
          </h2>
          <p className="mt-8 text-lg text-fg-mute max-w-md">
            Automation does the watching, the drafting and the reconciling, so our people spend their time on the calls
            that need judgement about your business.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 label text-fg-mute">
            {['Review & audience mining', 'Hook & copy variants', 'Anomaly alerts', 'Revenue reconciliation'].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue" /> {x}
              </li>
            ))}
          </ul>
        </div>

        <div ref={ref} className="lg:col-span-7 rounded-[24px] border border-fg bg-black overflow-hidden">
          <div className="flex items-center justify-between border-b border-fg px-5 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-blue" />
            </div>
            <span className="label text-paper/50">devavi · growth-ops</span>
            <span className="label text-paper/50">live*</span>
          </div>
          <div className="p-5 md:p-7 min-h-[220px] md:min-h-[340px] mono text-[13px] md:text-sm leading-relaxed">
            {LOG.slice(0, n).map((l, i) => (
              <div key={i} className={cn('flex gap-3 py-1.5', i === n - 1 && 'animate-[logIn_.5s_ease-out]')}>
                <span className="w-14 shrink-0 text-paper/35">{String(9 + i).padStart(2, '0')}:{String((i * 7) % 60).padStart(2, '0')}</span>
                <span
                  className={cn(
                    'w-16 shrink-0 uppercase',
                    l.t === 'alert' ? 'text-[#ff7a59]' : l.t === 'human' ? 'text-blue-soft' : 'text-paper/50',
                  )}
                >
                  {l.t}
                </span>
                <span className="text-paper/90">{l.m}</span>
              </div>
            ))}
            <span className="inline-block h-4 w-2 translate-y-0.5 bg-blue animate-pulse" />
          </div>
          <p className="border-t border-fg px-5 py-3 label text-paper/40">*Illustrative workflow, not live client data</p>
        </div>
      </div>
      <style>{`@keyframes logIn{from{opacity:0;transform:translateY(8px)}}`}</style>
    </section>
  );
}

/* ------------------------------------------------------------ Voices (card deck)
   Testimonials as a fanned deck of brand-coloured cards, like the case covers.
   The top card flicks off (drag, arrows, keys or autoplay) and returns to the back. */
const VOICE_MS = 6500;
const DECK = [
  { bg: '#0B0B10', fg: '#ECECE7', accent: '#B9AEFF', inv: 1 },
  { bg: '#4A2BFF', fg: '#F4F3EE', accent: '#0B0B10', inv: 1 },
  { bg: '#B9AEFF', fg: '#0B0B10', accent: '#4A2BFF', inv: 0 },
  { bg: '#FFFFFF', fg: '#0B0B10', accent: '#4A2BFF', inv: 0 },
  { bg: '#2A14C9', fg: '#F4F3EE', accent: '#B9AEFF', inv: 1 },
  { bg: '#16161E', fg: '#ECECE7', accent: '#4A2BFF', inv: 1 },
];

export function Voices() {
  const n = testimonials.length;
  const [top, setTop] = useState(0); // index of the testimonial on top
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const busy = useRef(false);
  const deck = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; id: number } | null>(null);

  const go = (dir: 1 | -1, to?: number) => {
    if (busy.current) return;
    const next = to ?? (top + dir + n) % n;
    if (next === top) return;
    const card = deck.current?.querySelector<HTMLElement>(`[data-v="${top}"]`);
    if (!card || reduced() || dir === -1) {
      setDrag(0);
      setTop(next);
      return;
    }
    busy.current = true;
    gsap.to(card, {
      x: (drag < 0 ? -1 : 1) * (card.offsetWidth * 1.15),
      rotate: drag < 0 ? -14 : 14,
      duration: 0.5,
      ease: 'power3.in',
      onComplete: () => {
        gsap.set(card, { clearProps: 'x,rotate' });
        setDrag(0);
        setTop(next);
        busy.current = false;
      },
    });
  };

  useEffect(() => {
    if (paused || reduced()) return;
    const id = setTimeout(() => go(1), VOICE_MS);
    return () => clearTimeout(id);
  });

  const onDown = (e: RPointerEvent) => {
    start.current = { x: e.clientX, id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setPaused(true);
  };
  const onMove = (e: RPointerEvent) => {
    if (start.current) setDrag(e.clientX - start.current.x);
  };
  const onUp = () => {
    if (!start.current) return;
    start.current = null;
    if (Math.abs(drag) > 90) go(1);
    else setDrag(0);
  };

  const t = testimonials[top];

  return (
    <section id="voices" data-theme="paper" className="relative py-14 md:py-28 overflow-hidden">
      <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* left: heading, counter, client strip */}
        <div className="lg:col-span-5">
          <p className="label text-fg-mute mb-8">(06) Voices</p>
          <Reveal as="h2" className="display-l font-display">
            Trust is earned. Not marketed.
          </Reveal>

          <div className="mt-8 md:mt-14 flex items-end gap-4 md:gap-6">
            <p className="font-display font-bold leading-[0.8] tracking-[-0.06em] text-[4.5rem] md:text-[7.5rem] tabular-nums" aria-hidden>
              {String(top + 1).padStart(2, '0')}
            </p>
            <div className="pb-1 md:pb-2 flex-1 min-w-0">
              <p className="label text-fg-mute whitespace-nowrap">of {String(n).padStart(2, '0')} <span className="hidden sm:inline">founders &amp; marketers</span><span className="sm:hidden">voices</span></p>
              <div className="mt-3 h-[2px] w-full overflow-hidden" style={{ background: 'color-mix(in srgb, var(--fg) 14%, transparent)' }}>
                <span
                  key={`${top}-${paused}`}
                  className="block h-full origin-left bg-blue"
                  style={{ animation: paused || reduced() ? 'none' : `vprog ${VOICE_MS}ms linear forwards`, transform: paused ? 'scaleX(0)' : undefined }}
                />
              </div>
            </div>
            <div className="flex gap-2 pb-1">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => go(d)}
                  aria-label={d < 0 ? 'Previous testimonial' : 'Next testimonial'}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-fg transition-colors duration-300 hover:bg-blue hover:border-blue hover:text-white"
                >
                  <Arrow className={d < 0 ? '-rotate-[135deg]' : 'rotate-45'} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 hidden sm:grid grid-cols-3 border-t border-l border-fg" role="tablist" aria-label="Choose a client">
            {testimonials.map((v, k) => (
              <button
                key={v.author}
                role="tab"
                aria-selected={k === top}
                aria-label={`${v.company}: ${v.author}`}
                onClick={() => go(1, k)}
                className={cn(
                  'relative flex h-16 md:h-20 items-center justify-center border-r border-b border-fg transition-colors duration-500',
                  k === top ? 'bg-blue' : 'hover:bg-[color:color-mix(in_srgb,var(--fg)_5%,transparent)]',
                )}
              >
                {v.logo ? (
                  <img
                    src={v.logo}
                    alt=""
                    draggable={false}
                    className={cn('h-7 md:h-8 w-auto max-w-[70%] object-contain transition-opacity duration-500', k === top ? 'opacity-100' : 'logo-theme opacity-60')}
                    style={k === top ? { filter: 'brightness(0) invert(1)' } : undefined}
                  />
                ) : (
                  <span className={cn('text-sm font-medium', k === top ? 'text-white' : 'opacity-60')}>{v.company}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* right: the deck */}
        <div className="lg:col-span-7">
          <div
            ref={deck}
            className="relative mx-auto h-[460px] sm:h-[470px] md:h-[520px] w-full max-w-[640px] select-none"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => !start.current && setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1);
              if (e.key === 'ArrowLeft') go(-1);
            }}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            {testimonials.map((v, k) => {
              const d = (k - top + n) % n; // depth: 0 = top
              const c = DECK[k % DECK.length];
              const isTop = d === 0;
              const visible = d < 4;
              const tilt = isTop ? drag / 18 : (d % 2 ? 1 : -1) * (2 + d * 1.6);
              return (
                <figure
                  key={v.author}
                  data-v={k}
                  aria-hidden={!isTop}
                  onPointerDown={isTop ? onDown : undefined}
                  onPointerMove={isTop ? onMove : undefined}
                  onPointerUp={isTop ? onUp : undefined}
                  onPointerCancel={isTop ? onUp : undefined}
                  data-cursor={isTop ? 'Drag' : undefined}
                  className={cn(
                    'absolute inset-0 rounded-[28px] p-7 sm:p-9 md:p-11 flex flex-col justify-between shadow-[0_30px_60px_-30px_rgba(11,11,16,.45)]',
                    isTop ? 'cursor-grab active:cursor-grabbing touch-pan-y' : 'pointer-events-none',
                    !start.current && 'transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]',
                  )}
                  style={{
                    background: c.bg,
                    color: c.fg,
                    zIndex: n - d,
                    opacity: visible ? 1 : 0,
                    transform: `translate(${isTop ? drag : d * 18}px, ${d * -14}px) rotate(${tilt}deg) scale(${1 - d * 0.045})`,
                    border: c.bg === '#FFFFFF' ? '1px solid rgba(11,11,16,.08)' : undefined,
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display font-bold text-[5.5rem] leading-[0.7]" style={{ color: c.accent }} aria-hidden>
                      “
                    </span>
                    <span className="label opacity-60">{String(k + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                  </div>
                  <blockquote className="serif-i text-[1.45rem] sm:text-[1.7rem] md:text-[1.95rem] leading-[1.12] tracking-[-0.01em]">
                    {v.quote}
                  </blockquote>
                  <figcaption className="flex items-center justify-between gap-4 border-t pt-5" style={{ borderColor: `color-mix(in srgb, ${c.fg} 18%, transparent)` }}>
                    <div>
                      <p className="font-semibold text-lg">{v.author}</p>
                      <p className="label opacity-60 mt-1">
                        {v.role}, {v.company}
                      </p>
                    </div>
                    {v.logo && (
                      <img src={v.logo} alt="" draggable={false} className="h-8 w-auto max-w-[110px] object-contain" style={{ filter: `brightness(0) invert(${c.inv})`, opacity: 0.85 }} />
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {t.quote} {t.author}, {t.role}, {t.company}
          </p>
          <p className="mt-8 text-center label text-fg-mute hidden md:block">Drag the card or use ← → to flip through</p>
        </div>
      </div>
      <style>{`@keyframes vprog{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}

/* ------------------------------------------------------------ Calculator */
const fmt = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)}Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)}L` : `₹${Math.round(n / 1000)}k`;

function Range({ id, label, value, min, max, step, onChange, out }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; out: string }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between mb-4">
        <label htmlFor={id} className="label text-fg-mute">
          {label}
        </label>
        <span className="font-display text-3xl md:text-4xl font-semibold tabular-nums">{out}</span>
      </div>
      <div className="relative h-6 flex items-center">
        <div className="absolute inset-x-0 h-[2px]" style={{ background: 'color-mix(in srgb, var(--fg) 20%, transparent)' }} />
        <div className="absolute left-0 h-[2px] bg-blue" style={{ width: `${pct}%` }} />
        <input id={id} type="range" className="range relative w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      </div>
    </div>
  );
}

export function Calculator() {
  const [spend, setSpend] = useState(300000);
  const [roas, setRoas] = useState(2.5);
  const [lift, setLift] = useState(30);
  const r = useMemo(() => {
    const now = spend * roas;
    const next = now * (1 + lift / 100);
    return { now, next, delta: next - now, nr: roas * (1 + lift / 100) };
  }, [spend, roas, lift]);
  const max = r.next;

  return (
    <section id="audit" data-theme="ink" className="py-14 md:py-28">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 mb-8 md:mb-16 items-end">
          <p className="label text-fg-mute md:col-span-3">(07) Growth calculator</p>
          <Reveal as="h2" className="md:col-span-9 display-l font-display">
            What is better efficiency worth to you?
          </Reveal>
        </div>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-7 md:space-y-10">
            <Range id="calc-spend" label="Monthly ad spend" value={spend} min={50000} max={5000000} step={50000} onChange={setSpend} out={fmt(spend)} />
            <Range id="calc-roas" label="Current ROAS" value={roas} min={0.5} max={8} step={0.1} onChange={setRoas} out={`${roas.toFixed(1)}x`} />
            <Range id="calc-lift" label="Efficiency gain" value={lift} min={5} max={100} step={5} onChange={setLift} out={`+${lift}%`} />
            <p className="text-sm text-fg-mute">Illustrative maths only. Your audit gives you real numbers.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 rounded-[24px] border border-fg p-6 md:p-10 flex flex-col">
            <div className="hidden sm:grid grid-cols-2 gap-6 items-end h-56">
              {[
                { k: 'Revenue today', v: r.now, c: 'color-mix(in srgb, var(--fg) 22%, transparent)' },
                { k: 'With Devavi-grade efficiency', v: r.next, c: '#4A2BFF' },
              ].map((b) => (
                <div key={b.k} className="flex h-full flex-col justify-end">
                  <p className="font-display text-2xl md:text-3xl font-semibold tabular-nums mb-3">{fmt(b.v)}</p>
                  <div className="rounded-t-xl transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ height: `${(b.v / max) * 70}%`, background: b.c }} />
                  <p className="mt-3 label text-fg-mute">{b.k}</p>
                </div>
              ))}
            </div>
            <div className="sm:mt-10 sm:border-t border-fg sm:pt-8 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="label text-fg-mute">Extra revenue / month, same budget</p>
                <p className="font-display font-bold text-6xl md:text-7xl tracking-[-0.05em] text-blue-soft tabular-nums">+{fmt(r.delta)}</p>
                <p className="mt-1 mono text-sm text-fg-mute">ROAS {roas.toFixed(1)}x → {r.nr.toFixed(1)}x</p>
              </div>
              <PillButton onClick={() => scrollToId('contact')} cursor="Audit">
                Get my free audit <Arrow />
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ FAQ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [all, setAll] = useState(false);
  return (
    <section id="faq" data-theme="paper" className="py-14 md:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="label text-fg-mute mb-6 md:mb-8">(08) FAQ</p>
          <h2 className="display-l font-display">
            Good questions. <span className="serif-i">Straight answers.</span>
          </h2>
        </div>
        <div className="lg:col-span-8 border-t border-fg">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={cn('border-b border-fg', i >= 5 && !all && 'hidden md:block')}>
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group flex w-full items-center gap-4 md:gap-6 py-5 md:py-7 text-left">
                  <span className="mono text-sm text-fg-mute w-6 md:w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-lg leading-snug md:text-2xl font-medium tracking-tight">{f.q}</span>
                  <span className={cn('relative h-10 w-10 shrink-0 rounded-full border border-fg transition-all duration-500', on && 'bg-blue border-blue text-white rotate-180')}>
                    <span className="absolute left-1/2 top-1/2 h-[1.5px] w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                    <span className={cn('absolute left-1/2 top-1/2 h-3.5 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-500', on && 'scale-y-0')} />
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="pb-6 md:pb-8 pl-10 pr-2 md:pl-14 md:pr-16 text-base md:text-lg text-fg-mute leading-relaxed max-w-3xl">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {!all && faqs.length > 5 && (
            <button onClick={() => setAll(true)} className="md:hidden mt-6 label u-link">
              Show all {faqs.length} questions +
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Contact */
const SERVICE_OPTIONS = [
  { value: 'Performance Marketing — Meta', label: 'Meta Ads' },
  { value: 'Performance Marketing — Google', label: 'Google Ads' },
  { value: 'Performance Marketing — Google & Meta', label: 'Both' },
] as const;

export function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', phone: '', company: '', message: '' },
  });
  const svc = watch('service');
  const onSubmit = (data: ContactForm) => {
    openContactEmail(data);
    setSent(true);
  };

  const field = 'peer w-full bg-transparent border-b border-white/30 py-3 text-lg text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors';
  const err = 'mt-2 text-sm text-[#ffd2c4]';

  return (
    <section id="contact" data-theme="blue" className="py-14 md:py-24">
      <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-10">
        {/* left: pitch + direct routes */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center gap-2 label opacity-80">
            <span className="h-2 w-2 rounded-full bg-[#7CFFB2] animate-pulse" /> Taking on new partners · {LOCATION}
          </div>
          <h2 className="mt-6 font-display font-bold tracking-[-0.055em] leading-[0.86] text-[clamp(3.2rem,8vw,7.5rem)]">
            <Reveal as="span" className="block">Let’s grow</Reveal>
            <span className="block serif-i font-normal tracking-[-0.03em]">together.</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg opacity-80">
            Tell us where your ads are today. We’ll come back with a free audit and a clear next step.
          </p>

          <div className="mt-8 lg:mt-auto lg:pt-10 space-y-6">
            <PillButton href={BOOK_CALL_URL} external variant="light" cursor="Book">
              Book a 30-min strategy call <Arrow />
            </PillButton>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/20 pt-6">
              <div className="space-y-1">
                <dt className="label opacity-70">Email</dt>
                <dd className="text-base sm:text-lg select-all">{EMAIL}</dd>
              </div>
              <div className="space-y-1">
                <dt className="label opacity-70">Social</dt>
                <dd className="flex flex-wrap gap-x-4 gap-y-1 text-base sm:text-lg">
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="u-link">LinkedIn ↗</a>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u-link">Instagram ↗</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* right: audit form */}
        <div className="lg:col-span-7 rounded-[28px] bg-white/[0.07] ring-1 ring-white/15 p-6 sm:p-8 md:p-10">
          {sent ? (
            <div className="flex h-full flex-col justify-center py-10">
              <p className="display-m font-display">Email draft opened.</p>
              <p className="mt-4 text-lg opacity-80">
                Send the draft in your email app to complete your request. If it didn’t open, email{' '}
                <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div>
                <p className="font-display text-2xl md:text-3xl font-semibold tracking-tight">Free audit request</p>
              </div>
              <div className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-2">
                <div>
                  <input id="c-name" {...register('name')} placeholder="Your name" className={field} aria-label="Your name" />
                  {errors.name && <p className={err}>{errors.name.message}</p>}
                </div>
                <div>
                  <input id="c-company" {...register('company')} placeholder="Brand / company" className={field} aria-label="Company" />
                  {errors.company && <p className={err}>{errors.company.message}</p>}
                </div>
                <div>
                  <input id="c-email" type="email" {...register('email')} placeholder="Email" className={field} aria-label="Email" />
                  {errors.email && <p className={err}>{errors.email.message}</p>}
                </div>
                <div>
                  <input id="c-phone" type="tel" {...register('phone')} placeholder="Phone" className={field} aria-label="Phone" />
                  {errors.phone && <p className={err}>{errors.phone.message}</p>}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="label opacity-70 mr-1">Interested in</p>
                {SERVICE_OPTIONS.map((o) => (
                  <button
                    type="button"
                    key={o.value}
                    onClick={() => setValue('service', o.value, { shouldValidate: true })}
                    className={cn(
                      'rounded-full border px-5 py-2.5 text-sm transition-all duration-300',
                      svc === o.value ? 'bg-white text-blue border-white' : 'border-white/40 hover:border-white',
                    )}
                  >
                    {o.label}
                  </button>
                ))}
                {errors.service && <p className={cn(err, 'w-full')}>{errors.service.message}</p>}
              </div>
              <div>
                <textarea id="c-msg" {...register('message')} rows={2} placeholder="Where are you with paid ads today, and where do you want to be?" className={cn(field, 'resize-none')} aria-label="Message" />
                {errors.message && <p className={err}>{errors.message.message}</p>}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-sm opacity-70 max-w-xs">Opens a ready-to-send email in your mail app.</p>
                <PillButton variant="light" cursor="Email">
                  Open email draft <Arrow />
                </PillButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Footer */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useIso(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from('.f-letter', {
        yPercent: 100,
        stagger: 0.05,
        ease: 'expo.out',
        duration: 1.3,
        scrollTrigger: { trigger: '.f-word', start: 'top 95%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} data-theme="ink" className="relative pt-10 md:pt-14 overflow-hidden">
      <div className="f-word flex justify-center overflow-hidden px-2 select-none" aria-hidden>
        {'devavi'.split('').map((c, i) => (
          <span key={i} className="f-letter inline-block font-display font-bold leading-[0.78] tracking-[-0.06em] text-[30vw]">
            {c}
          </span>
        ))}
        <span className="f-letter inline-block font-display font-bold leading-[0.78] text-[30vw] text-blue">.</span>
      </div>

      {/* phones: each group is a single wrapping row; desktop: columns */}
      <div className="wrap mt-6 md:mt-10 grid gap-6 md:gap-10 border-t border-fg pt-6 md:pt-12 pb-6 md:pb-10 md:grid-cols-12">
        <nav className="md:col-span-3 flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-3" aria-label="Footer">
          <p className="label text-fg-mute w-full md:mb-4">Index</p>
          {[
            ['Services', 'services'],
            ['Work', 'work'],
            ['FAQ', 'faq'],
          ].map(([l, id]) => (
            <a key={id} href={`/#${id}`} className="block u-link w-fit">
              {l}
            </a>
          ))}
        </nav>
        <div className="md:col-span-3 flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-3">
          <p className="label text-fg-mute w-full md:mb-4">Cases</p>
          {caseStudies.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="block u-link w-fit">
              {c.brand}
            </Link>
          ))}
        </div>
        <div className="md:col-span-4 md:col-start-9 flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-3">
          <p className="label text-fg-mute w-full md:mb-4">Studio</p>
          <p>{LOCATION}</p>
          <p className="select-all">{EMAIL}</p>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-fg py-5 md:py-6 label text-fg-mute">
        <span>© {new Date().getFullYear()} Devavi Media</span>
        <Link href="/legal/privacy" className="u-link">Privacy</Link>
        <button onClick={() => { const l = (window as any).__lenis; l ? l.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0 }); }} className="u-link">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
