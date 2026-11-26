import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const Manifesto: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="manifiesto"
      className="relative py-20 md:py-28 px-6 overflow-hidden border-t border-b border-sky-100/80 dark:border-white/10 bg-[#f4f8fc] dark:bg-[#0a1222] transition-colors duration-200"
    >
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Label badge */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 text-sm font-hand text-sky-800 dark:text-sky-300 shadow-xs mb-8"
        >
          <Quote className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
          <span>el pacto silencioso de la pandilla</span>
        </motion.div>

        {/* Big quote statement */}
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="font-serif font-normal text-[clamp(1.75rem,3.6vw,3rem)] text-slate-900 dark:text-white leading-[1.28] tracking-tight mb-8"
        >
          «No recordamos días enteros; recordamos fragmentos: las pláticas hasta las
          5 AM con Yaei, el spawn camp en Overwatch, la cabaña de cerezos en Minecraft y
          el chat de Discord explotando con cada risa.»
        </motion.h2>

        {/* Editorial description */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
        >
          Desde Colombia hasta México, esta es una hermandad que creció entre llamadas de
          voz, lobbies de Roblox con Jhunrow, Zopas, Mich, Gabdiauva y Rango, anécdotas de madrugada y risas
          interminables. Las imágenes de este sitio son el testimonio real de que la distancia
          nunca pudo separarnos.
        </motion.p>

        {/* Handwritten memory tags */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mt-10 flex flex-wrap justify-center gap-2.5 text-base font-hand text-sky-800 dark:text-sky-300"
        >
          <span className="px-3.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-sky-200/70 dark:border-white/10 shadow-xs">#ColombiaYMexico</span>
          <span className="px-3.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-sky-200/70 dark:border-white/10 shadow-xs">#NochesDePlaticas</span>
          <span className="px-3.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-sky-200/70 dark:border-white/10 shadow-xs">#DiezosSquad</span>
          <span className="px-3.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-sky-200/70 dark:border-white/10 shadow-xs">#MemoriasReales</span>
        </motion.div>
      </div>
    </section>
  );
};
