import { useEffect, useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Minus, Phone } from 'lucide-react';
import { ROOM_TIERS, SITE_META, STAY_PACKAGES } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import { SectionEyebrow } from '../ui/SectionEyebrow';

interface ContactSectionProps {
  locale: Locale;
  prefill?: BookingPrefill;
}

/**
 * Shared Inline Contact & Reservation Section (`#contact-section`):
 * - Replaces the right-hand slide-over Booking Drawer across Homepage & all subpages.
 * - Automatically syncs room/package selection when triggered from RoomDetailDialog or CTA.
 */
export function ContactSection({ locale, prefill }: ContactSectionProps) {
  const [selection, setSelection] = useState<string>('room:mountain-double');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.mode === 'package' && prefill.packageId) {
      setSelection(`package:${prefill.packageId}`);
      if (prefill.packageId === 'group-buyout') {
        setGuests((prev) => (prev < 12 ? 20 : prev));
      }
    } else if (prefill.roomTierId) {
      setSelection(`room:${prefill.roomTierId}`);
    }
    setSubmitted(false);
  }, [prefill]);

  const isGroupBuyout = selection === 'package:group-buyout';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError(
        locale === 'vi'
          ? 'Vui lòng điền họ tên và số điện thoại hoặc Zalo.'
          : 'Please enter your name and phone or Zalo number.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact-section"
      className="relative z-10 border-t border-arabica/10 bg-sand/55 py-20 text-arabica sm:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-20 lg:px-10">
        {/* Left: Direct Contact Info */}
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-4">
            <SectionEyebrow>
              {locale === 'vi' ? 'Liên hệ & Đặt phòng' : 'Contact & Reservations'}
            </SectionEyebrow>
            <h2 className="max-w-[14ch] font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.18] tracking-[-0.02em] text-arabica">
              {locale === 'vi' ? 'Giữ phòng trên đồi mây' : 'Reserve your hillside stay'}
            </h2>
            <p className="max-w-[40ch] font-sans text-[14.5px] leading-[1.68] text-umber">
              {locale === 'vi'
                ? 'Để lại ngày dự kiến và số khách. Lễ tân tại Mai Sơn sẽ phản hồi tình trạng phòng và giá theo mùa.'
                : 'Share your preferred dates and guests. Our Mai Son desk replies directly with availability and seasonal rates.'}
            </p>
          </div>

          <ul className="space-y-4 border-t border-arabica/10 pt-7 text-[14px] text-arabica">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" strokeWidth={1.6} aria-hidden="true" />
              <span>{SITE_META.address[locale]}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" strokeWidth={1.6} aria-hidden="true" />
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <a href={`tel:${SITE_META.phones[0].replace(/[^+\d]/g, '')}`} className="hover:text-brand-red">
                  {SITE_META.phones[0]}
                </a>
                <a href={`tel:${SITE_META.phones[1].replace(/[^+\d]/g, '')}`} className="hover:text-brand-red">
                  {SITE_META.phones[1]}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" strokeWidth={1.6} aria-hidden="true" />
              <a href={`mailto:${SITE_META.email}`} className="hover:text-brand-red">
                {SITE_META.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Clean Inline Reservation Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="space-y-4 border-l-2 border-brand-red bg-alabaster p-8 sm:p-10">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-alabaster">
                <Check className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-arabica">
                {locale === 'vi' ? 'Đã nhận yêu cầu của bạn' : 'Request received'}
              </h3>
              <p className="max-w-[46ch] font-sans text-[14.5px] leading-[1.68] text-umber">
                {locale === 'vi'
                  ? `Cảm ơn ${fullName}. Lễ tân Mountain Hill sẽ liên hệ qua số ${phone} trong thời gian sớm nhất.`
                  : `Thank you, ${fullName}. Our desk will reach out to ${phone} shortly with availability and rates.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setPhone('');
                  setNotes('');
                }}
                className="pt-2 font-sans text-[13px] font-semibold text-arabica underline underline-offset-4 hover:text-brand-red cursor-pointer"
              >
                {locale === 'vi' ? 'Gửi yêu cầu khác' : 'Send another request'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-selection"
                  className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                >
                  {locale === 'vi' ? 'Hạng phòng / Gói' : 'Room / Package'}
                </label>
                <select
                  id="contact-selection"
                  value={selection}
                  onChange={(e) => setSelection(e.target.value)}
                  className="h-12 w-full rounded-xl border border-arabica/18 bg-alabaster px-4 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                >
                  {ROOM_TIERS.map((room) => (
                    <option key={room.id} value={`room:${room.id}`}>
                      {room.name[locale]}
                    </option>
                  ))}
                  {STAY_PACKAGES.filter((p) => p.id !== 'room-stay').map((pkg) => (
                    <option key={pkg.id} value={`package:${pkg.id}`}>
                      {pkg.title[locale]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-checkin"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                  >
                    {locale === 'vi' ? 'Nhận phòng' : 'Check-in'}
                  </label>
                  <input
                    id="contact-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="h-12 w-full rounded-xl border border-arabica/18 bg-alabaster px-3.5 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-checkout"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                  >
                    {locale === 'vi' ? 'Trả phòng' : 'Check-out'}
                  </label>
                  <input
                    id="contact-checkout"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="h-12 w-full rounded-xl border border-arabica/18 bg-alabaster px-3.5 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber">
                    {isGroupBuyout
                      ? locale === 'vi'
                        ? 'Số khách dự kiến'
                        : 'Est. guests'
                      : locale === 'vi'
                        ? 'Số khách'
                        : 'Guests'}
                  </span>
                  <div className="flex h-12 items-center justify-between rounded-xl border border-arabica/18 bg-alabaster px-2">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label={locale === 'vi' ? 'Giảm số khách' : 'Decrease guests'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-arabica hover:bg-sand cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>
                    <span className="font-sans text-[14px] font-semibold tabular-nums">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(60, g + 1))}
                      aria-label={locale === 'vi' ? 'Tăng số khách' : 'Increase guests'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-sans text-lg font-medium text-arabica hover:bg-sand cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                  >
                    {locale === 'vi' ? 'Họ tên *' : 'Full name *'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={locale === 'vi' ? 'Nguyễn Văn A' : 'Your name'}
                    className="h-12 w-full rounded-xl border border-arabica/18 bg-alabaster px-4 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                  >
                    {locale === 'vi' ? 'SĐT / Zalo *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="h-12 w-full rounded-xl border border-arabica/18 bg-alabaster px-4 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-notes"
                  className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-umber"
                >
                  {locale === 'vi' ? 'Ghi chú (tùy chọn)' : 'Notes (optional)'}
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    locale === 'vi'
                      ? 'Cần đón xe, thêm giường phụ, giờ đến dự kiến...'
                      : 'Airport transfer, extra bed, arrival time...'
                  }
                  className="w-full rounded-xl border border-arabica/18 bg-alabaster px-4 py-3 font-sans text-[14px] text-arabica outline-none focus:border-arabica"
                />
              </div>

              {error && (
                <p className="font-sans text-[13px] font-medium text-brand-red">{error}</p>
              )}

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-red px-7 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-alabaster transition-colors duration-200 hover:bg-brand-red-dark cursor-pointer sm:w-auto"
              >
                {locale === 'vi' ? 'Gửi yêu cầu' : 'Send inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
