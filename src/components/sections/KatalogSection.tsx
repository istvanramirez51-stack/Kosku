import { useCallback, useEffect, useMemo, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import RoomCard from '@/components/ui/RoomCard';
import FilterTab from '@/components/ui/FilterTab';
import { Badge } from '@/components/ui/badge';
import { useRooms } from '@/hooks/useRooms';
import { ROOM_TYPE_FILTERS } from '@/lib/constants';

export default function KatalogSection() {
  const { rooms, isLoading, source } = useRooms();
  const [activeType, setActiveType] = useState<string>('all');

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 'auto',
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedSnap, setSelectedSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const filtered = useMemo(
    () =>
      activeType === 'all'
        ? rooms
        : rooms.filter((room) => room.type_id === activeType),
    [rooms, activeType],
  );

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
    setSelectedSnap(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncCarouselState();
    emblaApi.on('select', syncCarouselState).on('reInit', syncCarouselState);
    return () => {
      emblaApi.off('select', syncCarouselState).off('reInit', syncCarouselState);
    };
  }, [emblaApi, syncCarouselState]);

  // Kembali ke awal setiap kali filter berganti
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0, true);
  }, [activeType, filtered.length, emblaApi]);

  const arrowButtonClass =
    'flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition-[background-color,opacity] duration-150 hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white';

  return (
    <section
      id="katalog"
      className="scroll-mt-20 overflow-x-clip bg-white font-sans"
    >
      <div className="mx-auto max-w-6xl px-3.5 py-12 sm:px-4 sm:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-5">
          <div>
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary sm:text-xs">
              Katalog
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-[-0.03em] text-ink md:text-4xl">
              Katalog Kamar
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm font-normal leading-relaxed text-ink/65 md:text-base">
              Pilih tipe kamar yang sesuai dengan kebutuhan dan budget kamu.
            </p>
          </div>

          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className={arrowButtonClass}
              aria-label="Kamar sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className={arrowButtonClass}
              aria-label="Kamar berikutnya"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="-mx-3.5 flex flex-nowrap gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {ROOM_TYPE_FILTERS.map((tab) => (
              <div key={tab.id} className="shrink-0">
                <FilterTab
                  label={tab.label}
                  active={activeType === tab.id}
                  onClick={() => setActiveType(tab.id)}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            {!isLoading && source === 'fallback' && (
              <Badge
                variant="outline"
                className="rounded-sm border-black/10 bg-cream px-2.5 py-1 text-xs font-bold tracking-tight text-ink/70"
              >
                Data contoh
              </Badge>
            )}
            {!isLoading && (
              <p className="text-xs font-semibold tabular-nums text-ink/55">
                {filtered.length} kamar
              </p>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="overflow-hidden rounded-sm border border-black/10 bg-white"
              >
                <div className="aspect-video animate-pulse bg-muted" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-full animate-pulse rounded bg-muted" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
                  <div className="h-8 w-full animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-sm border border-dashed border-black/15 bg-cream px-4 py-10 text-center sm:px-6 sm:py-12">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
              <SearchX className="h-5 w-5 text-ink/40" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <p className="text-sm font-bold text-ink">
              Belum ada kamar untuk tipe ini
            </p>
            <p className="max-w-[40ch] text-sm font-normal text-ink/65">
              Coba pilih tipe lain, atau chat admin untuk menanyakan
              ketersediaan terbaru.
            </p>
          </div>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Daftar kamar"
            className="mt-5 sm:mt-6"
          >
            {/* Viewport Embla */}
            <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
              <div className="-ml-3 flex touch-pan-y sm:-ml-4">
                {filtered.map((room, index) => (
                  <div
                    key={room.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} dari ${filtered.length}`}
                    className="min-w-0 shrink-0 grow-0 basis-[88%] pl-3 sm:basis-1/2 sm:pl-4 lg:basis-1/3"
                  >
                    <RoomCard room={room} />
                  </div>
                ))}
              </div>
            </div>

            {/* Indikator halaman */}
            {snapCount > 1 && (
              <div className="mt-4 flex flex-wrap justify-center gap-1 sm:mt-5 sm:gap-1.5">
                {Array.from({ length: snapCount }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(index)}
                    aria-label={`Ke halaman ${index + 1}`}
                    aria-current={index === selectedSnap}
                    className="group p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] duration-200 ease-out ${
                        index === selectedSnap
                          ? 'w-6 bg-primary'
                          : 'w-2 bg-black/15 group-hover:bg-black/30'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}