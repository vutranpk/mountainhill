import { useEffect, useState, type FormEvent } from 'react';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { BOOKING_FORM_PACKAGES, ROOM_TIERS, SITE_META } from '../../data/mountainhill';
import type { BookingPrefill, Locale } from '../../data/types';
import { CustomSelect } from '../ui/CustomSelect';
import { DateRangePicker } from '../ui/DateRangePicker';

interface FooterBookingFormProps {
  locale: Locale;
  prefill?: BookingPrefill;
}

/**
 * Ultra-minimal 3-field callback form embedded directly inside the dawn cloud-sea Footer:
 * - Only collects Name + Phone/WhatsApp + Room/Package interest (auto-prefilled from RoomDetailDialog).
 * - Our Son La desk follows up directly for dates, guests, and preferences.
 */
export function FooterBookingForm({ locale, prefill }: FooterBookingFormProps) {
  const [selection, setSelection] = useState<string>('room:mountain-double');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.mode === 'package' && prefill.packageId) {
      setSelection(`package:${prefill.packageId}`);
    } else if (prefill.roomTierId) {
      setSelection(`room:${prefill.roomTierId}`);
    }
    if (prefill.note !== undefined) {
      setMessage(prefill.note);
    }
    setSubmitted(false);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    const isValidPhone = /^[\d+\s\-().]+$/.test(trimmedPhone) && digitsOnly.length >= 9 && digitsOnly.length <= 15;

    if (!trimmedName || !trimmedPhone) {
      setError(
        locale === 'vi'
          ? 'Vui lòng nhập họ tên và số điện thoại.'
          : 'Please enter your name and phone number.'
      );
      return;
    }
    if (!isValidPhone) {
      setError(
        locale === 'vi'
          ? 'Số điện thoại chưa hợp lệ (cần 9–15 chữ số).'
          : 'Please enter a valid phone number (9–15 digits).'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const hotlineDisplay = SITE_META.phones[0];
  const hotlineHref = `tel:${hotlineDisplay.replace(/[^+\d]/g, '')}`;
  const zaloHref = `https://zalo.me/0962360489`;

  if (submitted) {
    const emailSubject = encodeURIComponent(
      locale === 'vi'
        ? `[Đặt phòng / Tư vấn] ${name} - ${phone}`
        : `[Booking / Inquiry] ${name} - ${phone}`
    );
    const emailBody = encodeURIComponent(
      [
        `${locale === 'vi' ? 'Họ tên' : 'Name'}: ${name}`,
        `${locale === 'vi' ? 'SĐT / Zalo' : 'Phone / WhatsApp'}: ${phone}`,
        `${locale === 'vi' ? 'Lựa chọn' : 'Selection'}: ${selection}`,
        checkIn || checkOut
          ? `${locale === 'vi' ? 'Ngày dự kiến' : 'Dates'}: ${checkIn || '...'} → ${checkOut || '...'}`
          : null,
        message ? `${locale === 'vi' ? 'Ghi chú' : 'Notes'}: ${message}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    );

    return (
      <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 rounded-xl bg-alabaster/94 px-6 py-4 text-arabica backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-red text-alabaster">
            <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <p className="text-left font-sans text-[13.5px] font-medium leading-[1.45]">
            {locale === 'vi'
              ? `Đã ghi nhận yêu cầu của ${name}. Gửi nhanh qua Email hoặc Zalo để lễ tân phản hồi ngay.`
              : `Request prepared for ${name}. Send via Email or Zalo so our desk can confirm right away.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-arabica/10 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${SITE_META.email}?subject=${emailSubject}&body=${emailBody}`}
              className="inline-flex h-9 items-center rounded-lg bg-brand-red px-3.5 font-sans text-[12px] font-semibold text-alabaster transition-colors hover:bg-brand-red-dark"
            >
              {locale === 'vi' ? 'Gửi qua Email' : 'Send via Email'}
            </a>
            <a
              href={zaloHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-lg bg-arabica px-3.5 font-sans text-[12px] font-semibold text-alabaster transition-colors hover:bg-arabica-deep"
            >
              {locale === 'vi' ? 'Nhắn Zalo' : 'Open Zalo'}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setCheckIn('');
              setCheckOut('');
              setMessage('');
            }}
            className="shrink-0 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-umber underline underline-offset-4 hover:text-arabica cursor-pointer"
          >
            {locale === 'vi' ? 'Nhập lại' : 'Reset'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto mt-8 w-full max-w-2xl space-y-3"
      aria-label={locale === 'vi' ? 'Để lại thông tin liên hệ' : 'Quick reservation callback'}
    >
      {/* Row 1: Identity */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={locale === 'vi' ? 'Họ tên *' : 'Your name *'}
          aria-label={locale === 'vi' ? 'Họ tên' : 'Your name'}
          className="h-12 w-full rounded-xl border border-alabaster/30 bg-alabaster/92 px-4 font-sans text-[14px] text-arabica placeholder:text-umber/75 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster"
        />

        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (error) setError('');
          }}
          aria-invalid={Boolean(error && phone.trim())}
          placeholder={locale === 'vi' ? 'SĐT / Zalo *' : 'Phone / WhatsApp *'}
          aria-label={locale === 'vi' ? 'Số điện thoại' : 'Phone number'}
          className="h-12 w-full rounded-xl border border-alabaster/30 bg-alabaster/92 px-4 font-sans text-[14px] text-arabica placeholder:text-umber/75 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster"
        />
      </div>

      {/* Row 2: Room & Dates */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <CustomSelect
          value={selection}
          onChange={setSelection}
          direction="down"
          ariaLabel={locale === 'vi' ? 'Hạng phòng quan tâm' : 'Preferred room or package'}
          options={[
            ...ROOM_TIERS.map((room) => ({
              value: `room:${room.id}`,
              label: room.name[locale],
            })),
            ...BOOKING_FORM_PACKAGES.map((pkg) => ({
              value: `package:${pkg.id}`,
              label: pkg.label[locale],
            })),
          ]}
        />

        <DateRangePicker
          checkIn={checkIn}
          checkOut={checkOut}
          locale={locale}
          onChange={({ checkIn: nextIn, checkOut: nextOut }) => {
            setCheckIn(nextIn);
            setCheckOut(nextOut);
          }}
        />
      </div>

      {/* Row 3: 2-line Message Textarea */}
      <textarea
        rows={2}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={
          locale === 'vi'
            ? 'Lời nhắn (tùy chọn): số khách, đưa đón, yêu cầu riêng...'
            : 'Message (optional): guests, transfer, special requests...'
        }
        aria-label={locale === 'vi' ? 'Lời nhắn thêm' : 'Optional message'}
        className="w-full resize-none rounded-xl border border-alabaster/30 bg-alabaster/92 px-4 py-3 font-sans text-[14px] leading-[1.5] text-arabica placeholder:text-umber/75 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster"
      />

      {/* Row 4: Primary Submit + Instant Low-Friction Channels */}
      <div className="flex flex-col items-center gap-3.5 pt-1">
        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand-red px-10 font-sans text-[12.5px] font-semibold uppercase tracking-[0.12em] text-alabaster transition-colors duration-200 hover:bg-brand-red-dark cursor-pointer whitespace-nowrap sm:w-auto"
        >
          {locale === 'vi' ? 'Gửi yêu cầu' : 'Request call'}
        </button>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[12.5px] text-alabaster/90">
          <a
            href={hotlineHref}
            className="inline-flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-alabaster"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>{locale === 'vi' ? `Gọi ${hotlineDisplay}` : `Call ${hotlineDisplay}`}</span>
          </a>
          <span aria-hidden="true" className="text-alabaster/35">·</span>
          <a
            href={zaloHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium transition-colors hover:text-alabaster"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            <span>{locale === 'vi' ? 'Nhắn Zalo lễ tân' : 'Chat on Zalo'}</span>
          </a>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mx-auto mt-1 inline-block rounded-lg bg-arabica-deep/78 px-4 py-2 text-center font-sans text-[12.5px] font-medium text-alabaster backdrop-blur-md"
        >
          {error}
        </p>
      )}
    </form>
  );
}
