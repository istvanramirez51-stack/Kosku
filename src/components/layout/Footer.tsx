import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { Clock, MapPin } from 'lucide-react';
import { APP_NAME, ADDRESS, OPERATING_HOURS } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const FOOTER_LINKS = [
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#katalog', label: 'Katalog' },
  { href: '#faq', label: 'FAQ' },
];

const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: '#beranda' },
  { label: 'WHATSAPP', href: buildWhatsAppUrl(), external: true },
  { label: 'LOKASI', href: '#lokasi' },
  { label: 'FAQ', href: '#faq' },
];

// ✅ Hitung sekali di luar komponen — tidak perlu new Date() setiap render
const CURRENT_YEAR = new Date().getFullYear();

// ✅ Variants shared — definisikan sekali, pakai ulang di semua motion
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

// ✅ Satu viewport config untuk semua motion children
const viewport = { once: true, amount: 0.1 } as const;

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer
      className={[
        'relative flex min-h-screen w-full flex-col justify-between',
        'border-t border-black/10 bg-white font-sans text-ink antialiased',
        'selection:bg-primary selection:text-white',
        // ✅ overflow-clip, bukan overflow-hidden:
        //    clip = potong visual saja, tidak ganggu sticky/transform animasi
        'overflow-clip',
      ].join(' ')}
    >
      {/* Background Image & Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="https://assets.watermelon.sh/footer-24.avif"
          alt=""
          aria-hidden="true"
          // ✅ lazy + async: tidak diunduh sampai footer hampir terlihat
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-bottom opacity-25 dark:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-white/40" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-6 pt-16 pb-[calc(5rem+env(safe-area-inset-bottom))] md:px-12 md:py-20 lg:py-24">

        {/* ✅ Top Section — satu motion parent dengan stagger, bukan 2 motion terpisah */}
        <motion.div
          className="flex flex-col gap-12 md:flex-row md:justify-between lg:gap-24"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
          >
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-black/55 dark:text-zinc-400">
              Navigasi
            </p>
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-3xl font-semibold tracking-tight text-black transition-opacity hover:opacity-70 sm:text-4xl"
              >
                {link.label}
              </a>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-sm flex-col md:max-w-md"
          >
            <p className="mb-4 text-xl font-medium text-ink md:text-2xl">
              Kos nyaman, aman, dan terjangkau untuk mahasiswa &amp; pekerja.
            </p>

            <div className="mb-8 flex flex-col gap-2.5 text-sm text-black/80 dark:text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-blue-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{ADDRESS}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 shrink-0 text-primary dark:text-blue-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Jam operasional: {OPERATING_HOURS}</span>
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="relative flex items-center justify-between border-b border-black/25 pb-4 transition-colors focus-within:border-black"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Email untuk info kamar tersedia"
                className="w-full bg-transparent text-lg text-ink placeholder-black/45 outline-none dark:placeholder-zinc-500"
              />
              <button
                type="submit"
                aria-label="Kirim email"
                className="text-black/65 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} className="size-6" />
              </button>
            </form>

            {submitted && (
              <p className="mt-2.5 text-xs font-medium text-primary dark:text-blue-400">
                Terima kasih! Kami akan mengabari saat info terbaru tersedia.
              </p>
            )}
          </motion.div>
        </motion.div>

        {/* ✅ Middle Section — digabung dalam parent stagger di atas, atau berdiri sendiri tapi shared viewport */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 mb-12 flex items-center justify-between md:mt-24 md:mb-16"
        >
          <div className="hidden h-px flex-1 bg-black/15 md:mr-16 md:block lg:mr-32" />
          <div className="flex w-full flex-wrap items-center justify-between gap-6 sm:gap-8 md:w-auto md:justify-end lg:gap-12">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-black/80 transition-colors hover:text-black dark:text-zinc-200 dark:hover:text-white sm:text-sm"
              >
                {item.label}
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </div>
        </motion.div>

        {/* ✅ Bottom Section — satu motion untuk SVG + meta, bukan dua motion terpisah */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-auto flex flex-col gap-6"
        >
          <div className="w-full">
            <svg
              viewBox="0 0 1040 200"
              className="h-auto w-full fill-current text-black"
              aria-hidden="true"
              preserveAspectRatio="xMidYMid meet"
            >
              <path d="M0 0 H200 V200 H160 V68 L28 200 L0 172 L132 40 H0 V0 Z" />
              <text
                x="245"
                y="185"
                fontSize="210"
                fontWeight="bold"
                fontFamily="inherit"
                letterSpacing="-0.02em"
                textLength="795"
                lengthAdjust="spacingAndGlyphs"
              >
                {APP_NAME.toUpperCase()}
              </text>
            </svg>
            <span className="sr-only">{APP_NAME}</span>
          </div>

          {/* Footer Meta — ✅ digabung dalam satu motion parent di atas */}
          <div className="flex flex-col items-start justify-between gap-4 text-sm text-black/80 dark:text-zinc-200 md:flex-row md:items-end">
            <p className="max-w-3xl leading-relaxed">
              © {CURRENT_YEAR} {APP_NAME}. Seluruh hak cipta dilindungi.
            </p>
            <div className="flex items-center gap-8 whitespace-nowrap font-medium">
              <a href="#lokasi" className="transition-colors hover:text-black dark:hover:text-white">
                Lokasi
              </a>
              <a href="#faq" className="transition-colors hover:text-black dark:hover:text-white">
                Kebijakan &amp; FAQ
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}