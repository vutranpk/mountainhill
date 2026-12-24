export type Locale = 'vi' | 'en';

export type BookingMode = 'room' | 'package';
export type RoomTierId = 'mountain-double' | 'garden-twin' | 'highland-family' | 'full-buyout';
export type BookingPackageId =
  | 'room-stay'
  | 'farm-basic'
  | 'farm-half-day'
  | 'tour-2d1n'
  | 'tour-3d2n'
  | 'group-buyout';
export type RoomFilterKey = 'all' | 'couple' | 'twin' | 'family';

export interface VerifiedPhoto {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  credit: string;
  sourceUrl: string;
  assetBrief: string;
}

export interface NavSubItem {
  id: string;
  index: string;
  href: string;
  route: Record<Locale, string>;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
  photoId: string;
  bookingPrefill?: BookingPrefill;
}

export interface NavItem {
  id: string;
  href: string;
  route: Record<Locale, string>;
  label: Record<Locale, string>;
  index: string;
  children?: NavSubItem[];
}

export interface RoomTier {
  id: Exclude<RoomTierId, 'full-buyout'>;
  index: string;
  filterKey: Exclude<RoomFilterKey, 'all'>;
  name: Record<Locale, string>;
  category: Record<Locale, string>;
  view: Record<Locale, string>;
  areaNote: Record<Locale, string>;
  bedConfig: Record<Locale, string>;
  capacity: Record<Locale, string>;
  summary: Record<Locale, string>;
  amenities: Record<Locale, string[]>;
  policies: Record<Locale, string>;
  rateNote: Record<Locale, string>;
  photoId: string;
  featured?: boolean;
}

export interface HotelFacility {
  id: string;
  index: string;
  tag: Record<Locale, string>;
  name: Record<Locale, string>;
  hours: Record<Locale, string>;
  tagline: Record<Locale, string>;
  detail: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  photoId: string;
}

export interface StayPackage {
  id: BookingPackageId;
  index: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  duration: Record<Locale, string>;
  audience: Record<Locale, string>;
  priceNote: Record<Locale, string>;
  summary: Record<Locale, string>;
  includes: Record<Locale, string[]>;
  routeStops: Record<Locale, string[]>;
  photoId: string;
  featured?: boolean;
}

export interface SeasonFocus {
  id: string;
  months: Record<Locale, string>;
  title: Record<Locale, string>;
  weather: Record<Locale, string>;
  headline: Record<Locale, string>;
  story: Record<Locale, string>;
  keyMoment: Record<Locale, string>;
  recommendedFor: Record<Locale, string>;
  photoId: string;
}

export interface FieldPostcard {
  id: string;
  locationStamp: Record<Locale, string>;
  seasonStamp: Record<Locale, string>;
  note: Record<Locale, string>;
  caption: Record<Locale, string>;
  photoId: string;
  initialRotate: number;
  offsetY: number;
}

export interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export interface BookingPrefill {
  mode?: BookingMode;
  roomTierId?: RoomTierId;
  packageId?: BookingPackageId;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: number;
  note?: string;
}

export interface BookingInquiryPayload {
  bookingMode: BookingMode;
  roomTierId?: RoomTierId;
  packageId?: BookingPackageId;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  roomsCount: number;
  guests: number;
  pickupOption: 'self-drive' | 'hanoi-car' | 'moc-chau';
  addOnCoffeeWorkshop: boolean;
  fullName: string;
  phoneOrZalo: string;
  email: string;
  notes: string;
  locale: Locale;
  submittedAt: string;
}

export interface BookingResponse {
  status: 'prototype-recorded';
  referenceCode: string;
  receivedAt: string;
  payload: BookingInquiryPayload;
  handoffHint: string;
}
