(function () {
  if (document.getElementById('lbGlobalNav')) return;

  // Hide old section jump menu if any remains
  document.querySelectorAll('.jumpmenu').forEach(function (el) { el.remove(); });

  // Inject CSS
  var style = document.createElement('style');
  style.textContent = [
    '.lb-gnav{position:sticky;top:0;z-index:200;width:100%;background:rgba(7,17,31,0.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid #1d324d;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;}',
    '.lb-gnav-inner{max-width:520px;margin:0 auto;padding:8px 10px 9px;display:flex;flex-direction:column;gap:6px;}',
    '.lb-gnav-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;}',
    '.lb-gnav-home{color:#4fc3f7;text-decoration:none;font-weight:700;white-space:nowrap;}',
    '.lb-gnav-home:hover{text-decoration:underline;}',
    '.lb-gnav-arrows{display:flex;align-items:center;gap:6px;}',
    '.lb-gnav-arr{background:#0e1c30;color:#eef7ff;border:1px solid #1d324d;border-radius:8px;padding:3px 9px;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap;}',
    '.lb-gnav-arr.disabled{opacity:.35;pointer-events:none;}',
    '.lb-gnav-arr:hover{border-color:#4fc3f7;color:#4fc3f7;}',
    '.lb-gnav-count{color:#9ec3df;font-weight:700;font-variant-numeric:tabular-nums;margin-left:4px;white-space:nowrap;}',
    '.lb-gnav-row{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;}',
    '.lb-gnav-sel{flex:1;min-width:0;background:#0e1c30;color:#eef7ff;border:1px solid #1d324d;border-radius:9px;padding:7px 24px 7px 9px;font-size:12.5px;font-weight:600;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,#9ec3df 50%),linear-gradient(135deg,#9ec3df 50%,transparent 50%);background-position:calc(100% - 12px) 50%,calc(100% - 8px) 50%;background-size:4.5px 4.5px,4.5px 4.5px;background-repeat:no-repeat;}',
    '.lb-gnav-sel:focus{outline:none;border-color:#4fc3f7;}',
    '.lb-gnav-sel.topic{flex:0 0 38%;}'
  ].join('');
  document.head.appendChild(style);

  // Build bar DOM
  var existingSticky = document.querySelector('.sticky-nav');
  var existingCounter = document.getElementById('counter');
  var initialCounterText = existingCounter ? existingCounter.textContent.trim() : '';

  var nav = document.createElement('div');
  nav.id = 'lbGlobalNav';
  nav.className = 'lb-gnav';
  nav.innerHTML =
    '<div class="lb-gnav-inner">' +
      '<div class="lb-gnav-top">' +
        '<a class="lb-gnav-home" href="/">← 전체 목록</a>' +
        '<div class="lb-gnav-arrows">' +
          '<a class="lb-gnav-arr disabled" id="lbPrevUnit" href="#">‹ 이전 단원</a>' +
          '<a class="lb-gnav-arr disabled" id="lbNextUnit" href="#">다음 단원 ›</a>' +
          '<span class="lb-gnav-count" id="counter">' + initialCounterText + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="lb-gnav-row">' +
        '<select class="lb-gnav-sel topic" id="lbTopicSel" aria-label="Topic 선택"><option value="">Topic 로딩…</option></select>' +
        '<select class="lb-gnav-sel" id="lbUnitSel" aria-label="단원 바로 이동"><option value="">단원 불러오는 중…</option></select>' +
      '</div>' +
    '</div>';

  if (existingSticky) {
    existingSticky.parentNode.replaceChild(nav, existingSticky);
  } else {
    // Also remove standalone .topbar if present so we don't stack two headers
    var oldTop = document.querySelector('.topbar');
    if (oldTop) oldTop.parentNode.replaceChild(nav, oldTop);
    else document.body.insertBefore(nav, document.body.firstChild);
  }

  // Keep slide counter synced if the page updates #counter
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
        nextA.href = items[curIdx + 1].href;
        nextA.title = items[curIdx + 1].unit + ' ' + items[curIdx + 1].title;
        nextA.classList.remove('disabled');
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
        // If user switched to a different topic, offer immediate list view with selected topic first (do not auto-navigate until unit chosen, unless user picks one)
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
