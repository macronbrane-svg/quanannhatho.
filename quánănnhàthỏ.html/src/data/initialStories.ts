import { Story } from '../types';

export const GENRES_LIST = [
  'Tất cả',
  'Ngôn Tình',
  'Huyền Huyễn',
  'Xuyên Không',
  'Thanh Xuân',
  'Điền Văn',
  'Đô Thị',
  'Tiên Hiệp',
  'Trọng Sinh',
  'Chữa Lành',
  'Hài Hước',
  'Đoản Văn'
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-1',
    title: 'Gió Thổi Qua Rừng Oải Hương',
    author: 'Lam Tử Yên',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-purple-300 via-indigo-200 to-purple-400',
    coverIcon: '🌸',
    description: 'Một câu chuyện dịu dàng về tình yêu thời niên thiếu, những lời hứa giấu kín trong cuốn nhật ký dưới tán hoa tím.',
    synopsis: 'Mùa hè năm mười bảy tuổi, Ninh Hy chuyển về thị trấn ven đồi hoa oải hương. Tại đây, cô gặp Thẩm Tri Dịch – chàng trai có ánh mắt lạnh lùng nhưng luôn âm thầm che ô cho cô mỗi khi cơn mưa rào bất chợt đổ xuống.\n\nThời gian trôi qua, những rung động đầu đời tựa như hương hoa thoang thoảng trong gió sớm, dịu ngọt và khắc sâu vào năm tháng thanh xuân rực rỡ.',
    genres: ['Ngôn Tình', 'Thanh Xuân', 'Chữa Lành'],
    tags: ['#ngọtsủng', '#thanhxuan', '#hoaoaihuong', '#nhenhang', '#tinhcam'],
    status: 'ongoing',
    views: 45200,
    likes: 3890,
    rating: 4.9,
    ratingCount: 520,
    totalWords: 12400,
    createdAt: '2026-06-10',
    updatedAt: '2026-08-20',
    chapters: [
      {
        id: 'c1-1',
        storyId: 'story-1',
        chapterNumber: 1,
        title: 'Chương 1: Mùa hè màu tím nhạt',
        wordsCount: 1420,
        publishedAt: '2026-06-10',
        views: 18200,
        likes: 1450,
        content: `Thị trấn Lạc Xuyên đón Ninh Hy bằng một cơn mưa rào đầu hạ.

Chiếc xe khách cũ kỹ lắc lư dừng lại trước cổng con dốc thoai thoải dẫn lên đồi. Ninh Hy kéo chiếc vali màu tím pastel, chiếc váy xòe hoa nhí khẽ bay theo làn gió mang đậm phong vị cỏ cây ẩm ướt và mùi hoa oải hương thoang thoảng.

"Cháu gái, cẩn thận đường trơn nhé!" Bác tài xế tốt bụng vẫy tay nhắc nhở.

"Dạ, cháu cảm ơn bác nhiều ạ!" Ninh Hy mỉm cười, đôi mắt cong cong như vầng trăng khuyết.

Ngôi nhà nhỏ của bà ngoại nằm nép mình bên triền đồi, xung quanh là những luống hoa oải hương đang độ nở rộ rực rỡ một góc trời. Bước chân cô khẽ dừng lại trước cổng gỗ phủ đầy dây thường xuân xanh mướt. Ngay lúc đó, một cậu thiếu niên mặc áo sơ mi trắng, tay cầm cuốn sách bìa da cũ đang đứng dưới giàn hoa giấy cạnh bờ rào.

Ánh nắng sau mưa xuyên qua kẽ lá, rọi xuống gò má nghiêng tuấn tú của cậu. Nhận ra ánh mắt của người lạ, cậu khẽ ngẩng đầu. Đôi mắt trong veo như mặt hồ mùa thu, sâu thẳm và tĩnh lặng.

"Chào cậu... Mình là Ninh Hy, mới chuyển đến nhà bà Trần bên cạnh." Ninh Hy hơi bối rối, ngón tay vô thức nắm chặt quai túi xách.

Cậu thiếu niên khẽ gật đầu, giọng nói trầm ấm như thanh âm của phím đàn piano:

"Thẩm Tri Dịch. Chào mừng cậu đến Lạc Xuyên."

Gió mùa hạ thổi qua, cuốn theo những cánh hoa tím bay lơ lửng giữa khoảng không gian ngọt ngào của hai người. Khoảnh khắc ấy, Ninh Hy biết rằng, mùa hè năm mười bảy tuổi của mình nhất định sẽ vô cùng đặc biệt.`
      },
      {
        id: 'c1-2',
        storyId: 'story-1',
        chapterNumber: 2,
        title: 'Chương 2: Chiếc ô dưới cơn mưa chiều',
        wordsCount: 1680,
        publishedAt: '2026-06-15',
        views: 14300,
        likes: 1210,
        content: `Tuần thứ hai ở Lạc Xuyên, Ninh Hy bắt đầu quen với nhịp sống chậm rãi thanh bình nơi đây. Mỗi buổi sáng, cô theo bà ra vườn tưới hoa, buổi chiều lại mang sổ vẽ ra bãi cỏ đầu đồi phác họa phong cảnh.

Hôm ấy, trời đang trong xanh bỗng chốc mây đen kéo đến ùn ùn. Chưa đầy năm phút sau, những giọt mưa to bằng hạt đỗ rơi lộp độp trên mặt đất.

Ninh Hy hoảng hốt thu dọn giá vẽ và màu nước, ôm chặt lấy chúng vào lòng rồi chạy vội tìm chỗ trú. Nhưng con đường đồi vắng vẻ không có lấy một mái hiên nào.

Bỗng nhiên, tiếng bước chân vội vã vang lên sau lưng. Một bóng đen che phủ tầm mắt cô, mang theo hương bạc hà sảng khoái và ấm áp.

"Cậu ngốc thế, trời sắp mưa to mà không mang theo ô à?"

Ninh Hy ngẩng đầu lên, kinh ngạc nhìn chiếc ô vải màu tím thẫm đang che chắn hoàn toàn trên đỉnh đầu mình. Thẩm Tri Dịch đứng đó, nửa vai áo bên ngoài đã ướt đẫm nước mưa, nhưng chiếc ô trong tay cậu lại nghiêng hẳn về phía cô.

"Tri Dịch... cậu cũng đi ngang qua đây sao?" Ninh Hy khẽ hỏi, tim đập thình thịch trong lồng ngực.

"Ừ. Thấy mây đen từ xa nên đoán có người hậu đậu sẽ bị mắc kẹt." Khóe môi Thẩm Tri Dịch thoáng hiện nụ cười hiếm hoi. "Đi thôi, tớ đưa cậu về kẻo cảm lạnh."

Dưới chiếc ô nhỏ hẹp, hai bả vai thỉnh thoảng khẽ chạm vào nhau. Tiếng mưa rơi rào rạt ngoài kia dường như biến mất, chỉ còn lại nhịp tim rộn ràng và sự ấm áp lan tỏa khắp đầu ngón tay.`
      },
      {
        id: 'c1-3',
        storyId: 'story-1',
        chapterNumber: 3,
        title: 'Chương 3: Lời hứa của đom đóm',
        wordsCount: 1550,
        publishedAt: '2026-06-22',
        views: 12700,
        likes: 1230,
        content: `Đêm rằm tháng bảy, đồi Lạc Xuyên đẹp như một giấc mơ cổ tích phương Tây.

Những chú đom đóm bay lập lòe giữa rừng hoa tím, phát ra thứ ánh sáng vàng lục lung linh huyền ảo. Ninh Hy ngồi trên chiếc xích đu gỗ sau vườn, đung đưa đôi chân trong làn gió mát lành.

Thẩm Tri Dịch bước tới, đưa cho cô một ly trà sữa hoa cúc ấm nóng tự làm:

"Đang nghĩ gì mà chăm chú thế?"

"Tớ đang nghĩ, nếu sau này hết mùa hè, quay về thành phố ồn ào kia, tớ sẽ nhớ nơi này biết bao." Ninh Hy khẽ thở dài, nhận lấy ly trà, đôi mắt long lanh phản chiếu ánh sáng của bầy đom đóm.

Thẩm Tri Dịch ngồi xuống thảm cỏ cạnh chiếc xích đu, ngước nhìn bầu trời ngập tràn sao sáng:

"Nếu cậu thích, mỗi mùa hè sau này đều có thể quay lại đây."

"Cậu sẽ đợi tớ chứ?" Ninh Hy buột miệng hỏi, rồi mặt đỏ bừng ngượng ngùng.

Thẩm Tri Dịch xoay người lại, nhìn thẳng vào mắt cô, ánh mắt kiên định dịu dàng hơn bất cứ lúc nào:

"Nhất định. Cho dù bao nhiêu năm trôi qua, chỉ cần Ninh Hy quay lại, Thẩm Tri Dịch đều ở đồi hoa này đợi cậu."

Một chú đom đóm nhỏ đậu lên ngón tay Ninh Hy, như một nhân chứng lấp lánh cho lời ước hẹn ngọt ngào của tuổi trẻ.`
      }
    ],
    comments: [
      {
        id: 'cm-1',
        storyId: 'story-1',
        userName: 'Mèo Béo Đọc Truyện',
        userAvatar: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=150&auto=format&fit=crop&q=80',
        content: 'Truyện ngọt xỉu luôn á! Tác giả miêu tả khung cảnh đồi hoa oải hương thơ mộng quá chừng 💜💜',
        createdAt: '2026-08-21 14:30',
        likes: 45,
        sticker: '✨',
        rating: 5
      },
      {
        id: 'cm-2',
        storyId: 'story-1',
        userName: 'Thỏ Bông Tím',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        content: 'Nam chính Thẩm Tri Dịch chuẩn gu mình luôn, dịu dàng tinh tế chu đáo hết nấc!!',
        createdAt: '2026-08-21 18:45',
        likes: 32,
        sticker: '🌸',
        rating: 5
      }
    ]
  },
  {
    id: 'story-2',
    title: 'Tiệm Cà Phê Mèo Của Tiểu Hồ Ly',
    author: 'Bạch Cửu Vĩ',
    authorAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-pink-300 via-purple-300 to-indigo-300',
    coverIcon: '🐱',
    description: 'Một con hồ ly chín đuôi trốn xuống nhân gian mở quán cà phê mèo và những câu chuyện siêu cấp đáng yêu hàng ngày.',
    synopsis: 'Hồ Ly Bạch Tuyết Nhi vì trót làm vỡ bình linh đan của Thiên Đế nên bị phạt xuống trần gian tu tâm dưỡng tính. Nàng quyết định biến thành một cô gái phàm trần và mở quán cà phê "Mèo Mộng Mơ" ở góc phố cổ.\n\nĐiều đặc biệt là tất cả mèo trong quán đều là những tiểu linh thú biến hình. Ngày ngày vừa pha chế trà sữa ngọt ngào, vừa giải quyết những rắc rối hài hước dở khóc dở cười.',
    genres: ['Huyền Huyễn', 'Hài Hước', 'Chữa Lành', 'Điền Văn'],
    tags: ['#manhsung', '#meomeo', '#holy', '#haifu', '#trasua'],
    status: 'ongoing',
    views: 38900,
    likes: 4120,
    rating: 4.8,
    ratingCount: 410,
    totalWords: 9800,
    createdAt: '2026-07-01',
    updatedAt: '2026-08-19',
    chapters: [
      {
        id: 'c2-1',
        storyId: 'story-2',
        chapterNumber: 1,
        title: 'Chương 1: Ngày đầu làm bà chủ quán mèo',
        wordsCount: 1350,
        publishedAt: '2026-07-01',
        views: 15400,
        likes: 1350,
        content: `Bạch Tuyết Nhi phủi phủi bụi trên chiếc tạp dề màu tím phấn thêu hình móng mèo, hài lòng nhìn tấm biển hiệu bằng gỗ sáng bóng: "Tiệm Cà Phê Mèo Mộng Mơ".

"Này Tiểu Hắc, đệ biến thành mèo tam thể thì phải biết kêu 'meo meo', cớ sao lại cứ 'gâu gâu' thế hả?" Tuyết Nhi nhéo tai con mèo mun béo ú đang nằm phơi bụng trên quầy bar.

Tiểu Hắc bĩu môi mèo: "Ta là Hắc Kỳ Lân oai phong lẫm liệt, bắt ta giả làm mèo cưng đã là quá đáng lắm rồi!"

"Ai bảo đệ ăn vụng bánh hoa đào của Vương Mẫu làm gì để bị đày xuống đây cùng ta?" Tuyết Nhi cười hì hì, bưng đĩa bánh quy kem bơ thơm nức vừa mới nướng ra bàn.

Leng keng!

Tiếng chuông gió treo trước cửa reo vang báo hiệu vị khách đầu tiên trong ngày bước vào.`
      },
      {
        id: 'c2-2',
        storyId: 'story-2',
        chapterNumber: 2,
        title: 'Chương 2: Vị khách đặc biệt thích cacao nóng',
        wordsCount: 1480,
        publishedAt: '2026-07-10',
        views: 12100,
        likes: 990,
        content: `Vị khách bước vào là một thanh niên cao ráo, đeo kính gọng bạc, khoác chiếc áo măng tô dài thanh lịch. Anh ta mang theo hơi lạnh của buổi sớm mùa thu.

"Chào anh, tiệm chúng tôi hôm nay có cacao nóng vị việt quất và bánh tart dâu tây tím ạ!" Tuyết Nhi nở nụ cười ngọt ngào tiêu chuẩn của hồ ly tinh nghìn năm.

Người thanh niên khẽ liếc nhìn bầy mèo trong quán. Kỳ lạ thay, bình thường bầy tiểu thần thú này rất nghịch ngợm, vậy mà lúc này đứa nào đứa nấy đều ngoan ngoãn thu móng, cúi đầu nép sau chân Tuyết Nhi.

"Cho tôi một ly cacao ít đường." Giọng anh ta trầm ấm, nhưng ẩn chứa uy lực mơ hồ.

Tuyết Nhi trong lòng giật thót một cái. Mùi hương trên người anh ta... chẳng lẽ là Đế Quân phương Bắc lịch kiếp vi hành?!`
      }
    ],
    comments: [
      {
        id: 'cm-3',
        storyId: 'story-2',
        userName: 'Bé Bánh Bao',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        content: 'Đọc cười xỉu với con Kỳ Lân giả mèo kêu gâu gâu =))) Truyện cưng xỉu!!',
        createdAt: '2026-08-20 09:12',
        likes: 28,
        sticker: '🐾',
        rating: 5
      }
    ]
  },
  {
    id: 'story-3',
    title: 'Trọng Sinh Thành Nữ Phụ Bán Bánh Ngọt',
    author: 'Đường Tiểu Mật',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-purple-200 via-violet-300 to-pink-200',
    coverIcon: '🧁',
    description: 'Xuyên vào tiểu thuyết cẩu huyết làm nữ phụ độc ác? Không rảnh tranh giành nam chính, ta đi làm bánh kem kiếm tiền dưỡng lão!',
    synopsis: 'Lục Uyển Đình vừa giành giải đầu bếp bánh ngọt xuất sắc nhất thế giới thì không may bị nghẹn một miếng bánh su kem. Mở mắt ra, nàng phát hiện mình đã xuyên không vào cuốn tiểu thuyết ngôn tình cẩu huyết đang hot, trở thành thiên kim giả độc ác bị đuổi khỏi hào môn.\n\nNhìn trong túi chỉ còn vẻn vẹn vài đồng tiền lẻ, Uyển Đình quệt mồ hôi: Tranh giành nam chính cái gì chứ, mở tiệm bánh ngọt pastel nướng bánh macaron kiếm tiền tỷ sướng hơn nhiều!',
    genres: ['Xuyên Không', 'Trọng Sinh', 'Ngôn Tình', 'Hài Hước'],
    tags: ['#nuphu', '#trongsinh', '#nauan', '#kiemtien', '#ngonngot'],
    status: 'completed',
    views: 62100,
    likes: 5430,
    rating: 5.0,
    ratingCount: 680,
    totalWords: 24500,
    createdAt: '2026-05-12',
    updatedAt: '2026-08-15',
    chapters: [
      {
        id: 'c3-1',
        storyId: 'story-3',
        chapterNumber: 1,
        title: 'Chương 1: Bị đuổi khỏi gia tộc thì đi làm bánh',
        wordsCount: 1620,
        publishedAt: '2026-05-12',
        views: 22400,
        likes: 2100,
        content: `Khi Lục Uyển Đình tỉnh dậy, trước mặt nàng là một bức tường màu xám loang lổ và tiếng mắng chửi thậm tệ của bà quản gia giả tạo.

"Uyển Đình tiểu thư, à không, bây giờ ngươi chỉ là một kẻ nghèo hèn vô danh thôi! Mau thu dọn hành lý cút khỏi Lục gia!"

Uyển Đình xoa trán, ký ức của nguyên chủ ùa về như thác lũ. Nàng cười khẩy một tiếng, đứng dậy phủi áo:

"Bà già lắm lời quá. Hành lý thì có cái gì đâu, đưa ta ba vạn tiền bồi thường thanh xuân rồi ta đi ngay."

Cầm ba vạn tệ trong tay, Uyển Đình lập tức thuê một gian nhà nhỏ xinh xắn trên con phố ẩm thực, mua ngay một chiếc lò nướng cao cấp và bao bột mì hảo hạng.`
      },
      {
        id: 'c3-2',
        storyId: 'story-3',
        chapterNumber: 2,
        title: 'Chương 2: Chiếc bánh kem khoai môn tím làm điên đảo kinh thành',
        wordsCount: 1840,
        publishedAt: '2026-05-18',
        views: 19800,
        likes: 1850,
        content: `Hôm khai trương tiệm bánh "Mật Ngọt Pastel", Uyển Đình tung ra món tủ: Bánh Cuộn Kem Khoai Môn Tím Sữa Tươi.

Lớp cốt bánh mềm xốp như bông gòn, màu tím pastel tự nhiên từ khoai môn nghiền mịn, kết hợp với kem sữa béo ngậy tan ngay đầu lưỡi. Mùi thơm lan tỏa khắp ba con phố.

Chỉ trong vòng hai tiếng, toàn bộ 200 chiếc bánh đã bán sạch không còn một mẩu vụn.

Trong dòng người xếp hàng dài dằng dặc, chiếc siêu xe màu đen sang trọng đỗ xịch trước cửa. Vị tổng tài phản diện khét tiếng thành phố khẽ hạ cửa kính:

"Thư ký, mua cho tôi một chiếc bánh khoai môn đó, giá bao nhiêu cũng mua."`
      }
    ],
    comments: [
      {
        id: 'cm-4',
        storyId: 'story-3',
        userName: 'Tiểu Mộc Trà',
        userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
        content: 'Đọc truyện lúc đêm khuya thèm bánh kem tím phát khóc luôn á huhu, văn phong tác giả lôi cuốn quá!',
        createdAt: '2026-08-18 22:15',
        likes: 64,
        sticker: '🧁',
        rating: 5
      }
    ]
  },
  {
    id: 'story-4',
    title: 'Ngôi Sao Nhỏ Trong Lòng Bàn Tay',
    author: 'Vân Mộng',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-violet-300 via-purple-200 to-sky-200',
    coverIcon: '⭐',
    description: 'Chuyện tình học đường thanh mai trúc mã dịu dàng ấm áp, cùng nhau vượt qua kỳ thi đại học bước tới ước mơ.',
    synopsis: 'An Tinh và Cố Hoài là hàng xóm từ thời mẫu giáo. Trong mắt mọi người, Cố Hoài là học bá lạnh lùng ít nói của lớp chuyên Toán, còn An Tinh là cô gái hoạt bát yêu hội họa.\n\nChỉ có An Tinh biết, trong hộc bàn của chàng trai lạnh lùng ấy luôn giấu sẵn hộp sữa chua dâu và những mẩu giấy nhớ ghi lời giải bài tập chi tiết dành riêng cho cô.',
    genres: ['Thanh Xuân', 'Ngôn Tình', 'Chữa Lành'],
    tags: ['#thanhmaitrucma', '#hocduong', '#ngotngao', '#hocba'],
    status: 'ongoing',
    views: 29500,
    likes: 2780,
    rating: 4.9,
    ratingCount: 310,
    totalWords: 8900,
    createdAt: '2026-07-15',
    updatedAt: '2026-08-21',
    chapters: [
      {
        id: 'c4-1',
        storyId: 'story-4',
        chapterNumber: 1,
        title: 'Chương 1: Hộp sữa chua dâu số 101',
        wordsCount: 1390,
        publishedAt: '2026-07-15',
        views: 12000,
        likes: 1100,
        content: `Mỗi sáng thứ Hai, bàn học của An Tinh luôn xuất hiện một hộp sữa chua dâu mát lạnh kèm một bông hoa cúc họa mi tím nhỏ.

"Này Tinh Tinh, ai tặng cậu thế? Cố Hoài à?" Cô bạn cùng bàn huých khuỷu tay trêu chọc.

An Tinh đỏ mặt, vội giấu hộp sữa vào ngăn bàn: "Đừng nói bậy, là... là tớ tự mua đấy."

Phía bàn cuối góc lớp, Cố Hoài đang chống cằm nhìn ra ngoài cửa sổ, khóe môi khẽ nhếch lên một độ cong gần như không thể nhận ra.`
      }
    ],
    comments: []
  },
  {
    id: 'story-5',
    title: 'Ký Sự Tu Chân Của Dược Sư Lười Biếng',
    author: 'Tử Linh Thảo',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-purple-300 via-teal-200 to-purple-200',
    coverIcon: '🌿',
    description: 'Người ta tu tiên tranh đoạt bảo vật phi thăng, ta chỉ muốn trồng linh thảo trong vườn nhỏ và pha trà ngắm hoàng hôn.',
    synopsis: 'Lục Ly xuyên không vào tu chân giới trở thành đệ tử dược cốc. Trong khi các đồng môn ngày đêm luyện kiếm quyết chiến để tranh đoạt thiên bảng, Lục Ly chỉ muốn nằm dài trên ghế xích đu, chăm sóc vài gốc cỏ linh hồn màu tím và trò chuyện cùng linh thỏ trắng.\n\nẤy thế mà, những viên linh đan do nàng tùy tiện luyện ra lại khiến các đại lão tông môn quỳ gối xin mua với giá nghìn lượng linh thạch.',
    genres: ['Tiên Hiệp', 'Điền Văn', 'Hài Hước'],
    tags: ['#tuchan', '#trongtrot', '#luoibieng', '#trollhaff'],
    status: 'ongoing',
    views: 41000,
    likes: 3600,
    rating: 4.8,
    ratingCount: 390,
    totalWords: 15600,
    createdAt: '2026-06-20',
    updatedAt: '2026-08-18',
    chapters: [
      {
        id: 'c5-1',
        storyId: 'story-5',
        chapterNumber: 1,
        title: 'Chương 1: Ta chỉ muốn ngủ trưa thôi mà',
        wordsCount: 1450,
        publishedAt: '2026-06-20',
        views: 15200,
        likes: 1250,
        content: `Nắng vàng rực rỡ chiếu xuống sườn núi Thúy Vân Phong.

Lục Ly nằm trên chiếc võng mắc giữa hai cây tử linh mộc, tay phe phẩy chiếc quạt lông vũ, miệng ngậm một cọng cỏ ngọt.

"Sư muội! Đại nạn rồi! Kiếm tông sang khiêu chiến đòi tỉ thí luyện đan!" Nhị sư huynh hớt hải chạy tới gào ầm lên.

Lục Ly kéo chiếc mũ rơm che kín mặt: "Bảo bọn họ là lò luyện đan của ta đang bận nấu canh sườn hầm ngô rồi, hôm khác quay lại nhé."`
      }
    ],
    comments: []
  },
  {
    id: 'story-6',
    title: 'Mật Ngữ Dưới Bầu Trời Tím',
    author: 'Dạ Khúc Mộng',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    coverGradient: 'from-purple-400 via-fuchsia-300 to-indigo-300',
    coverIcon: '🎨',
    description: 'Nữ họa sĩ vẽ minh họa truyện tranh gặp gỡ nhà thiết kế âm thanh trầm tính trong một căn hộ áp mái đầy hoa.',
    synopsis: 'Khi ánh hoàng hôn nhuộm tím bầu trời thành phố, Lâm Duệ đứng trên ban công tầng 18 nghe tiếng đàn cello du dương từ căn phòng bên cạnh. Hai tâm hồn nghệ thuật cô đơn tìm thấy nhau qua từng nét vẽ và giai điệu mộc mạc.',
    genres: ['Đô Thị', 'Ngôn Tình', 'Chữa Lành'],
    tags: ['#dothi', '#nghesi', '#langman', '#nhenhang'],
    status: 'completed',
    views: 31200,
    likes: 2950,
    rating: 4.9,
    ratingCount: 280,
    totalWords: 18200,
    createdAt: '2026-05-01',
    updatedAt: '2026-07-30',
    chapters: [
      {
        id: 'c6-1',
        storyId: 'story-6',
        chapterNumber: 1,
        title: 'Chương 1: Hoàng hôn màu tử đinh hương',
        wordsCount: 1520,
        publishedAt: '2026-05-01',
        views: 14000,
        likes: 1200,
        content: `Phòng tranh của Lâm Duệ nằm trên gác xép của một tòa chung cư cổ điển. Khung cửa sổ hình vòm mở ra toàn cảnh thành phố rực rỡ khi lên đèn.

Hôm nay là một ngày u ám đối với cô, bản vẽ phác thảo vừa bị khách hàng yêu cầu sửa lại lần thứ năm. Thất vọng và mệt mỏi, Lâm Duệ tựa cằm vào bệ cửa sổ, nhìn những đám mây tím bồng bềnh trôi về phía tây.

Bỗng nhiên, từ ban công cách đó chỉ chừng hai mét, một giai điệu violin dịu êm cất lên, xóa tan mọi muộn phiền trong tích tắc.`
      }
    ],
    comments: []
  }
];

export const CUTE_STICKERS = ['🌸', '✨', '💜', '🐱', '⭐', '🧁', '📖', '🎀', '🍬', '🌙', '🐾', '☕'];
export const CUTE_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
];

export const GRADIENT_PRESETS = [
  'from-purple-300 via-indigo-200 to-purple-400',
  'from-pink-300 via-purple-300 to-indigo-300',
  'from-purple-200 via-violet-300 to-pink-200',
  'from-violet-300 via-purple-200 to-sky-200',
  'from-purple-300 via-teal-200 to-purple-200',
  'from-purple-400 via-fuchsia-300 to-indigo-300',
  'from-indigo-300 via-purple-200 to-pink-300',
  'from-violet-400 via-purple-300 to-amber-200'
];

export const ICON_PRESETS = ['🌸', '🐱', '🧁', '⭐', '🌿', '🎨', '🌙', '☕', '🎀', '📖', '💫', '🦋', '🍬', '🧸'];
