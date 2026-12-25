import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Minus, Phone, Plus, X } from 'lucide-react';
import { ROOM_TIERS, SITE_META, STAY_PACKAGES } from '../../data/mountainhill';
import type {
  BookingInquiryPayload,
  BookingPackageId,
  BookingPrefill,
  BookingResponse,
  Locale,
  RoomTierId,
} from '../../data/types';
import { submitPrototypeBooking } from '../../services/bookingAdapter';
import { Button } from '../ui/Button';

interface BookingDialogProps {
  open: boolean;
  locale: Locale;
  prefill: BookingPrefill;
  onClose: () => void;
}

/**
 * Streamlined High-Conversion Reservation Drawer (`<dialog>`):
 * Just 4 fast steps so guests finish in < 15 seconds:
 * 1) Room / Package dropdown · 2) Check-in / Check-out + Guests · 3) Name & Phone · 4) Optional quick note.
 */
export function BookingDialog({ open, locale, prefill, onClose }: BookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();

  // Combined selection key: `room:<id>` or `pkg:<id>`
  const initialSelection =
    prefill.mode === 'package' && prefill.packageId
      ? `pkg:${prefill.packageId}`
      : `room:${prefill.roomTierId ?? 'mountain-double'}`;

  const [selection, setSelection] = useState<string>(initialSelection);
  const [checkInDate, setCheckInDate] = useState<string>(prefill.checkInDate ?? '');
  const [checkOutDate, setCheckOutDate] = useState<string>(prefill.checkOutDate ?? '');
  const [guests, setGuests] = useState<number>(prefill.guests ?? 2);
  const [fullName, setFullName] = useState<string>('');
  const [phoneOrZalo, setPhoneOrZalo] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [response, setResponse] = useState<BookingResponse | null>(null);

  useEffect(() => {
    setSelection(
      prefill.mode === 'package' && prefill.packageId
        ? `pkg:${prefill.packageId}`
        : `room:${prefill.roomTierId ?? 'mountain-double'}`
    );
    if (prefill.checkInDate) setCheckInDate(prefill.checkInDate);
    if (prefill.checkOutDate) setCheckOutDate(prefill.checkOutDate);
    if (prefill.guests) setGuests(prefill.guests);
    setResponse(null);
    setErrorMsg(null);
  }, [prefill, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      document.body.style.overflow = 'hidden';
      dialog.showModal();
    } else if (!open && dialog.open) {
      document.body.style.overflow = '';
      dialog.close();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const hasValidDates = useMemo(() => {
    if (!checkInDate || !checkOutDate) return false;
    return (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / 86_400_000 >= 1;
  }, [checkInDate, checkOutDate]);

  const nights = useMemo(() => {
    if (!hasValidDates) return 0;
    return Math.round(
      (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / 86_400_000
    );
  }, [hasValidDates, checkInDate, checkOutDate]);

  const isPackage = selection.startsWith('pkg:');
  const selectedId = selection.replace(/^(room|pkg):/, '');
  const isGroupBuyout = isPackage && selectedId === 'group-buyout';

  const handleSelectionChange = (nextVal: string) => {
    setSelection(nextVal);
    if (nextVal === 'pkg:group-buyout' && guests < 10) {
      setGuests(20);
    }
  };

  const selectedLabel = useMemo(() => {
    if (isPackage) {
      return STAY_PACKAGES.find((p) => p.id === selectedId)?.title[locale] ?? '';
    }
    return ROOM_TIERS.find((r) => r.id === selectedId)?.name[locale] ?? '';
  }, [isPackage, selectedId, locale]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phoneOrZalo.trim()) {
      setErrorMsg(
        locale === 'vi'
          ? 'Vui lòng nhập họ tên và số điện thoại hoặc Zalo.'
          : 'Please enter your name and phone / WhatsApp number.'
      );
      return;
    }

    const payload: BookingInquiryPayload = {
      bookingMode: isPackage ? 'package' : 'room',
      roomTierId: isPackage ? undefined : (selectedId as RoomTierId),
      packageId: isPackage ? (selectedId as BookingPackageId) : undefined,
      checkInDate: checkInDate || 'flexible',
      checkOutDate: checkOutDate || 'flexible',
      nights: nights || (isPackage && selectedId === 'tour-3d2n' ? 2 : 1),
      roomsCount: 1,
      guests,
      pickupOption: 'self-drive',
      addOnCoffeeWorkshop: false,
      fullName: fullName.trim(),
      phoneOrZalo: phoneOrZalo.trim(),
      email: '',
      notes: notes.trim(),
      locale,
      submittedAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const result = await submitPrototypeBooking(payload);
      setResponse(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : locale === 'vi'
            ? 'Không gửi được yêu cầu. Vui lòng gọi trực tiếp lễ tân.'
            : 'Unable to submit request. Please call our desk directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 h-11 w-full rounded-md border border-arabica/18 bg-parchment px-3.5 text-[14px] text-arabica outline-none transition-colors focus:border-arabica focus:bg-alabaster';

  return (
    <dialog
      ref={dialogRef}
      data-cursor-theme="light"
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutsideRef.current = e.target === dialogRef.current;
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && e.target === dialogRef.current) onClose();
        pressedOutsideRef.current = false;
      }}
      className="fixed inset-x-0 bottom-0 m-0 mt-auto max-h-[90dvh] w-full rounded-t-lg bg-alabaster p-0 text-arabica open:flex open:flex-col lg:inset-y-0 lg:right-0 lg:left-auto lg:h-dvh lg:max-h-none lg:max-w-[460px] lg:rounded-none"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {/* Compact Header */}
      <div className="flex items-start justify-between gap-4 border-b border-arabica/10 px-6 py-5">
        <div>
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-red">
            Mountain Hill · Sơn La
          </p>
          <h2 id={titleId} className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-arabica">
            {locale === 'vi' ? 'Đặt phòng nhanh' : 'Quick reservation'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={locale === 'vi' ? 'Đóng khung đặt phòng' : 'Close reservation drawer'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-arabica/70 transition-colors hover:bg-sand hover:text-arabica cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {response ? (
          <div className="flex h-full flex-col justify-center space-y-5 py-6">
            <CheckCircle2 className="h-9 w-9 text-brand-red" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-umber">
                {locale === 'vi' ? 'MÃ YÊU CẦU' : 'REFERENCE'} · {response.referenceCode}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-arabica">
                {locale === 'vi' ? 'Đã nhận yêu cầu đặt phòng' : 'Inquiry received'}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-umber">
                {locale === 'vi'
                  ? `Lễ tân Mountain Hill sẽ liên hệ lại số ${phoneOrZalo} để xác nhận phòng trống và giá tốt nhất cho "${selectedLabel}" (${nights} đêm · ${guests} khách).`
                  : `Our desk will reach out to ${phoneOrZalo} shortly to confirm availability and seasonal rates for "${selectedLabel}" (${nights} night(s) · ${guests} guests).`}
              </p>
            </div>
            <div className="pt-2">
              <Button variant="primary" size="lg" onClick={onClose} className="w-full">
                {locale === 'vi' ? 'Hoàn tất' : 'Done'}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 1. Room or Package */}
            <div>
              <label htmlFor="booking-select" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                {locale === 'vi' ? 'Hạng phòng / Gói' : 'Room or package'}
              </label>
              <select
                id="booking-select"
                value={selection}
                onChange={(e) => handleSelectionChange(e.target.value)}
                className={inputClass}
              >
                <optgroup label={locale === 'vi' ? 'Hạng phòng' : 'Rooms'}>
                  {ROOM_TIERS.map((tier) => (
                    <option key={tier.id} value={`room:${tier.id}`}>
                      {tier.name[locale]} ({tier.capacity[locale]})
                    </option>
                  ))}
                </optgroup>
                <optgroup label={locale === 'vi' ? 'Combo & Đoàn' : 'Packages'}>
                  {STAY_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={`pkg:${pkg.id}`}>
                      {pkg.title[locale]}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* 2. Check-in / Check-out */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="booking-checkin" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                  {locale === 'vi' ? 'Nhận phòng' : 'Check-in'}
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="booking-checkout" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                  {locale === 'vi' ? 'Trả phòng' : 'Check-out'}
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  value={checkOutDate}
                  min={checkInDate || undefined}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Compact Guests Stepper (shows duration ONLY when clear & accurate) */}
            <div className="flex items-center justify-between rounded-md border border-arabica/12 bg-parchment px-3.5 py-2.5">
              <div>
                <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                  {isGroupBuyout
                    ? locale === 'vi'
                      ? 'Số khách dự kiến'
                      : 'Estimated guests'
                    : locale === 'vi'
                      ? 'Số khách'
                      : 'Guests'}
                </span>
                {hasValidDates ? (
                  <span className="text-[12px] text-umber">
                    {nights} {locale === 'vi' ? 'đêm' : 'night(s)'}
                  </span>
                ) : isPackage && selectedId === 'tour-3d2n' ? (
                  <span className="text-[12px] text-umber">
                    {locale === 'vi' ? 'Lịch trình 3 ngày 2 đêm' : '3 days · 2 nights'}
                  </span>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={locale === 'vi' ? 'Giảm số khách' : 'Decrease guests'}
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-arabica/18 bg-alabaster text-arabica transition-colors hover:bg-arabica hover:text-alabaster cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="min-w-[2ch] text-center font-sans text-[15px] font-semibold tabular-nums">
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label={locale === 'vi' ? 'Tăng số khách' : 'Increase guests'}
                  onClick={() => setGuests((g) => Math.min(40, g + 1))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-arabica/18 bg-alabaster text-arabica transition-colors hover:bg-arabica hover:text-alabaster cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 3. Name & Phone */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                  {locale === 'vi' ? 'Họ tên *' : 'Full name *'}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={locale === 'vi' ? 'Nguyễn Văn A' : 'Your name'}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                  {locale === 'vi' ? 'SĐT / Zalo *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phoneOrZalo}
                  onChange={(e) => setPhoneOrZalo(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className={inputClass}
                />
              </div>
            </div>

            {/* 4. Optional Quick Note */}
            <div>
              <label htmlFor="booking-notes" className="block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-umber">
                {locale === 'vi' ? 'Ghi chú (tùy chọn)' : 'Quick note (optional)'}
              </label>
              <input
                id="booking-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  locale === 'vi'
                    ? 'Cần đón xe, thêm giường phụ, giờ đến...'
                    : 'Transfer, extra bed, arrival time...'
                }
                className={inputClass}
              />
            </div>

            {errorMsg && (
              <p className="flex items-center gap-2 rounded-md bg-cherry-tint px-3.5 py-2.5 text-[13px] text-cherry-ink">
                <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{errorMsg}</span>
              </p>
            )}

            <div className="pt-2">
              <Button variant="primary" size="lg" type="submit" disabled={submitting} className="w-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                    <span>{locale === 'vi' ? 'Đang gửi yêu cầu...' : 'Sending...'}</span>
                  </>
                ) : (
                  <span>{locale === 'vi' ? 'Gửi yêu cầu đặt phòng' : 'Send inquiry'}</span>
                )}
              </Button>
            </div>

            <div className="flex items-center justify-between pt-2 text-[12px] text-umber">
              <span>{locale === 'vi' ? 'Cần tư vấn ngay?' : 'Need help now?'}</span>
              <a
                href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-1.5 font-medium text-arabica hover:text-brand-red"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE_META.phones[0]}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
