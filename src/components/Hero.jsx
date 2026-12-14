import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Terminal, Sparkles, User } from 'lucide-react';
import { PROFILE } from '../data/profile';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

function HeroFallbackVisual() {
  return (
    <div className="bg-circuit-grid flex h-full w-full items-center justify-center opacity-50">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B7FF4A]/15 text-[#B7FF4A]">
          <Cpu className="h-8 w-8" />
        </div>
        <span className="font-mono text-xs tracking-widest text-[#B7FF4A]">
          SILICON // CODE
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [enable3D, setEnable3D] = useState(true);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setEnable3D(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* LAYER 1 (BACK): Full-Screen Interactive 3D Electronics Background */}
      <div className="absolute inset-0 z-0">
        <div className="bg-circuit-grid pointer-events-none absolute inset-0 opacity-45" />
        {enable3D ? (
          <Suspense fallback={<HeroFallbackVisual />}>
            <HeroScene3D inView={inView} eventSource={sectionRef} />
          </Suspense>
        ) : (
          <HeroFallbackVisual />
        )}
      </div>

      {/* Subtle Dark & Radial Readability Overlay (preserves 3D visibility) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#080A09]/90 via-[#080A09]/60 to-[#080A09]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-[#080A09] via-transparent to-[#080A09]/60"
      />

      {/* LAYER 2 & 3: Complete Photograph (Middle) + Foreground Content (Front) */}
      <div className="pointer-events-none relative z-20 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* LAYER 3 (FRONT): Hero Text, Buttons & Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="pointer-events-auto lg:col-span-6"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B7FF4A]/35 bg-[#080A09]/80 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#B7FF4A] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.heroBadge}</span>
          </div>

          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-[#858B83]">
            {PROFILE.tagline}
          </p>

          <h1 className="font-display text-5xl font-bold tracking-tight text-[#F5F5F0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
            {PROFILE.brand}
          </h1>

          <h2 className="mt-3 font-display text-xl font-semibold text-[#B7FF4A] sm:text-2xl">
            {PROFILE.subBrand}
          </h2>

          <p className="mt-5 text-lg font-medium leading-relaxed text-[#F5F5F0] sm:text-xl">
            {PROFILE.heroIntro}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F5F5F0]/80 sm:text-base">
            {PROFILE.heroSupport}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#B7FF4A] px-6 py-3.5 font-display text-sm font-bold text-[#080A09] shadow-neon transition-all duration-200 hover:-translate-y-0.5 hover:shadow-neon-strong"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-[#080A09]/75 px-6 py-3.5 font-display text-sm font-semibold text-[#F5F5F0] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B7FF4A]/60 hover:text-[#B7FF4A]"
            >
              <Terminal className="h-4 w-4 text-[#B7FF4A]" />
              <span>Let&apos;s Connect</span>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 font-mono text-xs text-[#858B83]">
            <div>
              <span className="block text-[#F5F5F0]">B.Tech ECE</span>
              <span>Major Discipline</span>
            </div>
            <div className="h-6 w-px bg-white/15" />
            <div>
              <span className="block text-[#F5F5F0]">CS Minor</span>
              <span>Software Systems</span>
            </div>
            <div className="h-6 w-px bg-white/15" />
            <div>
              <span className="block text-[#B7FF4A]">Class of 2027</span>
              <span>GVPCE Visakhapatnam</span>
            </div>
          </div>
        </motion.div>

        {/* LAYER 2 (MIDDLE): Complete Uncropped Photograph Blended with 3D Scene */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative z-10 flex items-center justify-center lg:col-span-6 lg:justify-end"
        >
          <div className="relative flex max-h-[74vh] w-full items-center justify-center">
            {/* Subtle neon-green ambient rim glow behind the full photograph */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[#B7FF4A]/12 blur-[80px]"
            />

            {!portraitError ? (
              <div className="pointer-events-auto relative overflow-hidden rounded-3xl border border-[#B7FF4A]/30 bg-[#080A09]/40 p-2 shadow-[0_0_50px_rgba(183,255,74,0.16)] backdrop-blur-sm">
                <img
                  src="/images/profile.jpg.jpeg"
                  alt={PROFILE.fullName}
                  onError={() => setPortraitError(true)}
                  className="max-h-[68vh] w-auto max-w-full rounded-2xl object-contain"
                />
              </div>
            ) : (
              <div className="flex h-72 w-64 items-center justify-center rounded-3xl border border-[#B7FF4A]/30 bg-[#080A09]/70 text-[#B7FF4A]">
                <User className="h-14 w-14" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
