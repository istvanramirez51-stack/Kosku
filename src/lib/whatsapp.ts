import { WA_DEFAULT_MESSAGE } from './constants';

export function buildWhatsAppUrl(message?: string): string {
  const number = (import.meta.env.VITE_WA_NUMBER ?? '').replace(/\D/g, '');
  const text = encodeURIComponent(message ?? WA_DEFAULT_MESSAGE);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}