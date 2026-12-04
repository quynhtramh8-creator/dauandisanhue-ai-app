import { HuePlace, ItineraryPreset } from '../types/heritage';

export const HERITAGE_CATEGORIES = [
  'Tất cả',
  'Di tích',
  'Ẩm thực',
  'Làng nghề',
  'Văn hóa',
] as const;

export type FilterCategory = (typeof HERITAGE_CATEGORIES)[number];

export const HUE_PLACES: HuePlace[] = [
  {
    id: 'dai-noi-hue',
    name: 'Đại Nội Huế (Hoàng Thành)',
    subtitle: 'Trung tâm quyền lực của vương triều Nguyễn suốt 143 năm',
    category: 'Di tích',
    area: 'Bờ Bắc sông Hương',
    addressHint: 'Đường 23 Tháng 8, phường Thuận Hòa, TP. Huế',
    durationMinutes: 150,
    bestTime: '07:30 – 10:30',
    shortDescription:
      'Quần thể kiến trúc cung đình uy nghi gồm Ngọ Môn, Điện Thái Hòa, Thế Miếu và Tử Cấm Thành, soi bóng bên hào nước xanh và những hồ sen cổ kính.',
    historicalContext:
      'Được khởi công năm 1804 dưới triều vua Gia Long và hoàn thiện quy mô lớn dưới thời vua Minh Mạng, Đại Nội là vòng thành thứ hai trong Kinh thành Huế. Toàn bộ bố cục tuân thủ nghiêm ngặt thuyết Ngũ hành, Phong thủy và kiến trúc phòng thủ kiểu Vauban kết hợp mỹ thuật truyền thống Việt.',
    featuredStory:
      'Khi bước qua Ngọ Môn – cổng chính với năm lối đi dành riêng cho vua, quan văn võ và binh lính – bạn sẽ đi qua cầu Trung Đạo bắc ngang hồ Thái Dịch để vào Điện Thái Hòa. Tại đây, 80 cột gỗ lim sơn son thếp vàng từng chứng kiến các lễ đại triều trang nghiêm bậc nhất của vương triều Nguyễn.',
    visitingTips: [
      'Nên vào cổng Ngọ Môn từ 07:30 sáng để tránh nắng trưa và ngắm ánh nắng xiên qua mái ngói lưu ly.',
      'Thuê thuyết minh viên hoặc tai nghe thuyết minh tự động tại quầy vé để hiểu trọn vẹn ý nghĩa các cung điện.',
      'Mang giày đế bằng thoải mái vì lộ trình đi bộ tham quan trọn vòng Hoàng Thành dài khoảng 2,5 km.',
    ],
    mustTry: [
      'Ngắm Ngọ Môn và Kỳ Đài từ cầu Trung Đạo lúc nắng sớm',
      'Tham quan Điện Kiến Trung vừa được phục dựng rực rỡ nghệ thuật Pháp lam',
      'Thưởng thức trà cung đình tại khu vực Vườn Cơ Hạ yên tĩnh',
    ],
    coordinates: { x: 470, y: 268 },
    imageUrl: '/src/assets/images/hue_hero_citadel_1796351686676.jpg',
    imageCaption: 'Ảnh 01 — Ngọ Môn và hào nước sen trước Hoàng Thành Huế trong nắng sớm.',
  },
  {
    id: 'chua-thien-mu',
    name: 'Chùa Thiên Mụ',
    subtitle: 'Ngôi cổ tự linh thiêng trên đồi Hà Khê soi bóng sông Hương',
    category: 'Di tích',
    area: 'Phía Tây · Bờ Bắc sông Hương',
    addressHint: 'Đường Nguyễn Phúc Nguyên, phường Hương Long, TP. Huế',
    durationMinutes: 60,
    bestTime: '06:30 – 08:30 hoặc 16:30 – 17:45',
    shortDescription:
      'Biểu tượng tâm linh của xứ Huế với tháp Phước Duyên bảy tầng bát giác vươn cao bên dòng Hương Giang êm đềm.',
    historicalContext:
      'Chúa Nguyễn Hoàng cho xây dựng chùa năm 1601 sau khi nghe lời tiên tri của bà lão áo đỏ trên đồi Hà Khê về vị chân chúa lập nghiệp phương Nam. Tháp Phước Duyên cao 21 mét được vua Thiệu Trị dựng thêm vào năm 1844, trở thành hình ảnh đại diện bất biến của Cố đô.',
    featuredStory:
      'Trong khuôn viên chùa còn lưu giữ Đại Hồng Chung đúc năm 1710 nặng hơn hai tấn với bài minh của chúa Nguyễn Phúc Chu, cùng tấm bia đá lớn đặt trên lưng rùa cẩm thạch. Tiếng chuông Thiên Mụ ngân vang trên mặt nước buổi chiều tà từ lâu đã đi vào thi ca và ký ức của người Huế.',
    visitingTips: [
      'Ăn mặc kín đáo, giữ yên lặng khi bước vào khu vực chính điện và vườn thiền phía sau.',
      'Có thể kết hợp đi thuyền rồng từ bến Tòa Khâm ngược dòng sông Hương lên thẳng bến chùa Thiên Mụ.',
      'Góc nhìn đẹp nhất để chụp toàn cảnh tháp là từ bậc tam cấp nhìn ngược lên hoặc từ bến thuyền dưới sông.',
    ],
    mustTry: [
      'Chiêm ngưỡng tháp Phước Duyên và Đại Hồng Chung thời chúa Nguyễn',
      'Tản bộ ra vườn thông tĩnh mịch phía sau chùa',
      'Ngắm hoàng hôn buông xuống khúc quanh sông Hương trước cổng tam quan',
    ],
    coordinates: { x: 255, y: 245 },
    imageUrl: '/src/assets/images/hue_thien_mu_pagoda_1796351686452.jpg',
    imageCaption: 'Ảnh 02 — Tháp Phước Duyên bảy tầng bên dòng Hương Giang phẳng lặng.',
  },
  {
    id: 'lang-tu-duc',
    name: 'Lăng Tự Đức (Khiêm Lăng)',
    subtitle: 'Khu vườn thi ca trầm mặc giữa rừng thông cổ thụ',
    category: 'Di tích',
    area: 'Thủy Xuân · Tây Nam Huế',
    addressHint: 'Thôn Thượng Ba, phường Thủy Xuân, TP. Huế',
    durationMinutes: 90,
    bestTime: '08:00 – 10:30',
    shortDescription:
      'Lăng tẩm thơ mộng bậc nhất của triều Nguyễn, nơi nhà vua thi sĩ từng ngâm vịnh, câu cá và điều hành triều chính ngay khi còn tại thế.',
    historicalContext:
      'Được xây dựng từ năm 1864 đến 1867 ban đầu mang tên Vạn Niên Cơ, sau đổi thành Khiêm Cung rồi Khiêm Lăng. Khác với sự uy nghiêm của các lăng mộ khác, kiến trúc nơi đây uốn lượn mềm mại theo địa thế thung lũng hẹp, gần 50 công trình đều mang chữ "Khiêm" trong tên gọi.',
    featuredStory:
      'Trên hồ Lưu Khiêm đầy hoa sen nở vào mùa hạ, thủy tạ Xung Khiêm Tạ nhô ra mặt nước bằng hệ cột gỗ chạm khắc tinh xảo. Vua Tự Đức từng ngồi tại đây làm thơ, tiếp các đại thần văn chương, và ngay bên cạnh là Minh Khiêm Đường – một trong những nhà hát cổ nhất Việt Nam còn nguyên vẹn.',
    visitingTips: [
      'Nằm rất gần Làng hương Thủy Xuân nên bạn có thể ghép chung vào một buổi sáng.',
      'Buổi sáng sớm có sương nhẹ bảng lảng trên hồ Lưu Khiêm và ánh nắng xuyên qua tán thông rất đẹp.',
      'Đọc bài văn bia Khiêm Cung Ký tại nhà bia – tác phẩm tự thuật dài hơn 4.900 chữ do chính vua Tự Đức soạn.',
    ],
    mustTry: [
      'Dừng chân trên Xung Khiêm Tạ ngắm hồ sen và đồi thông',
      'Tham quan Minh Khiêm Đường – nhà hát cung đình cổ trong lăng',
      'Khám phá tấm bia đá lớn tại Bi Đình và sân chầu với hàng tượng quan văn võ',
    ],
    coordinates: { x: 248, y: 428 },
    imageUrl: '/src/assets/images/hue_tu_duc_tomb_1796351687376.jpg',
    imageCaption: 'Ảnh 03 — Xung Khiêm Tạ soi bóng trên hồ Lưu Khiêm giữa rừng thông Thủy Xuân.',
  },
  {
    id: 'lang-khai-dinh',
    name: 'Lăng Khải Định (Ứng Lăng)',
    subtitle: 'Giao hưởng kiến trúc Đông – Tây và nghệ thuật khảm sành sứ đỉnh cao',
    category: 'Di tích',
    area: 'Thủy Bằng · Phía Nam Huế',
    addressHint: 'Núi Châu Chữ, xã Thủy Bằng, TP. Huế',
    durationMinutes: 75,
    bestTime: '14:00 – 16:30',
    shortDescription:
      'Công trình lăng tẩm cuối cùng của triều Nguyễn nổi bật trên sườn núi Châu Chữ với 127 bậc thang uy nghi và cung Thiên Định khảm sứ lộng lẫy.',
    historicalContext:
      'Khởi công năm 1920 và hoàn tất năm 1931 dưới thời vua Khải Định và Bảo Đại, Ứng Lăng sử dụng vật liệu mới như xi măng, sắt thép nhập từ Pháp kết hợp cùng nghệ thuật khảm sành sứ, thủy tinh màu truyền thống của nghệ nhân Huế, tạo nên phong cách độc nhất vô nhị.',
    featuredStory:
      'Bên trong cung Thiên Định, toàn bộ tường và cột được phủ kín bởi những bức phù điêu khảm mảnh sành sứ, thủy tinh nhiều màu sắc tả cảnh Tứ Quý, Bát Bửu, mây rồng. Trên trần là bức bích họa "Cửu Long ẩn vân" do họa sĩ Phan Văn Tánh vẽ bằng chân và tay đầy huyền thoại.',
    visitingTips: [
      'Có 127 bậc thang dốc từ cổng tam quan lên cung Thiên Định, nên mang theo nước uống.',
      'Ánh nắng chiều từ 14:30 trở đi chiếu vào mặt tiền bê tông xám rêu tạo độ nổi khối rất ấn tượng.',
      'Nếu đi từ Lăng Tự Đức sang, chỉ mất khoảng 12–15 phút di chuyển qua đồi thông.',
    ],
    mustTry: [
      'Chiêm ngưỡng nghệ thuật khảm sành sứ tinh xảo tại Khải Thành Điện',
      'Ngắm bức tranh trần Cửu Long ẩn vân và tượng đồng vua Khải Định',
      'Ngước nhìn toàn cảnh núi Châu Chữ và khe Châu Ê từ sân bái đình',
    ],
    coordinates: { x: 350, y: 545 },
    illustrationMotif: 'khai_dinh',
    imageCaption: 'Minh họa kiến trúc — Họa tiết khảm sành sứ và bậc thang rồng tại Ứng Lăng.',
  },
  {
    id: 'bun-bo-va-banh-hue',
    name: 'Bún Bò Huế & Bánh Bèo, Nậm, Lọc',
    subtitle: 'Tinh hoa vị cay nồng sả ruốc và nghệ thuật bánh chén cung đình',
    category: 'Ẩm thực',
    area: 'Trung tâm Bờ Nam · Kim Long',
    addressHint: 'Khu vực đường Nguyễn Công Trứ, Lý Thường Kiệt & Kim Long',
    durationMinutes: 60,
    bestTime: '07:00 – 09:30 hoặc 15:30 – 18:30',
    shortDescription:
      'Sự kết hợp hoàn mỹ giữa tô bún bò nước dùng ninh xương thơm mắm ruốc, sả cây và khay bánh bèo chén, bánh nậm, bánh lọc gói lá chuối thanh tao.',
    historicalContext:
      'Bún bò Huế bắt nguồn từ làng Vân Cù, phát triển cùng nét ẩm thực cầu kỳ đất Thần Kinh nhờ kỹ thuật nêm ruốc Huế và sa tế ớt độc đáo. Trong khi đó, các loại bánh Huế phản ánh thói quen ăn thanh cảnh, miếng nhỏ gọn ghẽ từng phổ biến trong các phủ đệ quý tộc xưa.',
    featuredStory:
      'Một tô bún bò chuẩn vị Huế có sợi bún nhỏ vừa, thịt bò bắp thái mỏng, chả cua, tiết luộc và giò heo hầm mềm, ăn kèm rau sống thái ghém gồm hoa chuối, rau thơm, giá đỗ. Sau bữa chính, thực khách thường gọi thêm chồng chén bánh bèo rắc tôm chấy vàng ruộm chan nước mắm ngọt dịu.',
    visitingTips: [
      'Sáng sớm là thời điểm tuyệt vời để ăn bún bò nóng hổi tại các quán gia truyền lâu năm.',
      'Chiều từ 15:00 – 18:00, các quán bánh bèo – nậm – lọc ở khu Trương Định, Nguyễn Bỉnh Khiêm mới hấp mẻ mới ra lò.',
      'Nếu không ăn cay giỏi, hãy dặn chủ quán để riêng ớt sa tế Huế vì ớt Huế rất nồng.',
    ],
    mustTry: [
      'Bún bò giò chả cua chuẩn vị mắm ruốc Huế',
      'Khay bánh bèo chén tôm chấy, tóp mỡ giòn tan',
      'Bánh bột lọc gói lá chuối nhân tôm thịt và bánh ram ít',
    ],
    coordinates: { x: 525, y: 365 },
    imageUrl: '/src/assets/images/hue_culinary_feast_1796351688627.jpg',
    imageCaption: 'Ảnh 04 — Bàn ăn đặc sản Huế với bánh bèo chén tôm chấy và tô bún bò truyền thống.',
  },
  {
    id: 'com-hen-con-hen',
    name: 'Cơm Hến Cồn Hến',
    subtitle: 'Hương vị dân dã trứ danh từ bãi bồi giữa dòng Hương Giang',
    category: 'Ẩm thực',
    area: 'Cồn Hến · Vỹ Dạ',
    addressHint: 'Kiệt nhỏ trên Cồn Hến, phường Vỹ Dạ, TP. Huế',
    durationMinutes: 45,
    bestTime: '07:00 – 11:00',
    shortDescription:
      'Món ăn bình dân gói trọn mười mấy nguyên liệu tinh tế: cơm nguội trộn hến xào, tóp mỡ, dọc mùng, khế chua, đậu phộng rang và nước luộc hến nóng.',
    historicalContext:
      'Từ hơn 200 năm trước, cư dân làng cồn nổi giữa sông Hương sống bằng nghề cào hến, đãi hến. Tương truyền món cơm hến của bà Hoàng Thị Tý ở Cồn Hến từng được tiến cung cho vua Thành Thái thưởng thức và từ đó vang danh khắp Kinh kỳ.',
    featuredStory:
      'Điều làm nên cái hồn của cơm hến chính là sự tương phản hài hòa: cơm trắng để nguội đi cùng bát nước hến đục màu ngà nóng hổi thơm mùi gừng tươi. Từng thìa cơm hội tụ đủ vị ngọt của hến sông, vị bùi của đậu phộng, vị chua thanh của khế và cái cay xé lưỡi đánh thức mọi giác quan.',
    visitingTips: [
      'Đi qua cầu Phú Lưu nhỏ bắc sang Cồn Hến, chọn những quán lâu đời nằm sâu trong kiệt yên tĩnh.',
      'Ngoài cơm hến, bạn có thể gọi thêm bún hến hoặc mì hến để đổi vị.',
      'Hầu hết các quán Cồn Hến bán ngon nhất vào buổi sáng và đóng cửa sớm đầu giờ chiều.',
    ],
    mustTry: [
      'Cơm hến truyền thống kèm bát nước hến gừng nóng',
      'Bún hến trộn mắm ruốc, tóp mỡ giòn và rau thơm thái nhỏ',
      'Chè bắp Cồn Hến thanh ngọt nấu từ bắp nếp trồng ngay trên đất phù sa',
    ],
    coordinates: { x: 695, y: 240 },
    illustrationMotif: 'com_hen',
    imageCaption: 'Minh họa ẩm thực — Tô cơm hến Cồn Hến đủ vị cùng bát nước hến gừng nóng.',
  },
  {
    id: 'che-hem-ca-phe-muoi',
    name: 'Chè Hẻm Huế & Cà Phê Muối',
    subtitle: 'Nét ngọt thanh phố nhỏ và thức uống đặc trưng làm say lòng du khách',
    category: 'Ẩm thực',
    area: 'Trung tâm Bờ Nam',
    addressHint: 'Kiệt 1 Hùng Vương & khu đường Nguyễn Lương Bằng / Đặng Thái Thân',
    durationMinutes: 45,
    bestTime: '14:30 – 21:00',
    shortDescription:
      'Thưởng thức hàng chục vị chè cung đình – dân gian trong con hẻm nhỏ rợp bóng cây và nhâm nhi ly cà phê muối béo mặn hài hòa.',
    historicalContext:
      'Huế được mệnh danh là kinh đô của các món chè với hơn 36 loại từ chè hạt sen bọc nhãn lồng cầu kỳ đến chè bột lọc heo quay độc đáo. Còn cà phê muối ra đời tại Huế từ năm 2010 và nhanh chóng trở thành nét văn hóa thưởng thức đặc trưng lan tỏa khắp cả nước.',
    featuredStory:
      'Đặt chân vào con hẻm nhỏ đường Hùng Vương, bạn sẽ thấy hai mươi nồi chè đặt ngay ngắn, nghi ngút mùi lá dứa, gừng non và nước cốt dừa. Sau khi thử chén chè bột lọc heo quay vừa mặn vừa ngọt lạ miệng, ngồi lại quán cà phê sân vườn nghe một bản nhạc Trịnh cùng ly cà phê muối là khoảng lặng rất Huế.',
    visitingTips: [
      'Nên gọi "chè thập cẩm" hoặc rủ bạn đi cùng gọi 3–4 chén khác nhau để thử được nhiều vị.',
      'Cà phê muối ngon nhất khi uống đá, khuấy nhẹ để lớp kem muối hòa quyện cùng cà phê phin đậm đặc.',
      'Buổi chiều mát từ 16:00 là lúc không khí quán xá dễ chịu và nhộn nhịp nhất.',
    ],
    mustTry: [
      'Chè bột lọc heo quay độc nhất vô nhị xứ Huế',
      'Chè hạt sen bọc nhãn lồng và chè khoai tía dẻo thơm',
      'Cà phê muối phin truyền thống với lớp kem mặn béo mịn',
    ],
    coordinates: { x: 560, y: 398 },
    illustrationMotif: 'che_hem',
    imageCaption: 'Minh họa ẩm thực — Chè hẻm truyền thống và ly cà phê muối đậm vị đất Cố đô.',
  },
  {
    id: 'lang-huong-thuy-xuan',
    name: 'Làng Hương Thủy Xuân',
    subtitle: 'Nghề làm hương trầm 700 năm rực rỡ sắc màu bên đồi Vọng Cảnh',
    category: 'Làng nghề',
    area: 'Thủy Xuân · Tây Nam Huế',
    addressHint: 'Đường Huyền Trân Công Chúa, phường Thủy Xuân, TP. Huế',
    durationMinutes: 60,
    bestTime: '08:00 – 10:30 hoặc 15:00 – 17:00',
    shortDescription:
      'Con đường rực rỡ những bó chân hương đỏ, vàng, xanh, tím xòe tròn như hoa nở dưới nắng, lưu giữ bí quyết se hương trầm cổ truyền.',
    historicalContext:
      'Hình thành từ thời nhà Nguyễn, làng Thủy Xuân từng là nơi cung cấp hương trầm cho triều đình, phủ đệ và nhân dân khắp vùng Thuận Hóa. Nguyên liệu tạo mùi hoàn toàn tự nhiên từ bột quế, hồi, đinh hương, thảo quả và vỏ bưởi khô tạo nên hương thơm dịu nhẹ, không cay mắt.',
    featuredStory:
      'Dưới bàn tay thoăn thoắt của các nghệ nhân, từng que tre vót mịn từ bình minh được lăn đều trong bột trầm ẩm rồi đem phơi thành từng đóa hương rực rỡ dọc hai bên đường Huyền Trân Công Chúa. Khách ghé thăm có thể tự tay thử se nén hương trầm và trò chuyện cùng những gia đình giữ nghề qua bốn năm thế hệ.',
    visitingTips: [
      'Thời tiết nắng ráo là lúc các hộ gia đình phơi hương nhiều và đẹp nhất; ngày mưa hương sẽ được thu vào mái hiên.',
      'Bạn nên mua vài bó hương trầm quế sạch hoặc nụ trầm làm quà ủng hộ trực tiếp nghệ nhân địa phương.',
      'Rất thuận tiện kết hợp cùng Lăng Tự Đức và Đồi Vọng Cảnh trên cùng một cung đường.',
    ],
    mustTry: [
      'Trải nghiệm tự tay chẻ tăm tre và se hương cùng nghệ nhân',
      'Thưởng thức mùi hương thanh dịu của trầm quế, thảo quả tự nhiên',
      'Ghé Đồi Vọng Cảnh cách đó 5 phút để ngắm toàn cảnh sông Hương uốn lượn',
    ],
    coordinates: { x: 205, y: 395 },
    imageUrl: '/src/assets/images/hue_incense_village_1796351688096.jpg',
    imageCaption: 'Ảnh 05 — Những bó hương sắc đỏ vàng rực rỡ phơi nắng tại làng Thủy Xuân.',
  },
  {
    id: 'lang-hoa-giay-thanh-tien',
    name: 'Làng Hoa Giấy Thanh Tiên',
    subtitle: 'Những bông sen giấy ngũ sắc bền bỉ suốt hơn ba thế kỷ',
    category: 'Làng nghề',
    area: 'Phú Mậu · Hạ lưu sông Hương',
    addressHint: 'Thôn Thanh Tiên, xã Phú Mậu, TP. Huế',
    durationMinutes: 60,
    bestTime: '08:30 – 11:00',
    shortDescription:
      'Ngôi làng yên bình ven hạ lưu sông Hương nổi tiếng với nghề gấp, nhuộm và tạo hình hoa sen giấy tinh xảo bằng màu thực vật tự nhiên.',
    historicalContext:
      'Có lịch sử hơn 300 năm, hoa giấy Thanh Tiên từng được dâng tiến triều đình và dùng trang trí bàn thờ gia tiên người Huế mỗi dịp Tết đến xuân về vì quan niệm hoa không tàn giữ trọn sự trang nghiêm. Năm màu sắc truyền thống tượng trưng cho Ngũ hành: Kim, Mộc, Thủy, Hỏa, Thổ.',
    featuredStory:
      'Khác với hoa giấy công nghiệp, từng cánh hoa sen Thanh Tiên được dập nếp thủ công trên khuôn gỗ mít, nhuộm bằng màu chiết xuất từ lá cây, củ nghệ, quả dành dành và gắn lên cành trúc vót dẻo. Khi đến xưởng nghệ nhân, bạn sẽ cảm nhận rõ nhịp sống chậm rãi và lòng yêu nghề mộc mạc bên dòng sông quê.',
    visitingTips: [
      'Cách trung tâm Huế khoảng 7 km về hướng Đông Bắc, có thể đi xe đạp hoặc xe máy qua cầu Chợ Dinh rất thơ mộng.',
      'Nên liên hệ hoặc ghé các xưởng nghệ nhân có mở lớp trải nghiệm gấp hoa sen giấy (mất khoảng 30–40 phút).',
      'Có thể kết hợp ghé làng tranh dân gian Sình ngay kế bên để tìm hiểu thêm nghệ thuật mộc bản cổ.',
    ],
    mustTry: [
      'Tham gia buổi thực hành tự tay gấp và nhuộm một cành hoa sen giấy',
      'Tìm hiểu kỹ thuật pha màu hoàn toàn từ thực vật tự nhiên',
      'Đạp xe dọc đường làng Phú Mậu ngắm bãi bồi ven hạ lưu sông Hương',
    ],
    coordinates: { x: 830, y: 155 },
    illustrationMotif: 'thanh_tien',
    imageCaption: 'Minh họa làng nghề — Cánh hoa sen giấy Thanh Tiên tạo nếp bằng khuôn gỗ truyền thống.',
  },
  {
    id: 'nha-nhac-ca-hue-song-huong',
    name: 'Nhã Nhạc Cung Đình & Ca Huế Sông Hương',
    subtitle: 'Di sản phi vật thể nhân loại ngân vang trên mặt nước đêm trăng',
    category: 'Văn hóa',
    area: 'Bến Tòa Khâm · Sông Hương',
    addressHint: 'Bến thuyền Tòa Khâm, đường Lê Lợi hoặc Nhà hát Duyệt Thị Đường (Đại Nội)',
    durationMinutes: 90,
    bestTime: '19:00 – 21:00 (Ca Huế) hoặc 10:00 (Duyệt Thị Đường)',
    shortDescription:
      'Thưởng thức những làn điệu Nam Ai, Nam Bình sâu lắng cùng dàn nhạc bát âm và thả hoa đăng cầu bình an trên dòng sông Hương thơ mộng.',
    historicalContext:
      'Nhã nhạc cung đình Huế được UNESCO công nhận là Kiệt tác Di sản Văn hóa Phi vật thể của Nhân loại năm 2003, từng vang lên trong các lễ tế giao, đại triều triều Nguyễn. Khi bước ra khỏi hoàng cung vào đời sống dân gian, âm nhạc bác học hòa quyện với dân ca Bình Trị Thiên tạo thành dòng Ca Huế thính phòng tao nhã.',
    featuredStory:
      'Trên con thuyền rồng trôi nhẹ qua cầu Trường Tiền rực ánh đèn, tiếng đàn tranh réo rắt, đàn nguyệt trầm ấm hòa cùng phách tiền lách tách đưa người nghe trở về không gian tao đàn xưa. Khoảnh khắc thả chiếc hoa đăng nhỏ lấp lánh trôi theo dòng nước giữa đêm tĩnh lặng là ký ức khó quên với bất kỳ ai ghé Huế.',
    visitingTips: [
      'Nên chọn thuyền đơn ghép ít khách hoặc đặt vé trực tiếp tại bến Tòa Khâm để có trải nghiệm âm thanh mộc tốt nhất.',
      'Nếu muốn nghe Nhã nhạc cung đình chuẩn nghi lễ cổ, hãy xem suất diễn ban ngày tại nhà hát Duyệt Thị Đường trong Đại Nội.',
      'Mang theo áo khoác mỏng vì gió sông Hương vào buổi tối khá mát.',
    ],
    mustTry: [
      'Lắng nghe các điệu Nam Bình, Lý Mười Thương và hò mái nhì trên sông',
      'Ngắm cầu Trường Tiền đổi sắc đèn từ mặt nước sông Hương',
      'Thả đèn hoa đăng giấy dọc dòng Hương Giang vào cuối buổi diễn',
    ],
    coordinates: { x: 540, y: 295 },
    imageUrl: '/src/assets/images/hue_perfume_river_music_1796351689396.jpg',
    imageCaption: 'Ảnh 06 — Thuyền rồng thắp đèn lồng thả trôi êm ả bên cầu Trường Tiền lúc hoàng hôn.',
  },
  {
    id: 'cho-dong-ba-pho-co-gia-hoi',
    name: 'Chợ Đông Ba & Phố Cổ Gia Hội',
    subtitle: 'Nhịp sống thương cảng trăm năm bên cầu Trường Tiền và sông Đông Ba',
    category: 'Văn hóa',
    area: 'Trung tâm Bờ Bắc · Cầu Trường Tiền',
    addressHint: 'Số 2 Trần Hưng Đạo & đường Chi Lăng, phường Gia Hội, TP. Huế',
    durationMinutes: 75,
    bestTime: '08:00 – 11:00 hoặc 16:00 – 18:00',
    shortDescription:
      'Khu chợ lâu đời nhất đất Cố đô nối liền với dãy phố cổ Gia Hội rêu phong, nơi lưu giữ trọn vẹn giọng Huế ngọt ngào, nón bài thơ và trăm thức quà quê.',
    historicalContext:
      'Chợ Đông Ba được vua Đồng Khánh cho dời về vị trí hiện nay bên bờ Bắc sông Hương vào năm 1899. Liền kề đó là khu phố cổ Gia Hội – nơi từng tập trung các phủ đệ hoàng thân quốc thích, nhà rường cổ và hội quán thương nhân từ thế kỷ XIX.',
    featuredStory:
      'Dạo qua tầng trệt chợ Đông Ba, bạn sẽ bắt gặp hương thơm ngào ngạt của mắm tôm chua, trà cung đình, mè xửng dẻo thơm và những chiếc nón bài thơ soi lên ánh nắng thấy hiện rõ hình cầu Trường Tiền hay hai câu thơ đất Huế. Đi bộ thêm vài bước sang đường Chi Lăng, những ngôi nhà rường cổ ẩn sau tường rêu mở ra một Huế trầm lắng hoàn toàn khác.',
    visitingTips: [
      'Khu ẩm thực trong chợ Đông Ba buổi trưa và chiều rất phong phú, giá niêm yết rõ ràng.',
      'Nên đi bộ qua cầu Trường Tiền từ bờ Nam sang chợ để cảm nhận trọn vẹn nhịp sống hai bờ sông.',
      'Nếu mua mè xửng, tôm chua hay nón bài thơ làm quà, hãy hỏi kỹ hạn sử dụng và nhờ đóng gói hút chân không.',
    ],
    mustTry: [
      'Tản bộ ngắm kiến trúc thép sáu nhịp cầu Trường Tiền dẫn thẳng tới cổng chợ',
      'Mua đặc sản Huế: tôm chua, mè xửng Thiên Hương, trà vả và nón bài thơ',
      'Khám phá những nếp nhà cổ rêu phong và đình miếu dọc phố Chi Lăng – Gia Hội',
    ],
    coordinates: { x: 598, y: 245 },
    illustrationMotif: 'dong_ba',
    imageCaption: 'Minh họa văn hóa — Cầu Trường Tiền sáu nhịp nối liền hai bờ sông Hương và Chợ Đông Ba.',
  },
];

export const ITINERARY_PRESETS: ItineraryPreset[] = [
  {
    id: 'half-day-imperial',
    title: 'Nửa ngày Kinh thành & Sông Hương',
    description: 'Di tích trọng tâm bờ Bắc kết hợp ẩm thực đặc trưng',
    startTime: '07:30',
    placeIds: ['dai-noi-hue', 'chua-thien-mu', 'bun-bo-va-banh-hue'],
  },
  {
    id: 'full-day-heritage',
    title: 'Một ngày Di sản, Làng nghề & Ca Huế',
    description: 'Từ Hoàng Thành đến đồi thông Thủy Xuân và đêm nhạc sông Hương',
    startTime: '07:30',
    placeIds: [
      'dai-noi-hue',
      'com-hen-con-hen',
      'lang-huong-thuy-xuan',
      'lang-tu-duc',
      'nha-nhac-ca-hue-song-huong',
    ],
  },
];
