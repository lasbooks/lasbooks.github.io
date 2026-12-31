(function () {
  if (document.getElementById('lbGlobalNav')) return;

  // Hide old section jump menu if any remains
  document.querySelectorAll('.jumpmenu').forEach(function (el) { el.remove(); });

  // Inject CSS
  var style = document.createElement('style');
  style.textContent = [
    '.lb-gnav{position:sticky;top:0;z-index:200;width:100%;background:rgba(7,17,31,0.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid #1d324d;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;}',
    '.lb-gnav-inner{max-width:520px;margin:0 auto;padding:8px 10px 9px;display:flex;flex-direction:column;gap:6px;}',
    '.lb-gnav-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;}',
    '.lb-gnav-home{color:#4fc3f7;text-decoration:none;font-weight:700;white-space:nowrap;}',
    '.lb-gnav-home:hover{text-decoration:underline;}',
    '.lb-gnav-arrows{display:flex;align-items:center;gap:5px;}',
    '.lb-gnav-arr{background:#0e1c30;color:#eef7ff;border:1px solid #1d324d;border-radius:8px;padding:3px 8px;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap;}',
    '.lb-gnav-arr.disabled{opacity:.35;pointer-events:none;}',
    '.lb-gnav-arr:hover{border-color:#4fc3f7;color:#4fc3f7;}',
    '.lb-gnav-share{background:rgba(79,195,247,0.14);color:#7dd3fc;border:1px solid rgba(79,195,247,0.5);border-radius:8px;padding:3px 9px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;}',
    '.lb-gnav-share:hover{background:#4fc3f7;color:#061322;}',
    '.lb-gnav-count{color:#9ec3df;font-weight:700;font-variant-numeric:tabular-nums;margin-left:2px;white-space:nowrap;}',
    '.lb-gnav-row{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;}',
    '.lb-gnav-sel{flex:1;min-width:0;background:#0e1c30;color:#eef7ff;border:1px solid #1d324d;border-radius:9px;padding:7px 24px 7px 9px;font-size:12.5px;font-weight:600;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,#9ec3df 50%),linear-gradient(135deg,#9ec3df 50%,transparent 50%);background-position:calc(100% - 12px) 50%,calc(100% - 8px) 50%;background-size:4.5px 4.5px,4.5px 4.5px;background-repeat:no-repeat;}',
    '.lb-gnav-sel:focus{outline:none;border-color:#4fc3f7;}',
    '.lb-gnav-sel.topic{flex:0 0 38%;}',
    /* Inline share bar under viewer */
    '.lb-share-bar{width:100%;max-width:440px;margin:14px auto 6px;padding:12px 12px;background:#0c192c;border:1px solid #1d324d;border-radius:14px;display:flex;flex-direction:column;gap:9px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;}',
    '.lb-share-label{font-size:12.5px;color:#b9d4ea;font-weight:700;text-align:center;}',
    '.lb-share-btns{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;}',
    '.lb-sbtn{flex:1 1 auto;min-width:64px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:8px 10px;border-radius:10px;border:1px solid #1f3959;background:#10223b;color:#eef7ff;font-size:12px;font-weight:700;cursor:pointer;text-decoration:none;white-space:nowrap;}',
    '.lb-sbtn.primary{background:#4fc3f7;color:#061322;border-color:#4fc3f7;}',
    '.lb-sbtn:hover{filter:brightness(1.1);}',
    /* Share modal */
    '.lb-modal-bg{position:fixed;inset:0;z-index:500;background:rgba(3,9,18,0.72);display:none;align-items:flex-end;justify-content:center;padding:12px;box-sizing:border-box;}',
    '.lb-modal-bg.open{display:flex;}',
    '.lb-modal{width:100%;max-width:440px;background:#0d1c31;border:1px solid #234166;border-radius:18px;padding:18px 16px 16px;color:#eef7ff;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;box-shadow:0 16px 40px rgba(0,0,0,0.45);}',
    '.lb-modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}',
    '.lb-modal-title{font-size:15px;font-weight:800;}',
    '.lb-modal-close{background:none;border:none;color:#9ec3df;font-size:20px;cursor:pointer;padding:2px 6px;}',
    '.lb-modal-sub{font-size:12px;color:#9ec3df;margin-bottom:12px;line-height:1.45;word-break:break-all;}',
    '.lb-modal-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}',
    '.lb-modal-grid .lb-sbtn{padding:11px 10px;font-size:13px;}',
    '.lb-modal-grid .lb-sbtn.full{grid-column:1 / -1;}',
    /* Toast */
    '.lb-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(16px);z-index:600;background:#102a46;color:#eef7ff;border:1px solid #4fc3f7;border-radius:999px;padding:10px 18px;font-size:13px;font-weight:700;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,0.4);}',
    '.lb-toast.show{opacity:1;transform:translateX(-50%) translateY(0);}',
    /* PC side arrows wrapper */
    '.lb-viewer-wrap{position:relative;width:100%;max-width:440px;margin:0 auto;}',
    '.lb-side-arr{display:none;}',
    '@media (min-width:680px){',
      '.lb-side-arr{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:52px;border-radius:50%;background:rgba(13,28,49,0.78);border:1px solid rgba(79,195,247,0.42);color:#eef7ff;font-size:28px;font-weight:300;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:20;padding:0 0 3px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 8px 24px rgba(0,0,0,0.38);transition:background .18s,border-color .18s,opacity .18s,transform .18s;}',
      '.lb-side-arr.prev{left:-70px;}',
      '.lb-side-arr.next{right:-70px;}',
      '.lb-side-arr:hover:not(:disabled){background:rgba(20,46,78,0.92);border-color:#4fc3f7;color:#4fc3f7;transform:translateY(-50%) scale(1.06);}',
      '.lb-side-arr:active:not(:disabled){transform:translateY(-50%) scale(0.96);}',
      '.lb-side-arr:disabled{opacity:0.22;cursor:default;box-shadow:none;}',
    '}',
    /* Cliffhanger Next Episode Card inside Outro */
    '.lb-next-hook{margin:14px auto 10px;padding:14px 16px;max-width:340px;background:rgba(13,30,52,0.88);border:1px solid rgba(79,195,247,0.48);border-radius:16px;text-align:center;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);}',
    '.lb-next-tag{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.06em;color:#4fc3f7;background:rgba(79,195,247,0.14);padding:3px 10px;border-radius:999px;margin-bottom:7px;}',
    '.lb-next-q{font-size:16px;font-weight:800;color:#f1f8ff;line-height:1.38;margin:0 0 11px;word-break:keep-all;}',
    '.lb-next-go{display:inline-block;padding:10px 20px;border-radius:999px;background:#4fc3f7;color:#061322;font-size:13.5px;font-weight:800;text-decoration:none;box-shadow:0 6px 18px rgba(79,195,247,0.28);}',
    '.lb-next-go:hover{filter:brightness(1.08);}',
    /* Slide readability Option C (all-around subtle contour + diagonal shadow + smooth scrim + bright accent) */
    ':root,html{color-scheme:dark;}',
    '.slide::before{background:linear-gradient(180deg,rgba(6,13,26,.72) 0%,rgba(6,13,26,.08) 28%,rgba(6,13,26,.12) 48%,rgba(6,13,26,.88) 85%,rgba(6,13,26,.94) 100%);}',
    '.slide.cover-only::before{background:none;}',
    '.slide .head,.slide .code,.slide .wm,.slide .foot{text-shadow:-1px -1px 0 rgba(0,0,0,.68),1px -1px 0 rgba(0,0,0,.68),-1px 1px 0 rgba(0,0,0,.68),1px 1px 0 rgba(0,0,0,.68),0 2px 6px rgba(0,0,0,.9);}',
    '.slide .code{color:#8ce0ff;}',
    '.slide .wm{color:#eef7ff;}',
    '.slide .sentence{color:#f6fbff;text-shadow:-1px -1px 0 rgba(0,0,0,.78),1px -1px 0 rgba(0,0,0,.78),-1px 1px 0 rgba(0,0,0,.78),1px 1px 0 rgba(0,0,0,.78),2px 3px 8px rgba(0,0,0,.92);}',
    '.slide .sentence em{color:#7dd8ff;font-weight:800;}',
    '.slide .foot{color:#d0e7f6;}'
  ].join('');
  document.head.appendChild(style);

  // Share metadata helper
  function getMeta(sel) {
    var el = document.querySelector(sel);
    return el ? (el.getAttribute('content') || el.getAttribute('href') || '').trim() : '';
  }
  function getShareData() {
    var url = getMeta('link[rel="canonical"]') || location.href.split('#')[0];
    var title = getMeta('meta[property="og:title"]') || document.title || '라스북 인문수학 스토리북';
    var text = getMeta('meta[property="og:description"]') || '자연에서 시작해 수학·과학·인문학으로 이어지는 이야기';
    return { url: url, title: title, text: text };
  }

  // Toast
  var toast = document.createElement('div');
  toast.className = 'lb-toast';
  document.body.appendChild(toast);
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }

  function copyLink(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('링크를 복사했어요! 카톡에 붙여넣어 보세요 ✨');
      }).catch(function () { fallbackCopy(url); });
    } else {
      fallbackCopy(url);
    }
  }
  function fallbackCopy(url) {
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      showToast('링크를 복사했어요! 카톡에 붙여넣어 보세요 ✨');
    } catch (e) {
      showToast('주소창의 링크를 복사해 주세요');
    }
    ta.remove();
  }

  function snsUrls(d) {
    var eu = encodeURIComponent(d.url);
    var et = encodeURIComponent(d.title);
    var full = encodeURIComponent(d.title + ' — ' + d.url);
    return {
      threads: 'https://www.threads.net/intent/post?text=' + full,
      naver: 'https://share.naver.com/web/shareView?url=' + eu + '&title=' + et,
      band: 'https://band.us/plugin/share?body=' + full + '&route=' + eu,
      x: 'https://twitter.com/intent/tweet?text=' + et + '&url=' + eu,
      fb: 'https://www.facebook.com/sharer/sharer.php?u=' + eu
    };
  }

  function shareInstagram() {
    var d = getShareData();
    var text = d.title + '\n' + d.url;
    if (navigator.share) {
      navigator.share({ title: d.title, text: d.text, url: d.url }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyLink(text);
        showToast('제목+링크를 복사했어요! 인스타에 붙여넣어 보세요 ✨');
      });
    } else {
      copyLink(text);
      showToast('제목+링크를 복사했어요! 인스타에 붙여넣어 보세요 ✨');
    }
  }

  // Build share modal (fallback / desktop)
  var modalBg = document.createElement('div');
  modalBg.className = 'lb-modal-bg';
  modalBg.id = 'lbShareModal';
  modalBg.innerHTML =
    '<div class="lb-modal" role="dialog" aria-modal="true" aria-label="스토리북 공유하기">' +
      '<div class="lb-modal-head">' +
        '<div class="lb-modal-title">이 이야기 공유하기</div>' +
        '<button type="button" class="lb-modal-close" aria-label="닫기">×</button>' +
      '</div>' +
      '<div class="lb-modal-sub" id="lbShareModalSub"></div>' +
      '<div class="lb-modal-grid">' +
        '<button type="button" class="lb-sbtn primary full" id="lbModalCopy">🔗 링크 복사하기 (카톡·문자 붙여넣기)</button>' +
        '<a class="lb-sbtn" id="lbModalThreads" target="_blank" rel="noopener">스레드</a>' +
        '<button type="button" class="lb-sbtn" id="lbModalIg">인스타그램</button>' +
        '<a class="lb-sbtn" id="lbModalNaver" target="_blank" rel="noopener">네이버 블로그</a>' +
        '<a class="lb-sbtn" id="lbModalBand" target="_blank" rel="noopener">밴드</a>' +
        '<a class="lb-sbtn" id="lbModalX" target="_blank" rel="noopener">X (트위터)</a>' +
        '<a class="lb-sbtn" id="lbModalFb" target="_blank" rel="noopener">페이스북</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modalBg);

  function openModal() {
    var d = getShareData();
    var u = snsUrls(d);
    document.getElementById('lbShareModalSub').textContent = d.title + '\n' + d.url;
    document.getElementById('lbModalThreads').href = u.threads;
    document.getElementById('lbModalNaver').href = u.naver;
    document.getElementById('lbModalBand').href = u.band;
    document.getElementById('lbModalX').href = u.x;
    document.getElementById('lbModalFb').href = u.fb;
    modalBg.classList.add('open');
  }
  function closeModal() { modalBg.classList.remove('open'); }
  modalBg.addEventListener('click', function (e) { if (e.target === modalBg) closeModal(); });
  modalBg.querySelector('.lb-modal-close').addEventListener('click', closeModal);
  document.getElementById('lbModalIg').addEventListener('click', function () {
    closeModal();
    shareInstagram();
  });
  document.getElementById('lbModalCopy').addEventListener('click', function () {
    copyLink(getShareData().url);
    closeModal();
  });

  function triggerShare() {
    var d = getShareData();
    if (navigator.share) {
      navigator.share({ title: d.title, text: d.text, url: d.url }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        openModal();
      });
    } else {
      openModal();
    }
  }

  // Build top sticky bar DOM
  var existingSticky = document.querySelector('.sticky-nav');
  var existingCounter = document.getElementById('counter');
  var initialCounterText = existingCounter ? existingCounter.textContent.trim() : '';

  var nav = document.createElement('div');
  nav.id = 'lbGlobalNav';
  nav.className = 'lb-gnav';
  nav.innerHTML =
    '<div class="lb-gnav-inner">' +
      '<div class="lb-gnav-top">' +
        '<a class="lb-gnav-home" href="/">← 목록</a>' +
        '<div class="lb-gnav-arrows">' +
          '<a class="lb-gnav-arr disabled" id="lbPrevUnit" href="#">‹ 이전</a>' +
          '<a class="lb-gnav-arr disabled" id="lbNextUnit" href="#">다음 ›</a>' +
          '<button type="button" class="lb-gnav-share" id="lbTopShare" aria-label="이 페이지 공유하기">공유</button>' +
          '<span class="lb-gnav-count" id="counter">' + initialCounterText + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="lb-gnav-row">' +
        '<select class="lb-gnav-sel topic" id="lbTopicSel" aria-label="Topic 선택"><option value="">Topic 로딩…</option></select>' +
        '<select class="lb-gnav-sel" id="lbUnitSel" aria-label="단원 바로 이동"><option value="">단원 불러오는 중…</option></select>' +
      '</div>' +
    '</div>';

  if (existingCounter) {
    var placeholderCounter = nav.querySelector('#counter');
    if (placeholderCounter && placeholderCounter.parentNode) {
      existingCounter.classList.add('lb-gnav-count');
      placeholderCounter.parentNode.replaceChild(existingCounter, placeholderCounter);
    }
  }
  if (existingSticky) {
    existingSticky.parentNode.replaceChild(nav, existingSticky);
  } else {
    var oldTop = document.querySelector('.topbar');
    if (oldTop) oldTop.parentNode.replaceChild(nav, oldTop);
    else document.body.insertBefore(nav, document.body.firstChild);
  }
  document.getElementById('lbTopShare').addEventListener('click', triggerShare);

  // Inject inline share bar AFTER slide nav (.nav), and add PC-only side arrows
  var viewer = document.getElementById('sec-viewer') || document.querySelector('.viewer');
  if (viewer && viewer.parentNode) {
    var slideNav = document.querySelector('.nav');
    var d0 = getShareData();
    var u0 = snsUrls(d0);
    var sbar = document.createElement('div');
    sbar.className = 'lb-share-bar';
    sbar.innerHTML =
      '<div class="lb-share-label">이 이야기가 마음에 드셨나요? 가족·지인과 나눠 보세요</div>' +
      '<div class="lb-share-btns">' +
        '<button type="button" class="lb-sbtn primary" id="lbBarShare">공유하기</button>' +
        '<button type="button" class="lb-sbtn" id="lbBarCopy">링크 복사</button>' +
        '<a class="lb-sbtn" href="' + u0.threads + '" target="_blank" rel="noopener">스레드</a>' +
        '<button type="button" class="lb-sbtn" id="lbBarIg">인스타</button>' +
        '<a class="lb-sbtn" href="' + u0.naver + '" target="_blank" rel="noopener">네이버</a>' +
        '<a class="lb-sbtn" href="' + u0.band + '" target="_blank" rel="noopener">밴드</a>' +
        '<a class="lb-sbtn" href="' + u0.x + '" target="_blank" rel="noopener">X</a>' +
        '<a class="lb-sbtn" href="' + u0.fb + '" target="_blank" rel="noopener">FB</a>' +
      '</div>';
    // A: place share bar below [이전] dots [다음] nav bar
    if (slideNav && slideNav.parentNode) {
      slideNav.parentNode.insertBefore(sbar, slideNav.nextSibling);
    } else {
      viewer.parentNode.insertBefore(sbar, viewer.nextSibling);
    }
    document.getElementById('lbBarShare').addEventListener('click', triggerShare);
    document.getElementById('lbBarCopy').addEventListener('click', function () { copyLink(getShareData().url); });
    document.getElementById('lbBarIg').addEventListener('click', shareInstagram);

    // B: wrap the card (.viewer) and attach PC-only left/right arrow buttons.
    // On some legacy pages #sec-viewer is an outer wrapper that also contains .nav,
    // so resolve the real card element and wrap only that.
    var card = (viewer.classList && viewer.classList.contains('viewer')) ? viewer : (viewer.querySelector('.viewer') || viewer);
    var prevBtn = document.getElementById('prev');
    var nextBtn = document.getElementById('next');
    if (prevBtn && nextBtn && card.parentNode) {
      var wrap = document.createElement('div');
      wrap.className = 'lb-viewer-wrap';
      card.parentNode.insertBefore(wrap, card);
      wrap.appendChild(card);

      var sidePrev = document.createElement('button');
      sidePrev.type = 'button';
      sidePrev.className = 'lb-side-arr prev';
      sidePrev.setAttribute('aria-label', '이전 장');
      sidePrev.title = '이전 장 (←)';
      sidePrev.textContent = '‹';

      var sideNext = document.createElement('button');
      sideNext.type = 'button';
      sideNext.className = 'lb-side-arr next';
      sideNext.setAttribute('aria-label', '다음 장');
      sideNext.title = '다음 장 (→)';
      sideNext.textContent = '›';

      wrap.appendChild(sidePrev);
      wrap.appendChild(sideNext);

      function syncSideArrows() {
        sidePrev.disabled = !!prevBtn.disabled;
        sideNext.disabled = !!nextBtn.disabled;
      }
      sidePrev.addEventListener('click', function () {
        if (!prevBtn.disabled) prevBtn.click();
        syncSideArrows();
      });
      sideNext.addEventListener('click', function () {
        if (!nextBtn.disabled) nextBtn.click();
        syncSideArrows();
      });
      syncSideArrows();

      if (window.MutationObserver) {
        var obs = new MutationObserver(syncSideArrows);
        obs.observe(prevBtn, { attributes: true, attributeFilter: ['disabled'] });
        obs.observe(nextBtn, { attributes: true, attributeFilter: ['disabled'] });
      }

      // PC quick click on viewer left/right side (ignore touch, drags, links/buttons)
      var cStartX = 0, cStartY = 0, cDown = false;
      card.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch' || e.button !== 0) return;
        cDown = true;
        cStartX = e.clientX;
        cStartY = e.clientY;
      });
      card.addEventListener('pointerup', function (e) {
        if (!cDown || e.pointerType === 'touch') return;
        cDown = false;
        if (window.innerWidth < 680) return;
        if (e.target && e.target.closest && e.target.closest('a,button,input,select')) return;
        if (Math.abs(e.clientX - cStartX) > 6 || Math.abs(e.clientY - cStartY) > 6) return;
        var rect = card.getBoundingClientRect();
        var relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.4 && !prevBtn.disabled) {
          prevBtn.click();
          syncSideArrows();
        } else if (relX > 0.6 && !nextBtn.disabled) {
          nextBtn.click();
          syncSideArrows();
        }
      });
      card.addEventListener('pointercancel', function () { cDown = false; });
    }
  }

  // Catalog dropdown population
  var normPath = location.pathname.replace(/index\.html$/, '');
  if (!normPath.endsWith('/')) normPath += '/';

  function sortTopic(a, b) {
    var pa = a.split('.'); var pb = b.split('.');
    if (pa[0] !== pb[0]) return pa[0].localeCompare(pb[0]);
    return Number(pa[1] || 0) - Number(pb[1] || 0);
  }

  fetch('/catalog.json', { cache: 'default' })
    .then(function (r) { return r.json(); })
    .then(function (items) {
      var topicSel = document.getElementById('lbTopicSel');
      var unitSel = document.getElementById('lbUnitSel');
      var prevA = document.getElementById('lbPrevUnit');
      var nextA = document.getElementById('lbNextUnit');

      var curIdx = items.findIndex(function (it) { return it.href === normPath; });
      var curItem = curIdx >= 0 ? items[curIdx] : null;
      var curTopic = curItem ? curItem.topic : '';

      if (curIdx > 0) {
        prevA.href = items[curIdx - 1].href;
        prevA.title = items[curIdx - 1].unit + ' ' + items[curIdx - 1].title;
        prevA.classList.remove('disabled');
      }
      if (curIdx >= 0 && curIdx < items.length - 1) {
        var nextItem = items[curIdx + 1];
        nextA.href = nextItem.href;
        nextA.title = nextItem.unit + ' ' + nextItem.title;
        nextA.classList.remove('disabled');

        // Inject Morning-Drama Cliffhanger Hook inside .slide.outro
        var outro = document.querySelector('.slide.outro');
        if (outro && !outro.querySelector('.lb-next-hook')) {
          var hook = document.createElement('div');
          hook.className = 'lb-next-hook';
          var qText = nextItem.title.replace(/\s*$/, '');
          hook.innerHTML =
            '<div class="lb-next-tag">NEXT · ' + nextItem.unit + '</div>' +
            '<p class="lb-next-q"></p>' +
            '<a class="lb-next-go">다음 이야기 바로 보기 ›</a>';
          hook.querySelector('.lb-next-q').textContent = '다음 궁금증: ' + qText;
          hook.querySelector('.lb-next-go').href = nextItem.href;
          var oldCta = outro.querySelector('.cta');
          var oldByline = outro.querySelector('.byline');
          var wrap = oldCta ? oldCta.parentNode : outro;
          if (oldCta) {
            oldCta.textContent = '카톡으로 받아보기';
            oldCta.style.marginTop = '8px';
            oldCta.style.padding = '9px 18px';
            oldCta.style.fontSize = '12.5px';
            oldCta.style.background = 'rgba(255,255,255,0.12)';
            oldCta.style.color = '#d9ecf9';
            oldCta.style.border = '1px solid rgba(158,195,223,0.4)';
            wrap.insertBefore(hook, oldCta);
          } else if (oldByline) {
            wrap.insertBefore(hook, oldByline);
          } else {
            outro.appendChild(hook);
          }
        }
      }

      var topicMap = {};
      items.forEach(function (it) { topicMap[it.topic] = (topicMap[it.topic] || 0) + 1; });
      var topics = Object.keys(topicMap).sort(sortTopic);

      topicSel.innerHTML = '<option value="ALL">전체 (' + items.length + '권)</option>';
      topics.forEach(function (t) {
        var o = document.createElement('option');
        o.value = t;
        o.textContent = t + ' (' + topicMap[t] + ')';
        if (t === curTopic) o.selected = true;
        topicSel.appendChild(o);
      });

      function fillUnits(selectedTopic) {
        unitSel.innerHTML = '';
        var list = selectedTopic === 'ALL' ? items : items.filter(function (it) { return it.topic === selectedTopic; });
        list.forEach(function (it) {
          var o = document.createElement('option');
          o.value = it.href;
          var shortT = it.title.length > 17 ? it.title.slice(0, 17) + '…' : it.title;
          o.textContent = it.unit + ' · ' + shortT;
          if (it.href === normPath) o.selected = true;
          unitSel.appendChild(o);
        });
      }

      fillUnits(curTopic || 'ALL');

      topicSel.addEventListener('change', function () {
        var val = topicSel.value;
        fillUnits(val);
        if (val !== 'ALL' && val !== curTopic) {
          var ph = document.createElement('option');
          ph.value = '';
          ph.textContent = val + ' 단원 선택…';
          ph.selected = true;
          unitSel.insertBefore(ph, unitSel.firstChild);
        }
      });

      unitSel.addEventListener('change', function () {
        if (unitSel.value && unitSel.value !== normPath) {
          location.href = unitSel.value;
        }
      });
    })
    .catch(function () {
      var unitSel = document.getElementById('lbUnitSel');
      if (unitSel) unitSel.innerHTML = '<option value="">목록 불러오기 실패</option>';
    });
})();
