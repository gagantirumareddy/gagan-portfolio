import { motion } from 'framer-motion';
import { Code2, Globe, Braces, Cloud } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SOFTWARE_AREAS } from '../data/profile';

const SOFTWARE_ICONS = {
  programming: Braces,
  'web-dev': Globe,
  'problem-solving': Code2,
  'cloud-tools': Cloud,
};

export default function SoftwareSection() {
  return (
    <section id="software" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Computer Science & Development"
          title="Engineering Through Software"
          subtitle="Writing code, solving problems and building useful digital experiences."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SOFTWARE_AREAS.map((area, idx) => {
            const Icon = SOFTWARE_ICONS[area.id] || Code2;
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="glass-panel group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B7FF4A]/40 hover:shadow-neon"
              >
                {/* Subtle Code Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 bottom-3 font-mono text-5xl font-bold text-white/[0.03] transition-colors group-hover:text-[#B7FF4A]/[0.07]"
                >
                  {'</>'}
                </span>

                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B7FF4A]/30 bg-[#080A09] text-[#B7FF4A] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#B7FF4A]/25 bg-[#B7FF4A]/10 px-3 py-1 font-mono text-[10px] tracking-widest text-[#B7FF4A]">
                    {area.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F5F5F0]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#858B83]">
                  {area.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {area.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-white/10 bg-[#080A09]/85 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5F5F0] transition-colors group-hover:border-[#B7FF4A]/25"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
