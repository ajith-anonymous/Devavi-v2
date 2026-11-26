import { Link } from 'wouter';
import { SiLinkedin, SiInstagram } from 'react-icons/si';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/container';
import logoSrc from '@assets/Devavi_1775518074214.png';
import { BOOK_CALL_URL, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, LOCATION, caseStudies, services } from '@/content/site';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-1">
              <img src={logoSrc} alt="Devavi logo" className="h-8 w-auto" style={{ mixBlendMode: 'screen' }} />
              <span className="font-display uppercase tracking-widest font-extrabold text-xl">Devavi Media</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Performance marketing & growth partners for brands ready to scale. Built in {LOCATION}.
            </p>
            <a
              href={BOOK_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold"
            >
              Book a strategy call <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </div>
          <div>
            <p className="eyebrow mb-4">Services</p>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Work</p>
            <ul className="space-y-2.5 text-sm">
              {caseStudies.map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}`} className="text-muted-foreground hover:text-foreground transition-colors">{c.brand}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li><a href={`mailto:${EMAIL}`} className="text-muted-foreground hover:text-foreground">{EMAIL}</a></li>
              <li><a href="/#faq" className="text-muted-foreground hover:text-foreground">FAQ</a></li>
              <li><Link href="/legal/privacy" className="text-muted-foreground hover:text-foreground">Privacy policy</Link></li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/50">
                <SiLinkedin className="h-4 w-4" />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/50">
                <SiInstagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="pointer-events-none select-none overflow-hidden">
        <p className="font-display text-center font-extrabold uppercase leading-[0.8] tracking-tight text-outline text-[18vw] -mb-[3vw]">
          Devavi
        </p>
      </div>

      <div className="border-t border-border">
        <Container>
          <div className="flex items-center justify-between py-5 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Devavi Media. All rights reserved.</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 hover:text-foreground"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </Container>
      </div>
    </footer>
  );
}
