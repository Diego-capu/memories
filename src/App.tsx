import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';

// Code-splitting below-the-fold sections to minimize initial JS payload and improve LCP/TBT
const Chapters = lazy(() =>
  import('./components/Chapters').then((m) => ({ default: m.Chapters }))
);
const BentoGrid = lazy(() =>
  import('./components/BentoGrid').then((m) => ({ default: m.BentoGrid }))
);
const QuotesSection = lazy(() =>
  import('./components/QuotesSection').then((m) => ({ default: m.QuotesSection }))
);
const InteractiveGallery = lazy(() =>
  import('./components/InteractiveGallery').then((m) => ({ default: m.InteractiveGallery }))
);
const CinemaSection = lazy(() =>
  import('./components/CinemaSection').then((m) => ({ default: m.CinemaSection }))
);
const AvatarsSection = lazy(() =>
  import('./components/AvatarsSection').then((m) => ({ default: m.AvatarsSection }))
);
const FooterCTA = lazy(() =>
  import('./components/FooterCTA').then((m) => ({ default: m.FooterCTA }))
);

const SectionFallback: React.FC = () => (
  <div className="py-20 px-6 max-w-6xl mx-auto" aria-hidden="true">
    <div className="h-64 rounded-3xl bg-sky-100/40 dark:bg-white/[0.03] animate-pulse" />
  </div>
);

export function App(): React.JSX.Element {
  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-[#0f172a] dark:bg-[#070d18] dark:text-[#f1f5f9] font-sans selection:bg-sky-500/20 selection:text-sky-900 dark:selection:bg-sky-500/30 dark:selection:text-sky-200 transition-colors duration-200">
      {/* Floating Glass Pill Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Manifesto />
        <Suspense fallback={<SectionFallback />}>
          <Chapters />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <BentoGrid />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <QuotesSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <InteractiveGallery />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <CinemaSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <AvatarsSection />
        </Suspense>
      </main>

      {/* Footer & Celebration CTA */}
      <Suspense fallback={null}>
        <FooterCTA />
      </Suspense>
    </div>
  );
}

export default App;
