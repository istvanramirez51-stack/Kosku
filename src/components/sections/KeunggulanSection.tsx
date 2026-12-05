import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Wallet,
  Wifi,
} from 'lucide-react';
import Folder from '@/components/ui/Folder';

const DISTANCE_BARS = [90, 75, 95, 65, 85, 70, 88];

function getInitialDarkState(): boolean {
  if (typeof document === 'undefined') return true;
  return document.documentElement.classList.contains('dark');
}

export default function KeunggulanSection() {
  const { resolvedTheme, theme } = useTheme();
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (resolvedTheme === 'dark' || resolvedTheme === 'light') {
      setIsDark(resolvedTheme === 'dark');
    } else if (theme === 'dark' || theme === 'light') {
      setIsDark(theme === 'dark');
    } else {
      setIsDark(document.documentElement.classList.contains('dark'));
    }
  }, [resolvedTheme, theme]);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  const paperStyle = {
    backgroundColor: isDark ? '#121418' : '#ffffff',
    color: isDark ? '#ffffff' : '#09090b',
    backfaceVisibility: 'hidden' as const,
    WebkitFontSmoothing: 'antialiased' as const,
  };

  const folderItems = [
    {
      id: 'lokasi',
      title: 'Lokasi Strategis',
      content: (
        <div
          style={paperStyle}
          className="flex h-full w-full flex-col justify-between gap-2 p-3 text-left antialiased"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-xs font-semibold opacity-80">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-blue-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Lokasi</span>
            </span>
            <span className="text-xs font-bold text-[#2563EB] dark:text-blue-400">
              Strategis
            </span>
          </div>

          <div>
            <div className="text-lg font-black tracking-tight">3–5 Menit</div>
            <div className="text-xs opacity-70">Kampus ±3 mnt · Kota ±5 mnt</div>
          </div>

          <div className="flex h-7 items-end gap-1">
            {DISTANCE_BARS.map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%`, backgroundColor: '#2563EB' }}
                className="w-full rounded-[2px]"
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'wifi',
      title: 'WiFi Cepat & Terawat',
      content: (
        <div
          style={paperStyle}
          className="flex h-full w-full flex-col justify-between gap-2 p-3 text-left antialiased"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-xs font-semibold opacity-80">
              <Wifi
                className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-blue-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>WiFi &amp; Kamar</span>
            </span>
            <span className="text-xs font-bold text-[#2563EB] dark:text-blue-400">
              100%
            </span>
          </div>

          <div>
            <div className="text-lg font-black tracking-tight">24 Jam Stabil</div>
            <div className="text-xs opacity-70">Kamar AC · Bersih Rutin</div>
          </div>

          <div className="flex items-center justify-between text-xs font-medium">
            <span className="opacity-75">Siap huni</span>
            <span className="font-bold text-[#2563EB] dark:text-blue-400">
              Terawat
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 'aman',
      title: 'Aman & Transparan',
      content: (
        <div
          style={paperStyle}
          className="flex h-full w-full flex-col justify-between gap-2 p-3 text-left antialiased"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-xs font-semibold opacity-80">
              <Wallet
                className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-blue-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Tarif</span>
            </span>
            <span className="rounded-xs bg-[#2563EB]/15 px-1.5 py-0.5 text-[11px] font-bold text-[#2563EB] dark:text-blue-400">
              Rp 0 Pungli
            </span>
          </div>

          <div>
            <div className="text-lg font-black tracking-tight">
              Rp 950rb<span className="text-xs font-medium opacity-65">/bln</span>
            </div>
            <div className="text-xs opacity-70">Biaya jelas sejak awal</div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-medium opacity-80">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-blue-400"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>24 Jam</span>
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#2563EB] dark:text-blue-400">
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Aman</span>
            </span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="keunggulan"
      style={{
        backgroundColor: isDark ? '#0b0c0e' : '#ffffff',
        color: isDark ? '#ffffff' : '#09090b',
      }}
      className="stack-section stack-keunggulan flex w-full scroll-mt-20 flex-col items-center justify-center px-4 py-16 font-sans transition-colors duration-150 md:px-6"
    >
      <h2
        style={{ color: isDark ? '#ffffff' : '#09090b' }}
        className="text-center text-3xl font-black leading-tight tracking-[-0.03em] md:text-4xl"
      >
        Kenapa Pilih Kos Kami
      </h2>

      <p
        style={{
          color: isDark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(9, 9, 11, 0.65)',
        }}
        className="mt-3 max-w-2xl text-center text-sm font-normal leading-relaxed md:text-base"
      >
        Lokasi strategis di Pematangsiantar, fasilitas lengkap siap pakai, dan
        biaya sewa transparan sejak awal.
      </p>

      <div
        style={{
          backgroundColor: isDark
            ? 'rgba(255, 255, 255, 0.03)'
            : '#faf8f5',
          borderColor: isDark
            ? 'rgba(255, 255, 255, 0.12)'
            : 'rgba(0, 0, 0, 0.15)',
        }}
        className="mt-10 flex w-full max-w-4xl flex-col items-center justify-between gap-6 rounded-sm border p-5 sm:p-8"
      >
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
            Klik Folder Untuk Membuka
          </span>
          <h3
            style={{ color: isDark ? '#ffffff' : '#09090b' }}
            className="mt-1 text-xl font-extrabold tracking-[-0.02em] sm:text-2xl"
          >
            3 Keunggulan Utama Kos-Ku
          </h3>
          <p
            style={{
              color: isDark
                ? 'rgba(255, 255, 255, 0.7)'
                : 'rgba(9, 9, 11, 0.7)',
            }}
            className="mt-1.5 max-w-lg text-xs sm:text-sm"
          >
            Lokasi Strategis, WiFi Cepat &amp; Terawat, serta Aman &amp;
            Transparan dalam satu folder interaktif.
          </p>
        </div>

        <div className="flex min-h-[300px] w-full items-center justify-center py-6 sm:min-h-[350px] sm:py-8">
          <Folder
            mode="flap"
            variant="solid"
            layout="stack"
            color="#2563EB"
            paperColor={isDark ? '#121418' : '#ffffff'}
            tabPosition="right"
            openOn="click"
            label="Keunggulan Kos"
            items={folderItems}
            size={isMobile ? 0.95 : 1.15}
            frost={0}
            tilt={0.5}
            speed={1}
            bounce={0.55}
            peek
            intro
            draggable
            zoomOnClick
            theme={isDark ? 'dark' : 'light'}
          />
        </div>
      </div>
    </section>
  );
}