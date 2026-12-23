import type {
  FaqItem,
  FieldPostcard,
  HotelFacility,
  Locale,
  NavItem,
  RoomTier,
  SeasonFocus,
  StayPackage,
  VerifiedPhoto,
} from './types';

/**
 * Verified Unsplash photography library (visually inspected & HTTP-200 verified).
 * IT / Marketing can swap URLs here with official Phuc Sinh Mountain Hill photos.
 */
export const PHOTOS: Record<string, VerifiedPhoto> = {
  villaForest: {
    id: 'villaForest',
    src: 'https://images.unsplash.com/photo-1641029489928-5a10dd458d72?auto=format&fit=crop&w=2000&q=82',
    alt: {
      vi: 'Phòng nghỉ cửa kính lớn nhìn thẳng ra sườn núi xanh Sơn La',
      en: 'Timber hotel room with floor-to-ceiling glass overlooking emerald mountain hills',
    },
    credit: 'Unsplash Architecture Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh phòng hướng núi đẹp nhất của khách sạn Phúc Sinh Mountain Hill.',
  },
  roomGarden: {
    id: 'roomGarden',
    src: 'https://images.unsplash.com/photo-1742490467792-88d10ded88c5?auto=format&fit=crop&w=1600&q=80',
    alt: {
      vi: 'Phòng ngủ sàn gỗ ấm với cửa kính hướng vườn cây xanh',
      en: 'Warm wood hotel room with full-height garden windows',
    },
    credit: 'Unsplash Architecture Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh phòng Garden View Twin thực tế.',
  },
  roomBalcony: {
    id: 'roomBalcony',
    src: 'https://images.unsplash.com/photo-1794413637037-2c036a563922?auto=format&fit=crop&w=1600&q=80',
    alt: {
      vi: 'Phòng gia đình trần gỗ mở ra ban công thung lũng núi',
      en: 'Warm wood family room opening onto a mountain valley balcony',
    },
    credit: 'Shoham Avisrur / Unsplash',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh phòng Highland Family Room có ban công.',
  },
  heroHighlands: {
    id: 'heroHighlands',
    src: 'https://images.unsplash.com/photo-1775151188990-6f268b53ecb9?auto=format&fit=crop&w=1800&q=80',
    alt: {
      vi: 'Đồi xanh phủ sương sớm quanh khuôn viên khách sạn vùng cao',
      en: 'Misty emerald hills surrounding the highland hotel grounds',
    },
    credit: 'Hieu Do Quang / Unsplash',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh khuôn viên vườn & đồi cà phê 11 ha sáng sớm.',
  },
  sunriseHills: {
    id: 'sunriseHills',
    src: 'https://images.unsplash.com/photo-1775151189004-4fac685cc7f7?auto=format&fit=crop&w=1600&q=80',
    alt: {
      vi: 'Bình minh vàng trên triền đồi sương mù Tây Bắc',
      en: 'Golden sunrise over misty Northwest Vietnam hills',
    },
    credit: 'Hieu Do Quang / Unsplash',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh khuôn viên ngoài trời & sân tennis buổi sáng.',
  },
  pourOverCraft: {
    id: 'pourOverCraft',
    src: 'https://images.unsplash.com/photo-1757932555712-be7784946379?auto=format&fit=crop&w=1400&q=80',
    alt: {
      vi: 'Không gian gỗ ấm tại Nhà hàng & K Coffee Lounge Mountain Hill',
      en: 'Warm timber interior at Mountain Hill Restaurant and K Coffee Lounge',
    },
    credit: 'Unsplash Coffee Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh không gian Nhà hàng & quầy K Coffee Mountain Hill.',
  },
  espressoCrema: {
    id: 'espressoCrema',
    src: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1200&q=80',
    alt: {
      vi: 'Tách cà phê Arabica Sơn La mới chiết xuất',
      en: 'Freshly brewed Son La Arabica coffee cup',
    },
    credit: 'Unsplash Coffee Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh cà phê Blue Sơn La & trà Cascara phục vụ tại khách sạn.',
  },
  farmerBucket: {
    id: 'farmerBucket',
    src: 'https://images.unsplash.com/photo-1772228616071-aa344913b93e?auto=format&fit=crop&w=1400&q=80',
    alt: {
      vi: 'Thu hái quả cà phê chín đỏ tại vườn 11 ha liền kề khách sạn',
      en: 'Hand-picked red coffee cherries in the 11-ha orchard beside the hotel',
    },
    credit: 'Unsplash Coffee Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh khách lưu trú trải nghiệm Combo 3N2Đ.',
  },
  redCherries: {
    id: 'redCherries',
    src: 'https://images.unsplash.com/photo-1788276363151-9edbb8129d0d?auto=format&fit=crop&w=1400&q=80',
    alt: {
      vi: 'Quả cà phê Arabica chín đỏ mùa thu hoạch Sơn La',
      en: 'Ripe crimson Arabica cherries in Son La harvest season',
    },
    credit: 'Unsplash Coffee Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh mùa thu hoạch tháng 10–1 quanh khách sạn.',
  },
  sapaRidge: {
    id: 'sapaRidge',
    src: 'https://images.unsplash.com/photo-1787108977002-fa96fd9bafa0?auto=format&fit=crop&w=1400&q=80',
    alt: {
      vi: 'Núi đồi sương mù vùng cao Tây Bắc lúc chiều muộn',
      en: 'Layered Northwest mountain ridges at dusk',
    },
    credit: 'Unsplash Vietnam Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh không gian lửa trại & bản Thái buổi tối.',
  },
  cloudSea: {
    id: 'cloudSea',
    src: 'https://images.unsplash.com/photo-1759310386268-a5ee8a2f0cfa?auto=format&fit=crop&w=1600&q=80',
    alt: {
      vi: 'Biển mây trắng ôm lấy thung lũng cao nguyên sáng sớm',
      en: 'Sea of white clouds drifting through highland valleys at dawn',
    },
    credit: 'Pichara / Unsplash',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh biển mây sáng sớm nhìn từ ban công khách sạn.',
  },
  mistyDawn: {
    id: 'mistyDawn',
    src: 'https://images.unsplash.com/photo-1764124524328-9b4ab1a0ae09?auto=format&fit=crop&w=1600&q=80',
    alt: {
      vi: 'Sương sớm bảng lảng qua triền đồi vùng cao mùa xuân',
      en: 'Soft spring mist drifting across rolling highland hills',
    },
    credit: 'Unsplash Landscape Archive',
    sourceUrl: 'https://unsplash.com',
    assetBrief: 'Ảnh mùa hoa cà phê tháng 3–5 quanh khách sạn.',
  },
};

export const SITE_META = {
  brandName: 'Mountain Hill',
  hotelTag: 'Hotel · Sơn La',
  coordinates: "21°12'N · 104°03'E · 1,050M",
  checkInTime: '14:00',
  checkOutTime: '12:00',
  address: {
    vi: 'Bản Mạt, Chiềng Mung, Mai Sơn, Sơn La',
    en: 'Mat Hamlet, Chieng Mung, Mai Son, Son La',
  },
  email: 'reservation@mountainhill.vn',
  phones: ['(+84.212) 3850 988', '(+84.96) 2360 489'],
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'stay',
    href: '#/luu-tru',
    route: { vi: '/vi/luu-tru', en: '/en/stay' },
    index: '01',
    label: { vi: 'Lưu trú', en: 'Stay' },
    children: [
      {
        id: 'stay-rooms',
        index: '01',
        href: '#rooms',
        route: { vi: '/vi/luu-tru/hang-phong', en: '/en/stay/rooms' },
        label: { vi: 'Không gian & Hạng phòng', en: 'Spaces & Rooms' },
        description: {
          vi: 'Phòng hướng núi, hướng vườn & gia đình có ban công riêng.',
          en: 'Mountain-view, garden twin & family rooms with private balconies.',
        },
        photoId: 'villaForest',
      },
      {
        id: 'stay-dining',
        index: '02',
        href: '#facilities',
        route: { vi: '/vi/luu-tru/am-thuc', en: '/en/stay/dining' },
        label: { vi: 'Ẩm thực & K Coffee Lounge', en: 'Dining & K Coffee' },
        description: {
          vi: 'Nhà hàng vị Tây Bắc, cà phê Sơn La & trà Cascara sân hiên.',
          en: 'Northwest cuisine, freshly brewed Son La coffee & Cascara tea.',
        },
        photoId: 'pourOverCraft',
      },
      {
        id: 'stay-amenities',
        index: '03',
        href: '#logistics',
        route: { vi: '/vi/luu-tru/tien-ich', en: '/en/stay/amenities' },
        label: { vi: 'Tiện ích khuôn viên 11 ha', en: '11-Ha Estate Amenities' },
        description: {
          vi: 'Lối dạo bộ đồi xanh, sân tennis, khu trẻ em & đỗ xe miễn phí.',
          en: 'Hillside trails, tennis court, kids area & free private parking.',
        },
        photoId: 'heroHighlands',
      },
    ],
  },
  {
    id: 'experiences',
    href: '#/trai-nghiem',
    route: { vi: '/vi/trai-nghiem', en: '/en/experiences' },
    index: '02',
    label: { vi: 'Trải nghiệm', en: 'Experiences' },
    children: [
      {
        id: 'exp-tour-3d2n',
        index: '01',
        href: '#facilities',
        route: { vi: '/vi/trai-nghiem/tour-3n2d', en: '/en/experiences/coffee-tour-3d2n' },
        label: { vi: 'Tour Cà phê 3N2Đ (Farm to Cup)', en: '3D2N Farm-to-Cup Tour' },
        description: {
          vi: 'Gộp trọn gói lưu trú, nhà máy Phúc Sinh, vườn 11 ha & lịch trình 3 ngày.',
          en: 'All-in 3-day itinerary across the estate, factory & tasting craft.',
        },
        photoId: 'redCherries',
        bookingPrefill: { mode: 'package', packageId: 'tour-3d2n' },
      },
      {
        id: 'exp-day-hill',
        index: '02',
        href: '#facilities',
        route: { vi: '/vi/trai-nghiem/trong-ngay', en: '/en/experiences/day-on-the-hill' },
        label: { vi: 'Một ngày trên đồi & Văn hóa Thái', en: 'A Day on the Hill' },
        description: {
          vi: 'Đón biển mây sớm, dạo đồi 11 ha, hoàng hôn & đêm lửa trại.',
          en: 'Morning cloud seas, hillside walks, golden hour & evening firepit.',
        },
        photoId: 'cloudSea',
      },
      {
        id: 'exp-groups',
        index: '03',
        href: '#logistics',
        route: { vi: '/vi/trai-nghiem/doan-va-su-kien', en: '/en/experiences/retreats-groups' },
        label: { vi: 'Đoàn doanh nghiệp & Học sinh', en: 'Retreats & Education' },
        description: {
          vi: 'Corporate ESG Retreat, lớp học nông nghiệp ngoại khóa & Origin Trip.',
          en: 'Corporate ESG offsites, agricultural education & roaster visits.',
        },
        photoId: 'sunriseHills',
        bookingPrefill: { mode: 'package', packageId: 'group-buyout' },
      },
    ],
  },
  {
    id: 'explore',
    href: '#/kham-pha',
    route: { vi: '/vi/kham-pha', en: '/en/explore' },
    index: '03',
    label: { vi: 'Khám phá', en: 'Explore' },
  },
  {
    id: 'about',
    href: '#/ve-chung-toi',
    route: { vi: '/vi/ve-chung-toi', en: '/en/about' },
    index: '04',
    label: { vi: 'Về chúng tôi', en: 'About' },
  },
  {
    id: 'contact',
    href: '#/lien-he',
    route: { vi: '/vi/lien-he', en: '/en/contact' },
    index: '05',
    label: { vi: 'Liên hệ', en: 'Contact' },
  },
];

export const HERO_HOTEL_COPY = {
  eyebrow: {
    vi: 'PHÚC SINH MOUNTAIN HILL HOTEL · MAI SƠN, SƠN LA',
    en: 'PHUC SINH MOUNTAIN HILL HOTEL · MAI SON, SON LA',
  },
  headlineLines: {
    vi: ['15 PHÒNG NGHỈ', 'GIỮA ĐỒI MÂY', 'MAI SƠN, SƠN LA.'],
    en: ['FIFTEEN ROOMS', 'ABOVE THE MIST', 'OF MAI SON.'],
  },
  lead: {
    vi: 'Khu nghỉ dưỡng hướng núi & vườn xanh ở độ cao 1.050m, giữa đồi mây và thiên nhiên Mai Sơn.',
    en: 'A mountain- and garden-view sanctuary at 1,050m above Mai Son’s misty hills.',
  },
  quickSpecs: [
    { value: '11 ha', label: { vi: 'Khuôn viên đồi xanh', en: 'Private hillside estate' } },
    { value: '14:00 / 12:00', label: { vi: 'Nhận phòng / Trả phòng', en: 'Check-in / Check-out' } },
    { value: '24/7', label: { vi: 'Lễ tân & Đỗ xe miễn phí', en: 'Front desk & Free parking' } },
    { value: '2h · 5–6h', label: { vi: 'Mộc Châu · Hà Nội (QL6)', en: 'Moc Chau · Hanoi (QL6)' } },
  ],
};

export const ROOM_TIERS: RoomTier[] = [
  {
    id: 'mountain-double',
    index: '01',
    filterKey: 'couple',
    featured: true,
    name: { vi: 'Mountain View Double', en: 'Mountain View Double' },
    category: { vi: 'HƯỚNG NÚI', en: 'MOUNTAIN VIEW' },
    view: { vi: 'Ban công hướng núi & vườn', en: 'Mountain & garden balcony' },
    areaNote: { vi: '33 m²', en: '33 m²' },
    bedConfig: { vi: '1 Giường Đôi Lớn', en: '1 Extra-Large Double' },
    capacity: { vi: '2 Khách', en: '2 Guests' },
    summary: {
      vi: 'Phòng 33 m² thoáng sáng, có ban công riêng hướng ra núi và sân vườn Chiềng Mung.',
      en: 'A bright 33 m² room opening onto a private balcony with mountain and garden views.',
    },
    amenities: {
      vi: [
        'Ban công riêng hướng núi & vườn',
        'Điều hòa, bàn làm việc & tủ quần áo',
        'TV màn hình phẳng & Wi-Fi miễn phí',
        'Tủ lạnh, minibar & ấm đun nước',
        'Két an toàn cá nhân',
        'Phòng tắm riêng, áo choàng & đồ dùng cá nhân',
      ],
      en: [
        'Private mountain & garden balcony',
        'Air conditioning, desk & wardrobe',
        'Flat-screen TV & free Wi-Fi',
        'Fridge, minibar & electric kettle',
        'In-room safety deposit box',
        'Private bathroom with bathrobes & toiletries',
      ],
    },
    policies: {
      vi: 'Nhận phòng 14:00 · Trả phòng 12:00',
      en: 'Check-in 14:00 · Check-out 12:00',
    },
    rateNote: { vi: 'Giá theo mùa', en: 'Seasonal rate' },
    photoId: 'villaForest',
  },
  {
    id: 'garden-twin',
    index: '02',
    filterKey: 'twin',
    name: { vi: 'Mountain View Twin', en: 'Mountain View Twin' },
    category: { vi: 'HƯỚNG NÚI', en: 'MOUNTAIN VIEW' },
    view: { vi: 'Ban công hướng núi & vườn', en: 'Mountain & garden balcony' },
    areaNote: { vi: '33 m²', en: '33 m²' },
    bedConfig: { vi: '2 Giường Đơn', en: '2 Single Beds' },
    capacity: { vi: '2 Khách', en: '2 Guests' },
    summary: {
      vi: 'Phòng 33 m² với hai giường đơn rộng rãi, ban công nhìn ra núi và vườn xanh yên tĩnh.',
      en: 'A bright 33 m² twin room with two single beds and a balcony facing the hills and garden.',
    },
    amenities: {
      vi: [
        'Ban công riêng hướng núi & vườn',
        '2 giường đơn tách biệt êm ái',
        'Điều hòa, TV màn hình phẳng & Wi-Fi miễn phí',
        'Tủ lạnh, minibar & ấm đun nước',
        'Két an toàn & bàn làm việc',
        'Phòng tắm riêng, áo choàng & đồ dùng cá nhân',
      ],
      en: [
        'Private mountain & garden balcony',
        '2 separate comfortable single beds',
        'Air conditioning, flat-screen TV & free Wi-Fi',
        'Fridge, minibar & electric kettle',
        'Safe & writing desk',
        'Private bathroom with bathrobes & toiletries',
      ],
    },
    policies: {
      vi: 'Nhận phòng 14:00 · Trả phòng 12:00',
      en: 'Check-in 14:00 · Check-out 12:00',
    },
    rateNote: { vi: 'Giá theo mùa', en: 'Seasonal rate' },
    photoId: 'roomGarden',
  },
  {
    id: 'highland-family',
    index: '03',
    filterKey: 'family',
    name: { vi: 'Family Room', en: 'Family Room' },
    category: { vi: 'GIA ĐÌNH', en: 'FAMILY ROOM' },
    view: { vi: 'Hướng núi & sân vườn', en: 'Mountain & garden view' },
    areaNote: { vi: 'Xác nhận khi đặt', en: 'On request' },
    bedConfig: { vi: 'Giường Gia Đình', en: 'Family Beds' },
    capacity: { vi: '3–4 Khách', en: '3–4 Guests' },
    summary: {
      vi: 'Phòng dành cho gia đình gần sân vườn rộng, thuận tiện di chuyển ra nhà hàng và khu sinh hoạt chung.',
      en: 'A comfortable family room near the open garden lawn, restaurant, and shared lounge.',
    },
    amenities: {
      vi: [
        'Ban công hoặc sân hiên thoáng đãng',
        'Không gian rộng cho gia đình 3–4 người',
        'Điều hòa, TV màn hình phẳng & Wi-Fi miễn phí',
        'Tủ lạnh, minibar & ấm đun nước',
        'Két an toàn & phòng tắm riêng',
        'Lễ tân 24/7 & bãi đỗ xe miễn phí',
      ],
      en: [
        'Airy balcony or terrace',
        'Spacious layout for 3–4 guests',
        'Air conditioning, flat-screen TV & free Wi-Fi',
        'Fridge, minibar & electric kettle',
        'Safe & private bathroom',
        '24/7 front desk & free parking',
      ],
    },
    policies: {
      vi: 'Nhận phòng 14:00 · Trả phòng 12:00',
      en: 'Check-in 14:00 · Check-out 12:00',
    },
    rateNote: { vi: 'Giá theo mùa', en: 'Seasonal rate' },
    photoId: 'roomBalcony',
  },
];

export const HOTEL_FACILITIES: HotelFacility[] = [
  {
    id: 'fac-restaurant',
    index: '01',
    tag: { vi: 'ẨM THỰC', en: 'DINING' },
    name: { vi: 'Nhà hàng Mountain Hill', en: 'Mountain Hill Restaurant' },
    hours: { vi: '06:30 – 21:30', en: '06:30 – 21:30' },
    tagline: {
      vi: 'Bữa sáng hàng ngày, món Việt quen thuộc & đặc sản Tây Bắc.',
      en: 'Daily breakfast, Vietnamese classics & highland dishes.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'pourOverCraft',
  },
  {
    id: 'fac-lounge',
    index: '02',
    tag: { vi: 'LOUNGE', en: 'LOUNGE' },
    name: { vi: 'K Coffee Lounge & Sân hiên', en: 'K Coffee Lounge & Terrace' },
    hours: { vi: '07:00 – 22:00', en: '07:00 – 22:00' },
    tagline: {
      vi: 'Thưởng cà phê Blue Sơn La & trà Cascara nhìn ra sườn đồi.',
      en: 'Fresh Blue Son La coffee & Cascara tea overlooking the hills.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'espressoCrema',
  },
  {
    id: 'fac-garden',
    index: '03',
    tag: { vi: 'KHUÔN VIÊN', en: 'GROUNDS' },
    name: { vi: 'Vườn dạo bộ & Đồi xanh 11 ha', en: 'Gardens & 11-Ha Walking Hills' },
    hours: { vi: 'Tự do 24/7', en: 'Open daily' },
    tagline: {
      vi: 'Tản bộ sáng sớm trong khí trời 1.050m mát mẻ, tách biệt phố ồn.',
      en: 'Quiet morning walks in crisp 1,050m mountain air.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'heroHighlands',
  },
  {
    id: 'fac-recreation',
    index: '04',
    tag: { vi: 'GIẢI TRÍ', en: 'RECREATION' },
    name: { vi: 'Sân Tennis, Khu vui chơi & Lửa trại', en: 'Tennis, Play Lawn & Campfire' },
    hours: { vi: '06:00 – 21:00', en: '06:00 – 21:00' },
    tagline: {
      vi: 'Sân tennis ngoài trời, khu trẻ em và sân lửa trại bản Thái.',
      en: 'Outdoor tennis court, kids lawn & evening campfire space.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'sunriseHills',
  },
  {
    id: 'fac-concierge',
    index: '05',
    tag: { vi: 'DỊCH VỤ', en: 'SERVICE' },
    name: { vi: 'Lễ tân 24/7, Bãi đỗ xe & Đưa đón', en: '24/7 Desk, Parking & Transfers' },
    hours: { vi: '24 / 7', en: '24 / 7' },
    tagline: {
      vi: 'Đỗ xe ô tô miễn phí và hỗ trợ xe đón Hà Nội / Mộc Châu.',
      en: 'Free on-site car parking and private Hanoi / Moc Chau transfers.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'sapaRidge',
  },
];

export const STAY_PACKAGES: StayPackage[] = [
  {
    id: 'room-stay',
    index: '01',
    title: { vi: 'Phòng Nghỉ & Bữa Sáng', en: 'Room & Breakfast Stay' },
    subtitle: { vi: 'Nghỉ dưỡng tự do', en: 'Independent stay' },
    duration: { vi: 'Từ 1 đêm', en: 'From 1 night' },
    audience: { vi: 'Cặp đôi & Gia đình', en: 'Couples & Families' },
    priceNote: { vi: 'Giá theo mùa', en: 'Seasonal rate' },
    summary: {
      vi: 'Đặt phòng lẻ kèm bữa sáng, sân tennis, bãi đỗ xe miễn phí và tự do dạo vườn 11 ha.',
      en: 'Direct room stay with daily breakfast, tennis court, free parking, and 11-ha garden walks.',
    },
    includes: { vi: ['Bữa sáng', 'Vườn 11 ha', 'Đỗ xe miễn phí'], en: ['Breakfast', '11-ha grounds', 'Free parking'] },
    routeStops: { vi: [], en: [] },
    photoId: 'roomGarden',
  },
  {
    id: 'tour-3d2n',
    index: '02',
    featured: true,
    title: { vi: 'Combo Khách Sạn + Tour 3N2Đ', en: 'Hotel + 3D2N Coffee Tour' },
    subtitle: { vi: 'Trọn gói đặc quyền', en: 'All-in signature' },
    duration: { vi: '3 ngày · 2 đêm', en: '3 days · 2 nights' },
    audience: { vi: 'Xe đón khứ hồi', en: 'Transfers included' },
    priceNote: { vi: 'Báo giá trọn gói', en: 'All-in quote' },
    summary: {
      vi: '2 đêm khách sạn, xe đưa đón, 6 bữa ăn, tham quan vườn 11 ha, nhà máy và lửa trại bản Thái.',
      en: '2 hotel nights, round-trip car, 6 meals, 11-ha estate & mill access, plus Thai campfire night.',
    },
    includes: { vi: ['2 đêm phòng', 'Xe đưa đón', 'Vườn & Nhà máy'], en: ['2 hotel nights', 'Car transfer', 'Estate & Mill'] },
    routeStops: { vi: [], en: [] },
    photoId: 'farmerBucket',
  },
  {
    id: 'group-buyout',
    index: '03',
    title: { vi: 'Thuê Trọn Khu Nghỉ Dưỡng (Đoàn)', en: 'Private Estate Buyout' },
    subtitle: { vi: 'Riêng tư toàn khu', en: 'Private estate' },
    duration: { vi: '1–3 ngày', en: '1–3 days' },
    audience: { vi: 'Đoàn riêng tư', en: 'Private group' },
    priceNote: { vi: 'Báo giá theo đoàn', en: 'Group quote' },
    summary: {
      vi: 'Dùng riêng toàn bộ khu nghỉ dưỡng, nhà hàng, sân lửa trại & hoạt động ngoại khóa cho công ty, gia đình lớn.',
      en: 'Exclusive use of the entire hillside sanctuary, restaurant, campfire lawn & workshops for teams or families.',
    },
    includes: { vi: ['Toàn bộ khu nghỉ dưỡng', 'Tiệc & Lửa trại', 'Hóa đơn VAT'], en: ['Full estate access', 'Private dinner', 'Corporate invoice'] },
    routeStops: { vi: [], en: [] },
    photoId: 'roomBalcony',
  },
];

export const SEASONS_FOCUS: SeasonFocus[] = [
  {
    id: 'blossom',
    months: { vi: 'THÁNG 3–5', en: 'MAR–MAY' },
    title: { vi: 'Hoa trắng', en: 'Blossom' },
    weather: { vi: '18–26°C · Nắng xuân nhẹ', en: '18–26°C · Mild spring sun' },
    headline: {
      vi: 'Hoa cà phê nở trắng quanh sườn đồi khách sạn.',
      en: 'White coffee blossoms dust the hills right outside your room.',
    },
    story: { vi: '', en: '' },
    keyMoment: { vi: '', en: '' },
    recommendedFor: { vi: '', en: '' },
    photoId: 'mistyDawn',
  },
  {
    id: 'canopy',
    months: { vi: 'THÁNG 6–9', en: 'JUN–SEP' },
    title: { vi: 'Biển mây', en: 'Cloud Sea' },
    weather: { vi: '20–28°C · Mát hơn Hà Nội 6–8°C', en: '20–28°C · 6–8°C cooler than Hanoi' },
    headline: {
      vi: 'Trốn nắng hè miền Bắc giữa đồi xanh và mây sớm ngang ban công.',
      en: 'Cool summer mornings with valley clouds drifting past your balcony.',
    },
    story: { vi: '', en: '' },
    keyMoment: { vi: '', en: '' },
    recommendedFor: { vi: '', en: '' },
    photoId: 'cloudSea',
  },
  {
    id: 'harvest',
    months: { vi: 'THÁNG 10–1', en: 'OCT–JAN' },
    title: { vi: 'Thu hoạch', en: 'Harvest' },
    weather: { vi: '12–22°C · Nắng hanh, tối se lạnh', en: '12–22°C · Crisp golden days' },
    headline: {
      vi: 'Nắng vàng se lạnh, đồi quả chín đỏ và bếp lửa tối ấm áp.',
      en: 'Crisp mountain air, crimson harvest hills, and warm evening fires.',
    },
    story: { vi: '', en: '' },
    keyMoment: { vi: '', en: '' },
    recommendedFor: { vi: '', en: '' },
    photoId: 'redCherries',
  },
  {
    id: 'winter-spring',
    months: { vi: 'THÁNG 1–2', en: 'JAN–FEB' },
    title: { vi: 'Sương sớm', en: 'Highland Mist' },
    weather: { vi: '10–19°C · Tĩnh lặng, sương bảng lảng', en: '10–19°C · Quiet misty mornings' },
    headline: {
      vi: 'Sơn La tĩnh lặng nhất, lý tưởng cho giấc ngủ sâu và trà Cascara nóng.',
      en: 'Son La at its quietest, deep sleep and steaming Cascara tea.',
    },
    story: { vi: '', en: '' },
    keyMoment: { vi: '', en: '' },
    recommendedFor: { vi: '', en: '' },
    photoId: 'sapaRidge',
  },
];

/**
 * NOTE FOR IT / MARKETING HANDOFF:
 * Sample testimonial copy & anonymous guest-segment attributions below are UI placeholders.
 * Replace with verified guest reviews from Google Maps / Booking.com / PMS before production launch.
 */
export const FIELD_POSTCARDS: FieldPostcard[] = [
  {
    id: 'pc-1',
    locationStamp: { vi: 'CẶP ĐÔI · HÀ NỘI', en: 'COUPLE · HANOI' },
    seasonStamp: { vi: 'MOUNTAIN VIEW DOUBLE', en: 'MOUNTAIN VIEW DOUBLE' },
    note: {
      vi: 'Mở rèm ra là sương trôi ngang sườn núi, yên tĩnh tuyệt đối.',
      en: 'Curtains open to drifting ridge mist and complete silence.',
    },
    caption: { vi: 'Lưu trú 2 ngày 1 đêm', en: '2D1N stay' },
    photoId: 'villaForest',
    initialRotate: -5,
    offsetY: 10,
  },
  {
    id: 'pc-2',
    locationStamp: { vi: 'KHÁCH LƯU TRÚ · HÀ NỘI', en: 'GUEST · HANOI' },
    seasonStamp: { vi: 'GARDEN VIEW TWIN', en: 'GARDEN VIEW TWIN' },
    note: {
      vi: 'Bữa sáng ấm cùng ấm trà Cascara chua thanh nhìn ra vườn xanh.',
      en: 'Warm breakfast and bright Cascara tea facing green gardens.',
    },
    caption: { vi: 'Nghỉ dưỡng cuối tuần', en: 'Weekend escape' },
    photoId: 'sunriseHills',
    initialRotate: 3,
    offsetY: -8,
  },
  {
    id: 'pc-3',
    locationStamp: { vi: 'GIA ĐÌNH · MIỀN BẮC', en: 'FAMILY · NORTHERN VN' },
    seasonStamp: { vi: 'HIGHLAND FAMILY ROOM', en: 'HIGHLAND FAMILY ROOM' },
    note: {
      vi: 'Phòng gỗ sạch rộng, bọn trẻ chạy chơi ngoài bãi cỏ cả buổi chiều.',
      en: 'Spacious wooden suite with safe lawns right outside for the kids.',
    },
    caption: { vi: 'Kỳ nghỉ gia đình', en: 'Family getaway' },
    photoId: 'roomBalcony',
    initialRotate: -2,
    offsetY: 14,
  },
  {
    id: 'pc-4',
    locationStamp: { vi: 'NHÓM BẠN · HÀ NỘI', en: 'FRIENDS · HANOI' },
    seasonStamp: { vi: 'COMBO 3N2Đ', en: '3D2N COMBO' },
    note: {
      vi: 'Định ngủ 1 đêm thôi, đi dạo đồi cà phê thích quá ở thêm đêm nữa.',
      en: 'Booked one night, loved the hillside walk so much we extended.',
    },
    caption: { vi: 'Lưu trú & Farm to Cup', en: 'Stay & Farm to Cup' },
    photoId: 'redCherries',
    initialRotate: 4,
    offsetY: -6,
  },
  {
    id: 'pc-5',
    locationStamp: { vi: 'ĐOÀN KHÁCH · DOANH NGHIỆP', en: 'CORPORATE RETREAT' },
    seasonStamp: { vi: 'TIỆC LỬA TRẠI', en: 'CAMPFIRE EVENING' },
    note: {
      vi: 'Không khí vùng cao mát mẻ, bữa tối Tây Bắc ấm cúng quanh bếp lửa.',
      en: 'Crisp highland night and a warm Northwest feast by the fire.',
    },
    caption: { vi: 'Chương trình đoàn', en: 'Private group stay' },
    photoId: 'sapaRidge',
    initialRotate: -4,
    offsetY: 8,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-checkin',
    question: { vi: 'Giờ nhận phòng và trả phòng là mấy giờ?', en: 'What are check-in and check-out times?' },
    answer: {
      vi: 'Nhận phòng từ 14:00, trả phòng trước 12:00. Lễ tân 24/7 hỗ trợ gửi hành lý nếu bạn đến sớm.',
      en: 'Check-in from 14:00, check-out by 12:00. Our 24/7 desk stores luggage for early arrivals.',
    },
  },
  {
    id: 'faq-room-only',
    question: { vi: 'Đặt phòng ngủ lẻ không đi tour cà phê được không?', en: 'Can I book a room only without a coffee tour?' },
    answer: {
      vi: 'Hoàn toàn được. Bạn đặt trực tiếp phòng kèm bữa sáng; dạo vườn 11 ha hay workshop hoàn toàn tùy chọn.',
      en: 'Yes. Book any room with breakfast directly; orchard walks or workshops are optional.',
    },
  },
  {
    id: 'faq-parking',
    question: { vi: 'Xe 4 chỗ có vào tận nơi được không? Có chỗ đỗ xe không?', en: 'Is the road sedan-friendly with parking?' },
    answer: {
      vi: 'Đường nhựa QL6 rộng thuận tiện cho mọi dòng ô tô. Khách sạn có bãi đỗ xe miễn phí ngay khuôn viên.',
      en: 'Paved QL6 highway right up to Mai Son. Sedan-friendly with free secure on-site parking.',
    },
  },
  {
    id: 'faq-transfers',
    question: { vi: 'Khách sạn có hỗ trợ đưa đón và đặt tiệc cho đoàn không?', en: 'Do you arrange transfers and group dinners?' },
    answer: {
      vi: 'Có. Lễ tân hỗ trợ xe đưa đón từ Hà Nội, Mộc Châu hoặc sân bay Điện Biên, đồng thời nhận chuẩn bị tiệc tối và lửa trại cho gia đình, đoàn doanh nghiệp.',
      en: 'Yes. Our desk arranges private transfers from Hanoi, Moc Chau, or Dien Bien airport, plus private dinners and campfire evenings for families and corporate groups.',
    },
  },
];

export const UI_STRINGS: Record<
  Locale,
  {
    menu: string;
    close: string;
    bookNow: string;
    prototypeBadge: string;
    checkIn: string;
    checkOut: string;
    guestsLabel: string;
    checkAvailability: string;
    roomsEyebrow: string;
    roomsHeading: string;
    bookThisRoom: string;
    viewSpecs: string;
    facilitiesEyebrow: string;
    facilitiesHeading: string;
    packagesEyebrow: string;
    packagesHeading: string;
    selectPackage: string;
    seasonsEyebrow: string;
    seasonsHeading: string;
    postcardsTitle: string;
    resetPostcards: string;
    logisticsEyebrow: string;
    logisticsHeading: string;
    faqHeading: string;
    closingEyebrow: string;
    closingHeadline: string;
    closingCta: string;
    footerCreditsTitle: string;
    callDesk: string;
  }
> = {
  vi: {
    menu: 'MENU',
    close: 'ĐÓNG',
    bookNow: 'Đặt phòng',
    prototypeBadge: 'PHÚC SINH MOUNTAIN HILL · SƠN LA',
    checkIn: 'Nhận phòng',
    checkOut: 'Trả phòng',
    guestsLabel: 'Khách',
    checkAvailability: 'Đặt phòng ngay',
    roomsEyebrow: '01 / KHÔNG GIAN NGHỈ DƯỠNG',
    roomsHeading: 'Ba không gian nghỉ dưỡng.',
    bookThisRoom: 'Đặt phòng',
    viewSpecs: 'Tiện nghi',
    facilitiesEyebrow: '02 / TIỆN ÍCH KHÁCH SẠN',
    facilitiesHeading: 'Đủ đầy ngay trong khuôn viên.',
    packagesEyebrow: '03 / GÓI LƯU TRÚ & TRẢI NGHIỆM',
    packagesHeading: 'Nghỉ yên tĩnh, hoặc đi sâu hơn.',
    selectPackage: 'Chọn gói này',
    seasonsEyebrow: '04 / BỐN MÙA SƠN LA',
    seasonsHeading: 'Đi mùa nào cũng đẹp.',
    postcardsTitle: 'Khoảnh khắc từ Mai Sơn.',
    resetPostcards: 'Xếp lại',
    logisticsEyebrow: '05 / VỊ TRÍ & GIẢI ĐÁP',
    logisticsHeading: 'Đường lên Mai Sơn.',
    faqHeading: 'Câu hỏi thường gặp',
    closingEyebrow: 'MAI SƠN · SƠN LA',
    closingHeadline: 'CHỌN NGÀY RỜI PHỐ. PHÒNG HƯỚNG ĐỒI ĐANG CHỜ.',
    closingCta: 'Đặt phòng ngay',
    footerCreditsTitle: 'Thư viện hình ảnh Mountain Hill',
    callDesk: 'Gọi Lễ tân',
  },
  en: {
    menu: 'MENU',
    close: 'CLOSE',
    bookNow: 'Book stay',
    prototypeBadge: 'PHUC SINH MOUNTAIN HILL · SON LA',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guestsLabel: 'Guests',
    checkAvailability: 'Book a room',
    roomsEyebrow: '01 / THE ROOMS (15 KEYS)',
    roomsHeading: 'Three hillside spaces.',
    bookThisRoom: 'Book room',
    viewSpecs: 'Specs',
    facilitiesEyebrow: '02 / HOTEL AMENITIES',
    facilitiesHeading: 'Everything on the grounds.',
    packagesEyebrow: '03 / STAY PACKAGES',
    packagesHeading: 'Rest simply, or go deeper.',
    selectPackage: 'Choose package',
    seasonsEyebrow: '04 / FOUR SEASONS',
    seasonsHeading: 'Walked in every season.',
    postcardsTitle: 'Postcards from Mai Son.',
    resetPostcards: 'Reset',
    logisticsEyebrow: '05 / DIRECTIONS & FAQ',
    logisticsHeading: 'Getting to Mai Son.',
    faqHeading: 'Before you go',
    closingEyebrow: 'MAI SON · SON LA',
    closingHeadline: 'PICK YOUR DATES. YOUR BALCONY IS WAITING.',
    closingCta: 'Book a room',
    footerCreditsTitle: 'Mountain Hill photography',
    callDesk: 'Call Desk',
  },
};
