import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Castle,
  Clock,
  ExternalLink,
  Home,
  Landmark,
  MapPin,
  Navigation,
  Palmtree,
} from 'lucide-react';
import { motion, MotionConfig, useInView, type Variants } from 'motion/react';
import {
  Map,
  MapArc,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  useMap,
} from '@/components/ui/map';
import { ADDRESS, MAPS_URL, OPERATING_HOURS } from '@/lib/constants';

type LngLat = [number, number];

/** SEMENTARA: titik tengah kota Pematangsiantar. GANTI dengan lokasi kos. */
const KOS = { name: 'Kos', lat: 2.9595, lng: 99.0687 };

type Destination = {
  id: string;
  name: string;
  icon: LucideIcon;
  lat: number;
  lng: number;
};

const DESTINATIONS: Destination[] = [
  { id: 'munich', name: 'Munich', icon: Landmark, lat: 48.1351, lng: 11.582 },
  { id: 'miami', name: 'Miami', icon: Palmtree, lat: 25.7617, lng: -80.1918 },
  { id: 'moskow', name: 'Moskow', icon: Castle, lat: 55.7558, lng: 37.6173 },
];

const ARC_COLOR = '#2563eb';

const START_VIEW = { center: [140, -10] as LngLat, zoom: 1.2 };
const END_VIEW = { center: [65, 30] as LngLat, zoom: 1.7 };

function distanceKm(from: LngLat, to: LngLat) {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(to[1] - from[1]);
  const dLng = toRad(to[0] - from[0]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from[1])) * Math.cos(toRad(to[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const kmFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });

const KOS_POINT: LngLat = [KOS.lng, KOS.lat];

const PLACES = DESTINATIONS.map((place) => ({
  ...place,
  distance: distanceKm(KOS_POINT, [place.lng, place.lat]),
})).sort((a, b) => a.distance - b.distance);

const ARCS = PLACES.map((place) => ({
  id: place.id,
  from: KOS_POINT,
  to: [place.lng, place.lat] as LngLat,
}));

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${KOS.lat},${KOS.lng}`;

function makeStars(count: number, seed: number, size: number) {
  let state = seed;
  const rand = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  return Array.from({ length: count }, () => {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const alpha = (0.45 + rand() * 0.55).toFixed(2);
    return `radial-gradient(${size}px ${size}px at ${x}% ${y}%, rgba(255,255,255,${alpha}) 50%, transparent 100%)`;
  }).join(',');
}

const SPACE_BASE = [
  'radial-gradient(circle at 50% 50%, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0.08) 32%, transparent 55%)',
  'radial-gradient(ellipse at 15% 10%, rgba(37,99,235,0.22), transparent 50%)',
  'radial-gradient(ellipse at 90% 85%, rgba(139,92,246,0.16), transparent 45%)',
  'linear-gradient(180deg, #05070f 0%, #0a1024 100%)',
].join(',');

const STARS_SMALL = makeStars(110, 7, 1);
const STARS_MEDIUM = makeStars(45, 1337, 1.5);
const STARS_LARGE = makeStars(18, 4242, 2.2);

function SpaceBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0" style={{ backgroundImage: SPACE_BASE }} />
      <div className="absolute inset-0" style={{ backgroundImage: STARS_SMALL }} />
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: STARS_MEDIUM }}
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ backgroundImage: STARS_LARGE }}
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const mapReveal: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const inView = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.15 },
} as const;

function FlyInOnView({ active }: { active: boolean }) {
  const { map, isLoaded } = useMap();

  useEffect(() => {
    if (!map || !isLoaded || !active) return;
    map.flyTo({
      center: END_VIEW.center,
      zoom: END_VIEW.zoom,
      duration: 3500,
      curve: 1.4,
      essential: false,
    });
  }, [map, isLoaded, active]);

  return null;
}

export default function LokasiSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const mapBoxRef = useRef<HTMLDivElement>(null);
  const mapVisible = useInView(mapBoxRef, { once: true, amount: 0.35 });

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="lokasi"
        aria-labelledby="lokasi-title"
        className="stack-section stack-lokasi scroll-mt-20 overflow-x-clip bg-cream font-sans"
      >
        <div className="mx-auto max-w-6xl px-3.5 py-12 sm:px-4 md:py-24">
          {/* Header */}
          <motion.header variants={stagger} {...inView}>
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary sm:text-xs"
            >
              Lokasi
            </motion.span>
            <motion.h2
              id="lokasi-title"
              variants={fadeUp}
              className="mt-3 text-2xl font-black tracking-[-0.03em] text-ink md:text-4xl"
            >
              Lokasi Kos
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-[52ch] text-sm leading-relaxed text-ink/65 md:text-base"
            >
              Mudah dijangkau dari kampus dan pusat kota Pematangsiantar.
            </motion.p>
          </motion.header>

          <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-5">
            {/* Kartu info */}
            <motion.div
              className="flex min-w-0 flex-col gap-5 rounded-sm border border-black/10 bg-white p-4 sm:gap-6 sm:p-6 lg:col-span-2"
              variants={stagger}
              {...inView}
            >
              <motion.div variants={fadeLeft} className="flex min-w-0 items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-black/10 bg-cream">
                  <MapPin className="size-[1.125rem] text-primary" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold tracking-tight text-ink">Alamat</p>
                  <p className="mt-1 break-words text-sm leading-relaxed text-ink/70">{ADDRESS}</p>
                </div>
              </motion.div>

              <motion.div variants={fadeLeft} className="flex min-w-0 items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-black/10 bg-cream">
                  <Clock className="size-[1.125rem] text-primary" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold tracking-tight text-ink">Jam Operasional</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{OPERATING_HOURS}</p>
                </div>
              </motion.div>

              <motion.div variants={fadeLeft} className="min-w-0">
                <div className="flex items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                    Jarak dari kos
                  </p>
                  <p className="shrink-0 text-[0.6875rem] font-medium text-ink/50">garis lurus</p>
                </div>
                <ul>
                  {PLACES.map(({ id, name, icon: Icon, distance }) => {
                    const isActive = activeId === id;
                    return (
                      <li
                        key={id}
                        onMouseEnter={() => setActiveId(id)}
                        onMouseLeave={() => setActiveId(null)}
                        onClick={() => setActiveId((prev) => (prev === id ? null : id))}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-sm border-b border-black/10 px-1.5 py-3 transition-[background-color] duration-200 ease-out sm:-mx-2 sm:gap-3 sm:px-2 ${
                          isActive ? 'bg-primary/[0.07]' : ''
                        }`}
                      >
                        <Icon
                          className={`size-[1.125rem] shrink-0 text-primary transition-transform duration-200 ease-out motion-reduce:transition-none ${
                            isActive ? '-translate-y-0.5' : ''
                          }`}
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                          {name}
                        </span>
                        <span className="shrink-0 text-sm font-bold tabular-nums text-ink">
                          ± {kmFormat.format(distance)} km
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>

              <motion.div variants={fadeLeft} className="mt-auto flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Petunjuk arah ke kos di Google Maps (buka di tab baru)"
                  className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-sm font-bold text-white transition-[background-color] duration-150 ease-out hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:min-h-0 sm:w-auto sm:px-5"
                >
                  <Navigation
                    className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <span>Petunjuk arah</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka di Google Maps (buka di tab baru)"
                  className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-black/15 px-4 py-2.5 text-sm font-bold text-ink transition-[background-color,border-color] duration-150 ease-out hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:min-h-0 sm:w-auto sm:px-5"
                >
                  <span>Google Maps</span>
                  <ExternalLink
                    className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </motion.div>

            {/* Peta globe dengan latar luar angkasa */}
            <motion.div
              ref={mapBoxRef}
              className="relative h-80 min-w-0 overflow-hidden rounded-sm border border-black/10 bg-[#05070f] sm:h-96 lg:col-span-3 lg:h-auto lg:min-h-[480px]"
              variants={mapReveal}
              {...inView}
            >
              <SpaceBackground />

              <div className="absolute inset-0 z-10">
                {/* ✅ Tag <Map> yang hilang — diperbaiki di sini */}
                <Map center={START_VIEW.center} zoom={START_VIEW.zoom}>
                  <FlyInOnView active={mapVisible} />

                  <MapArc
                    data={ARCS}
                    paint={{
                      'line-color': ARC_COLOR,
                      'line-width': 2,
                      'line-dasharray': [2, 2],
                    }}
                    interactive={false}
                  />

                  {PLACES.map(({ id, name, lng, lat }) => {
                    const isActive = activeId === id;
                    return (
                      <MapMarker key={id} longitude={lng} latitude={lat}>
                        <MarkerContent>
                          <div
                            className={`size-3 rounded-full border-2 border-white bg-primary shadow transition-transform duration-200 ease-out motion-reduce:transition-none ${
                              isActive ? 'scale-150' : ''
                            }`}
                          />
                          <MarkerLabel
                            position="top"
                            className={`rounded-sm px-1.5 py-0.5 text-[11px] font-semibold backdrop-blur transition-[background-color,color] duration-200 ${
                              isActive
                                ? 'bg-primary text-white'
                                : 'bg-background/80 text-foreground'
                            }`}
                          >
                            {name}
                          </MarkerLabel>
                        </MarkerContent>
                      </MapMarker>
                    );
                  })}

                  {/* Marker kos */}
                  <MapMarker longitude={KOS.lng} latitude={KOS.lat}>
                    <MarkerContent>
                      <div className="relative grid size-8 place-items-center">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 animate-ping rounded-sm bg-primary/40 motion-reduce:animate-none"
                        />
                        <span className="relative grid size-8 place-items-center rounded-sm border-2 border-white bg-primary shadow-lg">
                          <Home className="size-4 text-white" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                      </div>
                      <MarkerLabel
                        position="top"
                        className="rounded-sm bg-background/85 px-2 py-0.5 text-[11px] font-bold text-foreground backdrop-blur"
                      >
                        {KOS.name}
                      </MarkerLabel>
                    </MarkerContent>
                  </MapMarker>
                </Map>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}