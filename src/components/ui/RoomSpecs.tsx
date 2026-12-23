import { BedDouble, Maximize2, Mountain, Users } from 'lucide-react';
import type { Locale, RoomTier } from '../../data/types';

interface RoomSpecsProps {
  room: RoomTier;
  locale: Locale;
  tone?: 'light' | 'dark';
  compactMobile?: boolean;
  className?: string;
}

function getShortBed(room: RoomTier, locale: Locale): string {
  if (room.id === 'mountain-double') return locale === 'vi' ? '1 Giường lớn' : '1 King Bed';
  if (room.id === 'garden-twin') return locale === 'vi' ? '2 Giường đơn' : '2 Twin Beds';
  return locale === 'vi' ? 'Gia đình' : 'Family Beds';
}

function getShortView(room: RoomTier, locale: Locale): string {
  if (room.id === 'highland-family') return locale === 'vi' ? 'Núi & vườn' : 'Hills & garden';
  return locale === 'vi' ? 'Ban công núi' : 'Balcony';
}

/**
 * Single shared Room Specs Grid used identically across:
 * - Homepage `#rooms` (overlaid at photo bottom with `tone="dark"`)
 * - Popup `RoomDetailDialog` (`tone="light"`)
 * - Subpage `StayPage` (`tone="light"`)
 */
export function RoomSpecs({
  room,
  locale,
  tone = 'light',
  compactMobile = false,
  className = '',
}: RoomSpecsProps) {
  const isDark = tone === 'dark';
  const iconClass = isDark ? 'text-alabaster/75' : 'text-umber';
  const labelClass = isDark ? 'text-alabaster/70' : 'text-umber';
  const valueClass = isDark ? 'text-alabaster' : 'text-arabica';

  const items = [
    {
      key: 'guests',
      icon: Users,
      label: locale === 'vi' ? 'Khách' : 'Guests',
      value: room.capacity[locale],
    },
    {
      key: 'area',
      icon: Maximize2,
      label: locale === 'vi' ? 'Diện tích' : 'Area',
      value: room.areaNote[locale],
    },
    {
      key: 'bed',
      icon: BedDouble,
      label: locale === 'vi' ? 'Giường' : 'Bed',
      value: getShortBed(room, locale),
    },
    {
      key: 'view',
      icon: Mountain,
      label: locale === 'vi' ? 'Tầm nhìn' : 'View',
      value: getShortView(room, locale),
    },
  ];

  return (
    <dl
      className={
        compactMobile
          ? `flex flex-wrap items-start justify-between gap-x-4 gap-y-2 sm:justify-start sm:gap-x-10 ${className}`.trim()
          : `grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-start sm:gap-x-9 ${className}`.trim()
      }
    >
      {items.map(({ key, icon: Icon, label, value }) => (
        <div key={key} className="min-w-0">
          <dt
            className={`flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.12em] ${labelClass}`}
          >
            <Icon className={`h-3 w-3 shrink-0 ${iconClass}`} strokeWidth={1.7} aria-hidden="true" />
            <span className={compactMobile ? 'hidden truncate sm:inline' : 'truncate'}>{label}</span>
          </dt>
          <dd
            className={`mt-1 truncate font-display font-semibold leading-[1.25] tabular-nums ${
              compactMobile ? 'text-[12px] sm:text-[14px]' : 'text-[13.5px] sm:text-[14px]'
            } ${valueClass}`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
