/* ==========================================================================
   DỮ LIỆU CÁC CHỦ ĐỀ VÀ BÀI BÁO — NHỊP NGÀY
   Dùng chung cho trang Chuyên mục (chuyen-muc.html) và trang Bài viết (bai-viet.html)
   ========================================================================== */

const DANH_SACH_CHU_DE = {
  'thoi-su': 'Thời sự',
  'kinh-te': 'Kinh tế',
  'cong-nghe': 'Công nghệ',
  'giao-duc': 'Giáo dục',
  'van-hoa': 'Văn hóa',
  'the-thao': 'Thể thao',
  'moi-truong': 'Môi trường',
  'sach': 'Sách'
};

const DANH_SACH_BAI_VIET = [
  {
    ma: 'lop-hoc-cong-nghe',
    tieuDe: 'Lớp học công nghệ miễn phí giúp người lớn tuổi dùng điện thoại',
    maChuDe: 'cong-nghe',
    chuDe: 'Công nghệ',
    ngayDang: '24/12/2026',
    anh: 'images/ban-lam-viec.jpg',
    chuThichAnh: 'Học viên thực hành gọi video và kiểm tra tin nhắn cảnh báo lừa đảo trên điện thoại thông minh.',
    tacGia: 'Nguyễn Thị A',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Mỗi sáng thứ bảy, một nhóm tình nguyện viên mở lớp hướng dẫn người lớn tuổi dùng điện thoại thông minh.',
    noiDung: [
      'Tại buổi học, học viên được cầm tay chỉ việc từng thao tác thiết thực như gọi video cho con cháu, đặt lịch khám bệnh trực tuyến, phóng to cỡ chữ hiển thị và đặc biệt là cách nhận biết các đường link, tin nhắn giả mạo lừa đảo.',
      'Thay vì dùng nhiều thuật ngữ kỹ thuật khó nhớ, tài liệu thực hành được in chữ lớn kèm hình ảnh minh họa từng bước. Sau mỗi buổi, tình nguyện viên đều dành 20 phút để giải đáp những tình huống thực tế mà các bác gặp phải trong tuần.',
      'Nhóm dự định mở thêm lớp buổi tối sau dịp Tết Nguyên đán để phục vụ thêm nhiều người cao tuổi tại các khu dân cư lân cận.'
    ]
  },
  {
    ma: 'phu-xanh-mai-nha',
    tieuDe: 'Phủ xanh mái nhà: cách làm mát đô thị từ những khu vườn nhỏ',
    maChuDe: 'thoi-su',
    chuDe: 'Thời sự',
    ngayDang: '20/12/2026',
    anh: 'images/nha-kinh.jpg',
    chuThichAnh: 'Một khu vườn trồng rau và cây dây leo trên sân thượng giúp giảm nhiệt đáng kể cho tầng trên cùng.',
    tacGia: 'Trần Minh Quân',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Nhiều hộ gia đình tại khu vực nội đô đang tận dụng khoảng sân thượng để trồng cây xanh, vừa có rau sạch vừa giúp giảm nhiệt cho ngôi nhà.',
    noiDung: [
      'Theo khảo sát của nhóm kiến trúc sư đô thị, mái nhà có lớp cây xanh che phủ có thể hạ nhiệt độ bề mặt từ 4 đến 6 độ C vào những ngày nắng gắt, đồng thời giảm tải đáng kể cho hệ thống điều hòa.',
      'Để tránh thấm dột và quá tải kết cấu, người dân thường dùng chậu nhẹ, hệ thống thoát nước nhiều lớp và ưu tiên các giống cây chịu nắng tốt như hoa giấy, sử quân tử, rau muống và các loại thảo mộc.',
      'Nhiều tổ dân phố đã lập nhóm chia sẻ hạt giống và kinh nghiệm ủ phân hữu cơ từ rác thải nhà bếp, tạo nên phong trào sống xanh lan rộng trong khu dân cư.'
    ]
  },
  {
    ma: 'gio-doc-sach',
    tieuDe: 'Trường học đưa giờ đọc sách vào thời khóa biểu hằng tuần',
    maChuDe: 'giao-duc',
    chuDe: 'Giáo dục',
    ngayDang: '20/12/2026',
    anh: 'images/thu-vien.jpg',
    chuThichAnh: 'Học sinh lựa chọn sách yêu thích tại thư viện nhà trường trong tiết đọc sách tự do.',
    tacGia: 'Lê Thu Hà',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Thay vì chỉ mượn sách vào giờ ra chơi, nhiều trường tiểu học và trung học cơ sở đã dành riêng một tiết mỗi tuần cho hoạt động đọc sách.',
    noiDung: [
      'Trong tiết đọc sách, học sinh được tự chọn thể loại mình yêu thích từ truyện thiếu nhi, khoa học thường thức đến sách kỹ năng mà không phải làm bài kiểm tra hay chấm điểm.',
      'Sau 30 phút đọc yên tĩnh, các em dành 15 phút cuối để kể lại một chi tiết thú vị hoặc giới thiệu cuốn sách hay cho bạn cùng bàn. Nhờ không khí thoải mái, nhiều em trước đây ít đọc nay đã chủ động đến thư viện thường xuyên hơn.',
      'Ban giám hiệu các trường cho biết thói quen đọc đều đặn giúp học sinh mở rộng vốn từ, diễn đạt mạch lạc hơn và giảm thời gian sử dụng điện thoại ngoài giờ học.'
    ]
  },
  {
    ma: 'dem-hoi-van-hoa',
    tieuDe: 'Đêm hội văn hóa dân gian trở lại bên hồ trong dịp năm mới',
    maChuDe: 'van-hoa',
    chuDe: 'Văn hóa',
    ngayDang: '20/12/2026',
    anh: 'images/le-hoi.jpg',
    chuThichAnh: 'Không gian lễ hội rực rỡ ánh đèn bên hồ thu hút đông đảo người dân và du khách dịp đầu năm.',
    tacGia: 'Phạm Hoàng Nam',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Đêm hội năm nay có múa rối, hát dân ca và trò chơi truyền thống, mang đến không gian sinh hoạt cộng đồng ấm cúng bên hồ.',
    noiDung: [
      'Từ 18 giờ, khu vực ven hồ đã rộn ràng tiếng trống hội với các gian hàng nặn tò he, viết thư pháp, in tranh dân gian và giới thiệu ẩm thực địa phương.',
      'Điểm nhấn của chương trình là sân khấu mở dành cho các nghệ nhân biểu diễn hát quan họ, chèo cổ và múa rối nước thu nhỏ. Nhiều em nhỏ lần đầu được trực tiếp thử kéo dây điều khiển con rối dưới sự hướng dẫn của nghệ sĩ.',
      'Ban tổ chức cho biết đêm hội sẽ duy trì định kỳ vào các dịp lễ lớn trong năm nhằm giúp thế hệ trẻ tiếp cận gần hơn với di sản văn hóa truyền thống.'
    ]
  },
  {
    ma: 'phat-minh-do-hop',
    tieuDe: 'Phát minh định nghĩa lại quy trình sản xuất đồ hộp',
    maChuDe: 'cong-nghe',
    chuDe: 'Công nghệ',
    ngayDang: '20/12/2026',
    anh: 'images/phat-minh.jpg',
    chuThichAnh: 'Dây chuyền đóng gói thực phẩm ứng dụng công nghệ gia nhiệt nhanh giúp giữ trọn hương vị tự nhiên.',
    tacGia: 'Nguyễn Thị A',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Một nhóm kỹ sư thực phẩm vừa giới thiệu phương pháp tiệt trùng áp suất mới giúp rút ngắn thời gian chế biến đồ hộp mà vẫn giữ nguyên giá trị dinh dưỡng.',
    noiDung: [
      'Khác với quy trình hấp nhiệt kéo dài truyền thống dễ làm thực phẩm bị mềm nhũn và mất vitamin, công nghệ mới sử dụng xung nhiệt phân bố đều trong thời gian ngắn để tiêu diệt vi sinh vật gây hại.',
      'Kết quả thử nghiệm cho thấy rau củ và hải sản đóng hộp theo quy trình mới giữ được độ giòn tự nhiên hơn, đồng thời giảm gần 30% lượng điện năng tiêu thụ cho nhà máy.',
      'Nhiều doanh nghiệp chế biến nông sản trong nước đang liên hệ thử nghiệm dây chuyền này nhằm nâng cao chất lượng sản phẩm xuất khẩu.'
    ]
  },
  {
    ma: 'hlv-trung-tam-tre-em',
    tieuDe: 'HLV công bố dự án xây dựng trung tâm giúp trẻ em mắc bệnh hiểm nghèo',
    maChuDe: 'the-thao',
    chuDe: 'Thể thao',
    ngayDang: '20/12/2026',
    anh: 'images/hlv-bong-da.jpg',
    chuThichAnh: 'Huấn luyện viên chia sẻ kế hoạch thành lập quỹ thiện nguyện và trung tâm hỗ trợ bệnh nhi.',
    tacGia: 'Đỗ Quốc Việt',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Sau mùa giải thành công, vị huấn luyện viên quen thuộc với người hâm mộ bất ngờ công bố dự án xây dựng trung tâm chăm sóc và hỗ trợ phục hồi cho trẻ em mắc bệnh hiểm nghèo.',
    noiDung: [
      'Trung tâm dự kiến có khu sinh hoạt vui chơi, thư viện mini và phòng hỗ trợ tâm lý miễn phí dành cho các bệnh nhi cùng gia đình trong thời gian điều trị dài ngày tại thành phố.',
      'Nguồn kinh phí ban đầu đến từ tiền thưởng cá nhân của huấn luyện viên, kết hợp với trận đấu giao hữu gây quỹ có sự góp mặt của nhiều cựu tuyển thủ và nghệ sĩ.',
      'Chia sẻ tại buổi họp báo, ông cho biết bóng đá đã mang lại cho mình rất nhiều tình cảm của khán giả và đây là cách thiết thực nhất để lan tỏa lại niềm hy vọng cho các em nhỏ.'
    ]
  },
  {
    ma: 'ho-kinh-doanh-truc-tuyen',
    tieuDe: 'Hộ kinh doanh nhỏ chuyển sang bán hàng trực tuyến trước Tết',
    maChuDe: 'kinh-te',
    chuDe: 'Kinh tế',
    ngayDang: '20/12/2026',
    anh: 'images/cua-hang.jpg',
    chuThichAnh: 'Tiểu thương chụp ảnh sản phẩm và đóng gói đơn hàng đặt qua mạng chuẩn bị cho cao điểm cuối năm.',
    tacGia: 'Vũ Lan Anh',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Đón mùa mua sắm cuối năm, nhiều cửa hàng tạp hóa và hộ sản xuất đặc sản truyền thống đã mở thêm kênh đặt hàng trực tuyến để tiếp cận khách hàng trẻ.',
    noiDung: [
      'Thay vì chỉ chờ khách ghé trực tiếp tại chợ, nhiều chủ cửa hàng đã học cách chụp ảnh rõ nét, niêm yết giá minh bạch và phát trực tiếp giới thiệu quy trình làm mứt, bánh kẹo, giỏ quà Tết.',
      'Nhờ kết hợp thanh toán không tiền mặt và dịch vụ giao hàng trong ngày, doanh thu của nhiều hộ kinh doanh tăng từ 25% đến 40% so với cùng kỳ năm ngoái.',
      'Các hội phụ nữ và đoàn thanh niên địa phương cũng tổ chức nhiều buổi tập huấn ngắn giúp tiểu thương lớn tuổi làm quen với việc quản lý đơn hàng trên điện thoại.'
    ]
  },
  {
    ma: 'doi-bong-hoc-duong',
    tieuDe: 'Đội bóng học đường vào chung kết sau loạt luân lưu',
    maChuDe: 'the-thao',
    chuDe: 'Thể thao',
    ngayDang: '20/12/2026',
    anh: 'images/bong-da.jpg',
    chuThichAnh: 'Các cầu thủ trẻ ăn mừng chiến thắng kịch tính trên sân vận động sau loạt đá luân lưu cân não.',
    tacGia: 'Đỗ Quốc Việt',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Trận bán kết giải bóng đá học sinh thành phố đã khép lại đầy cảm xúc khi đội bóng áo đỏ giành chiến thắng 5-4 trên chấm luân lưu sau hai hiệp chính hòa 2-2.',
    noiDung: [
      'Cả hai đội đều nhập cuộc tự tin với lối chơi tấn công cởi mở và nhận được sự cổ vũ cuồng nhiệt từ hàng trăm học sinh, phụ huynh trên khán đài.',
      'Bước ngoặt đến ở lượt sút thứ năm khi thủ môn của đội chủ nhà đổ người chính xác cản phá cú dứt điểm vào góc thấp, mở đường cho tấm vé vào trận chung kết.',
      'Giải đấu năm nay được đánh giá cao về tinh thần thể thao đẹp, góp phần khuyến khích phong trào rèn luyện thể chất trong các trường trung học.'
    ]
  },
  {
    ma: 'dien-mat-troi',
    tieuDe: 'Điện mặt trời và một tương lai xanh hơn',
    maChuDe: 'moi-truong',
    chuDe: 'Môi trường',
    ngayDang: '20/12/2026',
    anh: 'images/dien-mat-troi.jpg',
    chuThichAnh: 'Hệ thống tấm pin năng lượng mặt trời lắp đặt trên mái nhà xưởng giúp tiết kiệm chi phí điện hằng tháng.',
    tacGia: 'Hoàng Minh Đức',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Chi phí lắp đặt giảm dần cùng hiệu suất pin ngày càng cao đang giúp điện mặt trời mái nhà trở thành lựa chọn phổ biến của nhiều gia đình và doanh nghiệp nhỏ.',
    noiDung: [
      'Với một hệ thống công suất vừa phải trên mái nhà, hộ gia đình có thể tự chủ phần lớn lượng điện tiêu thụ vào ban ngày, đặc biệt trong những tháng cao điểm mùa hè.',
      'Không chỉ tiết kiệm hóa đơn tiền điện về lâu dài, việc chuyển sang năng lượng tái tạo còn giúp giảm lượng khí thải carbon và góp phần bảo vệ bầu không khí đô thị.',
      'Các chuyên gia khuyến nghị người dân nên chọn đơn vị thi công uy tín, kiểm tra kỹ khả năng chịu lực của mái và bảo dưỡng tấm pin định kỳ để hệ thống vận hành bền bỉ.'
    ]
  },
  {
    ma: 'thu-vien-phuong',
    tieuDe: 'Thư viện phường kéo dài giờ mở cửa phục vụ bạn đọc yêu sách',
    maChuDe: 'sach',
    chuDe: 'Sách',
    ngayDang: '20/12/2026',
    anh: 'images/thu-vien.jpg',
    chuThichAnh: 'Không gian đọc sách yên tĩnh tại thư viện phường thu hút cả học sinh lẫn người đi làm vào buổi tối.',
    tacGia: 'Lê Thu Hà',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Từ tháng này, nhiều thư viện cộng đồng tại các phường đã mở cửa đến 20 giờ 30 các ngày trong tuần để người đi làm và học sinh có thêm thời gian đọc sách.',
    noiDung: [
      'Bên cạnh việc bổ sung hơn 500 đầu sách mới thuộc mảng văn học, lịch sử và kỹ năng sống, thư viện còn bố trí thêm góc đọc dành riêng cho thiếu nhi và khu vực tra cứu sách điện tử.',
      'Nhiều cư dân cho biết việc mở cửa buổi tối giúp cả gia đình có thể cùng nhau đi mượn sách sau giờ ăn tối, tạo nên nét sinh hoạt văn hóa bổ ích cho khu phố.',
      'Cuối tuần, thư viện còn tổ chức câu lạc bộ trao đổi sách cũ miễn phí để những cuốn sách hay tiếp tục đến tay nhiều bạn đọc mới.'
    ]
  },
  {
    ma: 'tuyen-xe-buyt-dien',
    tieuDe: 'Thành phố mở thêm tuyến xe buýt điện',
    maChuDe: 'thoi-su',
    chuDe: 'Thời sự',
    ngayDang: '20/12/2026',
    anh: 'images/nha-kinh.jpg',
    chuThichAnh: 'Giao thông xanh đang được ưu tiên mở rộng nhằm giảm khói bụi và tiếng ồn tại các tuyến phố đông đúc.',
    tacGia: 'Trần Minh Quân',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Hai tuyến xe buýt điện mới chính thức đi vào hoạt động, kết nối trực tiếp các khu đô thị ngoại thành với trung tâm và các trường đại học lớn.',
    noiDung: [
      'Xe buýt điện vận hành êm ái, không phát thải khói bụi, được trang bị điều hòa, wifi miễn phí và vị trí ưu tiên thuận tiện cho người cao tuổi cũng như người khuyết tật.',
      'Trong tháng đầu tiên khai trương, hành khách sử dụng vé điện tử qua ứng dụng giao thông công cộng sẽ được giảm giá vé để khuyến khích thói quen đi lại thân thiện với môi trường.',
      'Sở Giao thông cho biết sẽ tiếp tục theo dõi lưu lượng hành khách để điều chỉnh tần suất chuyến vào các khung giờ cao điểm.'
    ]
  },
  {
    ma: 'cho-hoa-xuan',
    tieuDe: 'Chợ hoa xuân nhận đăng ký gian hàng',
    maChuDe: 'kinh-te',
    chuDe: 'Kinh tế',
    ngayDang: '20/12/2026',
    anh: 'images/cua-hang.jpg',
    chuThichAnh: 'Các nhà vườn chuẩn bị đăng ký vị trí bày bán hoa và cây cảnh phục vụ thị trường Tết.',
    tacGia: 'Vũ Lan Anh',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Ban tổ chức các điểm chợ hoa xuân truyền thống đã bắt đầu tiếp nhận hồ sơ đăng ký gian hàng của các nhà vườn và hợp tác xã cây cảnh.',
    noiDung: [
      'Năm nay, khu vực trưng bày được chia khoa học theo từng nhóm sản phẩm như đào, quất, mai, hoa lan và đồ trang trí thủ công, giúp người dân dễ dàng tham quan và mua sắm.',
      'Các hộ kinh doanh được hỗ trợ nguồn điện, nước tưới và bãi gửi xe gần khu vực chợ để thuận tiện vận chuyển cây cảnh cho khách hàng.',
      'Mức phí thuê gian hàng được giữ ổn định như năm trước nhằm đồng hành cùng các nhà vườn tiêu thụ sản phẩm thuận lợi dịp cuối năm.'
    ]
  },
  {
    ma: 'tram-do-khong-khi',
    tieuDe: 'Sinh viên chế tạo trạm đo không khí',
    maChuDe: 'moi-truong',
    chuDe: 'Môi trường',
    ngayDang: '20/12/2026',
    anh: 'images/dien-mat-troi.jpg',
    chuThichAnh: 'Thiết bị đo chất lượng không khí nhỏ gọn dùng pin mặt trời do nhóm sinh viên thiết kế.',
    tacGia: 'Hoàng Minh Đức',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Nhóm sinh viên ngành điện tử và môi trường đã tự thiết kế trạm đo chỉ số bụi mịn và nhiệt độ không khí với chi phí thấp, chạy bằng năng lượng mặt trời.',
    noiDung: [
      'Trạm đo có kích thước nhỏ gọn, tự động gửi dữ liệu chất lượng không khí về bản đồ trực tuyến mỗi 10 phút một lần để người dân khu vực xung quanh theo dõi dễ dàng.',
      'Điểm nổi bật của thiết bị là sử dụng linh kiện phổ thông, dễ bảo trì và có lớp vỏ chống mưa nắng phù hợp với khí hậu nhiệt đới.',
      'Nhóm đang phối hợp với một số trường học để lắp đặt thử nghiệm trong khuôn viên, giúp học sinh tìm hiểu trực quan hơn về bảo vệ môi trường.'
    ]
  },
  {
    ma: 'lang-nghe-gom',
    tieuDe: 'Làng nghề gốm tất bật đơn hàng Tết',
    maChuDe: 'van-hoa',
    chuDe: 'Văn hóa',
    ngayDang: '20/12/2026',
    anh: 'images/le-hoi.jpg',
    chuThichAnh: 'Các xưởng gốm truyền thống đỏ lửa ngày đêm để kịp giao những bộ ấm chén và bình hoa dịp Tết.',
    tacGia: 'Phạm Hoàng Nam',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Những ngày cận Tết, các lò gốm truyền thống luôn rộn ràng tiếng bàn xoay và sắc màu men mới để kịp hoàn thành hàng nghìn đơn đặt hàng trên cả nước.',
    noiDung: [
      'Bên cạnh các mẫu bình hoa, bộ ấm chén truyền thống, nhiều nghệ nhân trẻ đã sáng tạo thêm các sản phẩm trang trí nhỏ gọn mang họa tiết hoa xuân và linh vật năm mới.',
      'Khách du lịch đến tham quan làng nghề dịp cuối tuần cũng tăng mạnh, nhiều gia đình tranh thủ đưa con nhỏ tới trải nghiệm tự tay vuốt đất và vẽ họa tiết lên gốm.',
      'Nhờ kết hợp giữa giữ gìn kỹ thuật thủ công cổ truyền và quảng bá online, làng nghề đang có một mùa kinh doanh khởi sắc.'
    ]
  },
  {
    ma: 'bao-tang-buoi-toi',
    tieuDe: 'Bảo tàng mở tour tham quan buổi tối',
    maChuDe: 'van-hoa',
    chuDe: 'Văn hóa',
    ngayDang: '20/12/2026',
    anh: 'images/le-hoi.jpg',
    chuThichAnh: 'Tour tham quan bảo tàng về đêm mang lại góc nhìn mới mẻ với ánh sáng nghệ thuật và thuyết minh sinh động.',
    tacGia: 'Phạm Hoàng Nam',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Nhằm tạo thêm sản phẩm văn hóa hấp dẫn cho du khách và người trẻ, nhiều bảo tàng lớn đã triển khai tour trải nghiệm buổi tối vào cuối tuần.',
    noiDung: [
      'Khác với khung giờ tham quan ban ngày, tour buổi tối kết hợp trình chiếu ánh sáng, âm thanh kể chuyện và các hoạt động tương tác giúp hiện vật lịch sử trở nên sống động hơn.',
      'Mỗi lượt tham quan được giới hạn số lượng khách vừa phải để đảm bảo không gian trải nghiệm chất lượng và yên tĩnh.',
      'Ngay trong tuần đầu mở bán vé, các suất tham quan buổi tối đều kín chỗ, cho thấy sức hút lớn của du lịch văn hóa khi được làm mới sáng tạo.'
    ]
  },
  {
    ma: 'quyen-gop-100-trieu',
    tieuDe: 'Hơn 100 triệu được quyên góp cho học sinh vùng cao',
    maChuDe: 'thoi-su',
    chuDe: 'Thời sự',
    ngayDang: '20/12/2026',
    anh: 'images/thu-vien.jpg',
    chuThichAnh: 'Chương trình thiện nguyện nhận được sự chung tay của đông đảo bạn đọc và các nhóm tình nguyện.',
    tacGia: 'Trần Minh Quân',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Chỉ sau một tuần phát động, chương trình thiện nguyện mùa đông đã tiếp nhận hơn 100 triệu đồng cùng hàng trăm áo ấm và sách vở gửi tới các điểm trường vùng cao.',
    noiDung: [
      'Toàn bộ danh sách đóng góp và kế hoạch mua sắm nhu yếu phẩm được ban tổ chức cập nhật công khai hằng ngày để mạnh thường quân theo dõi minh bạch.',
      'Dự kiến vào cuối tuần tới, đoàn tình nguyện sẽ trực tiếp lên trao quà, lắp đặt thêm giá sách cho thư viện nhỏ và tổ chức bữa cơm ấm áp cho các em học sinh nội trú.',
      'Đại diện nhà trường bày tỏ xúc động trước tình cảm sẻ chia của cộng đồng, giúp các em nhỏ có thêm động lực đến lớp trong những ngày giá rét.'
    ]
  },
  {
    ma: 'truong-thon-vung-nui',
    tieuDe: 'Quyết định gây tranh cãi của trưởng thôn vùng núi',
    maChuDe: 'thoi-su',
    chuDe: 'Thời sự',
    ngayDang: '20/12/2026',
    anh: 'images/nha-kinh.jpg',
    chuThichAnh: 'Cuộc họp thôn bàn bạc phương án bảo vệ rừng đầu nguồn và phát triển sinh kế bền vững cho bà con.',
    tacGia: 'Trần Minh Quân',
    nguoiDoc: 'Nguyễn Thị B',
    moDau: 'Đề xuất tạm dừng khai thác một phần diện tích đất ven suối để trồng cây giữ nước của vị trưởng thôn trẻ ban đầu gặp nhiều ý kiến trái chiều từ bà con.',
    noiDung: [
      'Một số hộ dân lo lắng việc thu hẹp diện tích canh tác ngắn ngày sẽ ảnh hưởng trực tiếp đến thu nhập trong mùa vụ sắp tới.',
      'Tuy nhiên, sau hai buổi họp thôn lắng nghe và cùng cán bộ nông nghiệp trình bày phương án trồng xen cây dược liệu dưới tán rừng kết hợp hỗ trợ giống ban đầu, đa số người dân đã dần đồng thuận.',
      'Câu chuyện cho thấy những quyết định hướng tới lợi ích lâu dài cần có sự đối thoại minh bạch và giải pháp sinh kế đi kèm để tạo sự đồng lòng trong cộng đồng.'
    ]
  }
];
