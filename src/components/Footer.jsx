import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080A09] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="font-display text-xl font-bold tracking-wider text-[#F5F5F0]">
              {PROFILE.brand}
            </span>
            <p className="mt-1 font-mono text-xs text-[#B7FF4A]">
              {PROFILE.subBrand}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#858B83]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="transition-colors hover:text-[#B7FF4A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.links.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101410] text-[#858B83] transition-colors hover:border-[#B7FF4A]/40 hover:text-[#B7FF4A]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.phoneHref}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101410] text-[#858B83] transition-colors hover:border-[#B7FF4A]/40 hover:text-[#B7FF4A]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101410] text-[#858B83] transition-colors hover:border-[#B7FF4A]/40 hover:text-[#B7FF4A]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#101410] text-[#858B83] transition-colors hover:border-[#B7FF4A]/40 hover:text-[#B7FF4A]"
            >
              <Github className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#B7FF4A]/35 bg-[#101410] px-3 font-mono text-xs text-[#B7FF4A] transition-colors hover:bg-[#B7FF4A] hover:text-[#080A09]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 font-mono text-xs text-[#858B83] sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.brand}).
          </span>
          <span>ECE × Embedded Systems × Software</span>
        </div>
      </div>
    </footer>
  );
}
