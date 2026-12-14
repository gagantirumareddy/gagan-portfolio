import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Radio, CircuitBoard, Waves, Wifi } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ECE_AREAS } from '../data/profile';

const ICON_MAP = {
  analog: Activity,
  digital: CircuitBoard,
  'circuit-analysis': Waves,
  embedded: Cpu,
  communication: Radio,
  'iot-hardware': Wifi,
};

function WaveformGraphic({ type }) {
  const paths = {
    sine: 'M 4 28 Q 24 4, 44 28 T 84 28 T 124 28 T 164 28',
    square: 'M 4 40 L 4 16 L 34 16 L 34 40 L 64 40 L 64 16 L 94 16 L 94 40 L 124 40 L 124 16 L 164 16',
    transient: 'M 4 44 Q 28 10, 68 18 T 164 24',
    pwm: 'M 4 40 L 4 14 L 22 14 L 22 40 L 54 40 L 54 14 L 90 14 L 90 40 L 112 40 L 112 14 L 146 14 L 146 40 L 164 40',
    modulated: 'M 4 28 Q 14 14, 24 28 T 44 28 Q 54 4, 64 28 T 84 28 Q 94 2, 104 28 T 124 28 Q 134 16, 144 28 T 164 28',
    pulse: 'M 4 38 L 36 38 L 42 10 L 48 44 L 54 38 L 106 38 L 112 10 L 118 44 L 124 38 L 164 38',
  };

  return (
    <svg
      viewBox="0 0 168 52"
      className="h-12 w-full overflow-visible"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="28"
        x2="168"
        y2="28"
        stroke="rgba(245,245,240,0.12)"
        strokeDasharray="3 3"
      />
      <path
        d={paths[type] || paths.sine}
        fill="none"
        stroke="#B7FF4A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ECESection() {
  const [selectedId, setSelectedId] = useState(ECE_AREAS[0].id);
  const activeArea = ECE_AREAS.find((a) => a.id === selectedId) || ECE_AREAS[0];

  return (
    <section id="ece" className="relative py-24 sm:py-28">
      <div className="bg-circuit-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            label="Electronics & Communication Engineering"
            title="Inside the World of Electronics"
            subtitle="Understanding the technology behind the circuits, signals and systems that connect our world."
          />

          {/* Interactive Signal Scope Mini-Panel */}
          <div className="glass-panel-neon mb-12 w-full rounded-2xl p-4 lg:w-80">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#B7FF4A]">SIGNAL MONITOR // {activeArea.code}</span>
              <span className="text-[#858B83]">ACADEMIC FOCUS</span>
            </div>
            <WaveformGraphic type={activeArea.signalType} />
            <p className="mt-1 font-mono text-[11px] text-[#858B83]">
              Active Domain: <span className="text-[#F5F5F0]">{activeArea.title}</span>
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ECE_AREAS.map((area, index) => {
            const Icon = ICON_MAP[area.id] || Cpu;
            const isSelected = area.id === selectedId;

            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onMouseEnter={() => setSelectedId(area.id)}
                onClick={() => setSelectedId(area.id)}
                className={`group relative cursor-pointer rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                  isSelected
                    ? 'glass-panel-neon shadow-neon'
                    : 'glass-panel hover:border-[#B7FF4A]/35'
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B7FF4A]/25 bg-[#080A09] text-[#B7FF4A] transition-colors group-hover:bg-[#B7FF4A] group-hover:text-[#080A09]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-[#858B83]">
                    {area.code}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#F5F5F0]">
                  {area.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#858B83]">
                  {area.summary}
                </p>

                <div className="my-4 rounded-xl border border-white/5 bg-[#080A09]/70 px-3 py-2">
                  <WaveformGraphic type={area.signalType} />
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {area.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-lg border border-white/10 bg-[#101410] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F0]/85"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center font-mono text-xs text-[#858B83]">
          Note: Areas above represent academic coursework, hands-on learning, and technical interests.
        </p>
      </div>
    </section>
  );
}
