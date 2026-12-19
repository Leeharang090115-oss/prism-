/* PRISM — 2022 개정 확률과 통계 · 랜딩 페이지 스크립트 */
(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     1단원 무료 샘플 PDF가 공개되면 아래 값에 파일 경로를 넣으세요.
     (예: 'assets/PRISM_1단원_무료샘플.pdf')
     값이 비어 있으면 버튼은 '공개 준비 중' 상태로 잠겨 있습니다.
     ───────────────────────────────────────────────────────────── */
  var SAMPLE_PDF_URL = '';

  var IMG = 'assets/img/';

  /* 내지 미리보기 탭 3종 */
  var SAMPLES = {
    problem: {
      tabId: 'tab-problem',
      img: 'preview_problem_001',
      kicker: '문제편 1 · 경우의 수 · 10쪽',
      title: '먹색 1도 지문, 그 아래는 전부 필기 공간',
      body: '문항 001. 상단에는 번호 배지와 단원·유형 태그, 지문은 명조 먹색 1도로만 조판했습니다. 지문 아래 넓은 상자는 형광펜·색펜 필기가 잘 보이도록 비워 둔 풀이 공간이고, 맨 윗줄에는 첫 단계 힌트가 한 줄 들어 있습니다.',
      list: [
        '문항 번호·단원·유형·배점을 상단 배지로 정리',
        '문항 지문 아래를 넓게 비워 둔 필기 상자(페이지 면적의 44~74%)',
        '하단에 ‘해설편 1 · 6쪽’ 링크와 □ 1회 □ 2회 □ 오답 체크바'
      ],
      caption: '문제편 1 · 10쪽 · 001번 문항',
      alt: 'PRISM 문제편 1 10쪽 001번 문항 페이지. 상단 번호 배지와 먹색 지문, 넓은 필기 상자, 하단 1회·2회·오답 체크바가 보인다.'
    },
    solution: {
      tabId: 'tab-solution',
      img: 'preview_solution_001',
      kicker: '해설편 1 · 경우의 수 · 6쪽',
      title: '① 조건 → ② 선택 수 → ③ 계산, 서술형 풀이 그대로',
      body: '답만 적지 않고 중간 식을 건너뛰지 않았습니다. 001번은 ‘① 두 함숫값의 관계를 나타낸다 → ② 각 자리의 선택 수를 구한다 → ③ 곱의 법칙으로 함수의 수를 구한다’ 세 단계로 나눠, 내신 서술형 답안에 그대로 옮겨 쓸 수 있게 풀었습니다.',
      list: [
        '단계별 소제목 ①②③과 중간 식',
        '∴ 결론까지 빠짐없이 쓰는 서술형 해설',
        '하단 링크로 문제편 10쪽 · 빠른 정답 4쪽 바로 이동'
      ],
      caption: '해설편 1 · 6쪽 · 001번 서술형 풀이',
      alt: 'PRISM 해설편 1 6쪽 001번 서술형 풀이 페이지. ① 두 함숫값의 관계, ② 각 자리의 선택 수, ③ 곱의 법칙 세 단계로 풀이가 이어진다.'
    },
    lecture: {
      tabId: 'tab-lecture',
      img: 'preview_lecture_001',
      kicker: '해설편 1 · 경우의 수 · 7쪽',
      title: '개념 특강 · 채점 기준표 · 다른 풀이까지 한 페이지',
      body: '같은 001번을 ‘개념 특강(함수와 순서쌍)’으로 한 번 더 짚고, ① 30% ② 40% 30% 채점 기준표와 서술형 체크, 흔한 오답(WARNING), 다른 풀이(INSIGHT)를 나란히 실었습니다.',
      list: [
        '개념 특강으로 핵심만 다시 정리',
        '단계별 채점 기준과 비율(30 · 40 · 30%)',
        '흔한 오답(WARNING)과 다른 풀이(INSIGHT) 비교'
      ],
      caption: '해설편 1 · 7쪽 · 001번 개념 특강 · 채점 기준 · 다른 풀이',
      alt: 'PRISM 해설편 1 7쪽 001번 개념 특강 페이지. 함수와 순서쌍 개념 특강, 30%·40%·30% 채점 기준표, 흔한 오답, 다른 풀이가 보인다.'
    }
  };

  /* 라이트박스 갤러리 (탭 3종 + 더 보기 5종) */
  var GALLERY = [
    { key: 'problem', img: SAMPLES.problem.img, caption: '문제편 1 · 10쪽 · 001번 문항', alt: SAMPLES.problem.alt },
    { key: 'solution', img: SAMPLES.solution.img, caption: '해설편 1 · 6쪽 · 001번 서술형 풀이', alt: SAMPLES.solution.alt },
    { key: 'lecture', img: SAMPLES.lecture.img, caption: '해설편 1 · 7쪽 · 001번 개념 특강 · 채점 기준 · 다른 풀이', alt: SAMPLES.lecture.alt },
    { key: 'toc', img: 'preview_toc', caption: '문제편 1 · 3쪽 · 차례', alt: '문제편 1 차례 페이지 — 01~04단원과 부록 목차' },
    { key: 'index', img: 'preview_index', caption: '문제편 1 · 4쪽 · 문항 차례 (38문항)', alt: '문제편 1 문항 차례 페이지 — 38문항의 번호·트랙·주제·쪽수' },
    { key: 'unit01', img: 'preview_unit01', caption: '문제편 1 · 8쪽 · 01 여러 가지 순열 단원 구분면', alt: '문제편 1 01 여러 가지 순열 단원 구분면 — 문항 지도 11문항' },
    { key: 'hint', img: 'preview_hint', caption: '문제편 1 · 22쪽 · 01 여러 가지 순열 이 단원 힌트', alt: '문제편 1 이 단원 힌트 페이지 — 01 여러 가지 순열 문항별 힌트' },
    { key: 'answers', img: 'preview_answers', caption: '해설편 1 · 4쪽 · 빠른 정답', alt: '해설편 1 빠른 정답 페이지 — 문항 번호별 정답·주제·풀이 쪽' }
  ];

  function imgPath(name, size) {
    return IMG + name + '-' + size + '.webp';
  }

  /* ───────────── Header scroll state ───────────── */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ───────────── 미리보기 탭 ───────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-sample]'));
  var panel = document.getElementById('previewPanel');
  var previewImg = document.getElementById('previewImg');
  var previewCap = document.getElementById('previewCap');
  var piKicker = document.getElementById('piKicker');
  var piTitle = document.getElementById('piTitle');
  var piBody = document.getElementById('piBody');
  var piList = document.getElementById('piList');
  var previewOpen = document.getElementById('previewOpen');
  var previewOpenBtn = document.getElementById('previewOpenBtn');

  function selectTab(key, moveFocus) {
    var sample = SAMPLES[key];
    if (!sample || !panel) return;

    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-sample') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && moveFocus) tab.focus();
    });

    panel.setAttribute('aria-labelledby', sample.tabId);

    var base = imgPath(sample.img, 'sm');
    var large = imgPath(sample.img, 'lg');

    previewImg.classList.add('is-loading');
    previewImg.onload = function () { previewImg.classList.remove('is-loading'); };
    previewImg.onerror = function () { previewImg.classList.remove('is-loading'); };
    previewImg.setAttribute('srcset', base + ' 900w, ' + large + ' 1457w');
    previewImg.src = base;
    previewImg.alt = sample.alt;

    previewCap.textContent = sample.caption;
    piKicker.textContent = sample.kicker;
    piTitle.textContent = sample.title;
    piBody.textContent = sample.body;

    while (piList.firstChild) piList.removeChild(piList.firstChild);
    sample.list.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      piList.appendChild(li);
    });

    previewOpen.href = large;
    previewOpen.setAttribute('data-open', key);
    previewOpen.setAttribute('aria-label', sample.caption + ' 원본 크기로 크게 보기');
    if (previewOpenBtn) previewOpenBtn.setAttribute('data-open', key);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectTab(tab.getAttribute('data-sample'), false);
    });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      selectTab(tabs[next].getAttribute('data-sample'), true);
    });
  });

  /* ───────────── 라이트박스 ───────────── */
  var lightbox = document.getElementById('lightbox');
  var lbStage = document.getElementById('lbStage');
  var lbImg = document.getElementById('lbImg');
  var lbCaption = document.getElementById('lbCaption');
  var lbCount = document.getElementById('lbCount');
  var lbZoom = document.getElementById('lbZoom');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');

  var lbIndex = 0;
  var lastFocus = null;
  var closeTimer = null;
  var downPoint = null;

  function renderLightbox() {
    var item = GALLERY[lbIndex];
    lbImg.src = imgPath(item.img, 'lg');
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lbCount.textContent = (lbIndex + 1) + ' / ' + GALLERY.length;
    setZoom(false);
    lbStage.scrollTop = 0;
    lbStage.scrollLeft = 0;
  }

  function setZoom(on) {
    lbStage.classList.toggle('is-actual', on);
    lbZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
    lbZoom.textContent = on ? '화면에 맞추기' : '원본 크기로 보기';
    if (!on) {
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    }
  }

  function preloadNeighbors() {
    [lbIndex - 1, lbIndex + 1].forEach(function (i) {
      var item = GALLERY[(i + GALLERY.length) % GALLERY.length];
      var im = new Image();
      im.src = imgPath(item.img, 'lg');
    });
  }

  function openLightbox(key, trigger) {
    var idx = -1;
    for (var i = 0; i < GALLERY.length; i++) {
      if (GALLERY[i].key === key) { idx = i; break; }
    }
    if (idx < 0 || !lightbox) return;
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    lastFocus = trigger || document.activeElement;
    lbIndex = idx;
    renderLightbox();
    lightbox.hidden = false;
    document.documentElement.classList.add('lb-open');
    window.requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
    lbClose.focus();
    preloadNeighbors();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    document.documentElement.classList.remove('lb-open');
    var finish = function () {
      lightbox.hidden = true;
      lbImg.removeAttribute('src');
      lbImg.alt = '';
      lbStage.classList.remove('is-actual');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      closeTimer = null;
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) finish();
    else closeTimer = setTimeout(finish, 170);
  }

  function stepLightbox(delta) {
    lbIndex = (lbIndex + delta + GALLERY.length) % GALLERY.length;
    renderLightbox();
    preloadNeighbors();
  }

  if (lightbox) {
    document.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-open]') : null;
      if (!trigger) return;
      event.preventDefault();
      openLightbox(trigger.getAttribute('data-open'), trigger);
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    lbNext.addEventListener('click', function () { stepLightbox(1); });
    lbZoom.addEventListener('click', function () {
      setZoom(!lbStage.classList.contains('is-actual'));
    });

    var backdrop = lightbox.querySelector('[data-lb-close]');
    if (backdrop) backdrop.addEventListener('click', closeLightbox);

    lbStage.addEventListener('pointerdown', function (event) {
      downPoint = { x: event.clientX, y: event.clientY };
    });
    lbStage.addEventListener('pointercancel', function () { downPoint = null; });
    lbStage.addEventListener('pointerup', function (event) {
      if (!downPoint) return;
      var dx = event.clientX - downPoint.x;
      var dy = event.clientY - downPoint.y;
      var zoomed = lbStage.classList.contains('is-actual');
      downPoint = null;
      if (!zoomed && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    });
    lbStage.addEventListener('click', function (event) {
      if (event.target === lbPrev || event.target === lbNext) return;
      if (Math.abs(lastPointerMove) > 8) return;
      setZoom(!lbStage.classList.contains('is-actual'));
    });
    var lastPointerMove = 0;
    lbStage.addEventListener('pointerdown', function () { lastPointerMove = 0; });
    lbStage.addEventListener('pointermove', function (event) {
      if (downPoint) {
        var dx = event.clientX - downPoint.x;
        var dy = event.clientY - downPoint.y;
        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) lastPointerMove = Math.max(Math.abs(dx), Math.abs(dy));
      }
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); return; }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); return; }
      if (event.key === 'Tab') {
        var focusables = [lbZoom, lbClose, lbPrev, lbNext];
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (!lightbox.contains(document.activeElement)) {
          event.preventDefault();
          lbClose.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ───────────── 1단원 샘플 PDF 버튼 ───────────── */
  var sampleBtn = document.getElementById('sampleDownload');
  if (sampleBtn && SAMPLE_PDF_URL) {
    var link = document.createElement('a');
    link.className = 'btn btn-ink';
    link.id = 'sampleDownload';
    link.href = SAMPLE_PDF_URL;
    link.setAttribute('download', '');
    link.textContent = '1단원 샘플 PDF 받기';
    sampleBtn.parentNode.replaceChild(link, sampleBtn);
  }
})();
