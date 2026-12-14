import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_TIMELINE } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Academic Background"
          title="The Learning Journey"
          subtitle="Building a dual foundation in Electronics & Communication Engineering and Computer Science."
        />

        <div className="relative space-y-6 pl-6 sm:pl-10">
          {/* Vertical Timeline Trace */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#B7FF4A] via-[#B7FF4A]/40 to-transparent sm:left-4"
          />

          {EDUCATION_TIMELINE.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border border-[#B7FF4A] bg-[#080A09] shadow-neon sm:-left-[34px]"
              >
                <span className="h-2 w-2 rounded-full bg-[#B7FF4A]" />
              </div>

              <div
                className={`rounded-3xl p-6 sm:p-8 ${
                  index === 0 ? 'glass-panel-neon' : 'glass-panel'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#B7FF4A]/30 bg-[#B7FF4A]/10 px-3 py-1 font-mono text-xs text-[#B7FF4A]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#858B83]">
                    <MapPin className="h-3.5 w-3.5 text-[#B7FF4A]" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B7FF4A]/30 bg-[#080A09] text-[#B7FF4A] sm:flex">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="w-full">
                    <h3 className="font-display text-xl font-bold text-[#F5F5F0] sm:text-2xl">
                      {edu.institution}
                    </h3>

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {edu.qualifications.map((qual) => (
                        <div
                          key={qual.title}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#080A09]/75 px-4 py-3"
                        >
                          <span className="font-display text-sm font-semibold text-[#F5F5F0]">
                            {qual.title}
                          </span>
                          <span className="rounded-lg border border-[#B7FF4A]/35 bg-[#B7FF4A]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#B7FF4A]">
                            {qual.score}
                          </span>
                        </div>
                      ))}
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 text-sm text-[#858B83]">
                        {edu.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B7FF4A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
