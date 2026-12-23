import { Phone } from 'lucide-react';
import { SITE_META, UI_STRINGS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';

interface MobileBottomBarProps {
  locale: Locale;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function MobileBottomBar({ locale, onOpenBooking }: MobileBottomBarProps) {
  const t = UI_STRINGS[locale];

  return (
    <div className="fixed inset-x-3 bottom-3 z-30 rounded-full border border-arabica/15 bg-parchment/95 p-1.5 shadow-sm backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-1.5">
        <a
          href={`tel:${SITE_META.phones[1].replace(/[^+\d]/g, '')}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-arabica/20 bg-alabaster px-4 text-xs font-semibold text-arabica"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>{t.callDesk}</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking({ mode: 'room', roomTierId: 'mountain-double' })}
          className="inline-flex min-h-11 flex-[1.35] items-center justify-center rounded-full bg-brand-red px-4 text-xs font-semibold text-alabaster"
        >
          {t.bookNow}
        </button>
      </div>
    </div>
  );
}
