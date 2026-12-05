import { BedDouble, Building2, MessageCircle } from 'lucide-react';
import type { Room } from '@/types/room';
import { formatIDR } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/badge';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  const waUrl = buildWhatsAppUrl(
    `Halo, saya tertarik dengan ${room.name} (${formatIDR(room.price_monthly)}/bulan). Apakah masih tersedia?`,
  );

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-200 ease-out hover:shadow-md">
      <div className="relative aspect-video w-full bg-muted">
        {room.photo_url ? (
          <img
            src={room.photo_url}
            alt={room.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Building2 className="h-10 w-10 text-black/15" strokeWidth={1.75} />
          </div>
        )}
        {room.is_featured && (
          <div className="absolute left-3 top-3">
            <Badge variant="primary">Pilihan</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-base font-bold text-ink">{room.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-ink/60">
            <BedDouble className="h-3.5 w-3.5" strokeWidth={1.75} />
            Tipe {room.type_name}
          </p>
        </div>

        <p className="text-sm tabular-nums font-bold text-primary-700">
          {formatIDR(room.price_monthly)}
          <span className="text-xs font-medium text-ink/60"> /bulan</span>
        </p>

        {room.facilities.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {room.facilities.slice(0, 3).map((facility) => (
              <li
                key={facility}
                className="rounded-full bg-black/5 px-2.5 py-1 text-[11px] text-ink/70"
              >
                {facility}
              </li>
            ))}
          </ul>
        )}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition duration-200 ease-out hover:bg-primary-700"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
          Tanya Kamar Ini
        </a>
      </div>
    </article>
  );
}