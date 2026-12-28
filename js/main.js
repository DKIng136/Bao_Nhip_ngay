/* JavaScript cơ bản:
   1. Đóng/mở menu di động
   2. Lọc bài theo từ khóa ở trang Tìm kiếm (tim-kiem.html)
   3. Lọc bài theo đúng chủ đề ở trang Chuyên mục (chuyen-muc.html?chu-de=...)
   4. Hiển thị đúng bài báo được bấm ở trang Bài viết (bai-viet.html?ma=...)
*/

// Tạo HTML cho 1 thẻ bài viết dùng chung
function taoTheBaiViet(bai) {
  return (
    '<article class="the-bai-viet">' +
      '<a href="bai-viet.html?ma=' + bai.ma + '">' +
        '<div class="khung-anh">' +
          '<img src="' + bai.anh + '" alt="' + bai.tieuDe + '">' +
        '</div>' +
        '<span class="chuyen-muc-the">' + bai.chuDe.toUpperCase() + '</span>' +
        '<h3>' + bai.tieuDe + '</h3>' +
        '<time class="ngay-dang-the">' + bai.ngayDang + '</time>' +
      '</a>' +
    '</article>'
  );
}

document.addEventListener('DOMContentLoaded', function () {
  // 1. Đóng / mở menu trên màn hình điện thoại
  const nutMo = document.getElementById('nut-mo-menu');
  const nutDong = document.getElementById('nut-dong-menu');
  const menuDt = document.getElementById('menu-dien-thoai');

  if (nutMo && menuDt) {
    nutMo.onclick = () => menuDt.classList.add('dang-mo');
  }
  if (nutDong && menuDt) {
    nutDong.onclick = () => menuDt.classList.remove('dang-mo');
  }
  if (menuDt) {
    menuDt.onclick = (e) => {
      if (e.target === menuDt) menuDt.classList.remove('dang-mo');
    };
  }

  // Nút quay lại đầu trang: cuộn xuống > 250px thì hiện, bấm vào sẽ cuộn mượt lên đầu
  const nutLenDau = document.getElementById('nut-len-dau-trang');
  if (nutLenDau) {
    window.addEventListener('scroll', () => {
      nutLenDau.classList.toggle('hien-len', window.scrollY > 250);
    });
    nutLenDau.onclick = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  const thamSo = new URLSearchParams(window.location.search);

  // 2. Trang Tìm kiếm: lọc bài theo từ khóa ?q= (đơn giản, dùng chung dữ liệu bài viết)
  const luoiKetQua = document.getElementById('luoi-ket-qua-tim-kiem');
  if (luoiKetQua && typeof DANH_SACH_BAI_VIET !== 'undefined') {
    const tuKhoa = (thamSo.get('q') || '').trim();
    document.querySelectorAll('input[name="q"]').forEach((o) => (o.value = tuKhoa));

    const ketQua = DANH_SACH_BAI_VIET.filter((bai) =>
      (bai.tieuDe + ' ' + bai.chuDe).toLowerCase().includes(tuKhoa.toLowerCase())
    );

    luoiKetQua.innerHTML = ketQua.length
      ? ketQua.map(taoTheBaiViet).join('')
      : '<p>Không tìm thấy bài viết nào.</p>';

    document.getElementById('so-ket-qua-tim-kiem').textContent =
      'Tìm thấy ' + ketQua.length + ' bài viết' + (tuKhoa ? ' cho từ khóa "' + tuKhoa + '"' : '');
  }

  // 3. Trang Chuyên mục: lọc bài theo đúng ?chu-de=...
  const luoiChuyenMuc = document.getElementById('luoi-bai-chuyen-muc');
  if (luoiChuyenMuc && typeof DANH_SACH_BAI_VIET !== 'undefined') {
    const maChuDe = thamSo.get('chu-de') || 'cong-nghe';
    const tenChuDe = (typeof DANH_SACH_CHU_DE !== 'undefined' && DANH_SACH_CHU_DE[maChuDe]) || 'Công nghệ';

    document.title = 'Chuyên mục ' + tenChuDe + ' — Nhịp Ngày';
    const duongDanChuDe = document.getElementById('duong-dan-chu-de');
    const tieuDeChuDe = document.getElementById('tieu-de-chu-de');
    if (duongDanChuDe) duongDanChuDe.textContent = tenChuDe;
    if (tieuDeChuDe) tieuDeChuDe.textContent = tenChuDe;

    const cacBaiLoc = DANH_SACH_BAI_VIET.filter((bai) => bai.maChuDe === maChuDe);
    luoiChuyenMuc.innerHTML = cacBaiLoc.length
      ? cacBaiLoc.map(taoTheBaiViet).join('')
      : '<p>Hiện chưa có bài viết trong chuyên mục này.</p>';
  }

  // 4. Trang Bài viết: hiển thị đúng bài báo theo ?ma=...
  const tieuDeBaiEl = document.getElementById('tieu-de-bai');
  if (tieuDeBaiEl && typeof DANH_SACH_BAI_VIET !== 'undefined') {
    const maBai = thamSo.get('ma') || DANH_SACH_BAI_VIET[0].ma;
    const viTri = DANH_SACH_BAI_VIET.findIndex((b) => b.ma === maBai);
    const chiSo = viTri >= 0 ? viTri : 0;
    const bai = DANH_SACH_BAI_VIET[chiSo];
    const baiTruoc = DANH_SACH_BAI_VIET[(chiSo - 1 + DANH_SACH_BAI_VIET.length) % DANH_SACH_BAI_VIET.length];
    const baiSau = DANH_SACH_BAI_VIET[(chiSo + 1) % DANH_SACH_BAI_VIET.length];

    document.title = bai.tieuDe + ' — Nhịp Ngày';

    const duongDanChuyenMuc = document.getElementById('duong-dan-chuyen-muc');
    const duongDanTieuDe = document.getElementById('duong-dan-tieu-de');
    const chuyenMucBai = document.getElementById('chuyen-muc-bai');
    const ngayDangBai = document.getElementById('ngay-dang-bai');
    const tacGiaBai = document.getElementById('tac-gia-bai');
    const nguoiDocBai = document.getElementById('nguoi-doc-bai');
    const hinhAnhBai = document.getElementById('hinh-anh-bai');
    const chuThichAnhBai = document.getElementById('chu-thich-anh-bai');
    const noiDungBai = document.getElementById('noi-dung-bai');

    if (duongDanChuyenMuc) {
      duongDanChuyenMuc.textContent = bai.chuDe;
      duongDanChuyenMuc.href = 'chuyen-muc.html?chu-de=' + bai.maChuDe;
    }
    if (duongDanTieuDe) duongDanTieuDe.textContent = bai.tieuDe;
    tieuDeBaiEl.textContent = bai.tieuDe;

    if (chuyenMucBai) {
      chuyenMucBai.textContent = bai.chuDe;
      chuyenMucBai.href = 'chuyen-muc.html?chu-de=' + bai.maChuDe;
    }
    if (ngayDangBai) ngayDangBai.textContent = 'ngày ' + bai.ngayDang;
    if (tacGiaBai) tacGiaBai.textContent = bai.tacGia;
    if (nguoiDocBai) nguoiDocBai.textContent = bai.nguoiDoc;

    if (hinhAnhBai) {
      hinhAnhBai.src = bai.anh;
      hinhAnhBai.alt = bai.tieuDe;
    }
    if (chuThichAnhBai) chuThichAnhBai.textContent = bai.chuThichAnh;

    if (noiDungBai) {
      noiDungBai.innerHTML =
        '<p class="doan-mo-dau">' + bai.moDau + '</p>' +
        bai.noiDung.map((doan) => '<p>' + doan + '</p>').join('');
    }

    // Cập nhật 3 bài ở mục Đọc tiếp (bỏ bài hiện tại)
    const luoiDocTiep = document.getElementById('luoi-doc-tiep');
    if (luoiDocTiep) {
      const baiKhac = DANH_SACH_BAI_VIET.filter((b) => b.ma !== bai.ma).slice(0, 3);
      luoiDocTiep.innerHTML = baiKhac.map(taoTheBaiViet).join('');
    }

    // Cập nhật thanh trình phát Podcast khớp đúng bài đang đọc
    const anhBiaPodcast = document.getElementById('anh-bia-podcast');
    const nhanPodcast = document.getElementById('nhan-podcast');
    const tieuDePodcast = document.getElementById('tieu-de-podcast');
    const tapTiepTheo = document.getElementById('tap-tiep-theo');
    const nutTapTruoc = document.getElementById('nut-tap-truoc');
    const nutTapSau = document.getElementById('nut-tap-sau');

    if (anhBiaPodcast) anhBiaPodcast.src = bai.anh;
    if (nhanPodcast) nhanPodcast.textContent = 'Podcast, ' + bai.chuDe;
    if (tieuDePodcast) tieuDePodcast.textContent = bai.tieuDe;
    if (tapTiepTheo) tapTiepTheo.textContent = 'Tiếp theo: ' + baiSau.tieuDe;
    if (nutTapTruoc) nutTapTruoc.onclick = () => (window.location.href = 'bai-viet.html?ma=' + baiTruoc.ma);
    if (nutTapSau) nutTapSau.onclick = () => (window.location.href = 'bai-viet.html?ma=' + baiSau.ma);
  }
});
