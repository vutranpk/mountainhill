import { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid3X3, X } from 'lucide-react';
import { PHOTOS, ROOM_TIERS, UI_STRINGS } from '../../data/mountainhill';
import type { BookingPrefill, Locale, RoomTier } from '../../data/types';
import { RoomDetailDialog } from '../booking/RoomDetailDialog';
import { RoomSpecs } from '../ui/RoomSpecs';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { UnchartedButton } from '../ui/UnchartedButton';

interface GallerySpace {
  id: string;
  title: { vi: string; en: string };
  caption: { vi: string; en: string };
  photo: { src: string; alt: { vi: string; en: string } };
  imgClass?: string;
}

const LIGHTBOX_GALLERY: GallerySpace[] = [
  {
    id: 'balcony-mountain',
    title: { vi: 'Ban công hướng núi', en: 'Mountain Balcony' },
    caption: {
      vi: 'Cửa kính toàn phần mở thẳng ra sườn núi xanh và sương sớm mỗi sáng.',
      en: 'Floor-to-ceiling glass opening straight onto emerald ridges and morning mist.',
    },
    photo: PHOTOS.villaForest,
    imgClass: 'scale-[1.06] object-[center_62%]',
  },
  {
    id: 'garden-window',
    title: { vi: 'Phòng hướng vườn', en: 'Garden View Suite' },
    caption: {
      vi: 'Sàn gỗ ấm, cửa kính rộng đón trọn ánh sáng dịu và mảng xanh yên tĩnh.',
      en: 'Warm timber floors and wide windows framing quiet garden greenery.',
    },
    photo: PHOTOS.roomGarden,
  },
  {
    id: 'timber-balcony',
    title: { vi: 'Ban công gỗ hướng đồi', en: 'Hillside Timber Balcony' },
    caption: {
      vi: 'Trần gỗ tự nhiên ấm cúng cùng ban công riêng nhìn xuống đồi xanh Chiềng Mung.',
      en: 'Warm timber interiors with a private balcony overlooking Chieng Mung hills.',
    },
    photo: PHOTOS.roomBalcony,
  },
  {
    id: 'cloud-horizon',
    title: { vi: 'Biển mây Chiềng Mung', en: 'Chieng Mung Cloud Sea' },
    caption: {
      vi: 'Biển mây trắng bồng bềnh ôm lấy thung lũng cao nguyên lúc sáng sớm.',
      en: 'Seas of white clouds drifting through highland valleys at dawn.',
    },
    photo: PHOTOS.cloudSea,
  },
  {
    id: 'green-estate',
    title: { vi: 'Đồi xanh Chiềng Mung', en: 'Chieng Mung Hills' },
    caption: {
      vi: 'Lối mòn dạo bộ rợp bóng cây quanh khuôn viên đồi xanh trong lành.',
      en: 'Shaded hillside trails winding through calm green coffee hills.',
    },
    photo: PHOTOS.heroHighlands,
  },
  {
    id: 'golden-sunrise',
    title: { vi: 'Bình minh thung lũng', en: 'Valley Sunrise' },
    caption: {
      vi: 'Ánh nắng vàng rót xuống từng lớp đồi mây vùng cao Tây Bắc.',
      en: 'Golden morning light cascading across layered Northwest mountain mist.',
    },
    photo: PHOTOS.sunriseHills,
  },
  {
    id: 'highland-dusk',
    title: { vi: 'Chiều muộn Tây Bắc', en: 'Highland Dusk' },
    caption: {
      vi: 'Không khí se lạnh, ánh lửa ấm và sự tĩnh lặng khi mặt trời khuất núi.',
      en: 'Cool mountain air, quiet ridges, and warm fires as dusk falls.',
    },
    photo: PHOTOS.sapaRidge,
  },
  {
    id: 'misty-dawn',
    title: { vi: 'Sương sớm mùa hoa', en: 'Misty Blossom Dawn' },
    caption: {
      vi: 'Triền đồi phủ sương bảng lảng mỗi sáng mùa xuân tại Chiềng Mung.',
      en: 'Soft spring mist drifting across rolling hills in Chieng Mung.',
    },
    photo: PHOTOS.mistyDawn,
  },
];

interface RoomsShowcaseSectionProps {
  locale: Locale;
  onBookRoom: (prefill: BookingPrefill) => void;
}

/**
 * Rooms & Spaces Showcase (`#rooms`):
 * - Symmetric Editorial Pair (`lg:grid-cols-2`, equal `aspect-[4/3]` frames) reflecting 2 equal Standard tiers.
 * - Strict `0px` (`rounded-none`) imagery with photo-only pure CSS `:has()` zoom/blur hover.
 * - Keeps the complete 8-photo Gallery Grid & Lightbox `<dialog>` one click away.
 */
export function RoomsShowcaseSection({ locale, onBookRoom }: RoomsShowcaseSectionProps) {
  const [dialogMode, setDialogMode] = useState<'closed' | 'grid' | 'lightbox'>('closed');
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [detailRoom, setDetailRoom] = useState<RoomTier | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const t = UI_STRINGS[locale];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogMode !== 'closed' && !dialog.open) dialog.showModal();
    else if (dialogMode === 'closed' && dialog.open) dialog.close();
  }, [dialogMode]);

  const openLightbox = (idx: number) => {
    setLightboxIdx(idx);
    setDialogMode('lightbox');
  };

  const stepLightbox = (delta: number) => {
    setLightboxIdx((i) => (i + delta + LIGHTBOX_GALLERY.length) % LIGHTBOX_GALLERY.length);
  };

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const activeSpace = LIGHTBOX_GALLERY[lightboxIdx] ?? LIGHTBOX_GALLERY[0];

  return (
    <section id="rooms" className="relative z-10 bg-transparent py-20 text-arabica sm:py-28 lg:py-36">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Clean Editorial Header: Title left | Concise Description right */}
        <div
          data-reveal=""
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:gap-10"
        >
          <div data-parallax-title="">
            <SectionEyebrow className="mb-3.5">
              {locale === 'vi' ? 'Lưu trú' : 'Stay'}
            </SectionEyebrow>
            <h2 className="max-w-[14ch] font-display text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Chọn Không Gian Lưu Trú' : 'Stay Above The Hills'}
            </h2>
          </div>

          <p
            data-parallax-sub=""
            className="max-w-[40ch] font-sans text-[14px] leading-[1.6] text-umber sm:text-right"
          >
            {locale === 'vi'
              ? '15 phòng tiêu chuẩn hướng đồi xanh. Đặt trực tiếp từ 850.000₫/đêm, đã gồm ăn sáng.'
              : '15 standard keys facing the hills. Direct from 850,000₫/night, breakfast included.'}
          </p>
        </div>

        {/* Symmetric Editorial Pair: Equal 6/6 grid for 2 equal Standard room tiers */}
        <div className="group/rooms mt-12 grid grid-cols-1 gap-x-10 gap-y-14 lg:mt-16 lg:grid-cols-2 lg:items-start lg:gap-x-12">
          {ROOM_TIERS.map((tier, idx) => {
            const photo = PHOTOS[tier.photoId];

            return (
              <div
                key={tier.id}
                data-room-card=""
                data-parallax-item=""
                className="group/card relative hover:z-20 focus-within:z-20"
              >
                <article className="scale-100 opacity-100 blur-[0px] transition-[scale,opacity,filter] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[scale,opacity,filter] lg:group-has-[[data-room-card]:hover]/rooms:scale-[0.97] lg:group-has-[[data-room-card]:hover]/rooms:opacity-40 lg:group-has-[[data-room-card]:hover]/rooms:blur-[1.5px] lg:group-hover/card:!scale-[1.015] lg:group-hover/card:!opacity-100 lg:group-hover/card:!blur-[0px] lg:group-focus-within/card:!scale-[1.015] lg:group-focus-within/card:!opacity-100 lg:group-focus-within/card:!blur-[0px] motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:blur-[0px]">
                  {/* Photo Frame */}
                  <button
                    type="button"
                    data-cursor-label={locale === 'vi' ? 'XEM' : 'VIEW'}
                    onClick={() => setDetailRoom(tier)}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-none bg-sand text-left cursor-pointer lg:cursor-none"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt[locale]}
                      width={1600}
                      height={1000}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      data-parallax-inner=""
                      className={`h-full w-full object-cover will-change-transform ${
                        idx === 0 ? 'scale-[1.14] object-[center_62%]' : 'scale-[1.12] object-center'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-arabica-deep/80 via-arabica-deep/38 to-transparent"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-5 lg:p-6">
                      <RoomSpecs room={tier} locale={locale} tone="dark" compactMobile />
                    </div>
                  </button>

                  {/* Crisp Room Title, Quantity, Standalone Direct Price & 1-Line Summary */}
                  <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] font-semibold uppercase leading-[1.24] tracking-[-0.015em] text-arabica">
                          {tier.name[locale]}
                        </h3>
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-umber">
                          {tier.category[locale]}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[44ch] font-sans text-[14px] leading-[1.58] text-umber">
                        {tier.summary[locale]}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-4 sm:shrink-0 sm:flex-col sm:items-end sm:gap-2">
                      <div className="sm:text-right">
                        <p className="font-display text-[1.4rem] font-bold leading-none text-arabica tabular-nums">
                          {tier.rateNote[locale]}
                          <span className="ml-1 font-sans text-[12px] font-normal text-umber">
                            {locale === 'vi' ? '/ đêm' : '/ night'}
                          </span>
                        </p>
                        <p className="mt-1 font-sans text-[11px] text-umber">
                          {locale === 'vi' ? 'Đặt trực tiếp · gồm ăn sáng' : 'Direct rate · breakfast incl.'}
                        </p>
                      </div>

                      {/* Mobile quick view link (Desktop uses Glass Circle `VIEW` / `XEM` cursor) */}
                      <div className="lg:hidden">
                        <UnchartedButton
                          variant="link"
                          onClick={() => setDetailRoom(tier)}
                        >
                          {locale === 'vi' ? 'Xem' : 'View'}
                        </UnchartedButton>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full 8-Photo Gallery Grid & Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setDialogMode('closed')}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e)) setDialogMode('closed');
        }}
        onKeyDown={(e) => {
          if (dialogMode === 'lightbox') {
            if (e.key === 'ArrowRight') stepLightbox(1);
            if (e.key === 'ArrowLeft') stepLightbox(-1);
          }
        }}
        className="m-auto max-h-[90dvh] w-[min(94vw,1080px)] overflow-y-auto rounded-none bg-arabica-deep p-0 text-alabaster"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {dialogMode === 'grid' && (
          <div className="p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-alabaster/12 pb-4">
              <div>
                <h3 id={titleId} className="font-sans text-xl font-bold tracking-[-0.02em] text-alabaster">
                  {locale === 'vi' ? 'Thư viện Mountain Hill' : 'Mountain Hill Gallery'}
                </h3>
                <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.14em] text-crema">
                  {LIGHTBOX_GALLERY.length} {locale === 'vi' ? 'không gian & góc nhìn' : 'spaces & views'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDialogMode('closed')}
                autoFocus
                aria-label={t.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-alabaster/12 text-alabaster transition-colors hover:bg-brand-red cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {LIGHTBOX_GALLERY.map((space, idx) => (
                <button
                  key={space.id}
                  type="button"
                  data-cursor-label={locale === 'vi' ? 'XEM' : 'VIEW'}
                  onClick={() => openLightbox(idx)}
                  className="group relative aspect-[4/5] overflow-hidden rounded-none bg-arabica text-left cursor-pointer lg:cursor-none"
                >
                  <img
                    src={space.photo.src}
                    alt={space.photo.alt[locale]}
                    width={600}
                    height={750}
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${
                      space.imgClass ?? 'object-center'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-arabica-deep/80 via-transparent to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold text-alabaster">
                    {space.title[locale]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {dialogMode === 'lightbox' && (
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-arabica-deep sm:aspect-[16/10]">
              <img
                src={activeSpace.photo.src}
                alt={activeSpace.photo.alt[locale]}
                width={1600}
                height={1000}
                decoding="async"
                className={`h-full w-full object-cover ${activeSpace.imgClass ?? 'object-center'}`}
              />

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDialogMode('grid')}
                  aria-label={locale === 'vi' ? 'Xem dạng lưới' : 'Grid view'}
                  className="inline-flex h-10 items-center gap-1.5 rounded-md bg-alabaster/90 px-3.5 text-xs font-medium text-arabica backdrop-blur-sm transition-colors hover:bg-brand-red hover:text-alabaster cursor-pointer"
                >
                  <Grid3X3 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden sm:inline">{locale === 'vi' ? 'Tất cả' : 'All'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDialogMode('closed')}
                  autoFocus
                  aria-label={t.close}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-alabaster/90 text-arabica backdrop-blur-sm transition-colors hover:bg-brand-red hover:text-alabaster cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous photo'}
                className="absolute top-1/2 left-4 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-alabaster/90 text-arabica backdrop-blur-sm transition-colors hover:bg-brand-red hover:text-alabaster cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label={locale === 'vi' ? 'Ảnh tiếp' : 'Next photo'}
                className="absolute top-1/2 right-4 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md bg-alabaster/90 text-arabica backdrop-blur-sm transition-colors hover:bg-brand-red hover:text-alabaster cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <span className="absolute right-4 bottom-4 rounded-none bg-arabica-deep/78 px-3 py-1 font-sans text-[10px] tracking-[0.12em] text-alabaster">
                {`0${lightboxIdx + 1} / 0${LIGHTBOX_GALLERY.length}`}
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <h3 id={titleId} className="font-sans text-xl font-bold tracking-[-0.02em] text-alabaster">
                  {activeSpace.title[locale]}
                </h3>
                <p className="mt-1 max-w-[54ch] text-sm leading-[1.55] text-crema">
                  {activeSpace.caption[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDialogMode('closed');
                  onBookRoom({ mode: 'room', roomTierId: 'mountain-double' });
                }}
                className="inline-flex min-h-10 shrink-0 items-center justify-center self-start rounded-md bg-alabaster/90 px-5 text-xs font-semibold text-arabica backdrop-blur-sm transition-colors hover:bg-brand-red hover:text-alabaster cursor-pointer sm:self-center"
              >
                {t.bookNow}
              </button>
            </div>
          </div>
        )}
      </dialog>

      <RoomDetailDialog
        room={detailRoom}
        locale={locale}
        onClose={() => setDetailRoom(null)}
        onReserve={(roomId) => {
          setDetailRoom(null);
          window.setTimeout(() => {
            onBookRoom({ mode: 'room', roomTierId: roomId });
          }, 80);
        }}
      />
    </section>
  );
}
