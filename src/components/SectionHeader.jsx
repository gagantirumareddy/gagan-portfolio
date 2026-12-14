import { motion } from 'framer-motion';

export default function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className={`max-w-3xl ${alignment} mb-12`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#B7FF4A]/25 bg-[#101410] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B7FF4A] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF4A]" />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F0] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#858B83] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
