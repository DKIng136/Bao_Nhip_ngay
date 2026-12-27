/* ==========================================================================
   NHỊP NGÀY — Kho dữ liệu minh họa cho bản Demo (Articles, Categories, Podcasts)
   ========================================================================== */

window.NHIP_NGAY_DATA = {
  categories: {
    'thoi-su': {
      name: 'Thời sự',
      description: 'Nhịp sống đô thị, hạ tầng giao thông và các sáng kiến cộng đồng nổi bật trong ngày.'
    },
    'kinh-te': {
      name: 'Kinh tế',
      description: 'Thị trường tiêu dùng, chuyển đổi kinh doanh nhỏ và xu hướng mua sắm dịp cuối năm.'
    },
    'cong-nghe': {
      name: 'Công nghệ',
      description: 'Tin tức công nghệ đời sống, chuyển đổi số cộng đồng và sáng tạo của giới trẻ.'
    },
    'giao-duc': {
      name: 'Giáo dục',
      description: 'Đổi mới phương pháp học tập, văn hóa đọc học đường và kỹ năng cho thế hệ trẻ.'
    },
    'van-hoa': {
      name: 'Văn hóa',
      description: 'Lễ hội truyền thống, không gian nghệ thuật và đời sống tinh thần người Việt.'
    },
    'the-thao': {
      name: 'Thể thao',
      description: 'Phong trào thể thao học đường, giải đấu cộng đồng và câu chuyện truyền cảm hứng.'
    },
    'moi-truong': {
      name: 'Môi trường',
      description: 'Năng lượng sạch, làm mát đô thị và giải pháp phát triển bền vững cho tương lai.'
    },
    'sach': {
      name: 'Sách',
      description: 'Văn hóa đọc, giới thiệu sách hay, thư viện cộng đồng và không gian đọc cuối tuần.'
    }
  },

  /* Chủ đề nóng xuất hiện gần đây — thay đổi linh hoạt theo dòng sự kiện, độc lập với 8 Chủ đề chung */
  hotTopics: {
    'tet': {
      name: 'Tết',
      note: 'Xu hướng nổi bật dịp cuối năm',
      description: 'Chuyển hướng nhanh đến các bài báo nổi bật về không khí đón năm mới, lễ hội dân gian và mua sắm dịp Tết.',
      keywords: ['tet', 'nam moi', 'le hoi']
    },
    'cong-nghe': {
      name: 'Công nghệ',
      note: 'Đang được bạn đọc quan tâm',
      description: 'Các câu chuyện công nghệ ứng dụng đời sống gần đây: lớp học điện thoại cho người lớn tuổi, trạm đo không khí và trợ lý số.',
      keywords: ['cong nghe', 'dien thoai', 'chuyen doi so']
    },
    'van-hoa': {
      name: 'Văn hóa',
      note: 'Sự kiện văn hóa nổi bật tuần này',
      description: 'Những hoạt động văn hóa, lễ hội truyền thống và không gian cộng đồng diễn ra gần đây.',
      keywords: ['van hoa', 'le hoi', 'dan gian']
    },
    'sach': {
      name: 'Sách',
      note: 'Chủ đề đọc nhiều gần đây',
      description: 'Các bài viết về giờ đọc sách học đường, thư viện cộng đồng và phong trào văn hóa đọc.',
      keywords: ['sach', 'thu vien', 'doc sach']
    }
  },

  podcasts: [
    {
      id: 'tap-1',
      articleId: 'lop-hoc-cong-nghe',
      kicker: 'Podcast · Công nghệ · Tập 1',
      title: 'Lớp học công nghệ miễn phí giúp người lớn tuổi dùng điện thoại',
      src: 'audio/tap-1-lop-hoc-cong-nghe.wav'
    },
    {
      id: 'tap-2',
      articleId: 'phu-xanh-mai-nha',
      kicker: 'Podcast · Thời sự · Tập 2',
      title: 'Phủ xanh mái nhà: cách làm mát đô thị từ những khu vườn nhỏ',
      src: 'audio/tap-2-phu-xanh-mai-nha.wav'
    },
    {
      id: 'tap-3',
      articleId: 'dem-hoi-van-hoa',
      kicker: 'Podcast · Bản tin 24 giờ',
      title: 'Bản tin 24 giờ — Thứ Sáu, 25/12/2026',
      src: 'audio/tap-3-ban-tin-24h.wav'
    }
  ],

  bulletin24h: {
    kicker: 'Podcast · Bản tin 24 giờ',
    title: 'Bản tin 24 giờ — Thứ Sáu, 25/12/2026',
    paragraphs: [
      'Chào mừng bạn đến với Bản tin 24 giờ của báo điện tử Nhịp Ngày, phát hành thứ Sáu ngày 25 tháng 12 năm 2026.',
      'Tin nổi bật trong ngày: Mỗi sáng thứ Bảy, nhóm tình nguyện viên trẻ tổ chức lớp học công nghệ miễn phí giúp người lớn tuổi tập gọi video, đặt lịch khám và nhận biết tin nhắn lừa đảo.',
      'Tại các khu đô thị lớn, mô hình phủ xanh mái nhà từ những khu vườn nhỏ đang giúp hạ nhiệt từ 3 đến 4 độ C cho tầng áp mái.',
      'Trong lĩnh vực văn hóa, đêm hội văn hóa dân gian bên hồ chính thức trở lại dịp năm mới với múa rối nước, hát dân ca và nhiều trò chơi truyền thống.',
      'Cảm ơn bạn đã lắng nghe Nhịp Ngày — Tin tức mỗi ngày, ngắn gọn để đọc và nghe.'
    ]
  },

  articles: [
    {
      id: 'lop-hoc-cong-nghe',
      category: 'cong-nghe',
      title: 'Lớp học công nghệ miễn phí giúp người lớn tuổi dùng điện thoại',
      date: '24/12/2026',
      readTime: '3 phút đọc',
      image: 'images/ban-lam-viec.jpg',
      caption: 'Học viên thực hành gọi video và kiểm tra tin nhắn cảnh báo lừa đảo trên điện thoại thông minh.',
      excerpt: 'Mỗi sáng thứ Bảy, nhóm tình nguyện viên hướng dẫn người lớn tuổi gọi video, đặt lịch khám và nhận biết tin nhắn lừa đảo.',
      tags: ['công nghệ', 'điện thoại', 'cộng đồng'],
      podcastIndex: 0,
      paragraphs: [
        'Mỗi sáng thứ Bảy, một nhóm tình nguyện viên trẻ lại mở lớp hướng dẫn miễn phí giúp người lớn tuổi làm quen và sử dụng điện thoại thông minh an toàn hơn trong đời sống hằng ngày.',
        'Tại buổi học, học viên được cầm tay chỉ việc từng thao tác thiết thực như gọi video cho con cháu, đặt lịch khám bệnh trực tuyến, phóng to cỡ chữ hiển thị và đặc biệt là cách nhận biết các đường link, tin nhắn giả mạo lừa đảo.',
        'Thay vì dùng nhiều thuật ngữ kỹ thuật khó nhớ, tài liệu thực hành được in chữ lớn kèm hình ảnh minh họa từng bước. Sau mỗi buổi, tình nguyện viên đều dành 20 phút để giải đáp những tình huống thực tế mà các bác gặp phải trong tuần.',
        'Nhóm dự định mở thêm lớp buổi tối sau dịp Tết Nguyên đán để phục vụ thêm nhiều người cao tuổi tại các khu dân cư lân cận.'
      ]
    },
    {
      id: 'phu-xanh-mai-nha',
      category: 'thoi-su',
      title: 'Phủ xanh mái nhà: cách làm mát đô thị từ những khu vườn nhỏ',
      date: '25/12/2026',
      readTime: '4 phút đọc',
      image: 'images/nha-kinh.jpg',
      caption: 'Mô hình vườn rau và cây bụi chịu nắng trên sân thượng giúp giảm 3–4°C nhiệt độ tầng áp mái.',
      excerpt: 'Nhiều hộ gia đình nội đô biến sân thượng thành vườn cây nhỏ, vừa cung cấp rau sạch vừa góp phần hạ nhiệt thành phố.',
      tags: ['đô thị', 'xanh', 'thời sự'],
      podcastIndex: 1,
      paragraphs: [
        'Giữa những khu dân cư dày đặc bê tông, ngày càng nhiều gia đình tận dụng khoảng sân thượng 15–30 m² để thiết kế các luống cây chịu nắng và giàn dây leo.',
        'Theo khảo sát của nhóm kiến trúc sư cảnh quan, mái nhà có lớp phủ thực vật giúp giảm từ 3 đến 4 độ C ở tầng dưới, đồng thời giữ lại một phần nước mưa giảm áp lực cho hệ thống thoát nước đô thị.',
        'Chi phí đầu tư ban đầu cho hệ thống chống thấm, khay trồng nhẹ và tưới nhỏ giọt tự động hiện chỉ còn khoảng 4–6 triệu đồng, phù hợp với nhiều gia đình trẻ.'
      ]
    },
    {
      id: 'gio-doc-sach',
      category: 'giao-duc',
      title: 'Trường học đưa giờ đọc sách vào thời khóa biểu hằng tuần',
      date: '24/12/2026',
      readTime: '3 phút đọc',
      image: 'images/thu-vien.jpg',
      caption: 'Học sinh tự do chọn sách văn học, khoa học thường thức trong tiết đọc sách mở tại thư viện.',
      excerpt: 'Mỗi tuần một tiết đọc sách không chấm điểm đang giúp học sinh hình thành thói quen đọc sâu và giảm thời gian nhìn màn hình.',
      tags: ['sách', 'giáo dục', 'học đường'],
      podcastIndex: 2,
      paragraphs: [
        'Bắt đầu từ học kỳ này, hơn 40 trường tiểu học và THCS trên địa bàn đã đưa tiết đọc sách cố định vào thời khóa biểu hằng tuần với hình thức mở, không kiểm tra chấm điểm.',
        'Học sinh được tự chọn đầu sách yêu thích từ tủ sách lớp học hoặc thư viện xanh, sau đó chia sẻ nhanh một chi tiết ấn tượng với bạn cùng bàn trong 10 phút cuối giờ.',
        'Nhiều phụ huynh ghi nhận sau hai tháng triển khai, con em họ chủ động mượn sách về nhà đọc vào buổi tối thay vì xem video ngắn.'
      ]
    },
    {
      id: 'dem-hoi-van-hoa',
      category: 'van-hoa',
      title: 'Đêm hội văn hóa dân gian trở lại bên hồ trong dịp năm mới',
      date: '25/12/2026',
      readTime: '3 phút đọc',
      image: 'images/le-hoi.jpg',
      caption: 'Không gian đèn lồng và sân khấu dân gian bên hồ thu hút đông đảo gia đình và du khách.',
      excerpt: 'Đêm hội năm nay có múa rối nước, hát dân ca và chuỗi trò chơi truyền thống kéo dài xuyên suốt ba tối cuối tuần.',
      tags: ['Tết', 'văn hóa', 'lễ hội'],
      podcastIndex: 2,
      paragraphs: [
        'Sau thời gian chuẩn bị kỹ lưỡng, đêm hội văn hóa dân gian bên hồ chính thức trở lại vào dịp đón năm mới với không gian ánh sáng đèn lồng thủ công rực rỡ.',
        'Chương trình năm nay có sự tham gia của các nghệ nhân múa rối nước, hát xẩm, quan họ cùng khu trải nghiệm nặn tò he, in tranh dân gian Đông Hồ dành cho trẻ nhỏ.',
        'Ban tổ chức bố trí tuyến đi bộ thông thoáng và mở cửa miễn phí từ 18 giờ đến 22 giờ mỗi tối nhằm mang lại điểm hẹn văn hóa gần gũi cho người dân.'
      ]
    },
    {
      id: 'ban-hang-truc-tuyen',
      category: 'kinh-te',
      title: 'Hộ kinh doanh nhỏ chuyển sang bán hàng trực tuyến trước Tết',
      date: '24/12/2026',
      readTime: '4 phút đọc',
      image: 'images/cua-hang.jpg',
      caption: 'Nhiều cửa hàng đặc sản và gốm truyền thống tăng gấp đôi đơn hàng nhờ kết hợp bán trực tiếp và trực tuyến.',
      excerpt: 'Tận dụng kênh đặt hàng trực tuyến và giao nhanh trong ngày giúp các hộ kinh doanh truyền thống tiếp cận khách hàng trẻ dịp Tết.',
      tags: ['Tết', 'kinh tế', 'thương mại điện tử'],
      podcastIndex: 2,
      paragraphs: [
        'Chỉ còn hơn một tháng nữa đến Tết, nhiều hộ kinh doanh nhỏ tại các tuyến phố truyền thống và làng nghề đã sớm đưa sản phẩm lên gian hàng trực tuyến.',
        'Thay vì chờ khách ghé chợ như trước, các chủ tiệm đầu tư chụp ảnh sản phẩm rõ nét, đóng gói hộp quà gọn gàng và công khai bảng giá minh bạch giúp khách ở xa đặt mua dễ dàng.',
        'Đại diện nhiều hợp tác xã cho biết doanh thu kênh trực tuyến năm nay đã chiếm gần 40% tổng lượng đơn hàng đặt trước mùa Tết.'
      ]
    },
    {
      id: 'doi-bong-hoc-duong',
      category: 'the-thao',
      title: 'Đội bóng học đường vào chung kết sau loạt luân lưu',
      date: '23/12/2026',
      readTime: '3 phút đọc',
      image: 'images/bong-da.jpg',
      caption: 'Cú sút quyết định trên chấm 11 mét đưa đội bóng THPT Hoa Phượng vào trận chung kết.',
      excerpt: 'Trận bán kết kịch tính khép lại với chiến thắng 5–4 trên chấm luân lưu cùng tinh thần thi đấu đẹp mắt của cả hai đội.',
      tags: ['thể thao', 'bóng đá', 'học đường'],
      podcastIndex: 2,
      paragraphs: [
        'Trước sự cổ vũ nhiệt tình của hơn 2.000 học sinh và phụ huynh, trận bán kết giải bóng đá học đường thành phố đã diễn ra đầy kịch tính với tỷ số hòa 2–2 sau hai hiệp chính.',
        'Bước vào loạt sút luân lưu cân não, thủ môn lớp 11 xuất sắc cản phá thành công cú sút thứ tư, mở đường cho chiến thắng chung cuộc 5–4.',
        'Trận chung kết sẽ diễn ra vào sáng Chủ nhật tuần này và được phát trực tiếp trên kênh truyền thông của giải đấu.'
      ]
    },
    {
      id: 'dien-mat-troi',
      category: 'moi-truong',
      title: 'Điện mặt trời và một tương lai xanh hơn',
      date: '23/12/2026',
      readTime: '4 phút đọc',
      image: 'images/dien-mat-troi.jpg',
      caption: 'Hệ thống điện mặt trời áp mái và trang trại năng lượng tái tạo đang tăng trưởng ổn định.',
      excerpt: 'Chi phí lắp đặt giảm mạnh cùng giải pháp pin lưu trữ thông minh đang mở rộng cơ hội dùng năng lượng sạch cho hộ gia đình và trường học.',
      tags: ['môi trường', 'năng lượng xanh', 'công nghệ'],
      podcastIndex: 1,
      paragraphs: [
        'Trong 5 năm trở lại đây, giá thành tấm pin quang điện đã giảm đáng kể, giúp điện mặt trời trở thành lựa chọn kinh tế hơn cho các tòa nhà công cộng, nhà xưởng và hộ gia đình.',
        'Khi kết hợp với bộ lưu trữ điện quy mô nhỏ, các trường học vùng ven có thể chủ động nguồn điện ổn định cho phòng máy tính và chiếu sáng ban đêm.',
        'Các chuyên gia môi trường nhận định chuyển dịch sang năng lượng tái tạo không chỉ giảm phát thải khí nhà kính mà còn tạo ra hàng chục nghìn việc làm kỹ thuật xanh.'
      ]
    },
    {
      id: 'tram-do-khong-khi',
      category: 'cong-nghe',
      title: 'Sinh viên chế tạo trạm đo không khí kết nối bản đồ cộng đồng',
      date: '25/12/2026',
      readTime: '3 phút đọc',
      image: 'images/tram-do-khong-khi.svg',
      caption: 'Thiết bị cảm biến bụi mịn PM2.5 và nhiệt độ gửi dữ liệu liên tục lên bản đồ mở.',
      excerpt: 'Nhóm sinh viên kỹ thuật thiết kế trạm quan trắc mini chi phí thấp giúp người dân xem chỉ số AQI theo từng khu vực.',
      tags: ['công nghệ', 'môi trường', 'sinh viên'],
      podcastIndex: 0,
      paragraphs: [
        'Xuất phát từ bài tập lớn môn hệ thống nhúng, nhóm năm sinh viên đại học đã hoàn thiện trạm đo chất lượng không khí cỡ nhỏ sử dụng nguồn năng lượng mặt trời.',
        'Mỗi thiết bị có thể đo bụi mịn PM2.5, nhiệt độ, độ ẩm và tự động cập nhật dữ liệu 5 phút một lần lên trang web bản đồ cộng đồng.',
        'Nhờ tối ưu linh kiện, chi phí lắp ráp mỗi trạm chưa tới 1,5 triệu đồng và đang được thử nghiệm lắp đặt tại 10 điểm trường trong thành phố.'
      ]
    },
    {
      id: 'tro-ly-so-hanh-chinh',
      category: 'cong-nghe',
      title: 'Trợ lý số giúp người dân tra cứu thủ tục hành chính trong 2 phút',
      date: '25/12/2026',
      readTime: '3 phút đọc',
      image: 'images/cong-nghe-ai.svg',
      caption: 'Giao diện hỏi – đáp tiếng Việt rõ ràng giúp người dân chuẩn bị đầy đủ giấy tờ ngay từ nhà.',
      excerpt: 'Ứng dụng tra cứu trực tuyến hướng dẫn từng bước giấy tờ cần chuẩn bị, giảm đáng kể cảnh chờ đợi và đi lại nhiều lần.',
      tags: ['công nghệ', 'chuyển đổi số', 'tiện ích'],
      podcastIndex: 0,
      paragraphs: [
        'Cổng dịch vụ công thí điểm vừa ra mắt công cụ trợ lý số cho phép người dân gõ câu hỏi bằng ngôn ngữ đời thường thay vì phải nhớ đúng mã thủ tục.',
        'Hệ thống sẽ liệt kê danh sách giấy tờ cần mang theo, lệ phí, thời gian giải quyết và cung cấp sẵn mẫu đơn để tải về hoặc điền trực tuyến.',
        'Trong tháng đầu vận hành, hơn 18.000 lượt tra cứu đã được giải đáp tức thời với mức độ hài lòng đạt trên 92%.'
      ]
    },
    {
      id: 'tuyen-xe-buyt-dien',
      category: 'thoi-su',
      title: 'Thành phố mở thêm tuyến xe buýt điện giảm ùn tắc giờ cao điểm',
      date: '25/12/2026',
      readTime: '3 phút đọc',
      image: 'images/xe-buyt-dien.svg',
      caption: 'Ba tuyến xe buýt điện mới vận hành êm ái, tích hợp thanh toán vé không tiền mặt.',
      excerpt: 'Ba tuyến buýt điện kết nối khu đô thị mới với trung tâm thành phố chính thức hoạt động từ tuần này với tần suất 10 phút/chuyến.',
      tags: ['thời sự', 'giao thông', 'xanh'],
      podcastIndex: 1,
      paragraphs: [
        'Từ đầu tuần này, ba tuyến xe buýt điện mới với sức chứa 60 hành khách mỗi xe đã được đưa vào khai thác nhằm kết nối các khu dân cư mới với tuyến đường sắt đô thị.',
        'Xe được trang bị sàn thấp thuận tiện cho người cao tuổi, bảng thông báo điểm dừng rõ ràng, điều hòa tiết kiệm điện và hỗ trợ quét thẻ thanh toán nhanh.',
        'Hành khách đi thử trong 15 ngày đầu được miễn phí vé nhằm khuyến khích người dân chuyển sang phương tiện giao thông công cộng.'
      ]
    }
  ]
};
