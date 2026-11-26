import { useRef, useState } from 'react';
import { Link } from 'wouter';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/container';
import { caseStudies, processSteps, type CaseStudy } from '@/content/site';
import { Reveal, SectionHeading, useSpotlight } from './primitives';
import { cn } from '@/lib/utils';

export function CaseArt({ c, big }: { c: CaseStudy; big?: boolean }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 100% 0%, hsl(${c.hue} 90% 60% / 0.45), transparent 55%), radial-gradient(90% 80% at 0% 100%, hsl(${c.hue + 15} 85% 55% / 0.25), transparent 60%), hsl(220 18% 9%)`,
      }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      <span
        className={cn(
          'absolute -bottom-6 -right-2 whitespace-nowrap font-display font-extrabold uppercase leading-none text-outline select-none opacity-50',
          big ? 'text-[9rem] md:text-[12rem]' : 'text-[6rem]',
        )}
      >
        {c.brand}
      </span>
    </div>
  );
}

function CaseCard({ c, i }: { c: CaseStudy; i: number }) {
  const spot = useSpotlight<HTMLAnchorElement>();
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <Link
        href={`/work/${c.slug}`}
        onMouseMove={spot}
        className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/40"
      >
        <div className="relative h-52 overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <CaseArt c={c} />
          </div>
          {c.logo && (
            <img src={c.logo} alt={c.brand} className="absolute left-5 top-5 h-8 w-auto max-w-[110px] object-contain opacity-90" />
          )}
          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/70 backdrop-blur transition-all duration-300 group-hover:bg-accent group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          {c.stat && (
            <div className="absolute left-5 bottom-4">
              <p className="text-2xl font-bold">{c.stat.value}</p>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{c.stat.label}</p>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{c.brand}</span>
            <span>·</span>
            <span>{c.industry}</span>
          </div>
          <h3 className="text-xl font-bold leading-snug mb-4">{c.headline}</h3>
          <div className="mt-auto flex flex-wrap gap-1.5">
            {c.channels.map((ch) => (
              <span key={ch} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {ch}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function Work() {
  const featured = caseStudies.find((c) => c.featured)!;
  const rest = caseStudies.filter((c) => !c.featured);
  const spot = useSpotlight<HTMLAnchorElement>();

  return (
    <section id="work" className="section-padding scroll-mt-20">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title={
              <>
                The work <span className="text-gradient">speaks.</span>
              </>
            }
            intro="Real brands, real budgets, real reasoning. Here’s what happens when strategy comes before spend."
            className="mb-10 md:mb-16"
          />
        </div>

        {/* Featured */}
        <Reveal>
          <Link
            href={`/work/${featured.slug}`}
            onMouseMove={spot}
            className="spotlight group relative grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-[1.3fr_1fr] hover:border-accent/40 transition-colors"
          >
            <div className="relative min-h-[280px] md:min-h-[380px] overflow-hidden">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <CaseArt c={featured} big />
              </div>
              <div className="absolute left-6 top-6 flex gap-2">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold">Featured</span>
                <span className="rounded-full bg-background/70 backdrop-blur px-3 py-1 text-xs font-medium">{featured.channels.join(' · ')}</span>
              </div>
              <div className="absolute left-6 bottom-6">
                <p className="text-7xl md:text-8xl font-bold tracking-tight text-gradient">{featured.stat?.value}</p>
                <p className="text-sm text-muted-foreground">{featured.stat?.label}</p>
              </div>
            </div>
            <div className="flex flex-col p-7 md:p-10">
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">{featured.brand}</span> · {featured.industry}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-6">{featured.headline}</h3>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {featured.metrics?.map((m) => (
                  <div key={m.label} className="rounded-xl border border-border bg-background/50 p-3">
                    <p className="text-lg md:text-xl font-bold">{m.value}</p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground leading-tight mt-1">{m.label}</p>
                  </div>
                ))}
              </div>
              {featured.quote && (
                <blockquote className="relative border-l-2 border-accent pl-4 mb-8">
                  <p className="text-foreground/90 italic">“{featured.quote.text}”</p>
                  <footer className="mt-2 text-xs text-muted-foreground">
                    {featured.quote.author}, {featured.quote.role}
                  </footer>
                </blockquote>
              )}
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Read the case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((c, i) => (
            <CaseCard key={c.slug} c={c} i={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStep(Math.min(processSteps.length - 1, Math.max(0, Math.floor(v * processSteps.length))));
  });

  return (
    <section id="process" className="section-padding relative scroll-mt-20 overflow-hidden">
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px] -z-10" />
      <Container>
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-32 h-fit">
            <SectionHeading
              index="04"
              eyebrow="Our process"
              title={
                <>
                  Less talk. <span className="text-gradient">Better execution.</span>
                </>
              }
              intro="From first click to loyal customer: a clear rhythm from our first conversation to compounding scale."
              className="mb-10"
            />
            <div className="hidden lg:block">
              <div className="flex items-end gap-4">
                <span className="text-[7rem] font-bold leading-none text-gradient tabular-nums">{processSteps[step].no}</span>
                <div className="pb-4">
                  <p className="text-2xl font-bold">{processSteps[step].title}</p>
                  <p className="text-sm text-muted-foreground">{processSteps[step].meta}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-1.5">
                {processSteps.map((_, i) => (
                  <span
                    key={i}
                    className={cn('h-1 flex-1 rounded-full transition-colors duration-500', i <= step ? 'bg-accent' : 'bg-border')}
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={ref} className="relative pl-10 md:pl-14">
            <div className="absolute left-[15px] md:left-[19px] top-2 bottom-2 w-px bg-border" />
            <motion.div style={{ height }} className="absolute left-[15px] md:left-[19px] top-2 w-px bg-gradient-to-b from-accent to-[hsl(280,85%,65%)]" />
            <div className="space-y-8 md:space-y-12">
              {processSteps.map((p, i) => (
                <Reveal key={p.no}>
                  <div className="relative">
                    <span
                      className={cn(
                        'absolute -left-10 md:-left-14 top-5 flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border text-xs font-bold transition-all duration-500',
                        i <= step ? 'border-accent bg-accent text-accent-foreground shadow-[0_0_24px_hsl(265_90%_68%/0.6)]' : 'border-border bg-background text-muted-foreground',
                      )}
                    >
                      {p.no}
                    </span>
                    <div
                      className={cn(
                        'rounded-2xl border p-6 md:p-8 transition-all duration-500',
                        i === step ? 'border-accent/40 bg-accent/[0.06]' : 'border-border bg-card/40',
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{p.lead}</span>
                        <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground">{p.meta}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3">{p.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

