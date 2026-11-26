import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { AudioPlayer } from './AudioPlayer';
import { ThemeToggle } from './ThemeToggle';
import { Saturn02Icon } from './Saturn02Icon';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Manifiesto', href: '#manifiesto' },
    { label: 'Capítulos', href: '#capitulos' },
    { label: 'Pilares', href: '#pilares' },
    { label: 'Frases', href: '#frases' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Cine', href: '#cine' },
    { label: 'Avatares', href: '#avatares' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-50 mx-auto max-w-4xl px-4 pointer-events-none">
      <nav
        aria-label="Navegación principal"
        className={`pointer-events-auto flex items-center justify-between rounded-full transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] py-2 px-4 md:px-5 ${
          scrolled
            ? 'liquid-pill bg-white/95 dark:bg-[#0b1526]/92 shadow-md shadow-sky-950/5 dark:shadow-black/40 border-sky-200/80 dark:border-white/10'
            : 'liquid-pill bg-white/88 dark:bg-[#0b1526]/78 border-sky-100/70 dark:border-white/10'
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-2 group py-1 rounded-full active:scale-[0.98] transition-transform duration-150"
          aria-label="Inicio — Recuerdos"
        >
          <Saturn02Icon
            size={20}
            className="text-[#0284c7] dark:text-[#38bdf8] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-12"
          />
          <span className="font-hand normal-case text-lg leading-none text-slate-900 dark:text-white group-hover:text-[#0284c7] dark:group-hover:text-[#38bdf8] transition-colors duration-150">
            Recuerdos
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0284c7] dark:hover:text-[#38bdf8] transition-colors duration-150 py-1.5 tracking-tight"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions (Sound toggle & Theme toggle) */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AudioPlayer />

          {/* Mobile hamburger (accessible 40x40 touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white/80 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 cursor-pointer transition-[transform,background-color] duration-150 active:scale-[0.95]"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto md:hidden mt-2 p-2.5 liquid-glass bg-white/95 dark:bg-[#0b1526]/95 rounded-2xl border border-sky-200/80 dark:border-white/10 flex flex-col gap-1 shadow-xl origin-top"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#0284c7] dark:hover:text-[#38bdf8] px-3.5 rounded-xl hover:bg-sky-50/80 dark:hover:bg-white/5 transition-colors duration-150 active:scale-[0.99]"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
