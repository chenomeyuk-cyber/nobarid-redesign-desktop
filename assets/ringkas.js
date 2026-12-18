/* Beranda ringkas: potong keramaian. Dipakai oleh index-ringkas.html saja. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function run() {
    /* 1. Live score: tetap ada di desktop; di HP disembunyikan lewat CSS (ringkas.css) */
    /* 2. satu iklan saja */
    $$('.adslot').slice(1).forEach(function (a) { a.remove(); });
    /* 2b. Beranda: section olahraga hanya siaran live tanpa host (siaran berhost lewat profil Host), sama seperti HP */
    $$('.sport').forEach(function (s) {
      if (s.dataset.pr) return; s.dataset.pr = 1;
      var f = $('a.card', s); if (f) { var h = $('h3', f), tm = $('.bd-time', f); s.dataset.nx = (tm ? tm.textContent.trim() + ' ' : '') + (h ? h.textContent.trim() : ''); }
      $$('a.card', s).forEach(function (c) { if (!(c.classList.contains('is-live') && c.querySelector('.th.gen'))) c.remove(); });
      var n = $$('.card.is-live', s).length;
      var b = $('[data-n]', s); if (b) b.textContent = n;
      var cc = $('[data-c="' + s.dataset.sport + '"]'); if (cc) cc.textContent = n;
    });
    $$('[data-tot]').forEach(function (e) { e.textContent = $$('.sport .card.is-live').length; });
    /* 3. kartu: baris bawah cukup nama host, tanpa nama liga */
    $$('.sport .card .cb p, .lgs .card .cb p').forEach(function (p) {
      var b = p.querySelector('b'); var cd = p.closest('.card'); if (cd && !cd.dataset.lg) cd.dataset.lg = p.textContent.split('\u00b7').slice(1).join('\u00b7').trim(); if (b && !p.dataset.r) { p.dataset.r = 1; p.innerHTML = ''; p.appendChild(b); }
    });
    /* 3b. Olahraga pilihan tanpa siaran live: satu baris ringkas, dipindah ke bawah olahraga yang punya live */
    var bar = $('#spin');
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    $$('.sport').forEach(function (s) {
      if ($('.card.is-live', s) || $('.sp-empty', s)) return;
      var more = $('.sh .more', s), href = s.dataset.sport === 'soccer' ? 'jadwal.html' : (more ? more.getAttribute('href') : 'jadwal.html');
      var nt = s.dataset.nx ? ' Berikutnya: ' + s.dataset.nx : '';
      [$('.rail', s), $('.fve', s), $('.arrows', s)].forEach(function (e) { if (e) e.remove(); });
      s.insertAdjacentHTML('beforeend', '<a class="sp-empty" href="' + esc(href) + '"><span class="sp-t"><b>Belum ada siaran live.</b>' + esc(nt) + '</span><span class="sp-go">Lihat jadwal <svg class="ico" style="width:12px;height:12px"><use href="#i-arrow"/></svg></span></a>');
      s.classList.add('is-empty');
    });
    var ref = $$('.sport:not(.is-empty)').pop();
    if (ref) {
      $$('.sport.is-empty').forEach(function (e) {
        if (ref.nextElementSibling !== e) ref.after(e);
        ref = e;
        var c = bar && $('.chip[data-t="' + e.id + '"]', bar); if (c) bar.appendChild(c);
      });
      var lastSp = $$('.sport').pop(), cta = $('.atur-cta');
      if (cta && lastSp && lastSp.nextElementSibling !== cta) lastSp.after(cta);
    }
    /* 4. Liga populer tepat di bawah section Sepak bola (kalau Sepak bola tidak diikuti: di bawah section olahraga pertama) */
    var lg = $('section[aria-labelledby="liga-t"]');
    var anchor = $('#s-soccer') || $('.sport');
    if (lg && anchor && anchor.nextElementSibling !== lg) { anchor.after(lg); }
  }
  /* 5. Siaran favoritmu: satu baris saja */
  function compact() {
    var root = $('#fvh'); if (!root || root.hidden) return;
    var n = $('.fvn', root);
    if (n && !n.classList.contains('fvx')) {
      n.className = 'fvx';
      n.innerHTML = '<span>Ikuti liga atau tim favorit supaya siarannya naik ke atas Beranda.</span><a class="fvt" href="favorit.html">Pilih favorit</a>';
    }
    var kosong = !!$('.fvx', root);
    root.classList.toggle('fv-empty', kosong);
    if (kosong) return;
    /* sudah punya favorit: satu baris kartu, hanya pertandingan favorit yang sedang live */
    var rooms = $('.fvrooms', root), note = $('.fve', root), cnt = 0;
    if (rooms) {
      $$('a.card', rooms).forEach(function (c) { if (!(c.classList.contains('is-live') && c.querySelector('.th.gen'))) c.remove(); });
      cnt = $$('a.card', rooms).length;
      if (!cnt) { rooms.insertAdjacentHTML('afterend', '<p class="fve"></p>'); rooms.remove(); note = $('.fve', root); }
    }
    if (note) note.innerHTML = 'Belum ada pertandingan favoritmu yang live sekarang. Cek <a href="jadwal.html">Jadwal</a>.';
    var h2 = $('.sh h2', root);
    if (h2 && !$('.sh .cnt', root)) h2.insertAdjacentHTML('afterend', '<span class="cnt num"><i></i><b data-fl></b> live</span>');
    var b = $('[data-fl]', root); if (b) b.textContent = cnt;
  }
  run(); compact();
  var root = $('#fvh');
  if (root) new MutationObserver(function () { compact(); }).observe(root, { childList: true });
  window.addEventListener('load', function () { run(); compact(); });
})();

/* ---- pangkas bagian bawah ---- */
(function () {
  function trim() {
    var $ = function (s) { return document.querySelector(s); };
    /* Siaran ulang dan highlight pindah ke halaman Siaran; di Beranda cukup satu tautan */
    var rp = $('section[aria-label="Siaran ulang dan highlight"]');
    if (rp) rp.remove();
    var host = $('section[aria-labelledby="host-t"]');
    if (host && !host.querySelector('.rpl')) {
      host.insertAdjacentHTML('beforeend', '<a class="rpl" href="live.html?t=end"><span>Ketinggalan pertandingan? Tonton siaran ulang dan highlight</span><svg class="ico" style="width:14px;height:14px"><use href="#i-arrow"/></svg></a>');
    }
  }
  trim();
  window.addEventListener('load', trim);
})();

/* ---- Liga populer: panah geser kiri/kanan (desktop; di HP panah disembunyikan CSS, geser pakai jari) ---- */
(function () {
  function init() {
    var sec = document.querySelector('section[aria-labelledby="liga-t"]');
    var rail = sec && sec.querySelector('.ligas');
    var sh = sec && sec.querySelector('.sh');
    if (!rail || !sh || sh.querySelector('.arrows')) return;
    sh.insertAdjacentHTML('beforeend', '<div class="sh-r"><span class="arrows"><button type="button" class="ar" data-d="-1" aria-label="Sebelumnya"><svg class="ico"><use href="#i-prev"/></svg></button><button type="button" class="ar" data-d="1" aria-label="Berikutnya"><svg class="ico"><use href="#i-next"/></svg></button></span></div>');
    var btns = [].slice.call(sh.querySelectorAll('.ar'));
    var upd = function () {
      btns.forEach(function (b) {
        b.disabled = b.dataset.d === '-1' ? rail.scrollLeft <= 2 : rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      });
    };
    btns.forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: (+b.dataset.d) * rail.clientWidth * 0.9, behavior: 'smooth' }); });
    });
    rail.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    window.addEventListener('load', upd);
    upd();
  }
  init();
})();
