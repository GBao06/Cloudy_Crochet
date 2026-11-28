// -----------------------------------------------------------------------
// DỮ LIỆU 12 MẪU MÈO AMIGURUMI STUDIO (DÙNG CHUNG CHO HOME & SHOP 4 CỘT)
// -----------------------------------------------------------------------
const CATALOG = [
  {
    id: 'mc-01',
    name: 'Gia Đình 4 Bé Mèo Mochi Trong Hộp Kraft',
    pdfPrice: 120000,
    plushPrice: 460000,
    difficulty: 'Easy',
    bestseller: true,
    featured: true,
    popular: true,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa 4 ply (Kem, Cam đất, Đen than, Xám tím)',
    pages: '24 trang PDF kèm 65 ảnh hướng dẫn từng bước',
    desc: 'Bộ 4 bé mèo chibi tròn trịa xếp gọn trong hộp giấy kraft thủ công. Gồm đầy đủ công thức móc hộp và 4 phối màu mèo đặc trưng của mochi.crochi.',
    artType: 'box-family'
  },
  {
    id: 'mc-02',
    name: 'Tháp 3 Bé Mèo Xếp Chồng (Kem • Cam Đất • Lilac)',
    pdfPrice: 95000,
    plushPrice: 360000,
    difficulty: 'Beginner',
    bestseller: true,
    featured: true,
    popular: true,
    hookSize: '2.5mm',
    yarn: 'Cotton nhung mịn (Kem sữa, Cam đất, Xám tím lilac)',
    pages: '18 trang PDF có sơ đồ ký hiệu trực quan',
    desc: 'Ba bé mèo dáng bánh bao có phần đáy phẳng nhẹ giúp xếp chồng vững vàng lên nhau trên bàn học mà không cần khung đỡ.',
    artType: 'stack-trio'
  },
  {
    id: 'mc-03',
    name: 'Bé Mèo Kem Sữa & Mèo Đen Tuxedo Ngồi Đôi',
    pdfPrice: 85000,
    plushPrice: 280000,
    difficulty: 'Beginner',
    bestseller: true,
    featured: true,
    popular: true,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa (Trắng bông, Kem sữa, Đen than)',
    pages: '16 trang PDF hướng dẫn chi tiết',
    desc: 'Cặp mèo đối lập sắc độ kem sữa dịu dàng và đen tuxedo cổ trắng thanh lịch. Rất phù hợp cho người mới bắt đầu làm quen với mũi đổi màu.',
    artType: 'duo-cream-black'
  },
  {
    id: 'mc-04',
    name: 'Mèo Tam Thể Mochi & Cuộn Len Mini',
    pdfPrice: 75000,
    plushPrice: 185000,
    difficulty: 'Easy',
    bestseller: false,
    featured: true,
    popular: true,
    hookSize: '2.2mm',
    yarn: 'Cotton 4 ply (Trắng bông, Cam đất, Đen than)',
    pages: '14 trang PDF kèm hướng dẫn đổi màu tam thể',
    desc: 'Bé mèo tam thể với mảng màu cam đất và đen than thêu ôm sát gương mặt bầu bĩnh, đi kèm cuộn len mini xinh xắn.',
    artType: 'calico-yarn'
  },
  {
    id: 'mc-05',
    name: 'Bộ 3 Mèo Con Túi Áo (Pocket Mochi Cats)',
    pdfPrice: 90000,
    plushPrice: 290000,
    difficulty: 'Beginner',
    bestseller: true,
    featured: true,
    popular: true,
    hookSize: '2.0mm',
    yarn: 'Cotton mảnh (Trắng bông, Kem sữa, Xám tím)',
    pages: '15 trang PDF kích thước bỏ túi 6.5cm',
    desc: 'Ba bé mèo kích thước mini 6.5cm có thể nằm gọn trong lòng bàn tay hoặc treo làm charm túi vải canvas.',
    artType: 'pocket-trio'
  },
  {
    id: 'mc-06',
    name: 'Mèo Xám Tím Lilac & Mèo Cam Đất Ngủ Say',
    pdfPrice: 85000,
    plushPrice: 270000,
    difficulty: 'Intermediate',
    bestseller: false,
    featured: true,
    popular: true,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa (Xám tím lilac, Cam đất, Kem)',
    pages: '20 trang PDF kỹ thuật tạo dáng nằm sấp',
    desc: 'Tư thế mèo nằm duỗi bốn chân mềm mại với đôi mắt nhắm thêu chỉ mảnh thanh thoát.',
    artType: 'sleeping-pair'
  },
  {
    id: 'mc-07',
    name: 'Mèo Kem Sữa Đeo Khăn Cổ Len',
    pdfPrice: 69000,
    plushPrice: 175000,
    difficulty: 'Beginner',
    bestseller: false,
    featured: false,
    popular: false,
    hookSize: '2.5mm',
    yarn: 'Cotton sữa (Kem sữa, Hồng cá hồi nhạt)',
    pages: '12 trang PDF cơ bản',
    desc: 'Thiết kế đơn giản nhất dành cho người lần đầu móc thú bông, hoàn thành chỉ trong một buổi tối.',
    artType: 'scarf-cream'
  },
  {
    id: 'mc-08',
    name: 'Gia Đình Mèo Cam Đất Bốn Thế Hệ',
    pdfPrice: 115000,
    plushPrice: 440000,
    difficulty: 'Intermediate',
    bestseller: true,
    featured: false,
    popular: false,
    hookSize: '2.2mm',
    yarn: 'Cotton 4 ply (Cam đất, Kem, Trắng bông)',
    pages: '26 trang PDF nhiều kích cỡ từ 5cm đến 14cm',
    desc: 'Hướng dẫn điều chỉnh tỉ lệ mũi để tạo nên gia đình 4 bé mèo cam đất từ mèo bố mẹ đến mèo con.',
    artType: 'ginger-family'
  },
  {
    id: 'mc-09',
    name: 'Bé Mèo Đen Than Ôm Gối Trắng Bông',
    pdfPrice: 75000,
    plushPrice: 185000,
    difficulty: 'Easy',
    bestseller: false,
    featured: false,
    popular: false,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa (Đen than, Trắng bông)',
    pages: '14 trang PDF kèm mẫu gối nhỏ',
    desc: 'Bé mèo đen than với đôi mắt hạt cườm tròn xoe ôm chiếc gối trắng bông mềm mại.',
    artType: 'black-pillow'
  },
  {
    id: 'mc-10',
    name: 'Mèo Trắng Bông Tai Xám Tím Lilac',
    pdfPrice: 72000,
    plushPrice: 180000,
    difficulty: 'Easy',
    bestseller: false,
    featured: false,
    popular: false,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa (Trắng bông, Xám tím lilac)',
    pages: '14 trang PDF',
    desc: 'Sự kết hợp nhẹ nhàng giữa nền trắng bông tinh khôi và đôi tai, chiếc đuôi màu xám tím lilac.',
    artType: 'white-lilac'
  },
  {
    id: 'mc-11',
    name: 'Hộp 3 Bé Mèo Bánh Mochi Ngọt Ngào',
    pdfPrice: 98000,
    plushPrice: 340000,
    difficulty: 'Intermediate',
    bestseller: true,
    featured: false,
    popular: false,
    hookSize: '2.0mm',
    yarn: 'Cotton mảnh (Kem, Trắng bông, Cam đất)',
    pages: '22 trang PDF kèm rập hộp giấy',
    desc: 'Ba bé mèo dáng tròn thấp như những viên bánh mochi đặt trong khay giấy phân ngăn.',
    artType: 'mochi-tray'
  },
  {
    id: 'mc-12',
    name: 'Mèo Xám Tím Lilac Nhỏ Xinh (Mini Charm)',
    pdfPrice: 65000,
    plushPrice: 155000,
    difficulty: 'Beginner',
    bestseller: false,
    featured: false,
    popular: false,
    hookSize: '2.2mm',
    yarn: 'Cotton sữa (Xám tím lilac, Kem)',
    pages: '11 trang PDF',
    desc: 'Mẫu móc khóa mèo xám tím lilac nhỏ gọn, ít khâu ráp, thích hợp làm quà tặng bạn bè.',
    artType: 'lilac-mini'
  }
];

// 3 Mẫu Miễn Phí cho tab "Mẫu miễn phí"
const FREE_PATTERNS = [
  {
    id: 'fp-1',
    name: 'Mèo Mochi Trắng Bông Mini',
    time: '40 phút',
    hook: '2.2mm',
    artType: 'scarf-cream',
    rounds: [
      'R1: Tạo vòng tròn ma thuật (MR) với 6 mũi đơn (6)',
      'R2: 6 mũi tăng (inc) liên tiếp (12)',
      'R3: (1 sc, 1 inc) × 6 lần (18)',
      'R4: (2 sc, 1 inc) × 6 lần (24)',
      'R5–R9: Móc 24 mũi đơn mỗi hàng (24)',
      'R10: Gắn mắt 5mm giữa R7–R8, cách nhau 5 mũi. Thêu mũi hồng giữa hai mắt.',
      'R11: (2 sc, 1 dec) × 6 lần, nhồi bông gòn tròn đều (18)',
      'R12: (1 sc, 1 dec) × 6 lần -> 6 dec, khâu kín đáy và móc 2 tai tam giác nhỏ.'
    ]
  },
  {
    id: 'fp-2',
    name: 'Mèo Cam Đất Hạt Đậu',
    time: '50 phút',
    hook: '2.5mm',
    artType: 'lilac-mini',
    rounds: [
      'R1: MR 6 sc bằng sợi cam đất (6)',
      'R2: 6 inc (12) — R3: (1 sc, 1 inc) × 6 (18)',
      'R4–R8: 18 sc đều tay tạo thân hình hạt đậu tròn (18)',
      'R9: Đổi sang sợi kem sữa ở phần bụng trước (6 mũi giữa)',
      'R10: (1 sc, 1 dec) × 6 lần (12) -> Nhồi bông -> 6 dec khâu kín.',
      'Tai & Đuôi: Móc 2 tai nhọn (MR 4 sc, R2: (1 sc, 1 inc) × 2) và khâu đối xứng đỉnh đầu.'
    ]
  },
  {
    id: 'fp-3',
    name: 'Đầu Mèo Đen Than Làm Charm Túi',
    time: '35 phút',
    hook: '2.0mm',
    artType: 'black-pillow',
    rounds: [
      'R1: MR 6 sc bằng sợi đen than (6)',
      'R2: 6 inc (12) — R3: (1 sc, 1 inc) × 6 (18)',
      'R4–R6: 18 sc mỗi hàng (18)',
      'R7: (1 sc, 1 dec) × 6 lần (12) -> Nhồi bông -> 6 dec khâu kín.',
      'Hoàn thiện: Thêu 2 chấm mắt bằng chỉ trắng ngà, mũi chỉ hồng nhạt và 2 sợi râu mảnh mỗi bên.'
    ]
  }
];
