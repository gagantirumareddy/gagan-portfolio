import { motion } from 'framer-motion';
import {
  Award,
  Code2,
  ExternalLink,
  Flame,
  Github,
  ShieldCheck,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/profile';

const PROFILE_ICONS = {
  leetcode: Code2,
  codechef: Trophy,
  codeforces: Terminal,
  github: Github,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Achievements & Certifications"
          title="Proof of Progress"
          subtitle="Verified technical credentials, coding profiles, and campus leadership."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Certifications & Coursework */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B7FF4A]">
              <ShieldCheck className="h-4 w-4" />
              <span>Certifications &amp; Coursework</span>
            </div>

            <div className="space-y-3">
              {ACHIEVEMENTS.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="glass-panel-neon group flex items-center justify-between gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-neon"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B7FF4A]/30 bg-[#080A09] text-[#B7FF4A]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#858B83]">
                        {cert.issuer} • {cert.category}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#F5F5F0]">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 200+ DSA Milestone */}
            <div className="glass-panel-neon mt-4 flex items-center gap-4 rounded-2xl border-[#B7FF4A]/40 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B7FF4A] text-[#080A09]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#F5F5F0]">
                  {ACHIEVEMENTS.dsaMilestone.title}
                </h3>
                <p className="font-mono text-xs text-[#858B83]">
                  {ACHIEVEMENTS.dsaMilestone.detail}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Clickable Coding Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B7FF4A]">
              <Trophy className="h-4 w-4" />
              <span>Coding Profiles</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {ACHIEVEMENTS.codingProfiles.map((profile) => {
                const Icon = PROFILE_ICONS[profile.id] || Code2;
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel group flex items-center justify-between gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B7FF4A]/55 hover:shadow-neon"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B7FF4A]/30 bg-[#080A09] text-[#B7FF4A] transition-colors group-hover:bg-[#B7FF4A] group-hover:text-[#080A09]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-[#F5F5F0] group-hover:text-[#B7FF4A]">
                            {profile.platform}
                          </h3>
                          <span className="font-mono text-xs text-[#858B83]">
                            @{profile.username}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-[#858B83]">
                          {profile.ratingNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="rounded-xl border border-[#B7FF4A]/35 bg-[#B7FF4A]/10 px-3 py-1 font-mono text-xs font-semibold text-[#B7FF4A]">
                        {profile.badge}
                      </span>
                      <ExternalLink className="h-4 w-4 text-[#858B83] transition-colors group-hover:text-[#B7FF4A]" />
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Leadership and Club Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#B7FF4A]">
            <Users className="h-4 w-4" />
            <span>Leadership &amp; Club Activities</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.leadership.map((item) => (
              <div
                key={`${item.role}-${item.organization}`}
                className="glass-panel rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-[#B7FF4A]/40"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B7FF4A]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#F5F5F0]">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs text-[#858B83]">{item.organization}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
