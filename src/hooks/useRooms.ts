import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { FALLBACK_ROOMS } from '@/data/fallback';
import type { Room, RoomStatus } from '@/types/room';

export type RoomsSource = 'supabase' | 'fallback';

interface UseRoomsResult {
  rooms: Room[];
  isLoading: boolean;
  isStale: boolean;
  source: RoomsSource;
}

export function useRooms(): UseRoomsResult {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [isStale, setIsStale] = useState(!isSupabaseConfigured);
  const [source, setSource] = useState<RoomsSource>(
    isSupabaseConfigured ? 'supabase' : 'fallback',
  );

  useEffect(() => {
    let cancelled = false;

    const applyFallback = () => {
      if (cancelled) return;
      setRooms(FALLBACK_ROOMS);
      setIsLoading(false);
      setIsStale(true);
      setSource('fallback');
    };

    if (!isSupabaseConfigured || !supabase) {
      applyFallback();
      return;
    }

    const timeout = window.setTimeout(applyFallback, 8000);

    (async () => {
      try {
        const { data, error } = await supabase
          .from('rooms')
          .select('*, room_types(name)')
          .eq('status', 'available')
          .order('price_monthly', { ascending: true });

        if (cancelled) return;
        if (error || !data || data.length === 0) {
          throw error ?? new Error('No rooms returned');
        }

        const mapped: Room[] = data.map(
          (row: Record<string, unknown> & { room_types?: unknown }) => {
            const rt = row.room_types;
            const typeName = Array.isArray(rt)
              ? ((rt[0] as { name?: string } | undefined)?.name ?? '-')
              : ((rt as { name?: string } | undefined)?.name ?? '-');

            return {
              id: String(row.id),
              name: String(row.name ?? 'Kamar'),
              type_id: (row.type_id as string | null) ?? null,
              type_name: typeName,
              price_monthly: Number(row.price_monthly ?? 0),
              status: (row.status as RoomStatus) ?? 'available',
              facilities: (row.facilities as string[]) ?? [],
              photo_url: (row.photo_url as string | null) ?? null,
              is_featured: Boolean(row.is_featured),
            };
          },
        );

        setRooms(mapped);
        setIsLoading(false);
        setIsStale(false);
        setSource('supabase');
      } catch {
        applyFallback();
      } finally {
        window.clearTimeout(timeout);
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  return { rooms, isLoading, isStale, source };
}