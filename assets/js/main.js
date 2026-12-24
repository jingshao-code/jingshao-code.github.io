(function () {
  // News: show the scroll hint and bottom fade only while there is more to read
  var news = document.getElementById('news-list');
  var hint = document.getElementById('news-hint');
  var fade = document.getElementById('news-fade');
  if (news && hint && fade) {
    var updateNews = function () {
      var overflows = news.scrollHeight > news.clientHeight + 2;
      var atEnd = news.scrollTop + news.clientHeight >= news.scrollHeight - 2;
      hint.hidden = !overflows;
      fade.classList.toggle('show', overflows && !atEnd);
    };
    news.addEventListener('scroll', updateNews, { passive: true });
    window.addEventListener('resize', updateNews);
    updateNews();
  }

  // Publications: the BIB link shows or hides the BibTeX entry under its paper
  Array.prototype.forEach.call(document.querySelectorAll('.pub-bib-toggle'), function (btn) {
    var box = btn.closest('.pub-info').querySelector('.pub-bib');
    if (!box) return;
    btn.addEventListener('click', function () {
      box.hidden = !box.hidden;
      btn.setAttribute('aria-expanded', box.hidden ? 'false' : 'true');
    });
  });

  // Blog: filter the post list by category
  var filter = document.getElementById('blog-filter');
  var posts = Array.prototype.slice.call(document.querySelectorAll('#post-list .post-item'));
  var empty = document.getElementById('blog-empty');
  if (filter && empty) {
    filter.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var want = btn.getAttribute('data-filter');
      var shown = 0;
      posts.forEach(function (li) {
        var match = want === 'all' || li.getAttribute('data-category') === want;
        li.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
      Array.prototype.forEach.call(filter.querySelectorAll('button'), function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  }

  // Daily Paper: filter by tag and by search text; without a filter, show the newest 30 first
  var pFilter = document.getElementById('paper-filter');
  var pSearch = document.getElementById('paper-search');
  var pList = document.getElementById('paper-list');
  var pEmpty = document.getElementById('paper-empty');
  var pMore = document.getElementById('paper-more');
  if (pFilter && pSearch && pList && pEmpty && pMore) {
    var pItems = Array.prototype.slice.call(pList.querySelectorAll('.paper-item'));
    var pWant = 'all';
    var pLimit = 30;
    var pApply = function () {
      var q = pSearch.value.trim().toLowerCase();
      var browsing = pWant === 'all' && !q;
      var matched = 0;
      pItems.forEach(function (li) {
        var tags = li.getAttribute('data-tags').split('|');
        var ok = (pWant === 'all' || tags.indexOf(pWant) !== -1) &&
          (!q || li.textContent.toLowerCase().indexOf(q) !== -1);
        if (ok) matched++;
        li.hidden = !ok || (browsing && matched > pLimit);
      });
      pEmpty.hidden = matched > 0;
      pMore.hidden = !(browsing && matched > pLimit);
      Array.prototype.forEach.call(pFilter.querySelectorAll('button'), function (b) {
        var on = b.getAttribute('data-filter') === pWant;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    };
    pFilter.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      pWant = b.getAttribute('data-filter');
      pApply();
    });
    pList.addEventListener('click', function (e) {
      var b = e.target.closest('.tag');
      if (!b) return;
      pWant = b.getAttribute('data-tag');
      pApply();
    });
    pSearch.addEventListener('input', pApply);
    pMore.addEventListener('click', function () { pLimit += 30; pApply(); });
    pApply();
  }

  // Small screens: the menu scrolls sideways, so bring the current page's link into view
  var navBox = document.querySelector('.site-nav');
  var navActive = navBox && navBox.querySelector('a.active');
  if (navActive) {
    navBox.scrollLeft += navActive.getBoundingClientRect().left - navBox.getBoundingClientRect().left - 16;
  }

  // Highlight the nav link of the section in view (home page only)
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href*="#"]'));
  var pairs = links.map(function (a) {
    var id = a.getAttribute('href').split('#')[1];
    return { link: a, section: id ? document.getElementById(id) : null };
  }).filter(function (p) { return p.section; });
  if (pairs.length) {
    var spy = function () {
      var y = window.scrollY + 110;
      var current = null;
      pairs.forEach(function (p) {
        if (p.section.getBoundingClientRect().top + window.scrollY <= y) current = p;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = pairs[pairs.length - 1];
      }
      pairs.forEach(function (p) { p.link.classList.toggle('active', p === current); });
    };
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();
  }
})();
