import type {
  BookingPackageId,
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

import roomDoubleImg from '../../images/room-double.webp';
import roomEntryImg from '../../images/room-entry.webp';
import roomWindowViewImg from '../../images/room-window-view.webp';
import roomBathroomImg from '../../images/room-bathroom.webp';
import roomBalconyImg from '../../images/room-balcony.webp';
import roomTwinImg from '../../images/room-twin.webp';
import coffeePathRidgeImg from '../../images/web/1.webp';
import coffeeBlossomImg from '../../images/web/2.webp';
import aerialHillsRiverImg from '../../images/web/3.webp';
import harvestDroneImg from '../../images/web/4.webp';
import hotelDawnExteriorImg from '../../images/hero1-full.webp';
import thaiHarvestImg from '../../images/web/6.webp';
import balconyMistWideImg from '../../images/web/7.webp';
import balconyCloudsWideImg from '../../images/web/8.webp';
import ripeCherriesImg from '../../images/web/9.webp';
import hotelEntranceWideImg from '../../images/web/10.webp';
import sunriseCherriesImg from '../../images/web/11.webp';
import cloudRidgeCoupleImg from '../../images/web/12.webp';
import campfireNightImg from '../../images/web/13.webp';
import hotelFacadeImg from '../../images/web/20.webp';
import hotelGardenWalkImg from '../../images/web/21.webp';
import hotelStiltHouseImg from '../../images/web/22.webp';
import hotelPalmEntranceImg from '../../images/web/23.webp';
import hotelCorridorImg from '../../images/web/24.webp';
import kCoffeeTerraceImg from '../../images/web/25.webp';
import kCoffeeInteriorImg from '../../images/web/26.webp';

/**
 * Verified photography library.
 * Room imagery (`villaForest`, `roomGarden`, `roomBalcony`, `roomBalconyMorning`, `roomBathroom`, `roomEntry`)
 * uses official Phuc Sinh Mountain Hill WebP photos converted from `images/new/14–19.png` at full 1600×1200 resolution.
 */
export const PHOTOS: Record<string, VerifiedPhoto> = {
  villaForest: {
    id: 'villaForest',
    src: roomDoubleImg,
    alt: {
      vi: 'Phòng Standard Double giường lớn với bàn làm việc dài và ban công hướng đồi cây xanh',
      en: 'Standard Double room with king bed, timber desk, and balcony overlooking green hills',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế hạng phòng Standard Double (14.png).',
  },
  roomGarden: {
    id: 'roomGarden',
    src: roomTwinImg,
    alt: {
      vi: 'Phòng Standard Twin hai giường đơn rộng thoáng, ban công kính hướng sườn đồi xanh',
      en: 'Standard Twin room with two single beds and full-height balcony doors facing green hills',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế hạng phòng Standard Twin (19.png).',
  },
  roomBalcony: {
    id: 'roomBalcony',
    src: roomWindowViewImg,
    alt: {
      vi: 'Khung cửa kính mở ra ban công nhìn thẳng xuống hồ nước và sương sớm trên đồi Chiềng Mung',
      en: 'Sliding glass balcony doors opening onto morning mist over the pond and Chieng Mung hills',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế tầm nhìn cửa kính & ban công phòng nghỉ (16.png).',
  },
  roomBalconyMorning: {
    id: 'roomBalconyMorning',
    src: roomBalconyImg,
    alt: {
      vi: 'Góc ban công riêng với bàn trà gỗ, hai ghế thư giãn nhìn ra hồ và núi phủ sương',
      en: 'Private balcony seating with wooden coffee table overlooking misty hills and pond',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế ban công riêng phòng nghỉ (18.png).',
  },
  roomBathroom: {
    id: 'roomBathroom',
    src: roomBathroomImg,
    alt: {
      vi: 'Phòng tắm hiện đại ốp đá xám, lavabo đá marble và buồng tắm đứng vách kính',
      en: 'Modern stone-tiled bathroom with marble vanity and walk-in glass rain shower',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế phòng tắm riêng (17.png).',
  },
  roomEntry: {
    id: 'roomEntry',
    src: roomEntryImg,
    alt: {
      vi: 'Sảnh vào phòng nghỉ gọn gàng với tủ gỗ, minibar, ấm siêu tốc và ghế nghỉ mặt đá',
      en: 'Room entryway with wooden wardrobe, minibar, electric kettle, and marble bench',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh thực tế khu vực tủ áo & minibar trong phòng (15.png).',
  },
  heroHighlands: {
    id: 'heroHighlands',
    src: aerialHillsRiverImg,
    alt: {
      vi: 'Toàn cảnh đồi cà phê xanh, mặt sông và sân phơi cà phê buổi sáng sớm tại Sơn La',
      en: 'Aerial sunrise over green coffee hills, winding river, and drying yard in Son La',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh flycam đồi cà phê & mặt sông sáng sớm (3.jpg).',
  },
  sunriseHills: {
    id: 'sunriseHills',
    src: sunriseCherriesImg,
    alt: {
      vi: 'Bình minh vàng rọi qua triền đồi sương mù và chùm quả cà phê chín đỏ',
      en: 'Golden sunrise breaking across misty coffee hills and ripe red cherries',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh bình minh trên đồi cà phê (11.jpg).',
  },
  pourOverCraft: {
    id: 'pourOverCraft',
    src: hotelDawnExteriorImg,
    alt: {
      vi: 'Tòa nhà Mountain Hill và K Coffee lúc bình minh giữa màn sương sớm',
      en: 'Mountain Hill building and K Coffee glowing at golden sunrise above morning mist',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh ngoại thất Mountain Hill & K Coffee lúc bình minh (5.jpg).',
  },
  espressoCrema: {
    id: 'espressoCrema',
    src: kCoffeeInteriorImg,
    alt: {
      vi: 'Bàn gỗ dài ấm cúng bên trong không gian K Coffee Mountain Hill',
      en: 'Warm long timber table inside K Coffee Mountain Hill',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh nội thất K Coffee Mountain Hill (26.jpg).',
  },
  farmerBucket: {
    id: 'farmerBucket',
    src: thaiHarvestImg,
    alt: {
      vi: 'Phụ nữ Thái địa phương thu hái quả cà phê chín đỏ tại vườn Organic',
      en: 'Local Thai woman hand-picking ripe coffee cherries in the Organic orchard',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh trải nghiệm thu hái cà phê cùng người bản địa (6.jpg).',
  },
  redCherries: {
    id: 'redCherries',
    src: ripeCherriesImg,
    alt: {
      vi: 'Quả cà phê Arabica Sơn La chín đỏ mọng trên cành mùa thu hoạch',
      en: 'Ripe crimson Son La Arabica cherries on the branch during harvest',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh cận cảnh quả cà phê chín (9.jpg).',
  },
  sapaRidge: {
    id: 'sapaRidge',
    src: campfireNightImg,
    alt: {
      vi: 'Đêm lửa trại ấm áp trước nhà sàn gỗ tại khuôn viên Mountain Hill',
      en: 'Warm evening campfire glowing in front of the wooden stilt house at Mountain Hill',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh đêm lửa trại trước nhà sàn (13.jpg).',
  },
  cloudSea: {
    id: 'cloudSea',
    src: cloudRidgeCoupleImg,
    alt: {
      vi: 'Du khách dạo bước trên sống núi giữa biển mây sớm vùng cao Sơn La',
      en: 'Guests walking along a sunlit mountain ridge above the morning sea of clouds',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh biển mây sáng sớm trên đỉnh núi (12.jpg).',
  },
  mistyDawn: {
    id: 'mistyDawn',
    src: coffeeBlossomImg,
    alt: {
      vi: 'Hoa cà phê trắng bung nở tinh khôi trên triền đồi Mai Sơn tháng 3',
      en: 'White coffee blossoms blooming across Mai Son slopes in spring',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh mùa hoa cà phê trắng (2.jpg).',
  },
  coffeePathRidge: {
    id: 'coffeePathRidge',
    src: coffeePathRidgeImg,
    alt: {
      vi: 'Lối mòn đất đỏ xuyên qua đồi cà phê chín nhìn ra dãy núi Sơn La',
      en: 'Red dirt trail winding through ripe coffee hills toward Son La mountain ridges',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh đường mòn đồi cà phê (1.jpg).',
  },
  harvestDrone: {
    id: 'harvestDrone',
    src: harvestDroneImg,
    alt: {
      vi: 'Góc nhìn từ trên cao những người phụ nữ Thái thu hái cà phê chín đỏ',
      en: 'Overhead view of local Thai women harvesting ripe red coffee cherries',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh flycam thu hoạch cà phê (4.jpg).',
  },
  balconyMistWide: {
    id: 'balconyMistWide',
    src: balconyMistWideImg,
    alt: {
      vi: 'Khung cửa kính rộng mở ra mặt hồ và sương sớm trên đồi Chiềng Mung',
      en: 'Wide glass sliding doors framing morning mist over the pond and Chieng Mung hills',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh tầm nhìn ban công 16:9 (7.jpg).',
  },
  balconyCloudsWide: {
    id: 'balconyCloudsWide',
    src: balconyCloudsWideImg,
    alt: {
      vi: 'Biển mây trắng bồng bềnh nhìn thẳng từ ban công phòng nghỉ lúc bình minh',
      en: 'Sea of white clouds viewed straight from a room balcony at dawn',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh ban công săn mây 16:9 (8.jpg).',
  },
  hotelEntranceWide: {
    id: 'hotelEntranceWide',
    src: hotelEntranceWideImg,
    alt: {
      vi: 'Mặt tiền chính và thảm cỏ xanh trước sảnh khách sạn Mountain Hill',
      en: 'Main entrance and sunlit palm lawn in front of Mountain Hill Hotel',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh mặt tiền khách sạn 16:9 (10.jpg).',
  },
  hotelFacade: {
    id: 'hotelFacade',
    src: hotelFacadeImg,
    alt: {
      vi: 'Khối kiến trúc khách sạn Mountain Hill thoáng sáng giữa bãi cỏ xanh',
      en: 'Mountain Hill Hotel building surrounded by sunlit lawns under blue skies',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh khách sạn 4:3 (20.jpg).',
  },
  hotelGardenWalk: {
    id: 'hotelGardenWalk',
    src: hotelGardenWalkImg,
    alt: {
      vi: 'Lối dạo sân vườn rợp bóng cây dẫn tới khu kính K Coffee',
      en: 'Shaded garden stone path leading to the glass-walled K Coffee Mountain Hill',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh sân vườn & khu kính khách sạn 4:3 (21.jpg).',
  },
  hotelStiltHouse: {
    id: 'hotelStiltHouse',
    src: hotelStiltHouseImg,
    alt: {
      vi: 'Tòa khách sạn hiện đại liền kề nhà sàn gỗ truyền thống giữa đồi xanh',
      en: 'Modern hotel wing next to the traditional wooden stilt house framed by green hills',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh khách sạn & nhà sàn 4:3 (22.jpg).',
  },
  hotelPalmEntrance: {
    id: 'hotelPalmEntrance',
    src: hotelPalmEntranceImg,
    alt: {
      vi: 'Hàng cọ cao rợp bóng trước sảnh đón khách Mountain Hill',
      en: 'Tall palms lining the welcoming main entrance at Mountain Hill Hotel',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh sảnh đón khách 4:3 (23.jpg).',
  },
  hotelCorridor: {
    id: 'hotelCorridor',
    src: hotelCorridorImg,
    alt: {
      vi: 'Con đường lát đá rợp bóng cọ dọc dãy phòng tầng trệt',
      en: 'Palm-lined stone walkway along the ground-floor guest rooms',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh lối đi dọc dãy phòng 4:3 (24.jpg).',
  },
  kCoffeeTerrace: {
    id: 'kCoffeeTerrace',
    src: kCoffeeTerraceImg,
    alt: {
      vi: 'Sân hiên ngoài trời K Coffee Mountain Hill nhìn xuống sườn đồi xanh',
      en: 'Outdoor terrace seating at K Coffee Mountain Hill overlooking green slopes',
    },
    credit: 'Phúc Sinh Mountain Hill',
    sourceUrl: 'https://mountainhill.vn',
    assetBrief: 'Ảnh sân hiên K Coffee 4:3 (25.jpg).',
  },
};

export const SITE_META = {
  brandName: 'Mountain Hill',
  hotelTag: 'Hotel · Sơn La',
  coordinates: "21°12'N · 104°03'E · 1,050M",
  checkInTime: '14:00',
  checkOutTime: '12:00',
  contactPerson: 'Mr. Thịnh',
  address: {
    vi: 'Bản Mạt, xã Chiềng Mung, tỉnh Sơn La, Việt Nam',
    en: 'Mat Hamlet, Chieng Mung Commune, Son La Province, Vietnam',
  },
  email: 'gm@mountainhill.vn',
  phones: ['(+84.96) 2360 489'],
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
          vi: '15 phòng tiêu chuẩn (~33 m²) ban công hướng đồi xanh: 03 Double & 12 Twin.',
          en: '15 standard keys (~33 m²) with hillside balconies: 03 Double & 12 Twin.',
        },
        photoId: 'villaForest',
      },
      {
        id: 'stay-dining',
        index: '02',
        href: '#facilities',
        route: { vi: '/vi/luu-tru/am-thuc', en: '/en/stay/dining' },
        label: { vi: 'Ẩm thực & K Coffee Mountain Hill', en: 'Dining & K Coffee' },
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
        label: { vi: 'Tiện ích khuôn viên', en: 'On-site Amenities' },
        description: {
          vi: 'K Coffee Mountain Hill, ẩm thực bản địa, BBQ sân vườn & vườn Organic.',
          en: 'K Coffee Mountain Hill, local dining, garden BBQ & Organic farm.',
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
          vi: 'Gộp trọn gói lưu trú, nhà máy Phúc Sinh, vườn Organic & lịch trình 3 ngày.',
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
          vi: 'Đón biển mây sớm, dạo đồi Organic, hoàng hôn & đêm lửa trại.',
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
    en: ['FIFTEEN KEYS', 'ABOVE THE MIST', 'OF MAI SON.'],
  },
  lead: {
    vi: 'Khu nghỉ dưỡng hướng núi & vườn xanh ở độ cao 1.050m, giữa đồi mây và thiên nhiên Mai Sơn.',
    en: 'A mountain- and garden-view sanctuary at 1,050m above Mai Son’s misty hills.',
  },
  quickSpecs: [
    { value: 'Organic', label: { vi: 'Vườn cà phê thực nghiệm', en: 'Certified experimental farm' } },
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
    name: { vi: 'Standard Double', en: 'Standard Double' },
    category: { vi: '03 PHÒNG', en: '03 KEYS' },
    view: { vi: 'Ban công hướng đồi xanh', en: 'Green hillside balcony' },
    areaNote: { vi: '~33 m²', en: '~33 m²' },
    bedConfig: { vi: '1 Giường Đơn Lớn', en: '1 Extra-Large Double' },
    capacity: { vi: '2 Khách', en: '2 Guests' },
    summary: {
      vi: 'Không gian yên tĩnh, phù hợp cho cặp đôi hoặc khách nghỉ dưỡng riêng tư.',
      en: 'Quiet and airy, crafted for couples or solo travelers seeking slow mornings.',
    },
    amenities: {
      vi: [
        'Điều hòa, bàn làm việc & tủ quần áo',
        'TV màn hình phẳng & Wi-Fi miễn phí',
        'Tủ lạnh, minibar & ấm đun nước',
        'Phòng tắm riêng & đồ dùng cá nhân',
      ],
      en: [
        'Air conditioning, desk & wardrobe',
        'Flat-screen TV & free Wi-Fi',
        'Fridge, minibar & electric kettle',
        'Private bathroom & toiletries',
      ],
    },
    policies: {
      vi: 'Nhận phòng 14:00 · Trả phòng 12:00 · Đã gồm ăn sáng (02 khách) & VAT',
      en: 'Check-in 14:00 · Check-out 12:00 · Breakfast for 2 & VAT included',
    },
    rateNote: { vi: '850.000₫', en: '850,000₫' },
    photoId: 'villaForest',
  },
  {
    id: 'garden-twin',
    index: '02',
    filterKey: 'twin',
    name: { vi: 'Standard Twin', en: 'Standard Twin' },
    category: { vi: '12 PHÒNG', en: '12 KEYS' },
    view: { vi: 'Ban công hướng đồi xanh', en: 'Green hillside balcony' },
    areaNote: { vi: '~33 m²', en: '~33 m²' },
    bedConfig: { vi: '2 Giường Đơn', en: '2 Single Beds' },
    capacity: { vi: '2 Khách', en: '2 Guests' },
    summary: {
      vi: 'Gọn gàng với 2 giường đơn tách biệt, lý tưởng cho bạn bè và khách đoàn.',
      en: 'Crisp twin layout with two separate beds, ideal for friends and group stays.',
    },
    amenities: {
      vi: [
        'Điều hòa, bàn làm việc & tủ quần áo',
        'TV màn hình phẳng & Wi-Fi miễn phí',
        'Tủ lạnh, minibar & ấm đun nước',
        'Phòng tắm riêng & đồ dùng cá nhân',
      ],
      en: [
        'Air conditioning, desk & wardrobe',
        'Flat-screen TV & free Wi-Fi',
        'Fridge, minibar & electric kettle',
        'Private bathroom & toiletries',
      ],
    },
    policies: {
      vi: 'Nhận phòng 14:00 · Trả phòng 12:00 · Đã gồm ăn sáng (02 khách) & VAT',
      en: 'Check-in 14:00 · Check-out 12:00 · Breakfast for 2 & VAT included',
    },
    rateNote: { vi: '850.000₫', en: '850,000₫' },
    photoId: 'roomGarden',
  },
];

export const HOTEL_FACILITIES: HotelFacility[] = [
  {
    id: 'fac-lounge',
    index: '01',
    tag: { vi: 'CAFÉ', en: 'CAFÉ' },
    name: { vi: 'K Coffee Mountain Hill', en: 'K Coffee Mountain Hill' },
    hours: { vi: '07:00 – 22:00', en: '07:00 – 22:00' },
    tagline: {
      vi: 'Thưởng thức Arabica Blue Sơn La, K-Coffee, pha pour-over (V60), thử nếm và mua quà mang về.',
      en: 'Arabica Blue Son La, K-Coffee, pour-over (V60), tasting sessions & coffee gifts to take home.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'kCoffeeTerrace',
  },
  {
    id: 'fac-restaurant',
    index: '02',
    tag: { vi: 'ẨM THỰC', en: 'DINING' },
    name: { vi: 'Ẩm thực bản địa', en: 'Local Dining' },
    hours: { vi: '06:30 – 21:30', en: '06:30 – 21:30' },
    tagline: {
      vi: 'Phục vụ bữa sáng cho khách lưu trú và các bữa ăn đậm hương vị bản địa Sơn La.',
      en: 'Daily breakfast for staying guests and authentic Son La regional meals.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'hotelStiltHouse',
  },
  {
    id: 'fac-bbq',
    index: '03',
    tag: { vi: 'NGOÀI TRỜI', en: 'OUTDOORS' },
    name: { vi: 'BBQ & Lửa trại ngoài trời', en: 'Outdoor BBQ & Campfire' },
    hours: { vi: 'Buổi tối', en: 'Evenings' },
    tagline: {
      vi: 'Sân vườn thoáng đãng, sẵn bếp nướng, bàn ghế, loa, dụng cụ & than (hỗ trợ cả khách tự túc).',
      en: 'Open garden equipped with grills, tables, speakers, utensils & charcoal (self-catering welcome).',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'sapaRidge',
  },
  {
    id: 'fac-farm-mill',
    index: '04',
    tag: { vi: 'HẠ TẦNG', en: 'ESTATE & MILL' },
    name: {
      vi: 'Vườn Organic & Nhà máy chế biến ướt',
      en: 'Organic Farm & Wet-Processing Mill',
    },
    hours: { vi: 'Theo lịch tour', en: 'By tour schedule' },
    tagline: {
      vi: 'Vườn thực nghiệm chứng nhận Organic Việt Nam & nhà máy Arabica Sơn La chuẩn xuất khẩu quốc tế.',
      en: 'Organic Vietnam certified experimental farm & export-standard Son La Arabica wet mill.',
    },
    detail: { vi: '', en: '' },
    highlights: { vi: [], en: [] },
    photoId: 'heroHighlands',
  },
];

export const STAY_PACKAGES: StayPackage[] = [
  {
    id: 'room-stay',
    index: '01',
    title: { vi: 'Phòng Nghỉ & Bữa Sáng', en: 'Room & Breakfast Stay' },
    subtitle: { vi: 'Đặt trực tiếp', en: 'Direct booking' },
    duration: { vi: 'Từ 1 đêm', en: 'From 1 night' },
    audience: { vi: 'Cặp đôi & Khách lẻ', en: 'Couples & FIT' },
    priceNote: { vi: '850.000₫/đêm', en: '850,000₫/night' },
    summary: {
      vi: 'Đặt trực tiếp phòng tiêu chuẩn ~33 m² (đã gồm ăn sáng cho 02 khách & VAT). Ở từ 5 đêm áp dụng giá Longstay 550.000₫/đêm.',
      en: 'Standard ~33 m² key booked direct (breakfast for 2 & VAT included). 5+ nights receive our 550,000₫/night Longstay rate.',
    },
    includes: {
      vi: ['Bữa sáng 02 khách', 'VAT & phí phục vụ', 'Longstay 550k (≥5 đêm)'],
      en: ['Breakfast for 2', 'VAT & service incl.', 'Longstay 550k (5+ nights)'],
    },
    routeStops: { vi: [], en: [] },
    photoId: 'villaForest',
  },
  {
    id: 'tour-3d2n',
    index: '02',
    featured: true,
    title: { vi: 'From Farm to Cup 3N2Đ', en: 'From Farm to Cup 3D2N' },
    subtitle: { vi: 'Trải nghiệm chuyên sâu', en: 'Signature immersion' },
    duration: { vi: '3 ngày · 2 đêm', en: '3 days · 2 nights' },
    audience: { vi: 'Đoàn >10 giảm 40%', en: 'Group >10: −40%' },
    priceNote: { vi: '2.400.000₫/khách', en: '2,400,000₫/guest' },
    summary: {
      vi: 'Nhà máy, vườn thực nghiệm Organic, Coffee Show, ăn uống trọn gói, 2 đêm lưu trú & check-in Sơn La.',
      en: 'Mill, Organic experimental farm, Coffee Show, full meals, 2-night stay & Son La cultural highlights.',
    },
    includes: {
      vi: ['2 đêm lưu trú', 'Vườn & Nhà máy', 'Coffee Show'],
      en: ['2 nights stay', 'Farm & Mill', 'Coffee Show'],
    },
    routeStops: { vi: [], en: [] },
    photoId: 'farmerBucket',
  },
  {
    id: 'group-buyout',
    index: '03',
    title: { vi: 'Khách Đoàn (GIT ≥8 phòng)', en: 'Group Stay (GIT 8+ keys)' },
    subtitle: { vi: 'Đoàn & Chuyên gia', en: 'Groups & Experts' },
    duration: { vi: '1–3 ngày', en: '1–3 days' },
    audience: { vi: 'Từ 8 phòng / 10+ khách', en: '8+ keys / 10+ guests' },
    priceNote: { vi: 'Giảm 35%–40% tour', en: '35%–40% off tours' },
    summary: {
      vi: 'Áp dụng giá đoàn (GIT) từ 8 phòng; hỗ trợ tiệc BBQ ngoài trời, lửa trại, ấn phẩm song ngữ Việt – Anh & không gian cupping riêng.',
      en: 'Group rates from 8 keys, outdoor BBQ & campfire lawn, bilingual materials & private cupping room.',
    },
    includes: {
      vi: ['Giá đoàn GIT', 'BBQ & Lửa trại', 'Bảo hiểm du lịch'],
      en: ['GIT group rate', 'BBQ & Campfire', 'Travel insurance'],
    },
    routeStops: { vi: [], en: [] },
    photoId: 'hotelEntranceWide',
  },
];

export const BOOKING_FORM_PACKAGES: Array<{
  id: Exclude<BookingPackageId, 'room-stay'>;
  label: Record<Locale, string>;
}> = [
  { id: 'farm-basic', label: { vi: 'Farm Tour Basic (2–2,5h)', en: 'Farm Tour Basic (2–2.5 hrs)' } },
  { id: 'farm-half-day', label: { vi: 'From Farm to Cup ½ Ngày', en: 'From Farm to Cup ½ Day' } },
  { id: 'tour-2d1n', label: { vi: 'From Farm to Cup 2N1Đ', en: 'From Farm to Cup 2D1N' } },
  { id: 'tour-3d2n', label: { vi: 'From Farm to Cup 3N2Đ', en: 'From Farm to Cup 3D2N' } },
  {
    id: 'group-buyout',
    label: { vi: 'Khách Đoàn / Tour thiết kế riêng', en: 'Group / Tailor-made Tour' },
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
    photoId: 'roomBalcony',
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
    photoId: 'kCoffeeTerrace',
    initialRotate: 3,
    offsetY: -8,
  },
  {
    id: 'pc-3',
    locationStamp: { vi: 'GIA ĐÌNH · MIỀN BẮC', en: 'FAMILY · NORTHERN VN' },
    seasonStamp: { vi: 'STANDARD TWIN', en: 'STANDARD TWIN' },
    note: {
      vi: 'Phòng gỗ sạch rộng, bọn trẻ chạy chơi ngoài bãi cỏ cả buổi chiều.',
      en: 'Spacious wooden suite with safe lawns right outside for the kids.',
    },
    caption: { vi: 'Kỳ nghỉ gia đình', en: 'Family getaway' },
    photoId: 'hotelCorridor',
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
    photoId: 'harvestDrone',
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
    id: 'faq-breakfast',
    question: {
      vi: 'Giá phòng đã bao gồm bữa sáng chưa?',
      en: 'Is breakfast included in the room rate?',
    },
    answer: {
      vi: 'Đã bao gồm bữa sáng cho tối đa 02 khách/phòng (đã gồm VAT & phí phục vụ). Trẻ em dưới 6 tuổi miễn phí khi ngủ chung giường bố mẹ; bữa sáng trẻ em thêm: 50.000 VNĐ/bé.',
      en: 'Yes. Breakfast is included for up to 2 guests per room (VAT and service charge included). Children under 6 stay free sharing existing beds; extra child breakfast is 50,000 VND.',
    },
  },
  {
    id: 'faq-early-late',
    question: {
      vi: 'Tôi muốn nhận phòng sớm hoặc trả phòng muộn có được không?',
      en: 'Can I request early check-in or late check-out?',
    },
    answer: {
      vi: 'Có, tùy tình trạng phòng trống và áp dụng phụ thu theo khung giờ: nhận sớm 09:00–14:00 (20%), 05:00–09:00 (50%), trước 05:00 (100%); trả muộn 12:01–16:00 (20%), 16:01–18:00 (50%), sau 18:00 (100%).',
      en: 'Yes, subject to availability with hourly surcharges: early check-in 09:00–14:00 (20%), 05:00–09:00 (50%), before 05:00 (100%); late check-out 12:01–16:00 (20%), 16:01–18:00 (50%), after 18:00 (100%).',
    },
  },
  {
    id: 'faq-groups-intl',
    question: {
      vi: 'Có nhận tổ chức tour theo đoàn hoặc cho khách nước ngoài không?',
      en: 'Do you host group tours or international guests?',
    },
    answer: {
      vi: 'Có. Đơn vị đã có giấy phép điều hành du lịch đầy đủ, bảo hiểm du lịch cho cả khách Việt Nam và quốc tế, hỗ trợ ấn phẩm song ngữ Việt – Anh, thẻ tên đoàn và không gian cupping riêng.',
      en: 'Yes. We hold a full tour operator license and travel insurance for domestic and international guests, offering bilingual materials, group name badges, and private cupping sessions.',
    },
  },
  {
    id: 'faq-group-discount',
    question: {
      vi: 'Chính sách ưu đãi khi đặt đoàn hoặc lưu trú dài ngày là gì?',
      en: 'What discounts apply for groups or long stays?',
    },
    answer: {
      vi: 'Lưu trú từ 5 đêm trở lên áp dụng giá Longstay (550.000 VNĐ/đêm). Đặt từ 8 phòng trở lên áp dụng giá đoàn (GIT). Tour chuyên sâu cho đoàn từ 10 khách trở lên được giảm trực tiếp 35% – 40%.',
      en: 'Stays of 5+ nights receive our Longstay rate (550,000 VND/night). Bookings of 8+ keys qualify for group rates (GIT). In-depth tours for 10+ guests receive 35%–40% off.',
    },
  },
  {
    id: 'faq-bbq',
    question: {
      vi: 'Khu vực BBQ ngoài trời có hỗ trợ tự túc không?',
      en: 'Is the outdoor BBQ area available for self-catering?',
    },
    answer: {
      vi: 'Có. Sân vườn thoáng đãng buổi tối được trang bị sẵn bếp nướng, bàn ghế, loa, dụng cụ và than nướng, hỗ trợ cả khách tự túc và đặt tiệc theo đoàn.',
      en: 'Yes. Our open evening garden is equipped with grills, tables, speakers, utensils, and charcoal, welcoming both self-catering guests and catered group evenings.',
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
    roomsHeading: 'Hai hạng phòng tiêu chuẩn.',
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
    roomsHeading: 'Two standard room types.',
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
