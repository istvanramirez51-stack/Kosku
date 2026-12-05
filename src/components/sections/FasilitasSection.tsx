import type { LucideIcon } from 'lucide-react';
import {
  BedDouble,
  CarFront,
  Lamp,
  ShowerHead,
  Utensils,
  WashingMachine,
  Wifi,
  Wind,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import kamarStandarImg from '@/assets/images/brobuaya.jpeg';
import kamarVipImg from '@/assets/images/bropaus.jpeg';

type Facility = { icon: LucideIcon; label: string; vipOnly?: boolean };

const FACILITIES: Facility[] = [
  { icon: Wifi,           label: 'WiFi' },
  { icon: BedDouble,      label: 'Kasur & lemari' },
  { icon: Lamp,           label: 'Meja & lampu belajar' },
  { icon: Utensils,       label: 'Dapur bersama' },
  { icon: WashingMachine, label: 'Area laundry' },
  { icon: CarFront,       label: 'Parkir motor/mobil' },
  { icon: Wind,           label: 'AC',                vipOnly: true },
  { icon: ShowerHead,     label: 'Kamar mandi dalam', vipOnly: true },
];

const STANDARD = FACILITIES.filter((f) => !f.vipOnly);
const VIP_ONLY  = FACILITIES.filter((f) =>  f.vipOnly);

const fadeIn   = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } } } as const;
const viewport = { once: true, amount: 0.1 } as const;

export default function FasilitasSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="fasilitas"
        aria-labelledby="fasilitas-title"
        className="scroll-mt-20 overflow-x-clip bg-cream font-sans"      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">

          {/* Header */}
          <motion.header
            variants={fadeIn} initial="hidden" whileInView="show" viewport={viewport}
            className="mb-8 sm:mb-10"
          >
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary sm:text-xs">
              Fasilitas
            </span>
            <h2 id="fasilitas-title" className="mt-3 text-2xl font-black tracking-[-0.03em] text-ink md:text-4xl">
              Fasilitas Kamar
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-ink/60 md:text-base">
              Semua yang kamu butuhkan untuk tinggal nyaman setiap hari.
            </p>
          </motion.header>

          {/* ✅ Dua card sebelahan — sm:grid-cols-2 */}
          <motion.div
            variants={fadeIn} initial="hidden" whileInView="show" viewport={viewport}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >

            {/* Card Standar */}
            <div className="flex flex-col overflow-clip rounded-2xl border border-black/[0.08] bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={kamarStandarImg}
                  alt="Kamar kos standar dengan kasur, lemari, serta meja belajar"
                  loading="lazy" decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold text-ink/40">Semua kamar</p>
                  <h3 className="mt-0.5 text-lg font-black tracking-tight text-ink">Fasilitas Standar</h3>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {STANDARD.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <Icon className="size-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                      <span className="text-sm text-ink/75">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card VIP */}
            <div className="flex flex-col overflow-clip rounded-2xl border border-ink bg-ink">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={kamarVipImg}
                  alt="Kamar kos VIP dengan AC dan kamar mandi dalam"
                  loading="lazy" decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold text-cream/40">Upgrade</p>
                  <h3 className="mt-0.5 text-lg font-black tracking-tight text-cream">Kamar VIP</h3>
                  <p className="mt-1 text-sm text-cream/55">Semua fasilitas standar, ditambah:</p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {VIP_ONLY.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <Icon className="size-4 shrink-0 text-cream/50" strokeWidth={1.75} aria-hidden="true" />
                      <span className="text-sm font-medium text-cream">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}