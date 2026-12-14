/* 1994 Coffee & Creative Space — interactions
   Vanilla JS, no dependencies. Transform/opacity only. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector('.burger');
  var links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }

  /* ---------- nav solid on scroll (rAF throttled) ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        nav.classList.toggle('solid', window.scrollY > 40);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- reveal on scroll ---------- */
  var rv = document.querySelectorAll('.rv');
  if (rv.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      rv.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      rv.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- hero parallax (light, rAF) ---------- */
  var heroImg = document.querySelector('.hero-media img');
  if (heroImg && !reduce) {
    var pTick = false;
    window.addEventListener('scroll', function () {
      if (pTick) return;
      pTick = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        heroImg.style.transform = 'scale(1.06) translate3d(0,' + (y * 0.12) + 'px,0)';
        pTick = false;
      });
    }, { passive: true });
  }

  /* ---------- counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseFloat(el.getAttribute('data-count'));
        var dec = (el.getAttribute('data-dec') || '0') | 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now();
        var dur = 1100;
        function step(t) {
          var p = Math.min((t - start) / dur, 1);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * e).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- menu ---------- */
  var MENU = [
    { cat: 'Manual Brew', items: [
      { n: 'V60', d: 'Pour-over single origin, diseduh manual oleh barista', p: '30K', b: 'rec' },
      { n: 'Vietnam Drip', d: 'Drip filter khas Vietnam, pekat dan manis', p: '26K' },
      { n: 'Japanese', d: 'Iced Japanese style, bersih dan ringan', p: '32K' }
    ]},
    { cat: 'Espresso Based', items: [
      { n: 'Coffee Milk Butterscotch', d: 'Iced medium / large — best seller sepanjang masa', p: '30K / 35K', b: 'best' },
      { n: 'Coffee Milk Hazelnut', d: 'Iced medium / large — best seller', p: '30K / 35K', b: 'best' },
      { n: 'Coffee Milk Gula Aren', d: 'Iced medium / large — best seller, manis gula aren', p: '28K / 34K', b: 'best' },
      { n: 'Cappuccino', d: 'Hot / iced medium / iced large', p: '27K / 30K / 35K' },
      { n: 'Cappuccino Butterscotch', d: 'Hot / iced medium / iced large', p: '32K / 34K / 39K' },
      { n: 'Cappuccino Hazelnut', d: 'Hot / iced medium / iced large', p: '32K / 34K / 39K' },
      { n: 'Latte', d: 'Hot / iced medium / iced large', p: '30K / 32K / 37K' },
      { n: 'Latte Butterscotch', d: 'Hot / iced medium / iced large', p: '32K / 35K / 41K' },
      { n: 'Latte Hazelnut', d: 'Hot / iced medium / iced large', p: '32K / 35K / 41K' },
      { n: 'Americano', d: 'Hot / iced medium / iced large', p: '22K / 25K / 30K' },
      { n: 'Single Shot', d: 'Satu shot espresso murni', p: '18K' },
      { n: 'Con Heiloo', d: 'Smoker drink — iced medium', p: '25K' }
    ]},
    { cat: 'Non-Coffee', items: [
      { n: 'Matcha', d: 'Hot / iced medium / iced large — best review', p: '32K / 35K / 41K', b: 'rec' },
      { n: 'Taro', d: 'Iced medium / large — favorit pengunjung', p: '30K / 35K', b: 'rec' },
      { n: 'Chocolate', d: 'Hot / iced medium / iced large', p: '30K / 32K / 37K' },
      { n: 'Chocolate Mint', d: 'Iced medium / large', p: '33K / 38K' },
      { n: 'Red Velvet', d: 'Iced medium / large', p: '30K / 35K' }
    ]},
    { cat: 'Mocktail', items: [
      { n: 'Cocomoon', d: 'Mocktail kelapa yang jadi favorit — most recommended', p: '38K', b: 'rec' },
      { n: 'Mojito', d: 'Segar, mint dan jeruk nipis', p: '37K' },
      { n: 'Strawberry Milkshake', d: 'Milkshake stroberi creamy', p: '37K' }
    ]},
    { cat: 'Tea', items: [
      { n: 'Lemon Tea', d: 'Hot / iced medium / iced large', p: '15K / 18K / 23K' },
      { n: 'Lychee Tea', d: 'Iced medium / large', p: '25K / 30K' },
      { n: 'Thai Tea', d: 'Iced medium / large', p: '20K / 25K' }
    ]},
    { cat: 'Beer', items: [
      { n: 'Balihai Beer', d: '320 ml, dingin', p: '38K' },
      { n: 'Draft Beer', d: '500 ml, draft', p: '40K' }
    ]},
    { cat: 'Pasta', items: [
      { n: 'Spaghetti Carbonara', d: 'Creamy carbonara — most wanted', p: '45K', b: 'rec' },
      { n: 'Spaghetti Aglio Olio', d: 'Bawang putih, cabai, olive oil', p: '45K' }
    ]},
    { cat: 'Rice Bowl', items: [
      { n: 'Rice Bowl Sambal Matah', d: 'Nasi hangat dengan sambal matah khas Bali — most recommended', p: '35K', b: 'rec' },
      { n: 'Rice Bowl Black Pepper', d: 'Saus black pepper gurih', p: '35K' }
    ]},
    { cat: 'Burger', items: [
      { n: 'Beef Burger', d: 'Patty sapi, keju, sayur segar — menu baru', p: '58K', b: 'new' }
    ]},
    { cat: 'Noodles', items: [
      { n: '1994 Fried Noodles', d: 'Mie goreng andalan dapur 1994', p: '35K' },
      { n: '1994 Boiled Noodles', d: 'Mie rebus kuah hangat', p: '33K' }
    ]},
    { cat: 'Bites', items: [
      { n: 'Pisang', d: 'Pisang goreng — best seller, teman ngopi malam', p: '28K', b: 'best' },
      { n: 'Kentang Sosis', d: 'Kentang goreng dan sosis', p: '28K' },
      { n: 'Tahu Cabai Garam', d: 'Tahu crispy bumbu cabai garam', p: '25K' },
      { n: 'Gorengan', d: 'Aneka gorengan hangat', p: '22K' },
      { n: 'Brownies', d: 'Brownies cokelat', p: '20K' },
      { n: 'Nasi', d: 'Nasi putih', p: '5K' }
    ]}
  ];

  var menuWrap = document.getElementById('menuGrid');
  if (menuWrap) {
    var tabsWrap = document.getElementById('menuTabs');
    var searchEl = document.getElementById('menuSearch');
    var activeCat = 'Semua';

    var badgeLabel = { best: 'Best Seller', rec: 'Recommended', new: 'Baru' };

    function renderMenu() {
      var q = (searchEl && searchEl.value || '').toLowerCase().trim();
      var html = '';
      MENU.forEach(function (group) {
        if (activeCat !== 'Semua' && group.cat !== activeCat) return;
        var items = group.items.filter(function (it) {
          return !q || (it.n + ' ' + it.d).toLowerCase().indexOf(q) > -1;
        });
        if (!items.length) return;
        html += '<div class="menu-cat-head" style="grid-column:1/-1;margin:18px 0 2px"><h3 style="font-size:1.05rem;color:var(--amber-2)">' + group.cat + '</h3></div>';
        items.forEach(function (it) {
          html += '<div class="mi"><div><div class="nm">' + it.n +
            (it.b ? ' <span class="badge ' + (it.b === 'rec' ? 'rec' : it.b === 'new' ? 'new' : '') + '">' + badgeLabel[it.b] + '</span>' : '') +
            '</div><div class="ds">' + it.d + '</div></div><div class="pr">' + it.p + '</div></div>';
        });
      });
      menuWrap.innerHTML = html || '<p class="muted" style="grid-column:1/-1">Menu tidak ditemukan. Coba kata kunci lain.</p>';
    }

    if (tabsWrap) {
      var cats = ['Semua'].concat(MENU.map(function (g) { return g.cat; }));
      tabsWrap.innerHTML = cats.map(function (c, i) {
        return '<button class="tab' + (i === 0 ? ' on' : '') + '" data-cat="' + c + '">' + c + '</button>';
      }).join('');
      tabsWrap.addEventListener('click', function (e) {
        var b = e.target.closest('.tab');
        if (!b) return;
        activeCat = b.getAttribute('data-cat');
        tabsWrap.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t === b); });
        renderMenu();
      });
    }
    if (searchEl) searchEl.addEventListener('input', renderMenu);
    renderMenu();
  }

  /* ---------- events ---------- */
  var EVENTS = [
    { title: 'Live Music Akustik', branch: 'Dago Atas', dow: [5, 6], time: '20.00 WIB', desc: 'Set akustik malam di teras Dago Atas, ditemani city light Bandung.', tag: 'Live Music' },
    { title: 'Open Bar — Belajar Menyeduh', branch: 'Dago Atas', dow: [6], time: '16.00 WIB', desc: 'Pesan kopi di kasir, minta ikut Open Bar, lalu seduh sendiri dibimbing barista. Minum di backyard sambil lihat sunset.', tag: 'Open Bar' },
    { title: 'Sunset Session & DJ', branch: 'Dago Atas', dow: [5, 6, 0], time: '17.00 WIB', desc: 'DJ set sore hari di backyard, langit Dago, dan kopi hangat.', tag: 'Sunset' },
    { title: 'Sunmori & Kopdar Komunitas Motor', branch: 'Naripan', dow: [0], time: '07.00 WIB', desc: 'Titik kumpul komunitas motor setelah sunmori. Parkir luas, buka pagi.', tag: 'Komunitas' },
    { title: 'Jumat Gaul — Car Culture Night', branch: 'Naripan', dow: [5], time: '19.00 WIB', desc: 'Malam kumpul komunitas mobil di pusat kota. Ramah untuk clubstyle, drift, dan daily ride.', tag: 'Komunitas' },
    { title: 'WFC Morning', branch: 'Naripan', dow: [1, 2, 3, 4, 5], time: '08.00 WIB', desc: 'Buka pagi untuk yang mau kerja atau nugas di pusat kota, dekat Braga.', tag: 'WFC' }
  ];
  var DAY = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function nextOccurrence(dows) {
    var now = new Date();
    for (var i = 0; i < 8; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (dows.indexOf(d.getDay()) > -1) return d;
    }
    return now;
  }

  var evWrap = document.getElementById('eventList');
  if (evWrap) {
    var list = EVENTS.map(function (ev) {
      return { ev: ev, date: nextOccurrence(ev.dow) };
    }).sort(function (a, b) { return a.date - b.date; });

    evWrap.innerHTML = list.map(function (o, i) {
      var d = o.date;
      return '<div class="ev rv" data-ev="' + i + '">' +
        '<div class="date"><b>' + d.getDate() + '</b><span>' + MON[d.getMonth()] + '</span></div>' +
        '<div><h3>' + o.ev.title + '</h3><p>' + o.ev.desc + '</p>' +
        '<div class="where">📍 ' + o.ev.branch + ' · ' + DAY[d.getDay()] + ' · ' + o.ev.time + ' · <span style="color:var(--amber)">' + o.ev.tag + '</span></div></div>' +
        '<div class="act"><button class="remind" data-i="' + i + '">Remind Me</button></div>' +
        '</div>';
    }).join('');

    evWrap.addEventListener('click', function (e) {
      var b = e.target.closest('.remind');
      if (!b) return;
      var o = list[+b.getAttribute('data-i')];
      downloadICS(o.ev, o.date);
      b.classList.add('done');
      b.textContent = '✓ Tersimpan';
    });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function icsDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
  }
  function downloadICS(ev, date) {
    var start = new Date(date);
    var hm = (ev.time || '19.00').split('.');
    start.setHours(parseInt(hm[0], 10) || 19, parseInt(hm[1], 10) || 0, 0, 0);
    var end = new Date(start.getTime() + 2 * 3600 * 1000);
    var loc = ev.branch === 'Dago Atas'
      ? '1994 Coffee & Dago Atas, Jl. Pakar Timur No. 10, Ciburial, Cimenyan, Bandung'
      : '1994 Coffee & Naripan, Jl. Naripan No. 59, Sumur Bandung, Bandung';
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//1994 Coffee//Events//ID', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:' + Date.now() + '@1994coffee',
      'DTSTAMP:' + icsDate(new Date()),
      'DTSTART:' + icsDate(start),
      'DTEND:' + icsDate(end),
      'SUMMARY:' + ev.title + ' — 1994 Coffee',
      'LOCATION:' + loc,
      'DESCRIPTION:' + ev.desc.replace(/,/g, '\\,') + ' (Jadwal rutin — konfirmasi via WhatsApp admin.)',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '1994-coffee-' + ev.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.ics';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- booking form ---------- */
  var form = document.getElementById('bookForm');
  if (form) {
    var chips = form.querySelectorAll('.chip');
    chips.forEach(function (c) {
      c.addEventListener('click', function () { c.classList.toggle('on'); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var branch = form.branch.value;
      var name = form.name.value.trim();
      var wa = form.wa.value.trim();
      var date = form.date.value;
      var pax = form.pax.value;
      var type = form.type.value;
      var needs = Array.prototype.map.call(form.querySelectorAll('.chip.on'), function (c) { return c.textContent.trim(); }).join(', ');
      var note = form.note.value.trim();

      if (!name || !wa || !date || !pax) {
        alert('Mohon lengkapi nama, WhatsApp, tanggal, dan estimasi jumlah orang.');
        return;
      }

      var lines = [
        'Halo admin 1994 Coffee 👋',
        'Saya ingin mengajukan booking / sewa space.',
        '',
        'Nama: ' + name,
        'WhatsApp: ' + wa,
        'Cabang: ' + branch,
        'Tanggal: ' + date,
        'Estimasi orang: ' + pax,
        'Jenis acara: ' + type,
        'Kebutuhan teknis: ' + (needs || '-'),
        'Catatan: ' + (note || '-'),
        '',
        'Mohon info ketersediaan dan penawarannya. Terima kasih!'
      ];
      var url = 'https://wa.me/6281511855178?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      var ok = document.getElementById('bookOk');
      if (ok) { ok.hidden = false; ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
