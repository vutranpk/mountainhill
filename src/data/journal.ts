import type { BookingPrefill, Locale } from './types';
import type { ArticleBlock } from '../components/article/ArticleRichBlocks';
import { PHOTOS } from './mountainhill';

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
  cta?: {
    label: Record<Locale, string>;
    prefill: BookingPrefill;
  };
  sections: ArticleSection[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'note-01',
    slug: 'san-may-ta-xua-chieng-mung',
    index: '01',
    category: { vi: 'Mùa vụ · Săn mây', en: 'Season · Cloud Sea' },
    publishedAt: { vi: '20/12/2026', en: '20 Dec 2026' },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    title: {
      vi: 'Săn mây Sơn La từ tháng 10 đến tháng 4: cách xem thời tiết trước khi đi',
      en: 'Chasing clouds in Son La (Oct to Apr): how to read the weather before leaving',
    },
    summary: {
      vi: 'Không phải sáng nào lên núi cũng có biển mây. Vài dấu hiệu thực tế về độ ẩm, gió và khung giờ dậy sớm để đỡ mất công chạy xa.',
      en: 'Not every cold morning brings a cloud sea. Here are the exact weather signs, timing, and road checks worth knowing before you drive up.',
    },
    photo: PHOTOS.cloudSea.src,
    photoAlt: {
      vi: 'Khách đi bộ trên sống núi giữa biển mây sớm tại Sơn La',
      en: 'Travelers walking a sunlit mountain ridge above the morning sea of clouds in Son La',
    },
    sections: [
      {
        heading: { vi: 'Công thức dễ gặp biển mây nhất', en: 'When a cloud sea actually forms' },
        paragraphs: {
          vi: [
            'Ở Sơn La, mây xuất hiện nhiều từ tháng 10 đến hết tháng 4 năm sau, nhưng tỷ lệ gặp mây dày phụ thuộc vào thời tiết của buổi chiều hôm trước chứ không phải may rủi hoàn toàn.',
            'Nếu chiều tối trời có mưa phùn nhẹ hoặc độ ẩm cao, đêm lạnh xuống dưới 14 độ và sáng hôm sau ít gió, khả năng thung lũng phủ mây từ 5:30 đến 7:30 là rất cao. Ngược lại, những ngày hanh khô và gió lớn thường có bầu trời trong nhưng hiếm mây thấp.',
          ],
          en: [
            'Cloud season in Son La runs from October through April, though thick cloud seas follow a predictable pattern from the afternoon before rather than pure luck.',
            'If there is light drizzle or high humidity the evening prior, overnight temperatures drop below 14°C, and dawn winds stay calm, valleys usually fill with clouds between 05:30 and 07:30. Dry, windy days bring crisp skies but rarely low cloud decks.',
          ],
        },
      },
      {
        heading: { vi: 'Chọn điểm đứng và giờ xuất phát', en: 'Picking your viewpoint and start time' },
        paragraphs: {
          vi: [
            'Nếu ngủ ở Chiềng Mung (Mai Sơn), bạn chỉ cần mở rèm ban công hoặc bước ra sân hiên K Coffee lúc 6:00 sáng là đã thấy dải sương mỏng là là trên mặt hồ và triền đồi cà phê. Không cần vội chạy đèo trong bóng tối.',
            'Với khách muốn kết hợp thêm Tà Xùa (Bắc Yên), đoạn 15 km từ thị trấn Bắc Yên lên xã khá dốc và nhiều cua tay áo. Nên kiểm tra phanh, lốp trước khi lên và hạn chế lái xe sau 17:30 vì sương mù xuống rất nhanh.',
          ],
          en: [
            'Staying in Chieng Mung (Mai Son) keeps mornings simple: open the balcony curtains or step onto the K Coffee terrace around 06:00 and mist drifts straight across the pond and coffee hills with no dark-hour driving needed.',
            'If you add Ta Xua (Bac Yen) to the trip, the final 15 km climb from Bac Yen town is steep with tight switchbacks. Check brakes and tires before heading up, and aim to be off the pass before 17:30 when fog rolls in fast.',
          ],
        },
      },
      {
        heading: { vi: 'Nên mang gì trong balo', en: 'What actually belongs in your bag' },
        paragraphs: {
          vi: [
            'Đừng chỉ xem nhiệt độ buổi trưa rồi mang áo mỏng. Lúc 6 giờ sáng gió trên sườn đồi khá rát, bạn nên mặc áo khoác gió ngoài một lớp len mỏng, kèm giày thể thao đế bám vì nền đất đỏ và cỏ buổi sớm hay ẩm sương.',
          ],
          en: [
            'Do not pack for midday forecasts alone. Ridge winds at 06:00 bite cold, so bring a windproof shell over a light sweater and grippy sneakers for damp red soil and dewy grass.',
          ],
        },
      },
    ],
  },
  {
    id: 'note-02',
    slug: 'cung-duong-ql6-ha-noi-mai-son',
    index: '02',
    category: { vi: 'Di chuyển · Kinh nghiệm', en: 'Travel · Route Guide' },
    publishedAt: { vi: '08/11/2026', en: '08 Nov 2026' },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    title: {
      vi: 'Chạy QL6 từ Hà Nội lên Mai Sơn: mất bao lâu, dừng nghỉ chỗ nào hợp lý',
      en: 'Driving QL6 from Hanoi to Mai Son: real travel time and smart stops',
    },
    summary: {
      vi: 'Quãng đường gần 300 km đi qua dốc Cun, đèo Thung Khe và cao nguyên Mộc Châu. Lịch chạy gợi ý để đến nơi khi trời còn sáng.',
      en: 'Roughly 300 km over Cun slope, Thung Khe pass, and Moc Chau plateau. A realistic schedule so you arrive before dark.',
    },
    photo: PHOTOS.coffeePathRidge.src,
    photoAlt: {
      vi: 'Đường đất đỏ giữa đồi cà phê chín dẫn vào núi Sơn La',
      en: 'Red dirt trail winding through ripe coffee hills toward Son La ridges',
    },
    sections: [
      {
        heading: { vi: 'Thời gian chạy thực tế', en: 'Actual drive time' },
        paragraphs: {
          vi: [
            'Từ trung tâm Hà Nội theo Đại lộ Thăng Long hoặc Hòa Bình nhập vào QL6 đi Mai Sơn (Sơn La) mất khoảng 5,5 đến 6,5 tiếng tùy mật độ xe tải và sương mù.',
            'Khung giờ thoải mái nhất là xuất phát lúc 6:30 sáng. Bạn sẽ qua đèo Thung Khe tầm giữa sáng khi sương đã vơi, dừng ăn trưa ở Mộc Châu và tới Bản Mạt (Chiềng Mung) đúng tầm nhận phòng lúc 14:00.',
          ],
          en: [
            'From central Hanoi via Thang Long Boulevard and Hoa Binh onto QL6, expect 5.5 to 6.5 hours to Mai Son depending on freight traffic and ridge fog.',
            'A 06:30 departure hits the sweet spot: you clear Thung Khe pass mid-morning once mist thins, stop for lunch in Moc Chau, and roll into Mat Hamlet (Chieng Mung) right around 14:00 check-in.',
          ],
        },
      },
      {
        heading: { vi: 'Các đoạn cần chú ý trên QL6', en: 'Sections worth extra attention' },
        paragraphs: {
          vi: [
            'Hai đoạn thường có sương dày và xe tải leo dốc chậm là đèo Thung Khe và khu vực Chiềng Đông, Hát Lót gần Mai Sơn. Hạn chế vượt ở khúc cua khuất tầm nhìn và giữ khoảng cách dài hơn bình thường khi mặt đường ướt.',
            'Nếu đi vào mùa mưa từ tháng 6 đến tháng 8, nên kiểm tra tin giao thông trước khi khởi hành vì một số điểm taluy dọc QL6 dễ có đá lăn hoặc sạt lở nhẹ.',
          ],
          en: [
            'Fog and slow trucks usually cluster around Thung Khe pass and the Chieng Dong to Hat Lot stretch near Mai Son. Avoid blind overtaking on curves and leave extra braking distance when tarmac is slick.',
            'During the June to August rainy season, check road updates before setting out since a few embankments along QL6 occasionally drop rocks or mud.',
          ],
        },
      },
      {
        heading: { vi: 'Phương tiện thay thế nếu không tự lái', en: 'Options if you prefer not to drive' },
        paragraphs: {
          vi: [
            'Các tuyến xe khách giường nằm và limousine Hà Nội đi Sơn La chạy đều mỗi ngày cả ban ngày lẫn chuyến đêm, trả khách ngay dọc QL6 đoạn Mai Sơn. Từ trục quốc lộ rẽ vào khu nghỉ dưỡng Phúc Sinh Mountain Hill khá gần và đường đã trải nhựa sạch sẽ.',
          ],
          en: [
            'Daily sleeper buses and limousine vans link Hanoi and Son La both day and night, dropping guests along QL6 in Mai Son. From the highway, the paved turn-off to Phuc Sinh Mountain Hill is short and easy.',
          ],
        },
      },
    ],
  },
  {
    id: 'note-03',
    slug: 'mua-thu-hoach-ca-phe-chieng-mung',
    index: '03',
    category: { vi: 'Cà phê · Mùa vụ', en: 'Coffee · Harvest' },
    publishedAt: { vi: '24/10/2026', en: '24 Oct 2026' },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    title: {
      vi: 'Một buổi sáng theo chân người hái cà phê Arabica ở Chiềng Mung',
      en: 'A morning alongside Arabica pickers in Chieng Mung',
    },
    summary: {
      vi: 'Tháng 10 và tháng 11 là lúc đồi cà phê Mai Sơn rộn nhất trong năm. Từ giỏ quả chín hái tay đến lúc đưa vào nhà máy chế biến ướt.',
      en: 'October and November bring the busiest weeks on the Mai Son slopes. Follow the basket from hand-picked cherries straight to the wet mill.',
    },
    photo: PHOTOS.farmerBucket.src,
    photoAlt: {
      vi: 'Phụ nữ Thái địa phương thu hái cà phê chín đỏ tại vườn Chiềng Mung',
      en: 'Local Thai woman hand-picking ripe red coffee cherries in Chieng Mung',
    },
    sections: [
      {
        heading: { vi: 'Tại sao phải hái chọn từng quả chín', en: 'Why selective picking matters' },
        paragraphs: {
          vi: [
            'Vụ thu hoạch ở Chiềng Mung bắt đầu từ cuối tháng 9, rộ nhất vào tháng 10 và tháng 11 rồi kéo dài hết tháng 12. Đi dọc sườn đồi lúc 7 giờ sáng sẽ thấy các chị, các cô người Thái đeo gùi tre bên hông, tay thoăn thoắt tuốt những quả chín đỏ.',
            'Hạt chín đều mới cho lượng đường tự nhiên ổn định và vị chua thanh sạch sau khi sơ chế. Nếu hái lẫn quá nhiều quả xanh, cả mẻ cà phê dễ bị chát và mất đi mùi thơm đặc trưng của Arabica vùng cao Sơn La.',
          ],
          en: [
            'Harvest in Chieng Mung starts in late September, peaks across October and November, and runs through December. Walk the slopes around 07:00 and you will see local Thai growers with woven baskets at their waist selecting deep-red cherries.',
            'Even ripeness holds the natural sugars that give highland Son La Arabica its clean acidity. Too many green cherries in the sack turn the batch astringent and mute the aroma.',
          ],
        },
      },
      {
        heading: { vi: 'Rẽ xuống nhà máy chế biến ướt trong buổi chiều', en: 'Afternoon stop at the wet mill' },
        paragraphs: {
          vi: [
            'Ngay cạnh khu lưu trú là nhà máy chế biến ướt của Phúc Sinh Sơn La. Quả tươi sau khi cân và tuyển loại được xát vỏ, lên men, rửa sạch bằng nước nguồn rồi phơi nắng hoặc sấy kiểm soát độ ẩm.',
            'Điều khiến nhiều khách bất ngờ nhất không nằm ở lúc uống thử, mà ở mùi vỏ quả tươi mới xát hòa với mùi đất ẩm sau đồi. Nếu bạn muốn thử rang tay hoặc xem quy trình cupping, nên đặt trước lịch với lễ tân để ghép giờ cùng kỹ thuật viên.',
          ],
          en: [
            'Right beside the hotel sits the Phuc Sinh Son La wet-processing mill. Freshly weighed cherries are pulped, fermented, washed with clean water, and dried under controlled airflow.',
            'What surprises most guests is not the cupping table itself, but the smell of freshly pulped cherry skins mixing with damp hillside earth. If you want to join a tasting or mill walkthrough, let the front desk know ahead so they can pair you with a technician.',
          ],
        },
      },
    ],
  },
  {
    id: 'note-04',
    slug: 'am-thuc-son-la-dem-lua-trai',
    index: '04',
    category: { vi: 'Ẩm thực · Văn hóa', en: 'Food · Culture' },
    publishedAt: { vi: '15/09/2026', en: '15 Sep 2026' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Ăn gì ở Sơn La: từ thịt gác bếp mắc khén đến đêm lửa trại trước nhà sàn',
      en: 'What to eat in Son La: from smoked buffalo to stilt-house campfires',
    },
    summary: {
      vi: 'Danh sách ngắn những món thực sự đáng gọi khi lên vùng cao, không cầu kỳ nhưng ấm bụng giữa trời tối se lạnh.',
      en: 'A short list of local dishes worth ordering in the highlands, straightforward food built for cool mountain nights.',
    },
    photo: PHOTOS.sapaRidge.src,
    photoAlt: {
      vi: 'Bếp lửa trại bùng cháy trước nhà sàn gỗ tại khuôn viên Mountain Hill',
      en: 'Evening campfire burning in front of the wooden stilt house at Mountain Hill',
    },
    sections: [
      {
        heading: { vi: 'Những món đúng vị Sơn La nên thử', en: 'Dishes that taste like Son La' },
        paragraphs: {
          vi: [
            'Ẩm thực Tây Bắc không nặng về trang trí mà dựa vào gia vị núi rừng. Chỉ cần một đĩa gà đồi nướng da giòn chấm chẩm chéo, vài ống cơm lam dẻo và nồi canh măng chua nóng là đủ no và rất vừa miệng.',
            'Nếu đi đông, bạn có thể gọi thêm thịt trâu hoặc lợn bản gác bếp xé tay, vị khói quyện với mắc khén cay tê nhẹ. Riêng ai ghé ngang vùng Bắc Yên hay Tà Xùa thì nhớ thử một bát cháo mắc nhung rang bùi, hơi nhẫn nhẹ nhưng ăn lúc trời lạnh cực kỳ dễ chịu.',
          ],
          en: [
            'Northwest cooking relies on forest spices rather than plating. Crisp hill-raised roast chicken dipped in cham cheo, sticky bamboo-tube rice, and a pot of sour bamboo soup cover the essentials well.',
            'For larger tables, add hand-shredded smoked buffalo or pork seasoned with aromatic mac khen pepper. If your loop passes through Bac Yen or Ta Xua, look for mac nhung porridge, mildly bitter and nutty, ideal when temperatures dip.',
          ],
        },
      },
      {
        heading: { vi: 'BBQ và lửa trại buổi tối tại khách sạn', en: 'Evening BBQ and firepit on site' },
        paragraphs: {
          vi: [
            'Khu sân cỏ trước nhà sàn gỗ ở Mountain Hill mở sẵn không gian cho tiệc nướng và đốt lửa trại buổi tối. Khách sạn chuẩn bị bếp nướng, bàn ghế, than, dụng cụ và loa cơ bản; nhóm gia đình hoặc công ty có thể đặt mâm đồ ăn bản địa hoặc tự mang nguyên liệu.',
            'Vì ban đêm trên đồi xuống nhiệt khá nhanh kể cả vào mùa hè, nhớ mang theo áo khoác mỏng trước khi ngồi quây quần quanh bếp lửa.',
          ],
          en: [
            'The lawn outside the wooden stilt house at Mountain Hill hosts evening grills and campfires. Grills, tables, charcoal, utensils, and speakers are ready on site, whether you prefer catered regional platters or bringing your own ingredients.',
            'Even in summer, hillside nights cool down quickly once the sun drops, so keep a light jacket handy around the fire.',
          ],
        },
      },
    ],
  },
  {
    id: 'note-05',
    slug: 'hoa-ca-phe-thang-nam-mai-son',
    index: '05',
    category: { vi: 'Mùa vụ · Mai Sơn', en: 'Season · Mai Son' },
    publishedAt: { vi: '04/05/2026', en: '04 May 2026' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    title: {
      vi: 'Hoa cà phê Sơn La nở trắng cuối tháng 4, tháng 5: đi sao cho đúng đợt',
      en: 'Son La coffee blossoms in late April and May: timing the short window',
    },
    summary: {
      vi: 'Nhiều người nhầm hoa cà phê Sơn La nở tháng 3 như Tây Nguyên. Thực tế ở Mai Sơn, hoa thường bung trắng nhất sau những cơn mưa đầu mùa.',
      en: 'Many travelers mix up the Central Highlands calendar with Son La. Around Mai Son, blossoms peak later, right after the first spring rains.',
    },
    photo: PHOTOS.mistyDawn.src,
    photoAlt: {
      vi: 'Cành hoa cà phê Arabica trắng muốt nở rộ tại Mai Sơn Sơn La',
      en: 'Clusters of white Arabica coffee blossoms blooming across Mai Son slopes',
    },
    sections: [
      {
        heading: { vi: 'Vì sao dễ lỡ đợt hoa nếu chỉ theo lịch chung', en: 'Why the timing catches people off guard' },
        paragraphs: {
          vi: [
            'Khác với Tây Nguyên hay nở từ tháng 2 đến tháng 3, cà phê Arabica tại Mai Sơn và Chiềng Mung thường nở rộ muộn hơn, rơi vào khoảng cuối tháng 4 sang đầu tháng 5 sau khi có những cơn mưa chuyển mùa đầu tiên.',
            'Mỗi đợt hoa trắng rực thường chỉ giữ đẹp khoảng 5 đến 7 ngày trước khi cánh hoa khô dần và bắt đầu đậu quả non. Nếu muốn chụp ảnh, bạn nên hỏi trực tiếp lễ tân hoặc người làm vườn trước chuyến đi chừng 1 tuần để canh đúng nhịp.',
          ],
          en: [
            'Unlike the Central Highlands where blooms open in February and March, Arabica in Mai Son and Chieng Mung peaks later, usually from late April into May right after the first seasonal showers.',
            'Each flush of white flowers stays crisp for only 5 to 7 days before petals fade and fruit sets. If photography is your main goal, check with our desk about a week ahead to catch the peak window.',
          ],
        },
      },
      {
        heading: { vi: 'Thời điểm chụp và đi dạo dễ chịu nhất', en: 'Best hours to walk the slopes' },
        paragraphs: {
          vi: [
            'Nên ra đồi trong khung giờ 6:30 đến 8:30 sáng hoặc sau 16:00 chiều. Lúc này nắng xiên nhẹ, mùi hoa dịu giống hoa nhài thoảng rõ nhất và ong bướm kéo về quanh từng chùm trắng.',
            'Nên đi giày kín mũi vì cỏ ven lối mòn buổi sáng còn đẫm sương, và mang theo bình nước nhỏ nếu bạn định đi bộ sâu lên các sườn phía trên.',
          ],
          en: [
            'Head into the hills between 06:30 and 08:30 or after 16:00. Low light softens the white clusters, the subtle jasmine-like scent carries best, and bees work every branch.',
            'Wear closed shoes for dewy trail grass and carry a small bottle of water if you plan to climb the upper ridges.',
          ],
        },
      },
    ],
  },
];
