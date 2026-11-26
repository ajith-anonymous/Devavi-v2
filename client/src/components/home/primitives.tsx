import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn('mb-12 md:mb-16', align === 'center' && 'text-center mx-auto', 'max-w-3xl', className)}>
      <Reveal>
        <span className="eyebrow">
          {index && <span className="text-accent">({index})</span>}
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.05] tracking-tight text-foreground">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Button that gently follows the cursor. */
export function MagneticButton({
  href,
  children,
  variant = 'primary',
  className,
  external,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 min-h-[48px] overflow-hidden',
        variant === 'primary'
          ? 'bg-accent text-accent-foreground shadow-[0_10px_40px_-10px_hsl(265_90%_68%/0.7)] hover:bg-accent/90'
          : 'border border-border bg-secondary/40 text-foreground hover:border-accent/50 hover:bg-secondary',
        className,
      )}
    >
      {variant === 'primary' && <span className="absolute inset-0 btn-shimmer pointer-events-none" />}
      <span className="relative">{children}</span>
      <span
        className={cn(
          'relative flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45',
          variant === 'primary' ? 'bg-white/20' : 'bg-accent/15 text-accent',
        )}
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </motion.a>
  );
}

/** Sets --mx / --my on the element for the .spotlight hover effect. */
export function useSpotlight<T extends HTMLElement>() {
  return (e: MouseEvent<T>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
}

export function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.8,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground',
        className,
      )}
    >
      {children}
    </span>
  );
}
