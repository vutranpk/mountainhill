import { useEffect, useRef, useState, type FormEvent } from 'react';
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
 * Accessible callback form embedded inside the dawn Footer:
 * - Visible persistent `<label htmlFor>` above every field (never relies on placeholder alone).
 * - Explicit `required`, `aria-required`, `aria-invalid`, `aria-describedby`, and inline `role="alert"` errors.
 * - Strict phone format validation (9–15 digits) with focus moved to the first invalid field.
 */
export function FooterBookingForm({ locale, prefill }: FooterBookingFormProps) {
  const [selection, setSelection] = useState<string>('room:mountain-double');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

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
    const isValidPhone =
      /^[\d+\s\-().]+$/.test(trimmedPhone) && digitsOnly.length >= 9 && digitsOnly.length <= 15;

    let nextNameError = '';
    let nextPhoneError = '';

    if (!trimmedName) {
      nextNameError =
        locale === 'vi' ? 'Vui lòng nhập họ và tên.' : 'Please enter your name.';
    }

    if (!trimmedPhone) {
      nextPhoneError =
        locale === 'vi'
          ? 'Vui lòng nhập số điện thoại / Zalo.'
          : 'Please enter your phone or WhatsApp number.';
    } else if (!isValidPhone) {
      nextPhoneError =
        locale === 'vi'
          ? 'Số điện thoại chưa hợp lệ (cần 9–15 chữ số).'
          : 'Please enter a valid phone number (9–15 digits).';
    }

    setNameError(nextNameError);
    setPhoneError(nextPhoneError);

    if (nextNameError) {
      nameRef.current?.focus();
      return;
    }
    if (nextPhoneError) {
      phoneRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  const hotlineDisplay = SITE_META.phones[0];
  const hotlineHref = `tel:${hotlineDisplay.replace(/[^+\d]/g, '')}`;
  const zaloHref = `https://zalo.me/0962360489`;

  const labelClass =
    'mb-1.5 block text-left font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-alabaster/90';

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
              setNameError('');
              setPhoneError('');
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
      className="mx-auto mt-8 w-full max-w-2xl space-y-4 text-left"
      aria-label={locale === 'vi' ? 'Để lại thông tin liên hệ' : 'Quick reservation callback'}
    >
      {/* Row 1: Identity */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className={labelClass}>
            {locale === 'vi' ? 'Họ và tên' : 'Your name'}{' '}
            <span className="text-brand-red" aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'booking-name-error' : undefined}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError('');
            }}
            placeholder={locale === 'vi' ? 'Nguyễn Văn A' : 'Full name'}
            className={`h-12 w-full rounded-xl border bg-alabaster/94 px-4 font-sans text-[14px] text-arabica placeholder:text-umber/65 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster ${
              nameError ? 'border-brand-red ring-1 ring-brand-red' : 'border-alabaster/30'
            }`}
          />
          {nameError && (
            <p
              id="booking-name-error"
              role="alert"
              className="mt-1.5 rounded-md bg-arabica-deep/80 px-2.5 py-1 font-sans text-[12px] font-medium text-alabaster"
            >
              {nameError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-phone" className={labelClass}>
            {locale === 'vi' ? 'SĐT / Zalo' : 'Phone / WhatsApp'}{' '}
            <span className="text-brand-red" aria-hidden="true">*</span>
          </label>
          <input
            ref={phoneRef}
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            aria-invalid={Boolean(phoneError)}
            aria-describedby={phoneError ? 'booking-phone-error' : undefined}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError('');
            }}
            placeholder={locale === 'vi' ? '096 236 0489' : '+84 96 236 0489'}
            className={`h-12 w-full rounded-xl border bg-alabaster/94 px-4 font-sans text-[14px] text-arabica placeholder:text-umber/65 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster ${
              phoneError ? 'border-brand-red ring-1 ring-brand-red' : 'border-alabaster/30'
            }`}
          />
          {phoneError && (
            <p
              id="booking-phone-error"
              role="alert"
              className="mt-1.5 rounded-md bg-arabica-deep/80 px-2.5 py-1 font-sans text-[12px] font-medium text-alabaster"
            >
              {phoneError}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Room & Dates */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <span className={labelClass}>
            {locale === 'vi' ? 'Hạng phòng / Gói' : 'Room or package'}
          </span>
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
        </div>

        <div>
          <span className={labelClass}>
            {locale === 'vi' ? 'Ngày dự kiến' : 'Preferred dates'}
          </span>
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
      </div>

      {/* Row 3: 2-line Message Textarea */}
      <div>
        <label htmlFor="booking-message" className={labelClass}>
          {locale === 'vi' ? 'Lời nhắn (tùy chọn)' : 'Message (optional)'}
        </label>
        <textarea
          id="booking-message"
          name="message"
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            locale === 'vi'
              ? 'Số khách, đưa đón, yêu cầu riêng...'
              : 'Guests, transfer, special requests...'
          }
          className="w-full resize-none rounded-xl border border-alabaster/30 bg-alabaster/94 px-4 py-3 font-sans text-[14px] leading-[1.5] text-arabica placeholder:text-umber/65 backdrop-blur-md outline-none transition-colors focus:border-alabaster focus:bg-alabaster"
        />
      </div>

      {/* Row 4: Primary Submit + Instant Low-Friction Channels */}
      <div className="flex flex-col items-center gap-3.5 pt-1 text-center">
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
    </form>
  );
}
