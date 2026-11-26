import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from 'wouter';
import { gsap, useIso, reduced, Reveal, Rise, Arrow, PillButton, IstClock, scrollToId } from './motion';
import {
  BOOK_CALL_URL,
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  caseStudies,
  faqs,
  founders,
  principles,
  team,
  testimonials,
} from '@/content/site';
import { contactFormSchema, type ContactForm } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------ Principles */
export function Principles() {
  return (
    <section data-theme="paper" className="py-28 md:py-40">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <p className="label text-fg-mute md:col-span-3">(06) Why Devavi</p>
          <Reveal as="h2" className="md:col-span-9 display-xl font-display">
            Not another agency. Your extended growth team.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[color:color-mix(in_srgb,var(--fg)_16%,transparent)] border border-fg mb-20">
          {[
            { v: '<20', k: 'clients at a time, on purpose' },
            { v: '2 wks', k: 'from yes to fully onboarded' },
            { v: '1:1', k: 'every account led by a co-founder' },
          ].map((s) => (
            <div key={s.k} className="bg-page p-8 md:p-10">
              <p className="font-display font-bold tracking-[-0.05em] leading-none text-7xl md:text-8xl">{s.v}</p>
              <p className="mt-4 label text-fg-mute">{s.k}</p>
            </div>
          ))}
        </div>

        <ul className="border-t border-fg">
          {principles.map((p) => (
            <li key={p.no} className="group relative overflow-hidden border-b border-fg">
              <span className="absolute inset-0 translate-y-full bg-blue transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0" />
              <div className="relative grid grid-cols-12 gap-4 items-baseline py-8 md:py-10 transition-colors duration-500 group-hover:text-white">
                <span className="col-span-2 md:col-span-1 mono text-sm opacity-60">{p.no}</span>
                <h3 className="col-span-10 md:col-span-6 display-m font-display transition-transform duration-700 group-hover:translate-x-3">{p.title}</h3>
                <p className="col-span-12 md:col-span-5 text-lg opacity-70 group-hover:opacity-100">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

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
    <section data-theme="ink" className="py-28 md:py-40">
      <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="label text-fg-mute mb-8">(07) AI × Performance</p>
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

/* ------------------------------------------------------------ Voices (drag scroller) */
export function Voices() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    let down = false;
    let sx = 0;
    let sl = 0;
    const d = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      sx = e.clientX;
      sl = el.scrollLeft;
      el.classList.add('cursor-grabbing');
    };
    const m = (e: PointerEvent) => {
      if (!down) return;
      el.scrollLeft = sl - (e.clientX - sx);
    };
    const u = () => {
      down = false;
      el.classList.remove('cursor-grabbing');
    };
    el.addEventListener('pointerdown', d);
    window.addEventListener('pointermove', m);
    window.addEventListener('pointerup', u);
    return () => {
      el.removeEventListener('pointerdown', d);
      window.removeEventListener('pointermove', m);
      window.removeEventListener('pointerup', u);
    };
  }, []);

  return (
    <section id="voices" data-theme="paper" className="py-28 md:py-40 overflow-hidden">
      <div className="wrap grid md:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
        <p className="label text-fg-mute md:col-span-3">(08) Voices</p>
        <Reveal as="h2" className="md:col-span-9 display-xl font-display">
          Trust is earned. Not marketed.
        </Reveal>
      </div>
      <div
        ref={track}
        data-cursor="Drag"
        data-lenis-prevent-wheel
        className="no-scrollbar flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-4 select-none snap-x snap-mandatory md:snap-none"
      >
        {testimonials.map((t, i) => (
          <figure
            key={t.author}
            className={cn(
              'snap-start shrink-0 w-[86vw] sm:w-[60vw] lg:w-[38vw] rounded-[24px] p-8 md:p-10 flex flex-col justify-between min-h-[460px]',
              i % 3 === 0 ? 'bg-ink text-paper' : i % 3 === 1 ? 'bg-blue text-white' : 'bg-white/60 text-ink border border-ink/10',
            )}
          >
            <span className="font-display text-7xl leading-none opacity-40">“</span>
            <blockquote className="serif-i text-[1.7rem] md:text-[2.1rem] leading-[1.12]">{t.quote}</blockquote>
            <figcaption className="mt-10 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold">{t.author}</p>
                <p className="label opacity-60 mt-1">
                  {t.role}, {t.company}
                </p>
              </div>
              {t.logo && (
                <img
                  src={t.logo}
                  alt=""
                  className="h-8 w-auto max-w-[110px] object-contain"
                  style={{ filter: i % 3 === 2 ? 'brightness(0)' : 'brightness(0) invert(1)', opacity: 0.85 }}
                  draggable={false}
                />
              )}
            </figcaption>
          </figure>
        ))}
        <div className="shrink-0 w-4" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ People */
export function People() {
  return (
    <section id="about" data-theme="paper" className="pb-28 md:pb-40">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-14 md:mb-20 items-end border-t border-fg pt-16">
          <p className="label text-fg-mute md:col-span-3">(09) People</p>
          <Reveal as="h2" className="md:col-span-9 display-l font-display">
            Good strategy starts with good people.
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {founders.map((f, i) => (
            <Rise key={f.name} delay={i * 0.1}>
              <article className="group relative overflow-hidden rounded-[24px] bg-ink text-paper min-h-[560px] flex flex-col">
                <div className="relative h-72 overflow-hidden">
                  <span
                    className="absolute -bottom-10 -left-2 font-display font-bold leading-none tracking-[-0.08em] text-[15rem] text-blue transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-6 group-hover:translate-x-4"
                  >
                    {f.initials}
                  </span>
                  <span className="absolute right-6 top-6 label text-paper/50">Co-founder 0{i + 1}</span>
                </div>
                <div className="p-8 md:p-10 flex-1 flex flex-col">
                  <h3 className="display-m font-display">{f.name}</h3>
                  <p className="mt-4 text-paper/70 leading-relaxed">{f.bio}</p>
                  <div className="mt-auto pt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {f.skills.map((s) => (
                        <span key={s} className="rounded-full border border-paper/20 px-3 py-1 text-xs text-paper/70">
                          {s}
                        </span>
                      ))}
                    </div>
                    <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="u-link label">
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </article>
            </Rise>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m) => (
            <div key={m.name} className="rounded-[20px] border border-fg p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue text-white font-display font-bold">{m.initials}</span>
              <p className="mt-6 font-semibold leading-tight">{m.name}</p>
              <p className="mt-1 text-sm text-fg-mute">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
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
    <section id="audit" data-theme="ink" className="py-28 md:py-40">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-8 mb-16 items-end">
          <p className="label text-fg-mute md:col-span-3">(10) Growth calculator</p>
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
    <section id="faq" data-theme="paper" className="py-28 md:py-40">
      <div className="wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="label text-fg-mute mb-8">(11) FAQ</p>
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
  const m = useMutation({ mutationFn: (d: ContactForm) => apiRequest('POST', '/api/contact', d), onSuccess: () => setSent(true) });

  const field = 'peer w-full bg-transparent border-b border-white/30 py-4 text-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors';
  const err = 'mt-2 text-sm text-[#ffd2c4]';

  return (
    <section id="contact" data-theme="blue" className="py-28 md:py-40">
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

        <div className="mt-20 grid lg:grid-cols-12 gap-14">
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
                <p className="display-m font-display">Thank you. Message received.</p>
                <p className="mt-4 text-lg opacity-80">We’ll get back to you within one business day with next steps for your free audit.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit((d) => m.mutate(d))} className="space-y-8" noValidate>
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
                  <PillButton variant="light" cursor="Send">
                    {m.isPending ? 'Sending…' : 'Send request'} <Arrow />
                  </PillButton>
                  {m.isError && <p className="text-sm text-[#ffd2c4]">Couldn’t send just now. Please email {EMAIL}.</p>}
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
    <footer ref={ref} data-theme="ink" className="relative pt-24 overflow-hidden">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display-m font-display max-w-sm">Performance marketing, minus the circus.</p>
        </div>
        <nav className="md:col-span-2 space-y-3" aria-label="Footer">
          <p className="label text-fg-mute mb-4">Index</p>
          {[
            ['Services', 'services'],
            ['Work', 'work'],
            ['Process', 'process'],
            ['People', 'about'],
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
          <p className="mono text-sm text-fg-mute">
            <IstClock />
          </p>
          <p className="select-all">{EMAIL}</p>
          <div className="flex gap-5 pt-2">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="u-link">LinkedIn</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="u-link">Instagram</a>
          </div>
        </div>
      </div>

      <div className="f-word mt-20 flex justify-center overflow-hidden px-2 select-none" aria-hidden>
        {'devavi'.split('').map((c, i) => (
          <span key={i} className="f-letter inline-block font-display font-bold leading-[0.78] tracking-[-0.06em] text-[30vw]">
            {c}
          </span>
        ))}
        <span className="f-letter inline-block font-display font-bold leading-[0.78] text-[30vw] text-blue">.</span>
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
