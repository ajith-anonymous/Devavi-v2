import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Plus, Calculator, Gift, ArrowUpRight, MapPin, Mail } from 'lucide-react';
import { SiLinkedin } from 'react-icons/si';
import Container from '@/components/ui/container';
import { contactFormSchema, type ContactForm } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { BOOK_CALL_URL, EMAIL, LINKEDIN_URL, LOCATION, faqs } from '@/content/site';
import { MagneticButton, Reveal, SectionHeading } from './primitives';
import { cn } from '@/lib/utils';

const fmt = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)}Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)}L` : `₹${Math.round(n).toLocaleString('en-IN')}`;

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-bold tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 cursor-pointer appearance-none rounded-full bg-border accent-[hsl(265,90%,68%)]"
        style={{ background: `linear-gradient(90deg, hsl(265,90%,68%) ${pct}%, hsl(220,15%,14%) ${pct}%)` }}
      />
    </label>
  );
}

export function GrowthCalculator() {
  const [spend, setSpend] = useState(300000);
  const [roas, setRoas] = useState(2.5);
  const [lift, setLift] = useState(25);

  const r = useMemo(() => {
    const current = spend * roas;
    const target = spend * roas * (1 + lift / 100);
    return { current, target, delta: target - current, newRoas: roas * (1 + lift / 100) };
  }, [spend, roas, lift]);

  return (
    <section id="audit" className="section-padding scroll-mt-20">
      <Container>
        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-[2rem] border border-border bg-card/60 p-7 md:p-10">
              <span className="eyebrow">
                <Calculator className="h-3.5 w-3.5 text-accent" /> Growth calculator
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                What could better efficiency be worth to you?
              </h2>
              <p className="mt-3 text-muted-foreground">Drag the sliders. See the revenue you could be leaving on the table.</p>

              <div className="mt-8 space-y-7">
                <Slider label="Monthly ad spend" value={spend} min={50000} max={5000000} step={50000} onChange={setSpend} display={fmt(spend)} />
                <Slider label="Current ROAS" value={roas} min={0.5} max={8} step={0.1} onChange={setRoas} display={`${roas.toFixed(1)}x`} />
                <Slider label="Efficiency improvement" value={lift} min={5} max={100} step={5} onChange={setLift} display={`+${lift}%`} />
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border bg-background/60 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Revenue today</p>
                  <p className="mt-1 text-lg md:text-xl font-bold tabular-nums">{fmt(r.current)}</p>
                </div>
                <div className="rounded-2xl border border-accent/40 bg-accent/10 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-accent">Potential</p>
                  <p className="mt-1 text-lg md:text-xl font-bold tabular-nums">{fmt(r.target)}</p>
                </div>
                <div className="rounded-2xl border border-border bg-background/60 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">New ROAS</p>
                  <p className="mt-1 text-lg md:text-xl font-bold tabular-nums">{r.newRoas.toFixed(1)}x</p>
                </div>
              </div>
              <p className="mt-4 text-sm">
                That’s <span className="font-bold text-accent">{fmt(r.delta)}/month</span> in extra revenue, from the same budget.
              </p>
              <p className="mt-2 text-[11px] text-muted-foreground">Illustrative estimate only, not a guarantee of results.</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-accent/40 bg-gradient-to-br from-accent/25 via-accent/5 to-transparent p-7 md:p-10 flex flex-col">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-[100px] -z-10" />
              <span className="eyebrow text-foreground">
                <Gift className="h-3.5 w-3.5 text-accent" /> Free for qualified brands
              </span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight leading-[1.05]">
                Get a free performance marketing audit.
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                We’ll review your ad accounts, tracking, creatives and conversion flow, then hand you clear priorities. No fluff,
                no obligation.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Account structure & wasted spend review',
                  'Tracking, Pixel & CAPI health check',
                  'Creative fatigue & angle opportunities',
                  'Prioritised 90-day action plan',
                ].map((x) => (
                  <li key={x} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10 flex flex-col sm:flex-row gap-3">
                <MagneticButton href="#contact">Claim my free audit</MagneticButton>
                <MagneticButton href={BOOK_CALL_URL} external variant="ghost">
                  Book a 30-min call
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-padding scroll-mt-20">
      <Container>
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
          <div className="lg:sticky lg:top-32 h-fit">
            <SectionHeading
              index="08"
              eyebrow="FAQ"
              title={
                <>
                  Good questions. <span className="text-gradient">Straight answers.</span>
                </>
              }
              className="mb-8"
            />
            <Reveal>
              <p className="text-muted-foreground">
                Something else on your mind?{' '}
                <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">
                  {EMAIL}
                </a>
              </p>
            </Reveal>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-6 py-6 text-left"
                  >
                    <span className="font-mono text-xs text-accent w-6">{String(i + 1).padStart(2, '0')}</span>
                    <span className={cn('flex-1 text-lg md:text-xl font-semibold transition-colors', isOpen ? 'text-foreground' : 'text-foreground/80')}>
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                        isOpen ? 'rotate-45 border-accent bg-accent' : 'border-border',
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-12 pr-14 text-muted-foreground leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

const SERVICE_OPTIONS = [
  { value: 'Performance Marketing — Google', label: 'Google Ads' },
  { value: 'Performance Marketing — Meta', label: 'Meta Ads' },
  { value: 'Performance Marketing — Google & Meta', label: 'Google + Meta' },
] as const;

function ContactFormCard() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', phone: '', company: '', message: '' },
  });
  const selected = watch('service');
  const mutation = useMutation({
    mutationFn: (data: ContactForm) => apiRequest('POST', '/api/contact', data),
    onSuccess: () => setSubmitted(true),
  });

  const input =
    'w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20';
  const label = 'mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground';

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-[2rem] border border-border bg-card/80 p-10 text-center"
      >
        <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent/15">
          <CheckCircle className="h-8 w-8 text-accent" />
        </span>
        <p className="text-2xl font-bold">Thank you!</p>
        <p className="mt-2 text-muted-foreground">We’ll be in touch within one business day.</p>
      </motion.div>
    );
  }

  return (
    <form
      id="request-callback"
      onSubmit={handleSubmit((d) => mutation.mutate(d))}
      className="rounded-[2rem] border border-border bg-card/80 backdrop-blur p-6 md:p-8 space-y-5"
    >
      <div>
        <p className="text-xl font-bold">Request a callback</p>
        <p className="text-sm text-muted-foreground">Tell us where you are. We’ll tell you where you could be.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>Full name</label>
          <input {...register('name')} placeholder="Jane Doe" className={input} />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className={label}>Email</label>
          <input {...register('email')} type="email" placeholder="jane@brand.com" className={input} />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className={label}>Phone</label>
          <input {...register('phone')} type="tel" placeholder="+91 98765 43210" className={input} />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
        </div>
        <div>
          <label className={label}>Company</label>
          <input {...register('company')} placeholder="Your brand" className={input} />
          {errors.company && <p className="mt-1 text-xs text-red-400">{errors.company.message}</p>}
        </div>
      </div>
      <div>
        <label className={label}>I’m interested in</label>
        <div className="grid grid-cols-3 gap-2">
          {SERVICE_OPTIONS.map((o) => (
            <button
              type="button"
              key={o.value}
              onClick={() => setValue('service', o.value, { shouldValidate: true })}
              className={cn(
                'rounded-xl border px-2 py-3 text-sm font-medium transition-all',
                selected === o.value ? 'border-accent bg-accent/15 text-foreground ring-1 ring-accent/50' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
        {errors.service && <p className="mt-1 text-xs text-red-400">{errors.service.message}</p>}
      </div>
      <div>
        <label className={label}>About your business</label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder="Where are you with paid ads today, and what are you hoping to achieve?"
          className={cn(input, 'resize-none')}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        disabled={mutation.isPending}
        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-accent py-3.5 font-semibold text-accent-foreground transition hover:bg-accent/90 disabled:opacity-60"
      >
        <span className="absolute inset-0 btn-shimmer" />
        <span className="relative">{mutation.isPending ? 'Sending…' : 'Send & get my free audit'}</span>
        <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:rotate-45" />
      </button>
      {mutation.isError && (
        <p className="text-center text-xs text-red-400">Something went wrong. Please try again or email {EMAIL}</p>
      )}
    </form>
  );
}

export function ContactCta() {
  return (
    <section id="contact" className="relative section-padding scroll-mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[140px] -z-10" />
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Taking on new partners
            </span>
            <h2 className="mt-5 text-5xl md:text-7xl font-bold tracking-tight leading-[0.95]">
              Ready to make your <span className="text-gradient">next move?</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Stop guessing. Let’s build a growth strategy that compounds, starting with a 30-minute conversation.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <MagneticButton href={BOOK_CALL_URL} external>
                Book a 30-min strategy call
              </MagneticButton>
              <MagneticButton href={LINKEDIN_URL} external variant="ghost">
                Let’s talk on LinkedIn
              </MagneticButton>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-6 text-sm text-muted-foreground">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-foreground">
                <Mail className="h-4 w-4 text-accent" /> {EMAIL}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> {LOCATION}
              </span>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-foreground">
                <SiLinkedin className="h-4 w-4 text-accent" /> devavimedia
              </a>
            </div>
          </div>
          <Reveal>
            <ContactFormCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
