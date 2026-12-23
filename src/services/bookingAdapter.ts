import type { BookingInquiryPayload, BookingResponse } from '../data/types';

/**
 * IT Handoff Adapter — Replace mock delay with real POST request to
 * Phuc Sinh Mountain Hill's PMS / Booking Engine / Odoo CRM endpoint.
 */
export async function submitPrototypeBooking(
  payload: BookingInquiryPayload,
  options?: { simulateError?: boolean }
): Promise<BookingResponse> {
  await new Promise((resolve) => setTimeout(resolve, 640));

  if (options?.simulateError) {
    throw new Error(
      payload.locale === 'vi'
        ? 'Mô phỏng lỗi kết nối máy chủ (IT test state). Vui lòng thử lại hoặc gọi lễ tân (+84.212) 3850 988.'
        : 'Simulated network error (IT test state). Please retry or call reception (+84.212) 3850 988.'
    );
  }

  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const referenceCode = `MH-STAY-${randomDigits}`;

  return {
    status: 'prototype-recorded',
    referenceCode,
    receivedAt: new Date().toISOString(),
    payload,
    handoffHint: 'POST /api/hotel/reservations → PMS / Odoo CRM / reservation@mountainhill.vn',
  };
}
