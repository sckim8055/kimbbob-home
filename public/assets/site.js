// 서비스 켜짐/꺼짐 표시, 계정 복사, 목차 자동 생성
(function () {
  // 1) 상태 배지: <span class="badge st-wait" data-status="tsp">확인 중</span>
  var badges = document.querySelectorAll('[data-status]');
  if (badges.length) {
    fetch('/api/status').then(function (r) { return r.json(); }).then(function (d) {
      badges.forEach(function (b) {
        var s = d.services[b.getAttribute('data-status')];
        if (!s) return;
        b.className = 'badge ' + (s.up ? 'st-up' : 'st-down');
        b.textContent = s.up ? '● 지금 열림' : '○ 지금 꺼짐';
        b.title = '확인 시각 ' + new Date(d.checkedAt).toLocaleTimeString() + (s.up ? '' : ' — 노트북이 꺼져 있거나 서비스를 멈춘 상태입니다');
      });
    }).catch(function () {
      badges.forEach(function (b) { b.textContent = '확인 실패'; });
    });
  }

  // 2) 복사 버튼: <button class="copy" data-copy="값">복사</button>
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy');
    if (!b) return;
    navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () {
      var t = b.textContent; b.textContent = '복사됨'; setTimeout(function () { b.textContent = t; }, 1200);
    });
  });

  // 3) 목차: <nav class="toc" data-auto></nav> 에 .article 의 h2·h3 를 넣는다
  var toc = document.querySelector('.toc[data-auto]');
  var art = document.querySelector('.article');
  if (toc && art) {
    var html = '<b>이 문서의 차례</b>';
    art.querySelectorAll('h2, h3').forEach(function (h, i) {
      if (!h.id) h.id = 's' + i;
      html += '<a class="' + (h.tagName === 'H3' ? 'l3' : 'l2') + '" href="#' + h.id + '">' + h.textContent + '</a>';
    });
    toc.innerHTML = html;
  }
})();
