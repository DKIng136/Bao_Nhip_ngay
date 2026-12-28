/* JavaScript cơ bản cho Trình phát Podcast (lặp file giọng đọc đủ 5 phút) */

document.addEventListener('DOMContentLoaded', function () {
  const amThanh = document.getElementById('am-thanh-podcast');
  const nutPhat = document.getElementById('nut-phat');
  if (!amThanh || !nutPhat) return;

  const thanhTua = document.getElementById('thanh-tua-podcast');
  const thoiGianHienTai = document.getElementById('thoi-gian-hien-tai');
  const thanhAmLuong = document.getElementById('thanh-am-luong');
  const nutTocDo = document.getElementById('nut-toc-do');
  const nutTocDoDt = document.getElementById('nut-toc-do-dt');
  const nutTuChuyen = document.getElementById('nut-tu-chuyen');
  const nutTuChuyenDt = document.getElementById('nut-tu-chuyen-dt');

  const TONG_GIAY = 300; // 5 phút = 300 giây
  const danhSachTocDo = [1, 1.25, 1.5, 2, 0.75];
  let chiSoTocDo = 0;
  let daPhat = 0;
  let boDem = null;
  let tuChuyen = localStorage.getItem('tuChuyenPodcast') !== '0';

  const dinhDangGio = (giay) =>
    Math.floor(giay / 60) + ':' + String(Math.floor(giay % 60)).padStart(2, '0');

  const capNhatGiaoDien = () => {
    thoiGianHienTai.textContent = dinhDangGio(daPhat);
    thanhTua.value = (daPhat / TONG_GIAY) * 100;
  };

  amThanh.onplay = () => {
    if (daPhat >= TONG_GIAY) daPhat = 0;
    nutPhat.innerHTML = '&#10074;&#10074;';
    clearInterval(boDem);
    boDem = setInterval(() => {
      daPhat += 0.25 * danhSachTocDo[chiSoTocDo];
      if (daPhat >= TONG_GIAY) {
        daPhat = TONG_GIAY;
        amThanh.pause();
        if (tuChuyen) {
          sessionStorage.setItem('tuPhatTiep', '1');
          const nutSau = document.getElementById('nut-tap-sau');
          if (nutSau) nutSau.click();
        }
      }
      capNhatGiaoDien();
    }, 250);
  };

  amThanh.onpause = () => {
    nutPhat.innerHTML = '&#9654;';
    clearInterval(boDem);
  };

  nutPhat.onclick = () => (amThanh.paused ? amThanh.play() : amThanh.pause());

  document.getElementById('nut-lui-15s').onclick = () => {
    daPhat = Math.max(0, daPhat - 15);
    capNhatGiaoDien();
  };

  document.getElementById('nut-tua-15s').onclick = () => {
    daPhat = Math.min(TONG_GIAY, daPhat + 15);
    capNhatGiaoDien();
  };

  thanhTua.oninput = (e) => {
    daPhat = (e.target.value / 100) * TONG_GIAY;
    capNhatGiaoDien();
  };

  if (thanhAmLuong) {
    amThanh.volume = parseFloat(thanhAmLuong.value);
    thanhAmLuong.oninput = (e) => (amThanh.volume = e.target.value);
  }

  const doiTocDo = () => {
    chiSoTocDo = (chiSoTocDo + 1) % danhSachTocDo.length;
    amThanh.playbackRate = danhSachTocDo[chiSoTocDo];
    const nhan = danhSachTocDo[chiSoTocDo] + 'x';
    if (nutTocDo) nutTocDo.textContent = nhan;
    if (nutTocDoDt) nutTocDoDt.textContent = nhan;
  };

  if (nutTocDo) nutTocDo.onclick = doiTocDo;
  if (nutTocDoDt) nutTocDoDt.onclick = doiTocDo;

  // Chức năng nút Tự chuyển (đồng bộ máy tính & điện thoại)
  const capNhatTuChuyen = () => {
    [nutTuChuyen, nutTuChuyenDt].forEach((nut) => {
      if (!nut) return;
      nut.classList.toggle('dang-bat', tuChuyen);
      nut.setAttribute('aria-pressed', String(tuChuyen));
    });
  };

  const batTatTuChuyen = () => {
    tuChuyen = !tuChuyen;
    localStorage.setItem('tuChuyenPodcast', tuChuyen ? '1' : '0');
    capNhatTuChuyen();
  };

  if (nutTuChuyen) nutTuChuyen.onclick = batTatTuChuyen;
  if (nutTuChuyenDt) nutTuChuyenDt.onclick = batTatTuChuyen;
  capNhatTuChuyen();

  // Nếu vừa tự chuyển từ bài trước sang thì tự phát tiếp
  if (sessionStorage.getItem('tuPhatTiep') === '1') {
    sessionStorage.removeItem('tuPhatTiep');
    amThanh.play().catch(() => {});
  }
});
