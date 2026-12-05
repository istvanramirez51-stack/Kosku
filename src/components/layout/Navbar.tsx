import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  Moon02Icon,
  Sun03Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';

type ThemeMode = 'light' | 'dark';

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#katalog', label: 'Katalog' },
  { href: '#lokasi', label: 'Lokasi' },
  { href: '#faq', label: 'FAQ' },
];

const PILL_BLUE_GRADIENT = `
  linear-gradient(
    90deg,
    rgba(219, 234, 254, 0.9) 0%,
    rgba(147, 197, 253, 0.95) 50%,
    rgba(219, 234, 254, 0.9) 100%
  )
`.trim();

const SCROLL_LOCK_MS = 1200;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(NAV_LINKS[0].href);
  const [mounted, setMounted] = useState(false);
  const scrollLockRef = useRef<number | null>(null);

  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentMode: ThemeMode =
    mounted && resolvedTheme === 'light' ? 'light' : 'dark';
  const isDark = currentMode === 'dark';
  const nextMode: ThemeMode = isDark ? 'light' : 'dark';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLockRef.current !== null) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );

    NAV_LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);

    const el = document.getElementById(href.slice(1));
    if (!el) return;

    el.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (scrollLockRef.current !== null) {
      window.clearTimeout(scrollLockRef.current);
    }
    scrollLockRef.current = window.setTimeout(() => {
      scrollLockRef.current = null;
    }, SCROLL_LOCK_MS);

    const onScrollEnd = () => {
      window.removeEventListener('scrollend', onScrollEnd);
      if (scrollLockRef.current !== null) {
        window.clearTimeout(scrollLockRef.current);
        scrollLockRef.current = null;
      }
    };
    window.addEventListener('scrollend', onScrollEnd);
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        backgroundColor: isDark
          ? 'rgba(10, 10, 10, 0.88)'
          : 'rgba(255, 255, 255, 0.88)',
        color: isDark ? '#ffffff' : '#09090b',
        backgroundImage: `
          radial-gradient(ellipse at 10% 0%, rgba(37,99,235,0.06), transparent 55%),
          radial-gradient(ellipse at 90% 0%, rgba(147,197,253,0.10), transparent 55%)
        `,
      }}
      className="sticky top-0 z-50 border-b border-black/5 backdrop-blur-xl dark:border-white/10"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#beranda');
          }}
          style={{ color: isDark ? '#ffffff' : '#09090b' }}
          className="shrink-0 font-serif text-lg font-extrabold sm:text-xl"
        >
          {APP_NAME}
          <span className="text-primary">.</span>
        </a>

        <ul
          style={{
            backgroundColor: isDark
              ? 'rgba(255, 255, 255, 0.05)'
              : 'rgba(255, 255, 255, 0.65)',
            borderColor: isDark
              ? 'rgba(255, 255, 255, 0.1)'
              : 'rgba(0, 0, 0, 0.1)',
          }}
          className="hidden items-center gap-1 rounded-full border p-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  style={{
                    color: isActive
                      ? '#1e3a8a'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.78)'
                        : 'rgba(9, 9, 11, 0.75)',
                  }}
                  className={`relative z-10 inline-flex items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    isActive ? 'font-semibold' : ''
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full border border-blue-200/80 shadow-[0_2px_10px_rgba(37,99,235,0.30)]"
                      style={{ background: PILL_BLUE_GRADIENT }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            aria-label={`Mode: ${currentMode}. Ganti ke mode ${nextMode}`}
            onClick={() => setTheme(nextMode)}
            style={{
              color: isDark ? '#ffffff' : '#09090b',
              borderColor: isDark
                ? 'rgba(255, 255, 255, 0.16)'
                : 'rgba(0, 0, 0, 0.14)',
            }}
            className="shrink-0 overflow-hidden rounded-full active:scale-95"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentMode}
                initial={{ opacity: 0, scale: 0.75, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.75, rotate: 20 }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                className="inline-flex items-center justify-center"
              >
                <HugeiconsIcon
                  icon={isDark ? Moon02Icon : Sun03Icon}
                  strokeWidth={2}
                />
              </motion.span>
            </AnimatePresence>
          </Button>

          <div className="hidden sm:block">
            <InteractiveHoverButton
              type="button"
              onClick={() =>
                window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer')
              }
              aria-label="Chat Admin (buka di tab baru)"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>Chat Admin</span>
              </span>
            </InteractiveHoverButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            style={{ color: isDark ? '#ffffff' : '#09090b' }}
            className="inline-flex items-center justify-center rounded-md p-2 transition hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              backgroundColor: isDark
                ? 'rgba(10, 10, 10, 0.96)'
                : 'rgba(255, 255, 255, 0.96)',
            }}
            className="overflow-hidden border-t border-black/5 backdrop-blur-xl dark:border-white/10 lg:hidden"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeHref === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.18,
                        delay: 0.03 * index,
                        ease: 'easeOut',
                      }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        style={{
                          color: isActive
                            ? isDark
                              ? '#93c5fd'
                              : '#1d4ed8'
                            : isDark
                              ? 'rgba(255, 255, 255, 0.85)'
                              : '#09090b',
                        }}
                        className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? 'bg-blue-50 font-semibold dark:bg-blue-950/50'
                            : 'hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-black/5 pt-3 dark:border-white/10 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>Chat Admin</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}