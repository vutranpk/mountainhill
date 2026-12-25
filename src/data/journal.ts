import type { BookingPrefill, Locale } from './types';
import type { ArticleBlock } from '../components/article/ArticleRichBlocks';
import { PHOTOS } from './mountainhill';
import aboutPhoto from '../../images/about.webp';
import blossomPhoto from '../../images/CF075637_compressed.webp';
import coffeeHillPhoto from '../../images/vuon-caphe.webp';

export interface ArticleSection {
  heading: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  blocks?: ArticleBlock[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  index: string;
  category: Record<Locale, string>;
  publishedAt?: Record<Locale, string>;
  readTime: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  photo: string;
  photoAlt: Record<Locale, string>;
  sections: ArticleSection[];
  cta?: {
    label: Record<Locale, string>;
    href?: string;
    prefill?: BookingPrefill;
  };
}

/**
 * Single source of truth for Homepage "Ghi chú trước hành trình",
 * Explore index (#/kham-pha), and Article Detail pages (#/kham-pha/:slug).
 */
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'coffee-blossoms',
    slug: 'mua-hoa-ca-phe-mai-son',
    index: '01',
    category: { vi: 'MÙA VỤ · THÁNG 3–5', en: 'SEASON · MAR–MAY' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Mùa hoa cà phê trắng nở quanh đồi Mai Sơn',
      en: 'White coffee blossoms across Mai Son ridges',
    },
    summary: {
      vi: 'Từ tháng 3 đến tháng 5, sườn đồi Arabica phủ sắc trắng dịu cùng hương hoa thoảng nhẹ mỗi sáng sớm.',
      en: 'From March to May, the Arabica hills turn snow-white with delicate blossoms in crisp morning air.',
    },
    photo: blossomPhoto,
    photoAlt: {
      vi: 'Hoa cà phê trắng nở trên sườn đồi Mai Sơn',
      en: 'White Arabica coffee blossoms on Mai Son hills',
    },
    sections: [
      {
        heading: {
          vi: 'Khoảnh khắc trắng dịu đầu năm trên đồi cao',
          en: 'A quiet white season across the hills',
        },
        paragraphs: {
          vi: [
            'Mỗi năm khi tiết xuân vừa ấm lên, những triền đồi cà phê Arabica quanh Phúc Sinh Mountain Hill đồng loạt bước vào mùa nở hoa. Không rực rỡ như hoa đào hay mận, hoa cà phê mang sắc trắng tinh khôi và mùi hương dịu nhẹ lan theo gió sớm.',
            'Khoảng thời gian đẹp nhất để dạo đồi là từ 06:30 đến 08:30 sáng, khi lớp sương mỏng vẫn còn đọng trên tán lá và ánh nắng đầu ngày vừa chạm sườn núi Chiềng Mung.',
          ],
          en: [
            'Each spring as the highland air warms, the Arabica hills surrounding Phuc Sinh Mountain Hill bloom together. Quiet and understated, coffee blossoms carry a delicate floral fragrance through the morning breeze.',
            'The calmest window to walk the paths is between 06:30 and 08:30, when soft mist still rests on the leaves and early sunlight crosses the Chieng Mung valley.',
          ],
        },
      },
      {
        heading: {
          vi: 'Gợi ý lịch trình nhẹ nhàng cho 2 ngày cuối tuần',
          en: 'Suggestions for a slow weekend stay',
        },
        paragraphs: {
          vi: [
            'Bạn có thể bắt đầu buổi sáng bằng ly cà phê Blue Sơn La hoặc trà Cascara nóng tại K Coffee Mountain Hill, sau đó tản bộ theo lối nhỏ vòng quanh đồi hoa.',
            'Chiều xuống là lúc thích hợp trở về ban công phòng hướng núi, nghỉ ngơi trong không gian tĩnh lặng và thưởng thức bữa tối ấm nóng mang hương vị Tây Bắc tại nhà hàng.',
          ],
          en: [
            'Start slowly with a cup of Blue Son La coffee or warm Cascara tea at K Coffee Mountain Hill before following the gentle hillside trail through the blossoms.',
            'Late afternoon is ideal for returning to your mountain-view balcony, unwinding in quiet air, and closing the evening with comforting Northwest dishes at the restaurant.',
          ],
        },
      },
    ],
    cta: {
      label: { vi: 'Đặt phòng mùa hoa', en: 'Reserve a blossom stay' },
      prefill: { mode: 'room', roomTierId: 'mountain-double' },
    },
  },
  {
    id: 'cloud-sea-guide',
    slug: 'mua-nao-son-la-dep-nhat',
    index: '02',
    category: { vi: 'THỜI TIẾT · CẨM NANG', en: 'WEATHER · GUIDE' },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    title: {
      vi: 'Mùa nào ở Sơn La đẹp nhất để lên đồi nghỉ dưỡng?',
      en: 'The best seasons to visit the Son La highlands',
    },
    summary: {
      vi: 'Từ mùa mây sớm, hoa cà phê trắng tháng 3–5 đến tiết trời se lạnh cuối năm, mỗi mùa một nhịp rất riêng.',
      en: 'From crisp dawn cloud seas and March–May coffee blossoms to cool year-end retreats, every season has its rhythm.',
    },
    photo: PHOTOS.sunriseHills.src,
    photoAlt: {
      vi: 'Bình minh vàng rọi xuống đồi cà phê và sương sớm Sơn La',
      en: 'Golden sunrise breaking across misty Son La coffee hills',
    },
    sections: [
      {
        heading: {
          vi: 'Tháng 10 – Tháng 2: Mùa săn mây và thu hoạch chín đỏ',
          en: 'October – February: Cloud seas and red harvest',
        },
        paragraphs: {
          vi: [
            'Đây là mùa được nhiều du khách yêu thích nhất nhờ tiết trời khô ráo, se lạnh dễ chịu vào sáng sớm và ban đêm. Biển mây thường phủ dày dưới thung lũng từ 06:00 đến 07:15.',
            'Cùng thời điểm này, đồi cà phê bước vào vụ thu hoạch quả chín đỏ. Khách lưu trú có thể kết hợp dạo vườn, tìm hiểu quy trình sơ chế và thưởng thức mẻ cà phê mới.',
          ],
          en: [
            'This is the favorite stretch for travelers seeking crisp, dry highland air. Clouds frequently pool across the valley between 06:00 and 07:15.',
            'It also overlaps with the ripe crimson harvest, making it easy to combine a quiet stay with walking the orchard and learning how the beans are processed.',
          ],
        },
      },
      {
        heading: {
          vi: 'Tháng 3 – Tháng 5 & Mùa hè xanh mát',
          en: 'March – May & green summer escapes',
        },
        paragraphs: {
          vi: [
            'Tháng 3 đến tháng 5 là mùa hoa cà phê trắng nở rộ quanh đồi. Sang mùa hè (tháng 6 – tháng 9), cả thung lũng khoác màu xanh mướt, nhiệt độ ban tối tại độ cao 1.050m luôn dịu hơn rõ rệt so với đồng bằng.',
            'Bạn nên mang theo một chiếc áo khoác mỏng cho sáng sớm và buổi tối, cùng đôi giày đế bám tốt nếu dự định dạo bộ quanh sườn đồi.',
          ],
          en: [
            'March through May brings the white blossom season across the hills. Through summer (June – September), the slopes turn lush green and evenings at 1,050m stay noticeably cooler than the lowlands.',
            'Pack a light jacket for early mornings and evenings, plus comfortable walking shoes for the hillside trails.',
          ],
        },
      },
    ],
    cta: {
      label: { vi: 'Xem hạng phòng phù hợp', en: 'View rooms' },
      href: '#/luu-tru',
    },
  },
  {
    id: 'farm-to-cup',
    slug: 'hanh-trinh-farm-to-cup',
    index: '03',
    category: { vi: 'TRẢI NGHIỆM · CÀ PHÊ', en: 'EXPERIENCE · COFFEE' },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    title: {
      vi: 'Hành trình Farm to Cup tại đồi Organic Phúc Sinh',
      en: 'The 3D2N Farm-to-Cup journey across the hills',
    },
    summary: {
      vi: 'Tham quan nhà máy sơ chế, hái quả chín theo mùa, rang thử và thưởng thức trà Cascara Sơn La.',
      en: 'Visit the processing facility, hand-pick ripe cherries in season, roast, and taste Son La Cascara tea.',
    },
    photo: coffeeHillPhoto,
    photoAlt: {
      vi: 'Đồi cà phê Arabica Organic quanh Phúc Sinh Mountain Hill',
      en: 'The Organic Phuc Sinh Arabica coffee estate',
    },
    sections: [
      {
        heading: {
          vi: 'Từ sườn đồi 1.050m tới tách cà phê nóng trên bàn',
          en: 'From 1,050m slopes to the morning cup',
        },
        paragraphs: {
          vi: [
            'Không chỉ là một chuyến nghỉ dưỡng giữa núi đồi, gói trải nghiệm 3N2Đ tại Mountain Hill mở ra góc nhìn trọn vẹn về cách hạt Arabica Sơn La được chăm sóc, thu hái và sơ chế theo tiêu chuẩn xuất khẩu.',
            'Bạn sẽ trực tiếp dạo bước giữa đồi cà phê, quan sát khu vực sơ chế tại Phúc Sinh Sơn La và hiểu vì sao độ cao cùng biên độ nhiệt ngày đêm tạo nên vị chua thanh đặc trưng.',
          ],
          en: [
            'More than a mountain stay, the 3D2N program offers a close look at how Son La Arabica is grown, picked, and carefully processed for specialty export.',
            'Guests walk the estate, tour the Phuc Sinh processing facility, and learn how altitude and cool nights shape the bright acidity in every cup.',
          ],
        },
      },
      {
        heading: {
          vi: 'Thưởng thức trà Cascara & cà phê rang tươi',
          en: 'Cascara tea & freshly roasted tastings',
        },
        paragraphs: {
          vi: [
            'Sau buổi tham quan, bạn quay về K Coffee Mountain Hill để thưởng thức ly cà phê Blue Sơn La hoặc tách trà Cascara ủ từ vỏ quả cà phê chín sấy khô với hương mật ong dịu nhẹ.',
            'Chương trình phù hợp cho cặp đôi yêu cà phê, gia đình có con nhỏ thích trải nghiệm thiên nhiên, hoặc đoàn doanh nghiệp tổ chức chuyến đi gắn kết.',
          ],
          en: [
            'Back at K Coffee Mountain Hill, slow down with freshly brewed Blue Son La coffee or fragrant Cascara tea steeped from sun-dried coffee cherry husks.',
            'The itinerary suits coffee-loving couples, curious families, and corporate teams looking for a grounded retreat.',
          ],
        },
      },
    ],
    cta: {
      label: { vi: 'Đặt gói Tour 3N2Đ', en: 'Request 3D2N package' },
      prefill: { mode: 'package', packageId: 'tour-3d2n' },
    },
  },
  {
    id: 'road-ql6',
    slug: 'cung-duong-ha-noi-moc-chau-mai-son',
    index: '04',
    category: { vi: 'DI CHUYỂN · HƯỚNG DẪN', en: 'TRAVEL · GUIDE' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Cung đường Hà Nội – Mộc Châu – Mai Sơn',
      en: 'Driving Hanoi to Moc Chau and Mai Son',
    },
    summary: {
      vi: 'Cách Hà Nội 260–280 km (5–6 giờ ô tô) và cách Mộc Châu 95–100 km (2 giờ), có hỗ trợ đưa đón.',
      en: '260–280 km from Hanoi (5–6 hrs) and 95–100 km from Moc Chau (2 hrs). Private transfers on request.',
    },
    photo: PHOTOS.heroHighlands.src,
    photoAlt: {
      vi: 'Cung đường đồi núi xanh dẫn lên Mai Sơn, Sơn La',
      en: 'Green mountain route toward Mai Son, Son La',
    },
    sections: [
      {
        heading: {
          vi: 'Di chuyển thuận tiện theo Quốc lộ 6',
          en: 'Straightforward access along Highway 6',
        },
        paragraphs: {
          vi: [
            'Từ trung tâm Hà Nội, bạn đi theo Quốc lộ 6 hướng Hòa Bình – Mộc Châu – Sơn La. Toàn tuyến khoảng 260–280 km, đường nhựa rộng rãi thuận tiện cho cả xe sedan, SUV lẫn xe đoàn du lịch.',
            'Nếu xuất phát từ Mộc Châu, quãng đường đến khách sạn chỉ khoảng 95–100 km (tương đương 2 giờ chạy xe), rất phù hợp để kết hợp hành trình hai điểm trong cùng một chuyến đi.',
          ],
          en: [
            'From Hanoi, follow Highway 6 through Hoa Binh and Moc Chau toward Son La. The 260–280 km paved route comfortably accommodates sedans, SUVs, and group vans.',
            'From Moc Chau, the drive takes roughly 2 hours (95–100 km), making it easy to pair both destinations in a single highland trip.',
          ],
        },
      },
      {
        heading: {
          vi: 'Lưu ý giờ khởi hành & bãi đỗ xe',
          en: 'Departure timing & parking',
        },
        paragraphs: {
          vi: [
            'Nên xuất phát buổi sáng khoảng 07:00 để lên tới Mai Sơn vào đầu giờ chiều, kịp nhận phòng (14:00) và đón ánh hoàng hôn trên triền đồi. Nếu đi đoạn đèo trong mùa mây, nên giữ tốc độ vừa phải.',
            'Khuôn viên Phúc Sinh Mountain Hill có bãi đỗ xe riêng rộng rãi miễn phí cho khách lưu trú. Lễ tân hỗ trợ đặt xe đưa đón riêng khi bạn gửi yêu cầu trước.',
          ],
          en: [
            'Leaving Hanoi around 07:00 brings you to Mai Son in early afternoon, right in time for 14:00 check-in and golden hour over the slopes.',
            'Complimentary on-site parking is available for all guests, and our desk arranges private transfers on advance request.',
          ],
        },
      },
    ],
    cta: {
      label: { vi: 'Xem bản đồ & liên hệ', en: 'Directions & contact' },
      href: '#/lien-he',
    },
  },
  {
    id: 'thai-culture',
    slug: 'nhip-song-ban-thai-lua-trai',
    index: '05',
    category: { vi: 'VĂN HÓA · ĐỊA PHƯƠNG', en: 'CULTURE · LOCAL' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Nhịp sống bản Thái & đêm lửa trại vùng cao',
      en: 'Thai village traditions and evening firepits',
    },
    summary: {
      vi: 'Trải nghiệm ẩm thực địa phương, giao lưu văn hóa đồng bào Thái và khoảng trời sao se lạnh ban đêm.',
      en: 'Enjoy local dishes, Thai ethnic hospitality, and crisp highland evenings around a warm firepit.',
    },
    photo: PHOTOS.sapaRidge.src,
    photoAlt: {
      vi: 'Khung cảnh núi non Tây Bắc lúc chiều muộn',
      en: 'Northwest highland ridges at dusk',
    },
    sections: [
      {
        heading: {
          vi: 'Bữa cơm nóng hổi mang hương vị bản địa',
          en: 'Warm dinners rooted in the highlands',
        },
        paragraphs: {
          vi: [
            'Khi màn đêm buông xuống và không khí trên đồi hạ nhiệt, nhà hàng tại Mountain Hill lên đèn với những món ăn nóng hổi kết hợp gia vị đặc trưng vùng cao Tây Bắc.',
            'Từ các món nướng thơm lừng, rau rừng theo mùa đến thực đơn gia đình dễ ăn cho trẻ nhỏ, mọi bữa ăn đều được chuẩn bị tươi mới mỗi ngày.',
          ],
          en: [
            'As dusk settles and the ridge cools, the restaurant serves warming highland dishes seasoned with classic Northwest herbs and spices.',
            'From smoky grilled dishes and seasonal greens to balanced family meals, everything is prepared fresh for the evening.',
          ],
        },
      },
      {
        heading: {
          vi: 'Đêm lửa trại & giao lưu văn hóa cho nhóm bạn, gia đình',
          en: 'Evening firepits & cultural gatherings',
        },
        paragraphs: {
          vi: [
            'Với các đoàn gia đình đông người hoặc công ty bao trọn 15 phòng, khách sạn có thể sắp xếp sân tiệc ngoài trời, đốt lửa trại và chương trình giao lưu văn hóa đồng bào Thái bản địa.',
            'Chỉ cần báo trước ngày dự kiến và số lượng khách, lễ tân sẽ tư vấn phương án phù hợp với thời tiết từng mùa.',
          ],
          en: [
            'For larger families or corporate groups reserving the estate, we can organize outdoor dinners, an evening firepit, and local Thai cultural exchanges.',
            'Share your preferred dates and group size ahead of time so our team can tailor the evening around the season.',
          ],
        },
      },
    ],
    cta: {
      label: { vi: 'Liên hệ đặt tiệc đoàn', en: 'Inquire for groups' },
      prefill: { mode: 'package', packageId: 'group-buyout' },
    },
  },
  {
    id: 'editorial-style-guide',
    slug: 'mau-bai-viet',
    index: '07',
    category: { vi: 'HỆ THỐNG · MẪU NỘI DUNG', en: 'GUIDE · EDITORIAL' },
    readTime: { vi: 'Tham khảo', en: 'Reference' },
    title: {
      vi: 'Mẫu trình bày bài viết chuẩn Mountain Hill',
      en: 'Editorial Style Guide for Future Notes',
    },
    summary: {
      vi: 'Tổng hợp đầy đủ các thành phần chữ, tiêu đề H2/H3/H4, trích dẫn, ghi chú, danh sách, bảng thông số và bố cục hình ảnh để biên tập viên sử dụng đồng bộ.',
      en: 'Complete reference of headings (H2/H3/H4), inline text styles, quotes, callouts, lists, facts, and photo layouts ready for future writers.',
    },
    photo: PHOTOS.hotelGardenWalk.src,
    photoAlt: {
      vi: 'Lối dạo sân vườn rợp bóng cây dẫn tới khu kính K Coffee',
      en: 'Shaded garden stone path leading to the glass-walled K Coffee lounge',
    },
    sections: [
      {
        heading: { vi: '1. Phân cấp chữ & Định dạng nội tuyến', en: '1. Typography & Inline Styles' },
        paragraphs: { vi: [], en: [] },
        blocks: [
          {
            type: 'lead',
            text: {
              vi: 'Đây là đoạn mở đầu (Lead paragraph) cỡ lớn 18.5px, dùng ngay dưới tiêu đề H2 để dẫn dắt cảm xúc và tóm tắt ý chính của phần nội dung.',
              en: 'This is a larger 18.5px lead paragraph, ideal right beneath an H2 to introduce the rhythm and key takeaway of a section.',
            },
          },
          {
            type: 'p',
            text: {
              vi: 'Đoạn văn chuẩn (Body paragraph) rộng tối đa `66ch`, cỡ `15.5px` với giãn dòng `1.78`. Hỗ trợ **chữ in đậm**, *chữ in nghiêng*, `mã ngắn / ghi chú kỹ thuật` và [đường dẫn nội bộ](#/luu-tru) tự động đổi màu đỏ khi rê chuột.',
              en: 'Standard body text is capped at `66ch`, sized `15.5px` with `1.78` line-height. It supports **bold emphasis**, *italic accent*, `inline code / tags`, and [internal links](#/luu-tru) that highlight in brand red on hover.',
            },
          },
          {
            type: 'h3',
            text: { vi: 'Tiêu đề H3 cho ý phụ quan trọng', en: 'H3 Heading for Major Subsections' },
          },
          {
            type: 'p',
            text: {
              vi: 'Dùng **H3** khi chia một mục lớn thành 2 hoặc 3 phần dễ đọc lướt trên cả điện thoại lẫn máy tính.',
              en: 'Use **H3** to break a long section into scannable sub-parts across mobile and desktop.',
            },
          },
          {
            type: 'h4',
            text: { vi: 'Tiêu đề H4 kiểu nhãn nhỏ viết hoa', en: 'H4 Micro-Label Heading' },
          },
          {
            type: 'p',
            text: {
              vi: 'Dùng **H4** cho nhãn mốc thời gian, mẹo nhỏ hoặc phân nhóm thông tin chi tiết.',
              en: 'Use **H4** for time stamps, quick notes, or fine-grained labels.',
            },
          },
        ],
      },
      {
        heading: { vi: '2. Trích dẫn & Hộp ghi chú', en: '2. Quotes & Callout Notes' },
        paragraphs: { vi: [], en: [] },
        blocks: [
          {
            type: 'quote',
            text: {
              vi: 'Mỗi buổi sáng tại Chiềng Mung đều bắt đầu chậm rãi cùng sương núi và ly Arabica vừa pha từ sườn đồi.',
              en: 'Every morning in Chieng Mung starts slowly with mountain mist and fresh Arabica grown steps below.',
            },
            author: {
              vi: 'Ban biên tập Mountain Hill',
              en: 'Mountain Hill Editorial',
            },
          },
          {
            type: 'callout',
            label: { vi: 'Lưu ý cho du khách', en: 'Guest tip' },
            text: {
              vi: 'Hộp ghi chú nền `#EFF2F6` kèm viền dọc đậm dùng cho **khuyến nghị mùa vụ**, **giờ đón mây**, hoặc lưu ý chuẩn bị trang phục khi tham quan vườn cà phê.',
              en: 'Use this subtle `#EFF2F6` callout box for **seasonal tips**, **cloud-watching hours**, or packing advice before visiting the farm.',
            },
          },
        ],
      },
      {
        heading: { vi: '3. Danh sách & Bảng thông số', en: '3. Lists & Key Facts' },
        paragraphs: { vi: [], en: [] },
        blocks: [
          {
            type: 'h4',
            text: { vi: 'Danh sách chấm tròn (Unordered)', en: 'Bullet List (Unordered)' },
          },
          {
            type: 'ul',
            items: {
              vi: [
                'Mang giày thể thao hoặc giày bệt khi đi dạo vườn cà phê.',
                'Khung giờ **05:45 – 07:00** là lúc biển mây đẹp nhất trong thung lũng.',
                'Đăng ký trước nếu muốn kết hợp tiệc BBQ và lửa trại buổi tối.',
              ],
              en: [
                'Wear sneakers or flat shoes when walking the coffee hills.',
                '**05:45 – 07:00** is the best window for valley clouds.',
                'Register in advance for evening BBQ and campfire setups.',
              ],
            },
          },
          {
            type: 'h4',
            text: { vi: 'Danh sách đánh số (Ordered)', en: 'Numbered Steps (Ordered)' },
          },
          {
            type: 'ol',
            items: {
              vi: [
                'Chọn ngày lưu trú và hạng phòng Standard phù hợp.',
                'Tham quan nhà máy chế biến ướt cùng hướng dẫn viên.',
                'Thưởng thức Coffee Show và chọn cà phê quà tặng tại K Coffee Mountain Hill.',
              ],
              en: [
                'Choose your dates and preferred Standard room type.',
                'Tour the wet-processing mill with a local guide.',
                'Enjoy the Coffee Show and take home gifts from K Coffee Mountain Hill.',
              ],
            },
          },
          {
            type: 'h4',
            text: { vi: 'Bảng thông tin nhanh (Key Facts)', en: 'Key Facts Strip' },
          },
          {
            type: 'facts',
            rows: [
              {
                label: { vi: 'Độ cao', en: 'Elevation' },
                value: { vi: '1.050 m so với mực nước biển', en: '1,050 m ASL' },
              },
              {
                label: { vi: 'Thời gian nhận / trả phòng', en: 'Check-in / Check-out' },
                value: { vi: '14:00 / 12:00', en: '14:00 / 12:00' },
              },
              {
                label: { vi: 'Địa điểm', en: 'Location' },
                value: {
                  vi: 'Bản Mạt, xã Chiềng Mung, tỉnh Sơn La',
                  en: 'Mat Hamlet, Chieng Mung Commune, Son La Province',
                },
              },
            ],
          },
          { type: 'divider' },
        ],
      },
      {
        heading: { vi: '4. Bố cục hình ảnh chuẩn (vuông góc 0px)', en: '4. Image Layouts (0px Sharp)' },
        paragraphs: { vi: [], en: [] },
        blocks: [
          {
            type: 'p',
            text: {
              vi: 'Tất cả hình ảnh trong bài viết luôn giữ góc vuông `0px`, không đổ bóng, không bo tròn và luôn đi kèm chú thích ngắn gọn phía dưới.',
              en: 'All editorial photography uses crisp `0px` corners with zero shadows and concise captions directly below.',
            },
          },
          {
            type: 'image',
            src: coffeeHillPhoto,
            alt: {
              vi: 'Đồi cà phê Arabica Organic xanh mướt vào sáng sớm',
              en: 'Lush Organic Arabica coffee hills in the morning',
            },
            caption: {
              vi: 'Ảnh đơn chuẩn 16:10: Phù hợp cho ảnh minh họa chính giữa mạch bài viết.',
              en: 'Single 16:10 image: Balanced frame for inline storytelling.',
            },
          },
          {
            type: 'imageGrid',
            images: [
              {
                src: aboutPhoto,
                alt: {
                  vi: 'Khuôn viên khách sạn Phúc Sinh Mountain Hill',
                  en: 'Phuc Sinh Mountain Hill hotel facade',
                },
                caption: {
                  vi: 'Lưới 2 ảnh 4:3 (trái): Kiến trúc khu nghỉ dưỡng.',
                  en: '2-up 4:3 grid (left): Hotel courtyard.',
                },
              },
              {
                src: blossomPhoto,
                alt: {
                  vi: 'Hoa cà phê trắng mùa xuân tại Chiềng Mung',
                  en: 'White coffee blossoms in spring',
                },
                caption: {
                  vi: 'Lưới 2 ảnh 4:3 (phải): Chi tiết hoa cà phê.',
                  en: '2-up 4:3 grid (right): Blossom detail.',
                },
              },
            ],
          },
          {
            type: 'imageWide',
            src: PHOTOS.sunriseHills.src,
            alt: {
              vi: 'Bình minh vàng trên thung lũng Sơn La',
              en: 'Golden sunrise over the Son La valley',
            },
            caption: {
              vi: 'Ảnh tràn rộng 21:9 (Breakout): Tạo điểm nhấn thị giác lớn ở cuối hoặc giữa bài dài.',
              en: 'Wide 21:9 breakout image: Visual anchor for long-form essays.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'chieng-mung-clouds',
    slug: 'san-bien-may-chieng-mung',
    index: '07',
    category: { vi: 'MÙA VỤ · THÁNG 9–12', en: 'SEASON · SEP–DEC' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Săn biển mây sớm tại Chiềng Mung',
      en: 'Chasing morning clouds over Chieng Mung',
    },
    summary: {
      vi: 'Từ tháng 9 đến tháng 12, thung lũng dưới hiên Mountain Hill thường đón biển mây dày và ánh nắng đầu ngày rất dịu.',
      en: 'From September to December, the valley below Mountain Hill often wakes beneath a calm sea of clouds.',
    },
    photo: PHOTOS.balconyCloudsWide.src,
    photoAlt: {
      vi: 'Biển mây trắng bồng bềnh nhìn thẳng từ ban công phòng nghỉ',
      en: 'Sea of white clouds drifting right past a hotel room balcony at dawn',
    },
    sections: [
      {
        heading: { vi: 'Khung giờ đẹp nhất', en: 'Best viewing window' },
        paragraphs: {
          vi: [
            'Những ngày sau cơn mưa chiều hoặc khi nhiệt độ đêm xuống thấp, hơi ẩm tích tụ dưới thung lũng tạo thành lớp mây trắng bồng bềnh từ khoảng 05:45 đến 07:00 sáng.',
            'Bạn không cần di chuyển xa: chỉ cần mở cửa ban công phòng nghỉ hoặc ra sân K Coffee Mountain Hill là đã thấy trọn dải mây trôi ngang sườn đồi.',
          ],
          en: [
            'After cool evenings or late-afternoon rain, moisture settles across the valley floor and lifts into a soft blanket of clouds between 05:45 and 07:00.',
            'No long drive needed: step onto your room balcony or out to K Coffee Mountain Hill to watch the mist move past the slopes.',
          ],
        },
      },
      {
        heading: { vi: 'Gợi ý chuẩn bị', en: 'What to pack' },
        paragraphs: {
          vi: [
            'Nhiệt độ sáng sớm thường se lạnh, bạn nên mang theo áo khoác gió mỏng, giày đế bằng và một tách cà phê nóng để tận hưởng trọn khoảnh khắc yên tĩnh.',
          ],
          en: [
            'Early mornings feel crisp and cool, so bring a light jacket, comfortable shoes, and enjoy the quiet with a freshly brewed cup.',
          ],
        },
      },
    ],
  },
  {
    id: 'k-coffee-v60',
    slug: 'buoi-sang-v60-k-coffee-mountain-hill',
    index: '08',
    category: { vi: 'TRẢI NGHIỆM · CÀ PHÊ', en: 'EXPERIENCE · COFFEE' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Buổi sáng V60 tại K Coffee Mountain Hill',
      en: 'Pour-over mornings at K Coffee Mountain Hill',
    },
    summary: {
      vi: 'Thưởng thức dòng Arabica Blue Sơn La pha thủ công pour-over (V60), thử nếm hương vị bản địa và chọn quà mang về.',
      en: 'Taste handcrafted Arabica Blue Son La pour-over (V60), explore local flavor notes, and pick coffee gifts to take home.',
    },
    photo: PHOTOS.espressoCrema.src,
    photoAlt: {
      vi: 'Không gian bàn gỗ dài ấm cúng bên trong K Coffee Mountain Hill',
      en: 'Warm long timber table inside K Coffee Mountain Hill',
    },
    sections: [
      {
        heading: { vi: 'Hương vị Arabica Sơn La', en: 'Son La Arabica character' },
        paragraphs: {
          vi: [
            'Không gian K Coffee Mountain Hill mở cửa từ 07:00 đến 22:00 cho cả khách lưu trú lẫn khách ghé chơi trong ngày.',
            'Pha chế bằng phương pháp pour-over (V60) giúp giữ trọn vị chua thanh, hậu ngọt dịu và hương thơm đặc trưng của hạt Arabica trồng tại vùng cao Sơn La.',
          ],
          en: [
            'K Coffee Mountain Hill welcomes both staying guests and walk-in visitors daily from 07:00 to 22:00.',
            'Manual V60 pour-over highlights the clean acidity, gentle sweetness, and aromatic balance of highland Son La Arabica.',
          ],
        },
      },
      {
        heading: { vi: 'Thử nếm & quà mang về', en: 'Tasting & gifts' },
        paragraphs: {
          vi: [
            'Ngoài thưởng thức tại chỗ, du khách có thể tìm hiểu thêm các dòng sản phẩm K-Coffee và chọn những túi cà phê rang mới làm quà sau chuyến đi Tây Bắc.',
          ],
          en: [
            'Beyond the brew bar, guests can explore the K-Coffee range and bring freshly roasted Son La coffee gifts home.',
          ],
        },
      },
    ],
  },
  {
    id: 'local-dining-bbq',
    slug: 'am-thuc-son-la-va-bbq-san-vuon',
    index: '09',
    category: { vi: 'VĂN HÓA · ẨM THỰC', en: 'CULTURE · DINING' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Ẩm thực bản địa Sơn La và tiệc BBQ sân vườn',
      en: 'Son La dining and evening garden BBQ',
    },
    summary: {
      vi: 'Từ bữa sáng ấm áp đến bữa tối đậm vị vùng cao và không gian BBQ ngoài trời trang bị đầy đủ, hỗ trợ cả khách tự túc.',
      en: 'From quiet breakfasts to regional Son La dinners and an equipped evening garden BBQ open to self-catering guests.',
    },
    photo: PHOTOS.hotelStiltHouse.src,
    photoAlt: {
      vi: 'Nhà sàn gỗ truyền thống liền kề khách sạn giữa đồi xanh',
      en: 'Traditional wooden stilt house dining beside the hotel framed by green hills',
    },
    sections: [
      {
        heading: { vi: 'Bữa ăn bản địa mỗi ngày', en: 'Everyday regional meals' },
        paragraphs: {
          vi: [
            'Khu ẩm thực phục vụ bữa sáng đã bao gồm trong giá phòng (tối đa 02 khách/phòng) và các bữa ăn bản địa Sơn La theo nhu cầu của khách lẻ lẫn khách đoàn.',
          ],
          en: [
            'Our dining space serves complimentary breakfast for up to 2 guests per room alongside authentic Son La dishes for solo travelers and groups.',
          ],
        },
      },
      {
        heading: { vi: 'BBQ & lửa trại buổi tối', en: 'Evening BBQ & campfire' },
        paragraphs: {
          vi: [
            'Khu sân vườn thoáng đãng buổi tối có sẵn bếp nướng, bàn ghế, loa, dụng cụ và than nướng, chào đón cả đoàn đặt tiệc trọn gói lẫn nhóm khách muốn tự túc.',
          ],
          en: [
            'The open garden is equipped with grills, tables, speakers, utensils, and charcoal, welcoming both catered evenings and self-catering groups.',
          ],
        },
      },
    ],
  },
];
