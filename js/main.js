/* ==========================================================================
   NHỊP NGÀY — JavaScript chính (Điều hướng, Tìm kiếm, Form, Back-to-Top)
   ========================================================================== */

(function () {
  'use strict';

  var data = window.NHIP_NGAY_DATA || { categories: {}, articles: [], podcasts: [] };

  function getQueryParam(key) {
    var params = new URLSearchParams(window.location.search);
    return params.get(key) || '';
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () {
      toast.classList.remove('is-shown');
    }, 2800);
  }
  window.showNhipNgayToast = showToast;

  function createNewsCardHTML(article, includeExcerpt) {
    var catObj = data.categories[article.category];
    var catName = catObj ? catObj.name : article.category;
    var excerptHTML = includeExcerpt
      ? '<p class="card-excerpt">' + article.excerpt + '</p>'
      : '';

    return (
      '<article class="news-card">' +
        '<a href="bai-viet.html?id=' + encodeURIComponent(article.id) + '" class="card-link">' +
          '<div class="card-thumb">' +
            '<img src="' + article.image + '" alt="' + article.title.replace(/"/g, '&quot;') + '" loading="lazy">' +
          '</div>' +
          '<span class="card-cat">' + catName + '</span>' +
          '<h3 class="card-title">' + article.title + '</h3>' +
          excerptHTML +
        '</a>' +
      '</article>'
    );
  }

  /* 1. Menu di động (Responsive Toggle) */
  function initMobileMenu() {
    var toggle = document.querySelector('.mobile-menu-toggle');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 2. Đánh dấu trạng thái Active trên thanh điều hướng chính (Trang chủ / Chủ đề) */
  function highlightActiveNav(navKey) {
    if (!navKey) return;
    var links = document.querySelectorAll('.primary-nav a[data-nav]');
    links.forEach(function (link) {
      if (link.getAttribute('data-nav') === navKey) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  /* 3. Nút Back-to-Top (Mục 2.1.2.4) */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 360) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 4. Form đăng ký Bản tin hằng ngày (Validation + Phản hồi xác nhận kiểu Exit) */
  function initNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    var input = document.getElementById('newsletter-email');
    var feedback = document.getElementById('newsletter-feedback');
    if (!form || !input || !feedback) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      feedback.className = 'form-feedback';

      if (!email) {
        feedback.textContent = 'Vui lòng nhập địa chỉ email của bạn.';
        feedback.classList.add('is-error');
        input.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        feedback.textContent = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@example.com).';
        feedback.classList.add('is-error');
        input.focus();
        return;
      }

      feedback.textContent = 'Cảm ơn bạn! Bản tin Nhịp Ngày sẽ được gửi tới ' + email + ' vào 7:00 sáng mỗi ngày.';
      feedback.classList.add('is-success');
      input.value = '';
      showToast('Đăng ký Bản tin hằng ngày thành công!');
    });
  }

  /* 5. Render động trang Chuyên mục & Chủ đề (chuyen-muc.html?cat=...) */
  function initCategoryPage() {
    var catSlug = getQueryParam('cat') || 'cong-nghe';
    var catInfo = data.categories[catSlug] || data.categories['cong-nghe'];
    if (!data.categories[catSlug]) {
      catSlug = 'cong-nghe';
    }

    highlightActiveNav('topics');

    document.title = catInfo.name + ' — Nhịp Ngày';
    var bcName = document.getElementById('category-bc-name');
    var titleEl = document.getElementById('category-title');
    var descEl = document.getElementById('category-desc');
    var gridEl = document.getElementById('category-articles-grid');

    if (bcName) bcName.textContent = catInfo.name;
    if (titleEl) titleEl.textContent = catInfo.name;
    if (descEl) descEl.textContent = catInfo.description;

    if (gridEl) {
      var matched = data.articles.filter(function (a) {
        if (a.category === catSlug) return true;
        var tags = (a.tags || []).map(function (t) {
          return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        });
        return tags.indexOf(catSlug.replace(/-/g, ' ')) !== -1 ||
               (catSlug === 'sach' && tags.indexOf('sach') !== -1) ||
               (catSlug === 'tet' && tags.indexOf('tet') !== -1);
      });

      var displayList = matched.slice();
      if (displayList.length < 3) {
        data.articles.forEach(function (a) {
          if (displayList.length < 3 && displayList.indexOf(a) === -1) {
            displayList.push(a);
          }
        });
      }

      gridEl.innerHTML = displayList.map(function (art) {
        return createNewsCardHTML(art, true);
      }).join('');
    }
  }

  /* 5b. Render động trang Chủ đề nóng (chu-de-nong.html?topic=...) — độc lập với Chủ đề chung */
  function initHotTopicPage() {
    var hotTopics = data.hotTopics || {};
    var topicSlug = getQueryParam('topic') || 'tet';
    var topicInfo = hotTopics[topicSlug] || hotTopics['tet'];
    if (!hotTopics[topicSlug]) {
      topicSlug = 'tet';
    }

    /* Đánh dấu nút đỏ đang chọn trên thanh CHỦ ĐỀ NÓNG (không bật active trên menu Chủ đề chung) */
    document.querySelectorAll('.hot-topics-list a[data-hot]').forEach(function (a) {
      if (a.getAttribute('data-hot') === topicSlug) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
      } else {
        a.classList.remove('is-active');
        a.removeAttribute('aria-current');
      }
    });

    document.title = 'Chủ đề nóng: ' + topicInfo.name + ' — Nhịp Ngày';
    var bcName = document.getElementById('hot-bc-name');
    var noteEl = document.getElementById('hot-updated-note');
    var titleEl = document.getElementById('hot-topic-title');
    var descEl = document.getElementById('hot-topic-desc');
    var gridEl = document.getElementById('hot-articles-grid');

    if (bcName) bcName.textContent = topicInfo.name;
    if (noteEl && topicInfo.note) noteEl.textContent = topicInfo.note;
    if (titleEl) titleEl.textContent = topicInfo.name;
    if (descEl) descEl.textContent = topicInfo.description;

    function norm(str) {
      return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    if (gridEl) {
      var keywords = topicInfo.keywords || [topicSlug.replace(/-/g, ' ')];
      var matched = data.articles.filter(function (art) {
        if (art.category === topicSlug) return true;
        var hay = norm(art.title + ' ' + art.excerpt + ' ' + (art.tags || []).join(' '));
        return keywords.some(function (kw) { return hay.indexOf(kw) !== -1; });
      });

      if (matched.length === 0) {
        gridEl.innerHTML =
          '<div class="empty-state">' +
            '<h2>Chưa có bài viết mới cho chủ đề nóng này</h2>' +
            '<p>Các bài viết mới sẽ được cập nhật liên tục theo dòng sự kiện.</p>' +
            '<a href="index.html" class="btn btn-accent">Quay về Trang chủ</a>' +
          '</div>';
        return;
      }

      gridEl.innerHTML = matched.map(function (art) {
        return createNewsCardHTML(art, true);
      }).join('');
    }
  }

  /* 6. Render động trang Bài viết (bai-viet.html?id=...) */
  function initArticlePage() {
    var artId = getQueryParam('id') || 'lop-hoc-cong-nghe';
    var article = data.articles.find(function (a) { return a.id === artId; }) || data.articles[0];
    if (!article) return;

    var catInfo = data.categories[article.category] || { name: 'Tin tức' };
    highlightActiveNav('topics');

    document.title = article.title + ' — Nhịp Ngày';

    var bcCat = document.getElementById('bc-cat-link');
    var bcTitle = document.getElementById('bc-article-title');
    var titleEl = document.getElementById('article-title');
    var metaEl = document.getElementById('article-meta');
    var imgEl = document.getElementById('article-image');
    var capEl = document.getElementById('article-caption');
    var bodyEl = document.getElementById('article-body');
    var moreLink = document.getElementById('related-more-link');
    var relatedGrid = document.getElementById('related-articles-grid');

    if (bcCat) {
      bcCat.textContent = catInfo.name;
      bcCat.href = 'chuyen-muc.html?cat=' + encodeURIComponent(article.category);
    }
    if (bcTitle) bcTitle.textContent = article.title;
    if (titleEl) titleEl.textContent = article.title;
    if (metaEl) {
      metaEl.innerHTML =
        '<a href="chuyen-muc.html?cat=' + encodeURIComponent(article.category) + '" class="meta-cat-link">' + catInfo.name + '</a>' +
        '<span>&middot;</span>' +
        '<time>Ngày ' + article.date + '</time>' +
        '<span>&middot;</span>' +
        '<span>' + article.readTime + '</span>';
    }
    if (imgEl) {
      imgEl.src = article.image;
      imgEl.alt = article.title;
    }
    if (capEl) capEl.textContent = article.caption;
    if (bodyEl) {
      bodyEl.innerHTML = article.paragraphs.map(function (p, idx) {
        return '<p' + (idx === 0 ? ' class="article-lead"' : '') + '>' + p + '</p>';
      }).join('');
    }
    if (moreLink) {
      moreLink.href = 'chuyen-muc.html?cat=' + encodeURIComponent(article.category);
      moreLink.innerHTML = 'Xem thêm mục ' + catInfo.name + ' &rarr;';
    }

    /* Ưu tiên bài cùng chuyên mục cho phần Đọc tiếp (Liên kết liên quan theo ngữ cảnh) */
    if (relatedGrid) {
      var sameCat = data.articles.filter(function (a) {
        return a.id !== article.id && a.category === article.category;
      });
      var others = data.articles.filter(function (a) {
        return a.id !== article.id && a.category !== article.category;
      });
      var related = sameCat.concat(others).slice(0, 3);
      relatedGrid.innerHTML = related.map(function (art) {
        return createNewsCardHTML(art, false);
      }).join('');
    }

    /* Báo cho module Podcast biết tập tương ứng của bài viết này */
    window.NHIP_NGAY_CURRENT_PODCAST_INDEX = typeof article.podcastIndex === 'number' ? article.podcastIndex : 0;
  }

  /* 7. Trang Tìm kiếm (tim-kiem.html?q=...) */
  function initSearchPage() {
    var query = getQueryParam('q').trim();
    var pageInput = document.getElementById('page-search-input');
    var headerInput = document.getElementById('header-search-input');
    var summary = document.getElementById('search-summary');
    var grid = document.getElementById('search-results-grid');

    if (pageInput) pageInput.value = query;
    if (headerInput) headerInput.value = query;
    if (!grid) return;

    function normalizeText(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    var normQ = normalizeText(query);
    var results = data.articles.filter(function (art) {
      if (!normQ) return true;
      var catName = data.categories[art.category] ? data.categories[art.category].name : '';
      var haystack = normalizeText(
        art.title + ' ' + art.excerpt + ' ' + catName + ' ' + (art.tags || []).join(' ')
      );
      return haystack.indexOf(normQ) !== -1;
    });

    if (summary) {
      summary.textContent = query
        ? 'Tìm thấy ' + results.length + ' bài viết cho từ khóa "' + query + '".'
        : 'Đang hiển thị tất cả ' + results.length + ' bài viết hiện có.';
    }

    if (results.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<h2>Không tìm thấy bài viết phù hợp</h2>' +
          '<p>Thử tìm với từ khóa ngắn hơn như "công nghệ", "Tết", "sách" hoặc "điện mặt trời".</p>' +
          '<a href="index.html" class="btn btn-accent">Quay về Trang chủ</a>' +
        '</div>';
      return;
    }

    grid.innerHTML = results.map(function (art) {
      return createNewsCardHTML(art, true);
    }).join('');
  }

  /* Khởi chạy theo từng trang */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initBackToTop();
    initNewsletterForm();

    var page = document.body.getAttribute('data-page');
    if (page === 'category') initCategoryPage();
    if (page === 'hot-topic') initHotTopicPage();
    if (page === 'article') initArticlePage();
    if (page === 'search') initSearchPage();
  });
})();
