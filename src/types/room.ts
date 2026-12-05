export type RoomStatus = 'available' | 'occupied' | 'maintenance';

export interface Room {
  id: string;
  name: string;
  type_id: string | null;
  type_name: string;
  price_monthly: number;
  status: RoomStatus;
  facilities: string[];
  photo_url: string | null;
  is_featured: boolean;
}