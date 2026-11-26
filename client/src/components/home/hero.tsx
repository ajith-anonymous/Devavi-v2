import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, MousePointerClick, ShoppingBag } from 'lucide-react';
import Container from '@/components/ui/container';
import { BOOK_CALL_URL, clientLogos, tickerItems } from '@/content/site';
import { CountUp, MagneticButton } from './primitives';

const words = ['We', 'don’t', 'just', 'run', 'ads.'];

function GrowthCard() {
  // smooth upward curve with a few realistic wiggles
  const pts = [8, 14, 12, 22, 19, 30, 34, 31, 45, 52, 49, 63, 72, 70, 86];
  const w = 320;
  const h = 120;
  const step = w / (pts.length - 1);
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${(h - (p / 90) * h).toFixed(1)}`).join(' ');
  const area = `${path} L${w},${h} L0,${h} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-md mx-auto lg:mx-0"
      style={{ perspective: 1000 }}
    >
      <div className="absolute -inset-10 rounded-full bg-accent/20 blur-[90px] -z-10" />

      <div className="border-gradient relative rounded-3xl glass-card p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Growth system · live</span>
          </div>
          <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-bold text-accent">Meta + Google</span>
        </div>

        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-xs text-muted-foreground">Founder-reported ROAS · Le Crec</p>
            <p className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground">
              <CountUp to={18} suffix="X" duration={2.2} />
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" /> on launch
          </div>
        </div>

        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-28 overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="hsl(265,90%,68%)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="hsl(265,90%,68%)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="hsl(220 15% 95% / 0.06)" strokeDasharray="3 4" />
          ))}
          <motion.path d={area} fill="url(#hero-area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }} />
          <motion.path
            d={path}
            fill="none"
            stroke="hsl(265,90%,72%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.7, duration: 1.8, ease: 'easeInOut' }}
          />
          <motion.circle
            cx={w}
            cy={h - (pts[pts.length - 1] / 90) * h}
            r="5"
            fill="hsl(265,90%,72%)"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.4, 1] }}
            transition={{ delay: 2.4, duration: 0.5 }}
          />
        </svg>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { k: 'Attention', v: 'Hooks' },
            { k: 'Acquisition', v: 'Customers' },
            { k: 'Revenue', v: 'Compounding' },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + i * 0.12 }}
              className="rounded-xl border border-border bg-background/50 p-3"
            >
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.k}</p>
              <p className="text-sm font-semibold text-foreground">{s.v}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* floating chips */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
        className="hidden sm:flex absolute -left-12 top-[58%] items-center gap-2 rounded-2xl border border-border bg-card/90 backdrop-blur px-3 py-2 shadow-xl animate-float"
      >
        <MousePointerClick className="h-4 w-4 text-accent" />
        <span className="text-xs font-medium">Qualified traffic only</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2 }}
        className="hidden sm:flex absolute -right-6 -bottom-5 items-center gap-2 rounded-2xl border border-border bg-card/90 backdrop-blur px-3 py-2 shadow-xl animate-float"
        style={{ animationDelay: '1.5s' }}
      >
        <ShoppingBag className="h-4 w-4 text-accent" />
        <span className="text-xs font-medium">₹1.8L spend → ₹31L revenue</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40 pb-10">
      <div className="absolute inset-0 bg-grid-pattern -z-10 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]" />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[130px] animate-pulse-slow -z-10" />
      <div className="absolute top-20 right-0 h-[420px] w-[420px] rounded-full bg-[hsl(280,85%,65%)]/10 blur-[120px] animate-float -z-10" />

      <Container>
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-10 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1.5 mb-7"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                Performance marketing · Meta & Google
              </span>
            </motion.div>

            <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.2rem] font-bold tracking-tight text-foreground">
              <span className="block">
                {words.map((w, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block mr-[0.22em]"
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ opacity: 0, y: '0.5em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block text-gradient"
                style={{ filter: 'drop-shadow(0 0 28px hsl(265 90% 68% / 0.45))' }}
              >
                We build growth.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              Turning attention into acquisition, and acquisition into revenue. A co-founder-led growth partner for ambitious
              D2C and consumer brands. <span className="text-foreground">No vanity metrics.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05 }}
              className="mt-9 flex flex-col sm:flex-row gap-3"
            >
              <MagneticButton href={BOOK_CALL_URL} external>
                Book a 30-min strategy call
              </MagneticButton>
              <MagneticButton href="#work" variant="ghost">
                Explore our work
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {['SD', 'AS', 'AJ'].map((i) => (
                  <span
                    key={i}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-accent to-[hsl(280,85%,55%)] text-[11px] font-bold"
                  >
                    {i}
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-snug">
                Every account is run by our co-founders.
                <br />
                <span className="text-foreground font-medium">Limited clients. Unlimited focus.</span>
              </p>
            </motion.div>
          </div>

          <GrowthCard />
        </div>

        {/* Logo marquee */}
        <div className="mt-20 md:mt-28">
          <p className="eyebrow mb-6 justify-center w-full">Brands we’ve helped scale</p>
          <div className="marquee-wrap overflow-hidden mask-fade-x">
            <div className="marquee flex items-center" style={{ animationDuration: '30s' }}>
              {[...clientLogos, ...clientLogos].map((l, i) => (
                <img
                  key={i}
                  src={l.src}
                  alt={l.name}
                  loading="lazy"
                  className="mx-8 md:mx-12 h-9 md:h-11 w-auto max-w-[150px] object-contain opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition duration-300"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Services ticker band */}
      <div className="mt-16 md:mt-20 -rotate-[1.5deg] border-y border-accent/30 bg-accent/10 py-4 overflow-hidden">
        <div className="marquee flex items-center whitespace-nowrap" style={{ animationDuration: '35s' }}>
          {[...tickerItems, ...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 text-xl md:text-2xl font-bold uppercase tracking-wide font-display">
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
