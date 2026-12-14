import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code2, Radio, User } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/profile';

export default function About() {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="About Me"
          title="Beyond Code. Beyond Circuits."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Asymmetrical Left Editorial Visual / Profile Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel-neon relative overflow-hidden rounded-3xl p-6">
              <div className="bg-circuit-dots pointer-events-none absolute inset-0 opacity-40" />

              {/* About Portrait */}
              <div className="group relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-[#B7FF4A]/35 bg-[#080A09]/85">
                {!imgError ? (
                  <>
                    <img
                      src="/images/about.jpg.jpeg"
                      alt={`${PROFILE.fullName} — About`}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080A09]/90 via-[#080A09]/40 to-transparent p-4">
                      <p className="font-display text-base font-bold text-[#F5F5F0]">
                        {PROFILE.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-[#B7FF4A]">
                        ECE &bull; EMBEDDED SYSTEMS &bull; SOFTWARE
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#B7FF4A]/30 bg-[#101410] text-[#B7FF4A]">
                      <User className="h-10 w-10" />
                    </div>
                    <p className="font-display text-lg font-bold text-[#F5F5F0]">
                      {PROFILE.fullName}
                    </p>
                  </div>
                )}
              </div>

              {/* Floating Engineering Badges */}
              <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-[#101410]/90 p-3 text-center">
                  <Cpu className="mx-auto mb-1 h-4 w-4 text-[#B7FF4A]" />
                  <span className="block font-mono text-[10px] text-[#858B83]">
                    HARDWARE
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#101410]/90 p-3 text-center">
                  <Radio className="mx-auto mb-1 h-4 w-4 text-[#B7FF4A]" />
                  <span className="block font-mono text-[10px] text-[#858B83]">
                    EMBEDDED
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#101410]/90 p-3 text-center">
                  <Code2 className="mx-auto mb-1 h-4 w-4 text-[#B7FF4A]" />
                  <span className="block font-mono text-[10px] text-[#858B83]">
                    SOFTWARE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-[#858B83]">
                <span>IDENTITY // {PROFILE.fullName.toUpperCase()}</span>
                <span className="text-[#B7FF4A]">GVPCE &apos;27</span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#F5F5F0]/90 sm:text-lg">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#080A09]/70 p-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B7FF4A]">
                    Primary Discipline
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#F5F5F0]">
                    {PROFILE.degree}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#080A09]/70 p-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B7FF4A]">
                    Secondary Track
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#F5F5F0]">
                    Minor in {PROFILE.minor}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
