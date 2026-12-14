import { motion } from 'framer-motion';
import { Cpu, Terminal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILLS_OVERVIEW } from '../data/profile';

export default function SkillsOverview() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Dual-Domain Stack"
          title="Hardware + Software Overview"
          subtitle="Working across physical electronics and digital computing systems."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* HARDWARE & ECE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel-neon rounded-3xl p-7 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B7FF4A] text-[#080A09]">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F5F0]">
                    HARDWARE &amp; ECE
                  </h3>
                  <p className="font-mono text-xs text-[#858B83]">
                    Circuits, Signals &amp; Embedded Systems
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#B7FF4A]">01 // PHY</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {SKILLS_OVERVIEW.hardware.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-[#B7FF4A]/25 bg-[#080A09]/85 px-4 py-2 font-mono text-xs font-medium text-[#F5F5F0] transition-all hover:-translate-y-0.5 hover:border-[#B7FF4A] hover:text-[#B7FF4A]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* SOFTWARE & COMPUTING */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl border-[#B7FF4A]/20 p-7 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B7FF4A]/40 bg-[#101410] text-[#B7FF4A]">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F5F0]">
                    SOFTWARE &amp; COMPUTING
                  </h3>
                  <p className="font-mono text-xs text-[#858B83]">
                    Algorithms, Web &amp; Cloud Foundations
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#B7FF4A]">02 // SYS</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {SKILLS_OVERVIEW.software.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-white/15 bg-[#080A09]/85 px-4 py-2 font-mono text-xs font-medium text-[#F5F5F0] transition-all hover:-translate-y-0.5 hover:border-[#B7FF4A] hover:text-[#B7FF4A]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
