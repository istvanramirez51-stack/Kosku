import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Wifi,
  Wind,
  Wallet,
} from 'lucide-react';
import { useTheme } from 'next-themes';

import { PointerHighlight } from '@/components/velora/pointer-highlight';
import { TwistingRibbon } from '@/components/ui/twisting-ribbon';
import { GlowButton } from '@/components/glow-button';

import { APP_TAGLINE } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const HIGHLIGHTS = [
  { icon: Wallet, label: 'Mulai Rp 950rb/bulan' },
  { icon: Wifi, label: 'WiFi tersedia' },
  { icon: Wind, label: 'Kamar ber-AC' },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const BG_DARK = '#0b0c0e';
const BG_LIGHT = '#ffffff';

const RIBBON_DIM_DARK = 'rgba(11, 12, 14, 0.65)';
const RIBBON_DIM_LIGHT = 'rgba(255, 255, 255, 0.75)';

function getInitialDarkState(): boolean {
  if (typeof document === 'undefined') return true;
  return document.documentElement.classList.contains('dark');
}

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { resolvedTheme, theme } = useTheme();
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    if (resolvedTheme === 'dark' || resolvedTheme === 'light') {
      setIsDark(resolvedTheme === 'dark');
      return;
    }
    if (theme === 'dark' || theme === 'light') {
      setIsDark(theme === 'dark');
      return;
    }
    setIsDark(document.documentElement.classList.contains('dark'));
  }, [resolvedTheme, theme]);

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 12 },
    animate: shouldReduceMotion ? false : { opacity: 1, y: 0 },
    transition: {
      duration: 0.45,
      delay,
      ease: SMOOTH_EASE,
    } as const,
  });

  return (
    <section
      id="beranda"
      style={{
        backgroundColor: isDark ? BG_DARK : BG_LIGHT,
        color: isDark ? '#ffffff' : '#0f172a',
      }}
      className="relative isolate flex min-h-[500px] items-center overflow-hidden font-sans sm:min-h-[560px]"
    >
      {!shouldReduceMotion && (
        <>
          {/* Lapisan 0: ribbon WebGL, opacity penuh, layer GPU sendiri */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 transform-gpu will-change-transform"
          >
            <TwistingRibbon className="h-full w-full rounded-none" />
          </div>

          {/* Lapisan 1: peredup ribbon (pengganti opacity) */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: isDark ? RIBBON_DIM_DARK : RIBBON_DIM_LIGHT,
            }}
            className="pointer-events-none absolute inset-0 z-[1]"
          />
        </>
      )}

      {/* Lapisan 10: konten */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-3.5 py-12 text-center sm:px-4 md:py-24">
        <div className="flex flex-col items-center">
          {/* Location Badge */}
          <motion.span
            {...fadeUp(0.04)}
            style={{
              backgroundColor: isDark ? 'rgba(23, 23, 23, 0.9)' : '#ffffff',
              color: isDark ? '#f5f5f5' : '#171717',
              borderColor: isDark
                ? 'rgba(255, 255, 255, 0.2)'
                : 'rgba(0, 0, 0, 0.15)',
            }}
            className="inline-flex max-w-full items-center gap-1.5 rounded-sm border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider sm:px-3.5 sm:text-xs"
          >
            <MapPin
              className={`h-3.5 w-3.5 shrink-0 ${
                isDark ? 'text-blue-400' : 'text-[#2563EB]'
              }`}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span className="truncate">Pematangsiantar, Sumatra Utara</span>
          </motion.span>

          {/* Hero Heading */}
          <motion.h1
            {...fadeUp(0.1)}
            style={{ color: isDark ? '#ffffff' : '#09090b' }}
            className="mt-4 max-w-[16ch] text-[2rem] font-black leading-[1.04] tracking-[-0.03em] sm:mt-5 sm:max-w-[18ch] sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.035em] md:text-6xl"
          >
            <span style={{ color: isDark ? '#ffffff' : '#09090b' }}>
              Kos{' '}
            </span>
            <PointerHighlight
              rectangleClassName={
                isDark
                  ? 'border-blue-400 bg-blue-500/15 rounded-xs'
                  : 'border-[#2563EB] bg-[#2563EB]/10 rounded-xs'
              }
              pointerClassName={isDark ? 'text-blue-400' : 'text-[#2563EB]'}
            >
              <span
                style={{ color: isDark ? '#ffffff' : '#09090b' }}
                className="font-black"
              >
                Nyaman &amp; Aman
              </span>
            </PointerHighlight>
            <span style={{ color: isDark ? '#ffffff' : '#09090b' }}>
              {' '}
              untuk Kamu
            </span>
          </motion.h1>

          {/* Hero Description */}
          <motion.p
            {...fadeUp(0.16)}
            style={{
              color: isDark ? 'rgba(255, 255, 255, 0.78)' : '#404040',
            }}
            className="mt-4 max-w-[36ch] text-sm font-normal leading-relaxed sm:mt-5 sm:max-w-[44ch] sm:text-base md:text-lg"
          >
            {APP_TAGLINE}
          </motion.p>

          {/* Hero Buttons */}
          <motion.div
            {...fadeUp(0.22)}
            className="mt-6 flex w-full max-w-xs flex-col items-stretch justify-center gap-2.5 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3"
          >
            <GlowButton
              href={buildWhatsAppUrl()}
              autoplay
              className="h-11 w-full rounded-sm px-5 text-sm font-bold tracking-tight whitespace-nowrap sm:h-12 sm:w-auto"
            >
              <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>Chat WhatsApp</span>
              </span>
            </GlowButton>

            <a
              href="#katalog"
              style={{
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.08)'
                  : '#ffffff',
                color: isDark ? '#ffffff' : '#171717',
                borderColor: isDark
                  ? 'rgba(255, 255, 255, 0.22)'
                  : 'rgba(0, 0, 0, 0.15)',
              }}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border px-5 text-sm font-bold tracking-tight whitespace-nowrap transition-[filter] duration-150 ease-out hover:brightness-95 dark:hover:brightness-110 sm:h-12 sm:w-auto"
            >
              <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <span>Lihat Katalog</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </span>
            </a>
          </motion.div>

          {/* Highlight Features */}
          <motion.ul
            {...fadeUp(0.28)}
            className="mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:mt-9 sm:gap-2"
          >
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                style={{
                  backgroundColor: isDark
                    ? 'rgba(23, 23, 23, 0.9)'
                    : '#ffffff',
                  color: isDark ? '#f5f5f5' : '#171717',
                  borderColor: isDark
                    ? 'rgba(255, 255, 255, 0.2)'
                    : 'rgba(0, 0, 0, 0.15)',
                }}
                className="flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[11px] font-bold tracking-tight sm:px-3 sm:py-1.5 sm:text-xs"
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isDark ? 'text-blue-400' : 'text-[#2563EB]'
                  }`}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}