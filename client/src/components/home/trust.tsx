import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BrainCircuit, Quote, Cpu } from 'lucide-react';
import { SiLinkedin } from 'react-icons/si';
import Container from '@/components/ui/container';
import { aiCapabilities, founders, principles, team, testimonials } from '@/content/site';
import { CountUp, Reveal, SectionHeading, useSpotlight } from './primitives';
import { cn } from '@/lib/utils';

export function WhyDevavi() {
  const spot = useSpotlight<HTMLDivElement>();
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Why Devavi"
          title={
            <>
              Not another agency. <span className="text-muted-foreground">Your extended growth team.</span>
            </>
          }
        />

        <div className="grid gap-4 md:grid-cols-6">
          {/* Stat tiles */}
          <Reveal className="md:col-span-2">
            <div className="h-full rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/20 to-transparent p-7">
              <p className="text-6xl font-bold tracking-tight">
                <CountUp to={20} prefix="<" />
              </p>
              <p className="mt-2 text-muted-foreground">clients at a time. On purpose, so every account gets real attention.</p>
            </div>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}>
            <div className="h-full rounded-3xl border border-border bg-card/60 p-7">
              <p className="text-6xl font-bold tracking-tight">
                <CountUp to={100} suffix="%" />
              </p>
              <p className="mt-2 text-muted-foreground">of accounts are led by a co-founder. No hand-offs to juniors.</p>
            </div>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.1}>
            <div className="h-full rounded-3xl border border-border bg-card/60 p-7">
              <p className="text-6xl font-bold tracking-tight">
                <CountUp to={2} suffix=" wks" />
              </p>
              <p className="mt-2 text-muted-foreground">from yes to fully onboarded and running campaigns.</p>
            </div>
          </Reveal>

          {principles.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.05} className={cn(i < 2 ? 'md:col-span-3' : 'md:col-span-2')}>
              <div
                onMouseMove={spot}
                className="spotlight group h-full rounded-3xl border border-border bg-card/40 p-7 transition-colors hover:border-accent/40"
              >
                <span className="font-mono text-xs text-accent">{p.no}</span>
                <h3 className="mt-6 text-xl md:text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function AiSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card/50 p-8 md:p-14">
          <div className="absolute inset-0 bg-grid-pattern -z-10" />
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/25 blur-[120px] -z-10" />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow">
                <Cpu className="h-3.5 w-3.5 text-accent" /> AI × performance
              </span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-[1.05] tracking-tight">
                Human judgement. <span className="text-gradient">Machine speed.</span>
              </h2>
              <p className="mt-5 text-muted-foreground text-lg max-w-lg">
                We use AI and automation where it makes us faster and sharper, from research to reporting. The strategic calls stay
                with people who know your business.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                {aiCapabilities.map((a, i) => (
                  <Reveal key={a.title} delay={i * 0.06}>
                    <div className="rounded-2xl border border-border bg-background/60 p-5 h-full">
                      <p className="font-semibold mb-1">{a.title}</p>
                      <p className="text-sm text-muted-foreground">{a.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Orbit visual */}
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              <div className="absolute inset-0 rounded-full border border-border" />
              <div className="absolute inset-[15%] rounded-full border border-border/70" />
              <div className="absolute inset-[30%] rounded-full border border-accent/30" />
              <div className="absolute inset-0 animate-spin-slow">
                {['Meta', 'Google', 'GA4', 'CAPI', 'Creative', 'CRO'].map((t, i, arr) => {
                  const a = (i / arr.length) * Math.PI * 2;
                  return (
                    <span
                      key={t}
                      className="absolute"
                      style={{
                        left: `${50 + Math.cos(a) * 50}%`,
                        top: `${50 + Math.sin(a) * 50}%`,
                        transform: 'translate(-50%,-50%)',
                      }}
                    >
                      <span className="block animate-spin-slow-reverse rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold">
                        {t}
                      </span>
                    </span>
                  );
                })}
              </div>
              <div className="absolute inset-[36%] flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-[hsl(280,85%,50%)] shadow-[0_0_80px_hsl(265_90%_68%/0.6)]">
                <BrainCircuit className="h-12 w-12" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, go]);

  const t = testimonials[i];

  return (
    <section id="testimonials" className="section-padding scroll-mt-20">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Testimonials"
          title={
            <>
              Trust is earned. <span className="text-gradient">Not marketed.</span>
            </>
          }
        />

        <div
          className="grid lg:grid-cols-[1.5fr_1fr] gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-border bg-card/60 p-8 md:p-12">
            <Quote className="absolute right-6 bottom-6 h-28 w-28 text-accent/10 pointer-events-none" />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="flex h-full flex-col"
              >
                <p className="text-xl md:text-2xl lg:text-[1.7rem] font-medium leading-snug text-foreground">“{t.quote}”</p>
                <div className="mt-10 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-[hsl(280,85%,55%)] font-bold">
                    {t.author[0]}
                  </span>
                  <div>
                    <p className="font-bold">{t.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {t.role}, {t.company}
                    </p>
                  </div>
                  {t.logo && <img src={t.logo} alt={t.company} className="ml-auto h-8 w-auto max-w-[110px] object-contain opacity-80" />}
                </div>
              </motion.div>
            </AnimatePresence>
            {!paused && (
              <motion.div
                key={`bar-${i}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 7, ease: 'linear' }}
                className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-accent"
              />
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex-1 flex flex-col gap-2 max-h-[300px] lg:max-h-none overflow-auto no-scrollbar">
              {testimonials.map((tt, k) => (
                <button
                  key={tt.author}
                  onClick={() => setI(k)}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl border p-4 text-left transition-all',
                    k === i ? 'border-accent/50 bg-accent/10' : 'border-border hover:border-accent/30',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                      k === i ? 'bg-accent' : 'bg-secondary',
                    )}
                  >
                    {tt.author[0]}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{tt.author}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {tt.role}, {tt.company}
                    </p>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 flex-1 items-center justify-center rounded-full border border-border hover:border-accent/50 hover:bg-secondary">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 flex-1 items-center justify-center rounded-full bg-accent hover:bg-accent/90">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Team() {
  const spot = useSpotlight<HTMLDivElement>();
  return (
    <section id="about" className="section-padding scroll-mt-20">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="The people"
          title={
            <>
              Good strategy starts with <span className="text-gradient">good people.</span>
            </>
          }
          intro="A small, senior team from Gurugram that values ownership, curiosity and doing work that actually moves businesses forward."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.08}>
              <div
                onMouseMove={spot}
                className="spotlight group relative h-full overflow-hidden rounded-[2rem] border border-border bg-card/60 p-8 md:p-10 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-[hsl(280,85%,50%)] text-2xl font-bold transition-transform duration-500 group-hover:rotate-6">
                      {f.initials}
                    </span>
                  </div>
                  <a
                    href={f.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} on LinkedIn`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/50"
                  >
                    <SiLinkedin className="h-4 w-4" />
                  </a>
                </div>
                <h3 className="mt-8 text-3xl font-bold">{f.name}</h3>
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mt-1">{f.role}</p>
                <p className="mt-5 text-muted-foreground leading-relaxed">{f.bio}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {f.skills.map((s) => (
                    <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 rounded-[2rem] border border-border bg-card/30 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="eyebrow">People doing the work</p>
              <p className="mt-2 text-lg font-semibold">The team behind every campaign</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 flex-1 md:max-w-3xl">
              {team.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-accent">
                    {m.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight">{m.name}</p>
                    <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
