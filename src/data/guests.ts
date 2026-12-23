import type { Locale } from './types';

export interface GuestProfile {
  id: string;
  name: string;
  initials: string;
  rating: number;
  meta: Record<Locale, string>;
  avatarBgClass: string;
  /** Replace with real verified guest avatar URL when available. */
  avatarUrl?: string;
}

/**
 * Editable placeholder guest profiles shared between `#notes` reviews and Hero avatar stack.
 * NOTE: Replace names, ratings, avatarUrl, and GUEST_COUNT_LABEL with verified guest data before launch.
 */
export const GUEST_PROFILES: GuestProfile[] = [
  {
    id: 'g-1',
    name: 'Minh Anh',
    initials: 'MA',
    rating: 5,
    meta: { vi: 'Hà Nội · Tháng 11, 2026', en: 'Hanoi · November 2026' },
    avatarBgClass: 'bg-arabica text-alabaster',
    avatarUrl:
      'https://images.unsplash.com/photo-1747625119965-1f7f7e754f43?w=160&h=160&fit=crop&crop=faces&q=80',
  },
  {
    id: 'g-2',
    name: 'Duc Huy',
    initials: 'DH',
    rating: 5,
    meta: { vi: 'Hà Nội · Tháng 10, 2026', en: 'Hanoi · October 2026' },
    avatarBgClass: 'bg-umber text-alabaster',
    avatarUrl:
      'https://images.unsplash.com/photo-1676697049085-10340af54f9d?w=160&h=160&fit=crop&crop=faces&q=80',
  },
  {
    id: 'g-3',
    name: 'Lan Phuong',
    initials: 'LP',
    rating: 5,
    meta: { vi: 'Hải Phòng · Tháng 9, 2026', en: 'Hai Phong · September 2026' },
    avatarBgClass: 'bg-brand-red text-alabaster',
    avatarUrl:
      'https://images.unsplash.com/photo-1767603539928-e6f2cbc30651?w=160&h=160&fit=crop&crop=faces&q=80',
  },
  {
    id: 'g-4',
    name: 'Hoang Nam',
    initials: 'HN',
    rating: 5,
    meta: { vi: 'TP. Hồ Chí Minh · Tháng 8, 2026', en: 'Ho Chi Minh City · August 2026' },
    avatarBgClass: 'bg-arabica-deep text-alabaster',
    avatarUrl:
      'https://images.unsplash.com/photo-1767604014263-e478729ed4d4?w=160&h=160&fit=crop&crop=faces&q=80',
  },
  {
    id: 'g-5',
    name: 'Thu Ha',
    initials: 'TH',
    rating: 5,
    meta: { vi: 'Đà Nẵng · Tháng 7, 2026', en: 'Da Nang · July 2026' },
    avatarBgClass: 'bg-arabica/80 text-alabaster',
    avatarUrl:
      'https://images.unsplash.com/photo-1767603753488-51a02164bc9b?w=160&h=160&fit=crop&crop=faces&q=80',
  },
];

/** Placeholder social-proof rating & count badge — replace with verified Google Maps figures before publishing. */
export const GUEST_RATING = '4.9';
export const GUEST_MORE_BADGE = '+4K';
export const GUEST_SOCIAL_PROOF: Record<Locale, string> = {
  vi: 'Đọc cảm nhận khách →',
  en: 'Read guest stories →',
};
