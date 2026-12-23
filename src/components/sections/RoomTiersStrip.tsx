import { ROOM_TIERS } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import { UnchartedButton } from '../ui/UnchartedButton';

interface RoomTiersStripProps {
  locale: Locale;
  onBookRoom: (prefill: BookingPrefill) => void;
}

/**
 * Compact Architectural Hairline Index for the 3 Core Room Categories:
 * Closes the homepage conversion dead zone without turning the page into a card wall.
 */
export function RoomTiersStrip({ locale, onBookRoom }: RoomTiersStripProps) {
  return (
    <section
      aria-labelledby="room-tiers-heading"
      className="border-t border-arabica/12 bg-parchment py-14 text-arabica sm:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-umber">
              {locale === 'vi' ? 'HẠNG PHÒNG CHÍNH' : 'ROOM CATEGORIES'} · 03
            </p>
            <h2
              id="room-tiers-heading"
              className="mt-1.5 font-sans text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.025em] text-arabica"
            >
              {locale === 'vi' ? 'Chọn không gian lưu trú' : 'Choose your stay'}
            </h2>
          </div>
          <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-umber">
            {locale === 'vi'
              ? 'Check-in 14:00 · Check-out 12:00'
              : 'Check-in 14:00 · Check-out 12:00'}
          </p>
        </div>

        <ul className="divide-y divide-arabica/12 border-y border-arabica/12">
          {ROOM_TIERS.map((tier) => (
            <li
              key={tier.id}
              className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors duration-200 hover:bg-arabica/[0.02] sm:grid-cols-12 sm:gap-4 sm:py-6"
            >
              <span className="hidden font-sans text-[11px] text-umber sm:col-span-1 sm:block">
                {tier.index}
              </span>

              <div className="sm:col-span-4">
                <h3 className="font-sans text-[19px] font-bold leading-snug tracking-[-0.015em] text-arabica">
                  {tier.name[locale]}
                </h3>
                <p className="mt-0.5 text-[13px] leading-[1.5] text-umber">
                  {tier.summary[locale]}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-[11px] uppercase tracking-[0.06em] text-umber sm:col-span-4 sm:justify-center">
                <span>{tier.bedConfig[locale]}</span>
                <span>·</span>
                <span>{tier.capacity[locale]}</span>
                <span>·</span>
                <span>{tier.view[locale]}</span>
              </div>

              <div className="pt-1 sm:col-span-3 sm:flex sm:justify-end sm:pt-0">
                <UnchartedButton
                  variant="dark"
                  size="sm"
                  onClick={() => onBookRoom({ mode: 'room', roomTierId: tier.id })}
                >
                  {locale === 'vi' ? 'Đặt phòng này' : 'Book room'}
                </UnchartedButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
