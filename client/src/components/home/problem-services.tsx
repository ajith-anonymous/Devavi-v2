import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SiMeta, SiGoogleads } from 'react-icons/si';
import { Compass, Palette, LineChart, Rocket, Plus, Check, ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/container';
import { painPoints, services, type Service, BOOK_CALL_URL } from '@/content/site';
import { Reveal, SectionHeading, useSpotlight } from './primitives';
import { cn } from '@/lib/utils';

export function ServiceIcon({ name, className }: { name: Service['icon']; className?: string }) {
  const map = {
    meta: SiMeta,
    google: SiGoogleads,
    strategy: Compass,
    creative: Palette,
    analytics: LineChart,
    growth: Rocket,
  } as const;
  const Icon = map[name];
  return <Icon className={className} />;
}

export function Problem() {
  const [fixed, setFixed] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setFixed((s) => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  const all = fixed.size === painPoints.length;

  return (
    <section className="section-padding relative">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="01"
              eyebrow="The problem"
              title={
                <>
                  Your brand doesn’t need more noise.{' '}
                  <span className="text-muted-foreground">It needs better growth.</span>
                </>
              }
              intro="Clicks are easy to buy. Sustainable growth takes understanding the numbers, the customer and the strategy behind every rupee."
              className="mb-8"
            />
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-6">
                <p className="eyebrow text-accent mb-2">The shift</p>
                <p className="text-xl md:text-2xl font-semibold leading-snug">
                  Growth isn’t about spending more. It’s about making every decision count.
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-sm text-muted-foreground mb-4">
                Sound familiar? <span className="text-foreground">Tap the ones you’re facing and watch us fix them.</span>
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {painPoints.map((p, i) => {
                const on = fixed.has(i);
                return (
                  <Reveal key={p} delay={i * 0.04}>
                    <button
                      onClick={() => toggle(i)}
                      className={cn(
                        'group w-full h-full text-left flex items-center gap-2.5 sm:gap-3 rounded-xl border px-3 py-3 sm:px-4 sm:py-4 text-sm sm:text-base transition-all duration-300',
                        on
                          ? 'border-accent/50 bg-accent/10'
                          : 'border-border bg-card/50 hover:border-accent/40 hover:-translate-y-0.5',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all',
                          on ? 'bg-accent border-accent rotate-0' : 'border-border rotate-45',
                        )}
                      >
                        {on ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5 text-muted-foreground" />}
                      </span>
                      <span className={cn('font-medium transition-all', on ? 'line-through text-muted-foreground' : 'text-foreground')}>
                        {p}
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>
            <AnimatePresence>
              {fixed.size > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 p-4">
                    <p className="text-sm">
                      <span className="font-bold text-accent">{fixed.size}</span> problem{fixed.size > 1 ? 's' : ''}{' '}
                      {all ? '. That’s all of them. We should talk.' : 'we solve every week.'}
                    </p>
                    <a
                      href={BOOK_CALL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                    >
                      Get a free audit <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const spot = useSpotlight<HTMLDivElement>();
  const s = services[active];

  return (
    <section id="services" className="section-padding relative scroll-mt-20">
      <div className="absolute inset-0 bg-dots -z-10 [mask-image:linear-gradient(transparent,#000_20%,#000_80%,transparent)]" />
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={
            <>
              The systems behind <span className="text-gradient">scalable growth.</span>
            </>
          }
          intro="Every campaign has a purpose. Every decision has a reason. Six disciplines, one connected growth engine."
        />

        {/* Desktop: interactive list + detail panel */}
        <div className="hidden lg:grid grid-cols-[1fr_1.1fr] gap-8">
          <div className="flex flex-col">
            {services.map((sv, i) => (
              <button
                key={sv.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  'group relative flex items-center gap-6 border-b border-border py-6 text-left transition-colors',
                  active === i ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="font-mono text-xs text-accent w-6">{sv.no}</span>
                <span className="text-3xl xl:text-4xl font-bold tracking-tight">{sv.title}</span>
                <motion.span
                  className="ml-auto"
                  animate={{ x: active === i ? 0 : -8, opacity: active === i ? 1 : 0 }}
                >
                  <ArrowUpRight className="h-6 w-6 text-accent" />
                </motion.span>
                {active === i && (
                  <motion.span layoutId="svc-line" className="absolute bottom-[-1px] left-0 right-0 h-px bg-accent" />
                )}
              </button>
            ))}
          </div>

          <div onMouseMove={spot} className="spotlight border-gradient sticky top-32 h-fit rounded-3xl glass-card p-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <ServiceIcon name={s.icon} className="h-8 w-8" />
                  </span>
                  <span className="text-outline text-8xl font-bold leading-none">{s.no}</span>
                </div>
                <h3 className="text-3xl font-bold mb-3">{s.title}</h3>
                <p className="text-lg text-foreground/90 mb-3">{s.short}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{s.body}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-[80px] -z-10" />
          </div>
        </div>

        {/* Mobile / tablet: cards */}
        <div className="grid sm:grid-cols-2 gap-4 lg:hidden">
          {services.map((sv, i) => (
            <Reveal key={sv.id} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-card/60 p-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <ServiceIcon name={sv.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs text-accent">{sv.no}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{sv.title}</h3>
                <p className="text-sm text-muted-foreground mb-5">{sv.body}</p>
                <div className="flex flex-wrap gap-1.5">
                  {sv.tags.map((t) => (
                    <span key={t} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
