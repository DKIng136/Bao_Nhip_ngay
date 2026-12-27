/* ==========================================================================
   NHỊP NGÀY — Trình phát Podcast ĐỌC BÀI TIẾNG VIỆT (Web Speech API)
   Hỗ trợ: Đọc bài báo & Bản tin 24h bằng giọng tiếng Việt (vi-VN),
           highlight từng đoạn đang đọc, Phát/Tạm dừng, -10s, +30s,
           Thanh tiến trình, Chuyển bài, Tốc độ (0.75x - 2x), Âm lượng,
           Tự chuyển bài tiếp theo, Chia sẻ, Thu gọn.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var playerBar = document.getElementById('podcast-player');
    if (!playerBar) return;

    var data = window.NHIP_NGAY_DATA || { articles: [], podcasts: [], bulletin24h: null };
    var articles = data.articles || [];
    var pageType = document.body.getAttribute('data-page');
    var hasSpeech = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

    var audioFallback = document.getElementById('podcast-audio');
    var kickerEl = document.getElementById('podcast-kicker');
    var titleEl = document.getElementById('podcast-title');
    var nextEl = document.getElementById('podcast-next');
    var btnPlay = document.getElementById('btn-play');
    var btnPrev = document.getElementById('btn-prev');
    var btnNext = document.getElementById('btn-next');
    var btnBack10 = document.getElementById('btn-back10');
    var btnFwd30 = document.getElementById('btn-fwd30');
    var seekSlider = document.getElementById('p-seek');
    var currentTimeEl = document.getElementById('p-current-time');
    var durationEl = document.getElementById('p-duration');
    var btnSpeed = document.getElementById('btn-speed');
    var btnMute = document.getElementById('btn-mute');
    var volumeSlider = document.getElementById('p-volume');
    var btnAutoNext = document.getElementById('btn-autonext');
    var btnShare = document.getElementById('btn-share');
    var btnToggle = document.getElementById('btn-toggle-player');
    var btnReopen = document.getElementById('podcast-reopen-btn');
    var btnPlayBulletin = document.getElementById('btn-play-bulletin');
    var btnListenArticle = document.getElementById('btn-listen-article');

    /* Xác định danh sách mục có thể đọc */
    var currentArtId = new URLSearchParams(window.location.search).get('id') || 'lop-hoc-cong-nghe';
    var currentArtIdx = articles.findIndex(function (a) { return a.id === currentArtId; });
    if (currentArtIdx < 0) currentArtIdx = 0;

    var speeds = [1, 1.25, 1.5, 2, 0.75];
    var speedIdx = 0;
    var autoNext = true;
    var isMuted = false;
    var volume = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;

    /* Trạng thái đọc giọng nói */
    var CPS = 14; // Tốc độ ước tính ~14 ký tự/giây ở tốc độ 1x
    var segments = []; // { text, start, end, pIndex }
    var fullText = '';
    var charPos = 0;
    var isPlaying = false;
    var runId = 0;
    var progressTimer = null;
    var isBulletinMode = (pageType === 'home');

    function formatTime(sec) {
      if (!isFinite(sec) || sec < 0) return '0:00';
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ':' + (s < 10 ? '0' : '') + s;
    }

    function charsToSeconds(chars) {
      return Math.round(chars / (CPS * speeds[speedIdx]));
    }

    function openPlayer() {
      playerBar.classList.remove('is-hidden');
      document.body.classList.add('has-sticky-player');
      if (btnReopen) btnReopen.classList.add('is-hidden');
    }

    function closePlayer() {
      playerBar.classList.add('is-hidden');
      document.body.classList.remove('has-sticky-player');
      if (btnReopen) btnReopen.classList.remove('is-hidden');
    }

    function clearParagraphHighlight() {
      document.querySelectorAll('#article-body p.is-reading').forEach(function (p) {
        p.classList.remove('is-reading');
      });
    }

    function highlightActiveParagraph(pos) {
      if (pageType !== 'article' || isBulletinMode) return;
      var bodyPs = document.querySelectorAll('#article-body p');
      if (!bodyPs.length) return;

      var activeP = -1;
      for (var i = 0; i < segments.length; i++) {
        if (pos >= segments[i].start && pos <= segments[i].end) {
          activeP = segments[i].pIndex;
          break;
        }
      }

      bodyPs.forEach(function (p, idx) {
        if (idx === activeP && isPlaying) {
          p.classList.add('is-reading');
        } else {
          p.classList.remove('is-reading');
        }
      });
    }

    function buildTextSegments(titleStr, paragraphList) {
      segments = [];
      var cursor = 0;
      var parts = [];

      if (titleStr) {
        var cleanTitle = titleStr.trim();
        parts.push(cleanTitle);
        segments.push({ text: cleanTitle, start: 0, end: cleanTitle.length, pIndex: -1 });
        cursor = cleanTitle.length + 2; // ". "
      }

      paragraphList.forEach(function (para, idx) {
        var clean = para.trim();
        if (!clean) return;
        parts.push(clean);
        segments.push({
          text: clean,
          start: cursor,
          end: cursor + clean.length,
          pIndex: idx
        });
        cursor += clean.length + 2;
      });

      fullText = parts.join('. ');
      if (seekSlider) {
        seekSlider.min = 0;
        seekSlider.max = Math.max(1, fullText.length);
      }
    }

    function paintProgress() {
      if (seekSlider) seekSlider.value = Math.min(fullText.length, Math.max(0, charPos));
      if (currentTimeEl) currentTimeEl.textContent = formatTime(charsToSeconds(charPos));
      if (durationEl) durationEl.textContent = formatTime(charsToSeconds(fullText.length));
      highlightActiveParagraph(charPos);
    }

    function updatePlayButton() {
      if (!btnPlay) return;
      if (isPlaying) {
        btnPlay.innerHTML = '&#10074;&#10074;';
        btnPlay.setAttribute('aria-label', 'Tạm dừng đọc bài');
      } else {
        btnPlay.innerHTML = '&#9654;';
        btnPlay.setAttribute('aria-label', 'Phát giọng đọc tiếng Việt');
      }
    }

    function pickVietnameseVoice() {
      if (!hasSpeech) return null;
      var voices = window.speechSynthesis.getVoices() || [];
      /* Ưu tiên giọng vi-VN chuẩn (Microsoft HoaiMy/NamMinh trên Edge hoặc Google Tiếng Việt) */
      var preferred = voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf('vi') === 0 &&
               /hoaimy|namminh|google|natural|online/i.test(v.name || '');
      });
      if (preferred) return preferred;
      return voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf('vi') === 0;
      }) || null;
    }

    function stopSpeaking() {
      runId++;
      isPlaying = false;
      window.clearInterval(progressTimer);
      progressTimer = null;
      if (hasSpeech) {
        window.speechSynthesis.cancel();
      }
      if (audioFallback && !audioFallback.paused) {
        audioFallback.pause();
      }
      clearParagraphHighlight();
      updatePlayButton();
    }

    function startSpeaking() {
      if (!fullText) return;
      if (!hasSpeech) {
        /* Fallback nếu trình duyệt quá cũ không hỗ trợ SpeechSynthesis */
        if (audioFallback) {
          audioFallback.src = 'audio/tap-1-lop-hoc-cong-nghe.wav';
          audioFallback.play();
          isPlaying = true;
          updatePlayButton();
        }
        return;
      }

      stopSpeaking();
      if (charPos >= fullText.length - 2) charPos = 0;

      var myRun = runId;
      var startFrom = Math.floor(charPos);
      var sliceText = fullText.slice(startFrom);
      var utter = new window.SpeechSynthesisUtterance(sliceText);
      utter.lang = 'vi-VN';
      utter.rate = speeds[speedIdx];
      utter.volume = isMuted ? 0 : volume;

      var viVoice = pickVietnameseVoice();
      if (viVoice) {
        utter.voice = viVoice;
      } else if (nextEl) {
        nextEl.textContent = 'Mẹo: Dùng Microsoft Edge hoặc cài giọng Tiếng Việt trên Windows để nghe hay nhất.';
      }

      isPlaying = true;
      openPlayer();
      updatePlayButton();
      paintProgress();

      /* Cập nhật thanh tiến trình mượt theo tốc độ đọc */
      progressTimer = window.setInterval(function () {
        if (myRun !== runId || !isPlaying) return;
        charPos = Math.min(fullText.length - 1, charPos + (CPS * speeds[speedIdx]) / 4);
        paintProgress();
      }, 250);

      utter.onboundary = function (ev) {
        if (myRun !== runId) return;
        if (typeof ev.charIndex === 'number') {
          charPos = Math.min(fullText.length, startFrom + ev.charIndex);
          paintProgress();
        }
      };

      utter.onend = function () {
        if (myRun !== runId) return;
        stopSpeaking();
        charPos = fullText.length;
        paintProgress();

        if (autoNext) {
          if (pageType === 'article' && articles.length > 1) {
            var nextArt = articles[(currentArtIdx + 1) % articles.length];
            window.location.href = 'bai-viet.html?id=' + encodeURIComponent(nextArt.id) + '&play=1';
          } else if (isBulletinMode && articles.length > 0) {
            /* Hết Bản tin 24h ở Trang chủ -> tự đọc bài nổi bật đầu tiên */
            loadArticleSpeech(0, true);
          }
        }
      };

      utter.onerror = function () {
        if (myRun !== runId) return;
        stopSpeaking();
      };

      window.speechSynthesis.speak(utter);
    }

    function seekToChar(targetChar) {
      var wasPlaying = isPlaying;
      stopSpeaking();
      charPos = Math.max(0, Math.min(Math.max(0, fullText.length - 1), targetChar));
      paintProgress();
      if (wasPlaying) startSpeaking();
    }

    function loadBulletin24h(shouldPlay) {
      isBulletinMode = true;
      var bul = data.bulletin24h || {
        kicker: 'Podcast · Bản tin 24 giờ',
        title: 'Bản tin 24 giờ — Thứ Sáu, 25/12/2026',
        paragraphs: ['Bản tin 24 giờ của báo điện tử Nhịp Ngày.']
      };
      var firstArt = articles[0];
      if (kickerEl) kickerEl.textContent = bul.kicker + ' · Giọng đọc tiếng Việt';
      if (titleEl) titleEl.textContent = bul.title;
      if (nextEl && firstArt) nextEl.textContent = 'Tiếp theo: ' + firstArt.title;

      buildTextSegments('', bul.paragraphs);
      charPos = 0;
      paintProgress();
      if (shouldPlay) startSpeaking();
    }

    function loadArticleSpeech(artIndex, shouldPlay) {
      isBulletinMode = false;
      currentArtIdx = (artIndex + articles.length) % articles.length;
      var art = articles[currentArtIdx];
      var nextArt = articles[(currentArtIdx + 1) % articles.length];
      if (!art) return;

      var catName = (data.categories && data.categories[art.category])
        ? data.categories[art.category].name
        : 'Tin tức';

      if (kickerEl) kickerEl.textContent = 'Đọc bài tiếng Việt · ' + catName + ' · Tập ' + (currentArtIdx + 1);
      if (titleEl) titleEl.textContent = art.title;
      if (nextEl && nextArt) nextEl.textContent = 'Tiếp theo: ' + nextArt.title;

      buildTextSegments(art.title, art.paragraphs || []);
      charPos = 0;
      paintProgress();
      if (shouldPlay) startSpeaking();
    }

    /* Nạp danh sách giọng đọc khi trình duyệt sẵn sàng */
    if (hasSpeech && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = function () {
        pickVietnameseVoice();
      };
    }

    /* Khởi tạo nội dung đọc theo trang hiện tại */
    if (pageType === 'article') {
      loadArticleSpeech(currentArtIdx, false);
    } else {
      loadBulletin24h(false);
    }

    /* Sự kiện các nút điều khiển */
    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (isPlaying) {
          stopSpeaking();
        } else {
          startSpeaking();
        }
      });
    }

    if (btnBack10) {
      btnBack10.addEventListener('click', function () {
        seekToChar(charPos - 10 * CPS * speeds[speedIdx]);
      });
    }

    if (btnFwd30) {
      btnFwd30.addEventListener('click', function () {
        seekToChar(charPos + 30 * CPS * speeds[speedIdx]);
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        if (pageType === 'article' && articles.length > 1) {
          var prevArt = articles[(currentArtIdx - 1 + articles.length) % articles.length];
          window.location.href = 'bai-viet.html?id=' + encodeURIComponent(prevArt.id) + '&play=1';
        } else {
          loadArticleSpeech(currentArtIdx - 1, true);
        }
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', function () {
        if (pageType === 'article' && articles.length > 1) {
          var nextArt = articles[(currentArtIdx + 1) % articles.length];
          window.location.href = 'bai-viet.html?id=' + encodeURIComponent(nextArt.id) + '&play=1';
        } else {
          loadArticleSpeech(currentArtIdx + 1, true);
        }
      });
    }

    if (seekSlider) {
      seekSlider.addEventListener('change', function () {
        seekToChar(parseFloat(seekSlider.value));
      });
    }

    if (btnSpeed) {
      btnSpeed.addEventListener('click', function () {
        speedIdx = (speedIdx + 1) % speeds.length;
        btnSpeed.textContent = speeds[speedIdx] + 'x';
        paintProgress();
        if (isPlaying) startSpeaking();
        if (window.showNhipNgayToast) {
          window.showNhipNgayToast('Tốc độ đọc: ' + speeds[speedIdx] + 'x');
        }
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener('change', function () {
        volume = parseFloat(volumeSlider.value);
        isMuted = volume === 0;
        if (btnMute) btnMute.textContent = isMuted ? 'Tắt tiếng' : 'Âm lượng';
        if (isPlaying) startSpeaking();
      });
    }

    if (btnMute) {
      btnMute.addEventListener('click', function () {
        isMuted = !isMuted;
        btnMute.textContent = isMuted ? 'Tắt tiếng' : 'Âm lượng';
        if (isPlaying) startSpeaking();
      });
    }

    if (btnAutoNext) {
      btnAutoNext.addEventListener('click', function () {
        autoNext = !autoNext;
        btnAutoNext.classList.toggle('is-active', autoNext);
        btnAutoNext.setAttribute('aria-pressed', String(autoNext));
        if (window.showNhipNgayToast) {
          window.showNhipNgayToast(autoNext ? 'Đã bật tự chuyển bài tiếp theo' : 'Đã tắt tự chuyển bài');
        }
      });
    }

    if (btnShare) {
      btnShare.addEventListener('click', function () {
        var shareUrl = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            if (window.showNhipNgayToast) window.showNhipNgayToast('Đã sao chép liên kết bài đọc!');
          }).catch(function () {
            if (window.showNhipNgayToast) window.showNhipNgayToast('Liên kết: ' + shareUrl);
          });
        }
      });
    }

    if (btnToggle) {
      btnToggle.addEventListener('click', function () {
        stopSpeaking();
        closePlayer();
      });
    }

    if (btnReopen) {
      btnReopen.addEventListener('click', openPlayer);
    }

    /* Nút "Nghe ngay" ở Bản tin 24 giờ trên Trang chủ */
    if (btnPlayBulletin) {
      btnPlayBulletin.addEventListener('click', function () {
        loadBulletin24h(true);
      });
    }

    /* Nút "Nghe bản tin Podcast" ngay trong bài viết */
    if (btnListenArticle) {
      btnListenArticle.addEventListener('click', function () {
        if (isPlaying) {
          stopSpeaking();
        } else {
          startSpeaking();
        }
      });
    }

    /* Dừng giọng đọc khi rời trang */
    window.addEventListener('beforeunload', stopSpeaking);

    /* Tự phát khi chuyển từ bài trước sang (?play=1) */
    if (new URLSearchParams(window.location.search).get('play') === '1') {
      startSpeaking();
    }
  });
})();
