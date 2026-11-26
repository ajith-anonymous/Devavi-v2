import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logoSrc from '@assets/Devavi_1775518074214.png';
import { BOOK_CALL_URL, EMAIL, LINKEDIN_URL, INSTAGRAM_URL } from '@/content/site';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Process', href: '/#process', id: 'process' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'FAQ', href: '/#faq', id: 'faq' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 bg-accent text-accent-foreground px-4 py-2 rounded-md z-[60]"
      >
        Skip to main content
      </a>

      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-accent via-[hsl(280,85%,65%)] to-accent z-[60]"
      />

      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-4 pt-3">
        <div
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 sm:px-4 py-2 transition-all duration-500',
            scrolled
              ? 'border-border/80 bg-background/70 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]'
              : 'border-transparent bg-transparent',
          )}
        >
          <Link href="/" className="flex items-center gap-1 min-h-[44px] hover:opacity-80 transition-opacity">
            <img src={logoSrc} alt="Devavi logo" className="h-8 w-auto" style={{ mixBlendMode: 'screen' }} />
            <span className="font-display text-foreground uppercase tracking-widest font-extrabold text-lg sm:text-[20px]">
              Devavi Media
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-secondary/40 p-1" aria-label="Primary">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={n.href}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  active === n.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent/15 border border-accent/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{n.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BOOK_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
            >
              Book a strategy call
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] bg-background flex flex-col"
          >
            <div className="absolute inset-0 bg-grid-pattern -z-10" />
            <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-[120px] -z-10" />
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="font-display uppercase tracking-widest font-extrabold text-lg">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center px-6 gap-2">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="flex items-baseline gap-4 text-5xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
                >
                  <span className="text-xs font-mono text-accent">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="px-6 pb-8 space-y-4">
              <a
                href={BOOK_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-accent py-4 font-semibold text-accent-foreground"
              >
                Book a 30-min strategy call <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex justify-between text-sm text-muted-foreground">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <div className="flex gap-4">
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
