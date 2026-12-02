import { useEffect, useMemo, useRef, useState, type KeyboardEvent as RKeyboardEvent } from 'react';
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
    <section data-theme="ink" className="py-20 md:py-28">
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
          <div className="p-5 md:p-7 min-h-[340px] mono text-[13px] md:text-sm leading-relaxed">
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

/* ------------------------------------------------------------ Voices (spotlight)
   One quote at a time, set large. The client list doubles as the tabs; a thin line
   under the active client shows time to the next quote. Hover or focus pauses it. */
const VOICE_MS = 7000;

export function Voices() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const quote = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const t = testimonials[i];

  useEffect(() => {
    if (paused || reduced()) return;
    const id = setTimeout(() => setI((v) => (v + 1) % testimonials.length), VOICE_MS);
    return () => clearTimeout(id);
  }, [i, paused]);

  useIso(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced() || !quote.current) return;
    gsap.fromTo(
      quote.current.querySelectorAll('.v-in'),
      { yPercent: 40, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06, overwrite: true },
    );
  }, [i]);

  const onKey = (e: RKeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const n = (i + d + testimonials.length) % testimonials.length;
    setI(n);
    document.getElementById(`voice-tab-${n}`)?.focus();
  };

  return (
    <section id="voices" data-theme="paper" className="py-20 md:py-28">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <p className="label text-fg-mute md:col-span-3">(06) Voices</p>
          <Reveal as="h2" className="md:col-span-9 display-xl font-display">
            Trust is earned. Not marketed.
          </Reveal>
        </div>

        <div
          className="grid lg:grid-cols-12 gap-10 lg:gap-8 border-t border-fg pt-10 md:pt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* client list = tabs */}
          <div
            role="tablist"
            aria-label="Client testimonials"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="lg:col-span-4 flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {testimonials.map((v, k) => {
              const on = k === i;
              return (
                <button
                  key={v.author}
                  id={`voice-tab-${k}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls="voice-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setI(k)}
                  className={cn(
                    'group relative shrink-0 text-left transition-colors duration-500',
                    'rounded-full border px-5 py-2.5 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-5',
                    on ? 'border-fg' : 'border-transparent lg:border-fg',
                  )}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="hidden lg:inline mono text-xs text-fg-mute w-6">{String(k + 1).padStart(2, '0')}</span>
                    <span className={cn('text-base lg:text-2xl font-medium tracking-tight transition-opacity duration-500', on ? 'opacity-100' : 'opacity-40 group-hover:opacity-80')}>
                      {v.company}
                    </span>
                  </span>
                  {/* progress to the next quote */}
                  <span className="absolute left-0 right-0 -bottom-px hidden lg:block h-[2px] overflow-hidden">
                    {on && (
                      <span
                        key={`${k}-${paused}`}
                        className="block h-full bg-blue origin-left"
                        style={{ animation: paused || reduced() ? 'none' : `vprog ${VOICE_MS}ms linear forwards`, transform: paused ? 'scaleX(0)' : undefined }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* spotlight */}
          <div
            id="voice-panel"
            role="tabpanel"
            aria-labelledby={`voice-tab-${i}`}
            aria-live="polite"
            ref={quote}
            className="lg:col-span-8 lg:pl-8 flex flex-col"
          >
            <div className="overflow-hidden">
              <span className="v-in block font-display text-7xl md:text-8xl leading-[0.6] text-blue select-none" aria-hidden>
                “
              </span>
            </div>
            <div className="overflow-hidden mt-2">
              <blockquote className="v-in serif-i text-[1.7rem] sm:text-[2.1rem] lg:text-[2.6rem] leading-[1.1] tracking-[-0.01em] max-w-[26ch] lg:max-w-[32ch] min-h-[7.7em] sm:min-h-[6.6em] lg:min-h-[5.5em]">
                {t.quote}
              </blockquote>
            </div>
            <div className="overflow-hidden mt-8">
              <figcaption className="v-in flex items-center justify-between gap-6 border-t border-fg pt-6">
                <div className="flex items-center gap-4">
                  {t.logo ? (
                    <img src={t.logo} alt="" className="logo-theme h-9 w-auto max-w-[110px] object-contain" style={{ opacity: 0.85 }} draggable={false} />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue text-white text-sm font-semibold">
                      {t.company.charAt(0)}
                    </span>
                  )}
                  <div>
                    <p className="font-semibold">{t.author}</p>
                    <p className="label text-fg-mute mt-1">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {[-1, 1].map((d) => (
                    <button
                      key={d}
                      onClick={() => setI((v) => (v + d + testimonials.length) % testimonials.length)}
                      aria-label={d < 0 ? 'Previous testimonial' : 'Next testimonial'}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-fg transition-colors duration-300 hover:bg-blue hover:border-blue hover:text-white"
                    >
                      <Arrow className={d < 0 ? '-rotate-[135deg]' : 'rotate-45'} />
                    </button>
                  ))}
                </div>
              </figcaption>
            </div>
          </div>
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
    <section id="audit" data-theme="ink" className="py-20 md:py-28">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-16 items-end">
          <p className="label text-fg-mute md:col-span-3">(07) Growth calculator</p>
          <Reveal as="h2" className="md:col-span-9 display-l font-display">
            What is better efficiency worth to you?
          </Reveal>
        </div>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-10">
            <Range id="calc-spend" label="Monthly ad spend" value={spend} min={50000} max={5000000} step={50000} onChange={setSpend} out={fmt(spend)} />
            <Range id="calc-roas" label="Current ROAS" value={roas} min={0.5} max={8} step={0.1} onChange={setRoas} out={`${roas.toFixed(1)}x`} />
            <Range id="calc-lift" label="Efficiency gain" value={lift} min={5} max={100} step={5} onChange={setLift} out={`+${lift}%`} />
            <p className="text-sm text-fg-mute">Illustrative maths only. Your audit gives you real numbers.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 rounded-[24px] border border-fg p-8 md:p-10 flex flex-col">
            <div className="grid grid-cols-2 gap-6 items-end h-56">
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
            <div className="mt-10 border-t border-fg pt-8 flex flex-wrap items-end justify-between gap-6">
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
  return (
    <section id="faq" data-theme="paper" className="py-20 md:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="label text-fg-mute mb-8">(08) FAQ</p>
          <h2 className="display-l font-display">
            Good questions. <span className="serif-i">Straight answers.</span>
          </h2>
        </div>
        <div className="lg:col-span-8 border-t border-fg">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-fg">
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group flex w-full items-center gap-6 py-7 text-left">
                  <span className="mono text-sm text-fg-mute w-8">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-xl md:text-2xl font-medium tracking-tight">{f.q}</span>
                  <span className={cn('relative h-10 w-10 shrink-0 rounded-full border border-fg transition-all duration-500', on && 'bg-blue border-blue text-white rotate-180')}>
                    <span className="absolute left-1/2 top-1/2 h-[1.5px] w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                    <span className={cn('absolute left-1/2 top-1/2 h-3.5 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-500', on && 'scale-y-0')} />
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="pb-8 pl-14 pr-16 text-lg text-fg-mute leading-relaxed max-w-3xl">{f.a}</p>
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

  const field = 'peer w-full bg-transparent border-b border-white/30 py-4 text-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors';
  const err = 'mt-2 text-sm text-[#ffd2c4]';

  return (
    <section id="contact" data-theme="blue" className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 label opacity-80 mb-10">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#7CFFB2] animate-pulse" /> Taking on new partners
          </span>
          <span>{LOCATION}</span>
        </div>
        <h2 className="font-display font-bold tracking-[-0.06em] leading-[0.82] text-[19vw] lg:text-[15vw]">
          <Reveal as="span" className="block">Let’s grow</Reveal>
          <span className="block serif-i font-normal tracking-[-0.03em]">together.</span>
        </h2>

        <div className="mt-14 md:mt-16 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4 space-y-10">
            <div>
              <p className="label opacity-70 mb-3">Fastest route</p>
              <PillButton href={BOOK_CALL_URL} external variant="light" cursor="Book">
                Book a 30-min strategy call <Arrow />
              </PillButton>
            </div>
            <div className="space-y-2">
              <p className="label opacity-70">Email</p>
              <p className="text-2xl select-all">{EMAIL}</p>
            </div>
            <div className="space-y-2">
              <p className="label opacity-70">Social</p>
              <div className="flex gap-6 text-lg">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="u-link">LinkedIn ↗</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u-link">Instagram ↗</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {sent ? (
              <div className="rounded-[24px] bg-white/10 p-10 md:p-14">
                <p className="display-m font-display">Email draft opened.</p>
                <p className="mt-4 text-lg opacity-80">
                  Send the draft in your email app to complete your request. If it didn’t open, email{' '}
                  <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
                <p className="label opacity-70">Or tell us about your brand: free audit request</p>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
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
                <div>
                  <p className="label opacity-70 mb-4">I’m interested in</p>
                  <div className="flex flex-wrap gap-3">
                    {SERVICE_OPTIONS.map((o) => (
                      <button
                        type="button"
                        key={o.value}
                        onClick={() => setValue('service', o.value, { shouldValidate: true })}
                        className={cn(
                          'rounded-full border px-6 py-3 transition-all duration-300',
                          svc === o.value ? 'bg-white text-blue border-white' : 'border-white/40 hover:border-white',
                        )}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                  {errors.service && <p className={err}>{errors.service.message}</p>}
                </div>
                <div>
                  <textarea id="c-msg" {...register('message')} rows={3} placeholder="Where are you with paid ads today, and where do you want to be?" className={cn(field, 'resize-none')} aria-label="Message" />
                  {errors.message && <p className={err}>{errors.message.message}</p>}
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <PillButton variant="light" cursor="Email">
                    Open email draft <Arrow />
                  </PillButton>
                </div>
              </form>
            )}
          </div>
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
    <footer ref={ref} data-theme="ink" className="relative pt-16 md:pt-20 overflow-hidden">
      <div className="f-word flex justify-center overflow-hidden px-2 select-none" aria-hidden>
        {'devavi'.split('').map((c, i) => (
          <span key={i} className="f-letter inline-block font-display font-bold leading-[0.78] tracking-[-0.06em] text-[30vw]">
            {c}
          </span>
        ))}
        <span className="f-letter inline-block font-display font-bold leading-[0.78] text-[30vw] text-blue">.</span>
      </div>

      <div className="wrap mt-12 md:mt-16 grid gap-12 border-t border-fg pt-12 md:pt-16 pb-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display-m font-display max-w-sm">Performance marketing, minus the circus.</p>
        </div>
        <nav className="md:col-span-2 space-y-3" aria-label="Footer">
          <p className="label text-fg-mute mb-4">Index</p>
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
        <div className="md:col-span-2 space-y-3">
          <p className="label text-fg-mute mb-4">Cases</p>
          {caseStudies.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="block u-link w-fit">
              {c.brand}
            </Link>
          ))}
        </div>
        <div className="md:col-span-3 space-y-3">
          <p className="label text-fg-mute mb-4">Studio</p>
          <p>{LOCATION}</p>
          <p className="select-all">{EMAIL}</p>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-fg py-6 label text-fg-mute">
        <span>© {new Date().getFullYear()} Devavi Media</span>
        <Link href="/legal/privacy" className="u-link">Privacy</Link>
        <button onClick={() => { const l = (window as any).__lenis; l ? l.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0 }); }} className="u-link">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
