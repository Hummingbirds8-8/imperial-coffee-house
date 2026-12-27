'use strict';

/**
 * The Imperial Coffee House — Radio & Blog Loader + Subtle Editorial Interactions
 * posts.json を読み込み、Leoの放送後記と「今週の黒板」を自動描画します。
 * 毎週日曜の更新時は posts.json に1件追記するだけで反映されます。
 */
(function () {
  var POSTS_URL = './posts.json';

  function parseIsoDate(isoDate) {
    if (!isoDate) return null;
    var parts = String(isoDate).split('-');
    if (parts.length !== 3) return null;
    return {
      year: parts[0],
      month: parts[1].padStart(2, '0'),
      day: parts[2].padStart(2, '0'),
      ja: parts[0] + '年' + parseInt(parts[1], 10) + '月' + parseInt(parts[2], 10) + '日'
    };
  }

  function createPostElement(post) {
    var article = document.createElement('article');
    article.className = 'post-card';

    // 左カラム：日付スタンプ＋回次バッジ
    var stamp = document.createElement('div');
    stamp.className = 'post-stamp';

    var parsed = parseIsoDate(post.date);
    if (parsed) {
      var yearEl = document.createElement('span');
      yearEl.className = 'post-date-year';
      yearEl.textContent = parsed.year;
      stamp.appendChild(yearEl);

      var mdEl = document.createElement('time');
      mdEl.className = 'post-date-md';
      mdEl.setAttribute('datetime', post.date);
      mdEl.textContent = parsed.month + '.' + parsed.day;
      stamp.appendChild(mdEl);

      var fullEl = document.createElement('span');
      fullEl.className = 'post-date-full';
      fullEl.textContent = parsed.ja;
      stamp.appendChild(fullEl);
    } else if (post.date) {
      var fallbackTime = document.createElement('time');
      fallbackTime.className = 'post-date-full';
      fallbackTime.textContent = String(post.date);
      stamp.appendChild(fallbackTime);
    }

    if (post.episode) {
      var ep = document.createElement('span');
      ep.className = 'post-episode';
      ep.textContent = post.episode;
      stamp.appendChild(ep);
    }

    article.appendChild(stamp);

    // 右カラム：タイトル・本文・黒板・YouTubeリンク
    var content = document.createElement('div');
    content.className = 'post-content';

    var title = document.createElement('h4');
    title.className = 'post-title';
    title.textContent = post.title || '（無題）';
    content.appendChild(title);

    var bodyWrap = document.createElement('div');
    bodyWrap.className = 'post-body';
    var paragraphs = Array.isArray(post.body)
      ? post.body
      : String(post.body || '').split(/\n+/).filter(Boolean);

    paragraphs.forEach(function (line) {
      var p = document.createElement('p');
      p.textContent = line;
      bodyWrap.appendChild(p);
    });
    content.appendChild(bodyWrap);

    if (post.chalkboard && String(post.chalkboard).trim() !== '') {
      var cb = document.createElement('p');
      cb.className = 'post-chalkboard';

      var cbLabel = document.createElement('span');
      cbLabel.className = 'post-chalkboard-label';
      cbLabel.textContent = 'この回の黒板';

      var cbText = document.createElement('span');
      cbText.textContent = post.chalkboard;

      cb.appendChild(cbLabel);
      cb.appendChild(cbText);
      content.appendChild(cb);
    }

    if (post.youtubeUrl && String(post.youtubeUrl).trim() !== '') {
      var footer = document.createElement('div');
      footer.className = 'post-footer';

      var link = document.createElement('a');
      link.className = 'post-youtube-link';
      link.href = post.youtubeUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = post.youtubeLabel || ('YouTubeでこの回を聴く（' + post.youtubeUrl + '）');

      footer.appendChild(link);
      content.appendChild(footer);
    }

    article.appendChild(content);
    return article;
  }

  function updateChalkboardFromLatest(posts) {
    var questionEl = document.getElementById('chalkboard-question');
    var metaEl = document.getElementById('chalkboard-meta');
    if (!questionEl) return;

    for (var i = 0; i < posts.length; i++) {
      if (posts[i].chalkboard && String(posts[i].chalkboard).trim() !== '') {
        questionEl.textContent = posts[i].chalkboard;
        if (metaEl && posts[i].episode) {
          metaEl.textContent = posts[i].episode + ' より。お好きなほうと、ちょっとした理由があればラジオのコメント欄へどうぞ。';
        }
        return;
      }
    }
  }

  function renderPosts(posts) {
    var container = document.getElementById('posts-container');
    var countEl = document.getElementById('posts-count');
    if (!container) return;

    container.innerHTML = '';

    if (!Array.isArray(posts) || posts.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'posts-status';
      empty.textContent = 'まだ放送後記はありません。次の日曜夜の更新をお待ちください。';
      container.appendChild(empty);
      if (countEl) countEl.textContent = '全0件';
      return;
    }

    var sorted = posts.slice().sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || ''));
    });

    updateChalkboardFromLatest(sorted);

    if (countEl) {
      countEl.textContent = '全' + sorted.length + '件';
    }

    var fragment = document.createDocumentFragment();
    sorted.forEach(function (post) {
      fragment.appendChild(createPostElement(post));
    });
    container.appendChild(fragment);
  }

  function renderError() {
    var container = document.getElementById('posts-container');
    if (!container) return;
    container.innerHTML = '';

    var p = document.createElement('p');
    p.className = 'posts-status';
    p.textContent = '放送後記（posts.json）を読み込めませんでした。GitHub Pages またはローカルHTTPサーバー上で開いてご確認ください。';
    container.appendChild(p);
  }

  function initScrollEnhancements() {
    if (typeof IntersectionObserver === 'undefined') return;

    // 控えめなスクロールフェードイン
    document.documentElement.classList.add('js-ready');
    var revealTargets = document.querySelectorAll('.reveal');
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });

    // 現在地ナビゲーションのハイライト
    var navLinks = document.querySelectorAll('.nav-list a[data-section]');
    var sections = document.querySelectorAll('main section[id]');
    if (!navLinks.length || !sections.length) return;

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-section') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollEnhancements();

    fetch(POSTS_URL, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var posts = Array.isArray(data) ? data : (data && Array.isArray(data.posts) ? data.posts : []);
        renderPosts(posts);
      })
      .catch(function () {
        renderError();
      });
  });
})();
