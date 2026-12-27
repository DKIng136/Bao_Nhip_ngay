/* ==========================================================================
   NHỊP NGÀY — Trình phát Podcast dùng thẻ <audio> HTML5 (Lặp đủ 5 phút)
   Phát lặp lại file audio/giong-doc-podcast.wav liên tục cho đến hết 5:00.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const audio = document.getElementById('podcast-audio');
  const player = document.getElementById('podcast-player');
  if (!audio || !player) return;

  const $ = (id) => document.getElementById(id);
  const playlist = (window.NHIP_NGAY_DATA && window.NHIP_NGAY_DATA.podcasts) || [];
  if (!playlist.length) return;

  const TOTAL_SECONDS = 300; // Tổng thời lượng 5 phút = 300 giây
  const speeds = [1, 1.25, 1.5, 2, 0.75];
  let index = window.NHIP_NGAY_CURRENT_PODCAST_INDEX || 0;
  let speedIdx = 0;
  let autoNext = true;
  let elapsed = 0;
  let timer = null;

  audio.loop = true; // Tự động phát lặp file giọng đọc ngắn

  const formatTime = (s) => {
    const sec = Math.max(0, Math.floor(s));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  };

  const paintTime = () => {
    $('p-current-time').textContent = formatTime(elapsed);
    $('p-duration').textContent = formatTime(TOTAL_SECONDS);
    $('p-seek').value = (elapsed / TOTAL_SECONDS) * 100;
  };

  const stopTimer = () => {
    clearInterval(timer);
    timer = null;
  };

  const startTimer = () => {
    stopTimer();
    timer = setInterval(() => {
      elapsed += 0.25 * speeds[speedIdx];
      if (elapsed >= TOTAL_SECONDS) {
        elapsed = TOTAL_SECONDS;
        paintTime();
        audio.pause();
        if (autoNext) loadEpisode(index + 1, true);
        return;
      }
      paintTime();
    }, 250);
  };

  const toggleBar = (show) => {
    player.classList.toggle('is-hidden', !show);
    document.body.classList.toggle('has-sticky-player', show);
    if ($('podcast-reopen-btn')) $('podcast-reopen-btn').classList.toggle('is-hidden', show);
  };

  const loadEpisode = (i, autoPlay) => {
    stopTimer();
    audio.pause();
    index = (i + playlist.length) % playlist.length;
    const ep = playlist[index];
    const nextEp = playlist[(index + 1) % playlist.length];

    audio.src = ep.src;
    audio.playbackRate = speeds[speedIdx];
    elapsed = 0;

    $('podcast-kicker').textContent = ep.kicker;
    $('podcast-title').textContent = ep.title;
    $('podcast-next').textContent = 'Tiếp theo: ' + nextEp.title;
    paintTime();

    if (autoPlay) {
      toggleBar(true);
      audio.play().catch(() => {});
    }
  };

  // Đồng bộ nút Phát/Tạm dừng & đồng hồ 5 phút với thẻ <audio>
  audio.onplay = () => {
    if (elapsed >= TOTAL_SECONDS) elapsed = 0;
    $('btn-play').innerHTML = '&#10074;&#10074;';
    startTimer();
  };
  audio.onpause = () => {
    $('btn-play').innerHTML = '&#9654;';
    stopTimer();
  };

  // Các nút điều khiển
  $('btn-play').onclick = () => (audio.paused ? audio.play() : audio.pause());
  $('btn-back10').onclick = () => { elapsed = Math.max(0, elapsed - 10); paintTime(); };
  $('btn-fwd30').onclick = () => { elapsed = Math.min(TOTAL_SECONDS, elapsed + 30); paintTime(); };
  $('btn-prev').onclick = () => loadEpisode(index - 1, true);
  $('btn-next').onclick = () => loadEpisode(index + 1, true);

  $('p-seek').oninput = (e) => {
    elapsed = (e.target.value / 100) * TOTAL_SECONDS;
    paintTime();
  };

  $('btn-speed').onclick = () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    audio.playbackRate = speeds[speedIdx];
    $('btn-speed').textContent = speeds[speedIdx] + 'x';
  };

  $('p-volume').oninput = (e) => {
    audio.volume = e.target.value;
    audio.muted = audio.volume === 0;
    $('btn-mute').textContent = audio.muted ? 'Tắt tiếng' : 'Âm lượng';
  };

  $('btn-mute').onclick = () => {
    audio.muted = !audio.muted;
    $('btn-mute').textContent = audio.muted ? 'Tắt tiếng' : 'Âm lượng';
  };

  $('btn-autonext').onclick = () => {
    autoNext = !autoNext;
    $('btn-autonext').classList.toggle('is-active', autoNext);
    $('btn-autonext').setAttribute('aria-pressed', String(autoNext));
  };

  $('btn-share').onclick = () => {
    navigator.clipboard && navigator.clipboard.writeText(window.location.href);
    if (window.showNhipNgayToast) window.showNhipNgayToast('Đã sao chép liên kết Podcast!');
  };

  $('btn-toggle-player').onclick = () => { audio.pause(); toggleBar(false); };
  if ($('podcast-reopen-btn')) $('podcast-reopen-btn').onclick = () => toggleBar(true);
  if ($('btn-play-bulletin')) $('btn-play-bulletin').onclick = () => loadEpisode(2, true);
  if ($('btn-listen-article')) $('btn-listen-article').onclick = () => {
    toggleBar(true);
    audio.paused ? audio.play() : audio.pause();
  };

  audio.volume = parseFloat($('p-volume').value);
  loadEpisode(index, false);
});
