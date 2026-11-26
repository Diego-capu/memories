import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, PhoneCall, Smile, Infinity, ShieldCheck } from 'lucide-react';
import { PILLARS } from '../data/memories';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5 text-[#0284c7] dark:text-[#38bdf8]" />,
  PhoneCall: <PhoneCall className="w-5 h-5 text-sky-700 dark:text-sky-300" />,
  Smile: <Smile className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
  Infinity: <Infinity className="w-5 h-5 text-slate-700 dark:text-slate-300" />,
};

const iconBgMap: Record<string, string> = {
  Sparkles: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200/80 dark:border-white/10',
  PhoneCall: 'bg-sky-50/80 dark:bg-sky-950/40 border-sky-200/70 dark:border-white/10',
  Smile: 'bg-sky-50/80 dark:bg-sky-950/40 border-sky-200/70 dark:border-white/10',
  Infinity: 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-white/10',
};

export const BentoGrid: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="pilares" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14 md:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 text-sm font-hand text-sky-800 dark:text-sky-300 shadow-xs mb-4">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
          <span>los cimientos</span>
        </div>
        <h2 className="font-serif font-medium text-[clamp(2rem,4vw,3.25rem)] text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-4">
          Lo Que Nos Mantiene Unidos
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-base font-normal leading-relaxed">
          No hace falta decirlo en voz alta, pero estas cuatro reglas sostienen cada recuerdo.
        </p>
      </div>

      {/* Grid of 4 cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {PILLARS.map((pillar, i) => (
          <motion.div
            key={pillar.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.4,
              delay: prefersReducedMotion ? 0 : i * 0.06,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="liquid-glass rounded-2xl p-6 flex flex-col justify-between group transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:border-sky-300 dark:hover:border-sky-400/50 hover:shadow-lg h-full"
          >
            <div>
              {/* Badge & Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className={`p-2.5 rounded-xl border ${iconBgMap[pillar.icon]} transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105`}>
                  {iconMap[pillar.icon]}
                </div>
                <span className="font-hand text-sm text-[#0284c7] dark:text-[#38bdf8]">
                  {pillar.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-sans font-semibold text-lg text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-[#0284c7] dark:group-hover:text-[#38bdf8] transition-colors duration-150">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-300 text-sm font-normal leading-relaxed">
                {pillar.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
