
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ThemeProvider } from 'next-themes';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Navbar from '@/components/layout/Navbar';
import StickyBottomBar from '@/components/layout/StickyBottomBar';
import HeroSection from '@/components/sections/HeroSection';
import KeunggulanSection from '@/components/sections/KeunggulanSection';
import FasilitasSection from '@/components/sections/FasilitasSection';
import KatalogSection from '@/components/sections/KatalogSection';
import LokasiSection from '@/components/sections/LokasiSection';
import FAQSection from '@/components/sections/FAQSection';
import Footer from '@/components/layout/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (shouldReduceMotion) return;

      const sections = gsap.utils.toArray<HTMLElement>(
        '.stack-section'
      );

      sections.forEach((section, index) => {
        const nextSection = sections[index + 1];

        if (!nextSection) return;

        gsap.to(section, {
          scale: 0.94,
          opacity: 0.65,
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: nextSection,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      ScrollTrigger.refresh();
    },
    {
      scope: mainRef,
      dependencies: [shouldReduceMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          ease: 'easeOut',
        }}
        className="min-h-screen bg-white pb-16 font-sans text-ink antialiased dark:bg-[#0b0c0e] dark:text-white md:pb-0"
      >
        <Navbar />

        <main ref={mainRef}>
          {/* Hero tidak ikut stacking */}
          <HeroSection />

          {/* Stacked sections */}
          <KeunggulanSection />
          <FasilitasSection />
          <KatalogSection />
          <LokasiSection />

          {/* Section normal */}
          <FAQSection />
        </main>

        <Footer />
        <StickyBottomBar />
      </motion.div>
    </ThemeProvider>
  );
}
