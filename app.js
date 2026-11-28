/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/* Kasir UMKM — Maliki Studio (malikisaputra.biz.id). Lisensi Nonkomersial Maliki Studio. */
(function () {
  'use strict';

  var KONFIG = {
    logo: '',
    fotoContoh: 'img/menu/produk-contoh.jpg',
    fotoProduk: {
      'Kopi Susu Gula Aren': 'img/menu/kopi-susu-gula-aren.jpg',
      'Americano': 'img/menu/americano.jpg',
      'Cappuccino': 'img/menu/cappuccino.jpg',
      'Matcha Latte': 'img/menu/matcha-latte.jpg',
      'Cokelat Panas': 'img/menu/cokelat-panas.jpg',
      'Teh Lemon': 'img/menu/teh-lemon.jpg',
      'Nasi Goreng Kampung': 'img/menu/nasi-goreng-kampung.jpg',
      'Mie Goreng': 'img/menu/mie-goreng.jpg',
      'Roti Bakar': 'img/menu/roti-bakar.jpg',
      'Kentang Goreng': 'img/menu/kentang-goreng.jpg',
      'Pisang Goreng': 'img/menu/pisang-goreng.jpg'
    }
  };

  var KUNCI = 'kasir-umkm-v1';
  var MODE_KEY = 'kasir-umkm-mode';
  var NAMA_TEMA = (window.TEMA && TEMA.nama) || 'Kopi Satu';

  function dataKosong() {
    return {
      toko: { namaDariTema: true, nama: NAMA_TEMA, alamat: '', telp: '', footer: 'Terima kasih sudah belanja!', rekening: '' },
      kategori: [], produk: [], transaksi: [],
      kasir: [
        { id: 'k1', nama: 'Admin', pin: '2580', peran: 'admin' },
        { id: 'k2', nama: 'Pengguna', pin: '1379', peran: 'kasir' }
      ],
      nomor: 0
    };
  }

  function dataContoh() {
    var d = dataKosong();
    d.toko = { namaDariTema: true, nama: NAMA_TEMA, alamat: 'Jl. Merdeka No. 12, Bandung', telp: '0812-0000-1234', footer: 'Terima kasih, sampai jumpa lagi!', rekening: 'Bank Contoh 0000000000 a.n. ' + NAMA_TEMA };
    d.kategori = ['Kopi', 'Non-Kopi', 'Makanan', 'Camilan'];
    var p = [
      ['Kopi Susu Gula Aren', 'Kopi', 40, [['Reguler', 18000], ['Large', 23000]]],
      ['Americano', 'Kopi', 50, [['Hot', 15000], ['Ice', 17000]]],
      ['Cappuccino', 'Kopi', 30, [['Reguler', 22000]]],
      ['Matcha Latte', 'Non-Kopi', 25, [['Reguler', 22000], ['Large', 27000]]],
      ['Cokelat Panas', 'Non-Kopi', 20, [['Reguler', 18000]]],
      ['Teh Lemon', 'Non-Kopi', 60, [['Reguler', 10000]]],
      ['Nasi Goreng Kampung', 'Makanan', 15, [['Biasa', 22000], ['Spesial', 28000]]],
      ['Mie Goreng', 'Makanan', 4, [['Biasa', 18000]]],
      ['Roti Bakar', 'Camilan', 18, [['Cokelat', 15000], ['Keju', 17000], ['Campur', 19000]]],
      ['Kentang Goreng', 'Camilan', 22, [['Reguler', 14000]]],
      ['Pisang Goreng', 'Camilan', 0, [['Isi 5', 12000]]]
    ];
    d.produk = p.map(function (x, i) {
      return { id: 'p' + (i + 1), nama: x[0], kategori: x[1], stok: x[2], foto: KONFIG.fotoProduk[x[0]] || KONFIG.fotoContoh, varian: x[3].map(function (v) { return { nama: v[0], harga: v[1] }; }) };
    });
    var acak = semai(7);
    var sekarang = new Date();
    for (var h = 29; h >= 0; h--) {
      var n = 3 + Math.floor(acak() * 7);
      for (var t = 0; t < n; t++) {
        var w = new Date(sekarang); w.setDate(w.getDate() - h);
        w.setHours(8 + Math.floor(acak() * 13), Math.floor(acak() * 60), 0, 0);
        if (w > sekarang) continue;
        var items = [], m = 1 + Math.floor(acak() * 3);
        for (var j = 0; j < m; j++) {
          var pr = d.produk[Math.floor(acak() * d.produk.length)], vr = pr.varian[Math.floor(acak() * pr.varian.length)];
          items.push({ pid: pr.id, nama: pr.nama, varian: vr.nama, harga: vr.harga, qty: 1 + Math.floor(acak() * 2) });
        }
        var sub = items.reduce(function (s, it) { return s + it.harga * it.qty; }, 0);
        var mt = ['tunai', 'tunai', 'qris', 'transfer'][Math.floor(acak() * 4)];
        var bayar = mt === 'tunai' ? Math.ceil(sub / 10000) * 10000 : sub;
        d.nomor++;
        d.transaksi.push({ id: noTrx(w, d.nomor), waktu: w.toISOString(), kasir: acak() > .5 ? 'Pengguna' : 'Admin', items: items, subtotal: sub, diskon: 0, total: sub, metode: mt, bayar: bayar, kembali: bayar - sub });
      }
    }
    return d;
  }
  function semai(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  var D;
  function muat() {
    try { D = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { D = null; }
    if (!D || !D.produk) { D = dataContoh(); simpan(); }
    var berubah = false;
    if (D.toko.nama === 'Kopi Senja') {
      D.toko.nama = NAMA_TEMA;
      D.toko.namaDariTema = true;
      if (D.toko.rekening && /Kopi Senja/i.test(D.toko.rekening)) D.toko.rekening = D.toko.rekening.replace(/Kopi Senja/gi, NAMA_TEMA);
      berubah = true;
    }
    if (D.toko.namaDariTema === undefined) D.toko.namaDariTema = D.toko.nama === 'Kopi Satu' || D.toko.nama === 'Toko Saya';
    if (D.toko.namaDariTema) D.toko.nama = NAMA_TEMA;
    D.produk.forEach(function (p) {
      if ((!p.foto || /\.svg$/i.test(p.foto)) && KONFIG.fotoProduk[p.nama]) {
        p.foto = KONFIG.fotoProduk[p.nama];
        berubah = true;
      }
    });
    if (Array.isArray(D.kasir)) {
      var admin = D.kasir.find(function (k) { return k.id === 'k1'; });
      if (admin && admin.pin === '1234') { admin.pin = '2580'; berubah = true; }
      var user2 = D.kasir.find(function (k) { return k.id === 'k2'; });
      if (user2 && user2.nama === 'Sari' && user2.pin === '1111') {
        user2.nama = 'Pengguna';
        user2.pin = '1379';
        berubah = true;
      } else if (!user2 && !D.kasir.some(function (k) { return k.peran === 'kasir'; })) {
        D.kasir.push({ id: 'k2', nama: 'Pengguna', pin: '1379', peran: 'kasir' });
        berubah = true;
      }
    }
    if (Array.isArray(D.transaksi)) {
      D.transaksi.forEach(function (t) {
        if (t.kasir === 'Sari') { t.kasir = 'Pengguna'; berubah = true; }
      });
    }
    if (berubah) simpan();
  }

  // ---------- Tema & sinkronisasi mode terang/gelap ----------
  var FONT_OK = ['Plus Jakarta Sans', 'Inter', 'Poppins', 'DM Sans', 'Space Grotesk', 'Nunito'];
  function setMode(m) {
    if (m === 'auto') m = matchMedia('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang';
    document.documentElement.setAttribute('data-mode', m);
    document.documentElement.classList.toggle('dark', m === 'gelap');
    try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
    perbaruiLabelTema();
  }
  function perbaruiLabelTema() {
    var gelap = document.documentElement.classList.contains('dark');
    $$('[data-tema-label]').forEach(function (el) { el.textContent = gelap ? 'Mode Terang' : 'Mode Gelap'; });
  }
  function toggleTema() {
    var gelap = document.documentElement.classList.contains('dark');
    setMode(gelap ? 'terang' : 'gelap');
  }

  function terapkanTema(t) {
    var r = document.documentElement, st = r.style;
    if (t.utama) st.setProperty('--tema-utama', t.utama);
    if (t.aksen) st.setProperty('--tema-aksen', t.aksen);
    if (t.radius != null) st.setProperty('--tema-radius', typeof t.radius === 'number' ? t.radius + 'px' : t.radius);
    if (t.font) {
      var f = String(t.font).split(',')[0].replace(/["']/g, '').trim();
      st.setProperty('--tema-font', '"' + f + '", system-ui, sans-serif');
      var l = document.getElementById('fontTema');
      if (l && FONT_OK.indexOf(f) >= 0) l.href = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + ':wght@400;500;600;700;800&display=swap';
    }
    if (t.mode) setMode(t.mode);
    if (t.nama) {
      NAMA_TEMA = t.nama;
      if (D && D.toko.namaDariTema) { D.toko.nama = t.nama; $$('[data-tema-nama]').forEach(function (e) { e.textContent = t.nama; }); }
    }
  }
  window.addEventListener('message', function (e) { if (e.data && e.data.tipe === 'tema') terapkanTema(e.data); });

  new MutationObserver(function (ms) {
    if (ms.some(function (m) { return m.type === 'attributes'; })) {
      var isDark = document.documentElement.getAttribute('data-mode') === 'gelap';
      document.documentElement.classList.toggle('dark', isDark);
      perbaruiLabelTema();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

  function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(D)); } catch (e) { toast('Gagal menyimpan: memori penuh'); } }

  // ---------- Utilitas ----------
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function rp(n) { return 'Rp' + Math.round(n || 0).toLocaleString('id-ID'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function dua(n) { return (n < 10 ? '0' : '') + n; }
  function tglKey(d) { return d.getFullYear() + '-' + dua(d.getMonth() + 1) + '-' + dua(d.getDate()); }
  function noTrx(d, n) { return 'TRX' + String(d.getFullYear()).slice(2) + dua(d.getMonth() + 1) + dua(d.getDate()) + '-' + String(n).padStart(4, '0'); }
  function fmtWaktu(iso) { var d = new Date(iso); return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + dua(d.getHours()) + ':' + dua(d.getMinutes()); }

  // ---------- Foto produk ----------
  function ilustrasi(p) {
    var src = p.foto || KONFIG.fotoProduk[p.nama] || KONFIG.fotoContoh;
    return '<img class="ilus foto-produk" src="' + esc(src) + '" alt="' + esc(p.nama || '') + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + esc(KONFIG.fotoContoh) + '\'">';
  }
  function kecilkanFoto(file, cb) {
    var r = new FileReader();
    r.onload = function () { var im = new Image(); im.onload = function () { var k = Math.min(1, 400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.8)); }; im.onerror = function () { toast('Berkas bukan gambar'); }; im.src = r.result; };
    r.readAsDataURL(file);
  }
  function inisial(s) { return s.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  var tTimer;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('tampil'); clearTimeout(tTimer); tTimer = setTimeout(function () { t.classList.remove('tampil'); }, 2200); }
  function unduh(nama, isi, tipe) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([isi], { type: tipe }));
    a.download = nama; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function csvSel(v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function parseCSV(teks) {
    var baris = [], sel = '', row = [], kutip = false;
    for (var i = 0; i < teks.length; i++) {
      var c = teks[i];
      if (kutip) {
        if (c === '"' && teks[i + 1] === '"') { sel += '"'; i++; }
        else if (c === '"') kutip = false; else sel += c;
      } else if (c === '"') kutip = true;
      else if (c === ',') { row.push(sel); sel = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && teks[i + 1] === '\n') i++; row.push(sel); baris.push(row); row = []; sel = ''; }
      else sel += c;
    }
    if (sel || row.length) { row.push(sel); baris.push(row); }
    return baris.filter(function (r) { return r.join('').trim(); });
  }

  function teksStrukWA(trx) {
    var t = D.toko;
    var baris = ['*' + t.nama + '*', trx.id + ' · ' + fmtWaktu(trx.waktu), 'Kasir: ' + trx.kasir, '---'];
    trx.items.forEach(function (i) {
      baris.push(i.nama + (i.varian ? ' (' + i.varian + ')' : '') + ' ×' + i.qty + ' = ' + rp(i.harga * i.qty));
    });
    if (trx.catatan) baris.push('Catatan: ' + trx.catatan);
    baris.push('---', 'Subtotal: ' + rp(trx.subtotal));
    if (trx.diskon) baris.push('Diskon: -' + rp(trx.diskon));
    baris.push('*Total: ' + rp(trx.total) + '*', 'Bayar (' + trx.metode.toUpperCase() + '): ' + rp(trx.bayar));
    if (trx.metode === 'tunai') baris.push('Kembali: ' + rp(trx.kembali));
    if (t.footer) baris.push('', t.footer);
    return 'https://wa.me/?text=' + encodeURIComponent(baris.join('\n'));
  }

  // ---------- Sesi kasir ----------
  var pengguna = null, pinBuffer = '', kasirDipilih = null;
  function isAdmin() { return pengguna && pengguna.peran === 'admin'; }

  function tampilMasuk() {
    $('#aplikasi').hidden = true; $('#layarMasuk').hidden = false;
    $$('[data-tema-nama]').forEach(function (e) { e.textContent = D.toko.nama; });
    kasirDipilih = D.kasir[0]; pinBuffer = '';
    $('#daftarKasir').innerHTML = D.kasir.map(function (k) {
      var desc = k.peran === 'admin' ? 'Akses Penuh' : 'Kasir POS';
      return '<button type="button" data-id="' + k.id + '" class="rounded-2xl border px-3.5 py-2.5 text-left transition">' +
        '<span class="block text-xs font-extrabold">' + esc(k.nama) + '</span>' +
        '<span class="mt-0.5 block text-[11px] opacity-80">' + desc + '</span></button>';
    }).join('');
    function gayaKasir() {
      $$('#daftarKasir button').forEach(function (b) {
        var on = kasirDipilih && b.dataset.id === kasirDipilih.id;
        b.className = on
          ? 'aktif rounded-2xl border border-emerald-600 bg-emerald-600 px-3.5 py-2.5 text-left text-white shadow-md shadow-emerald-600/20 ring-2 ring-emerald-600/20 transition'
          : 'rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-slate-700 transition hover:border-emerald-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-emerald-500';
      });
    }
    $$('#daftarKasir button').forEach(function (b) {
      b.onclick = function () { kasirDipilih = D.kasir.find(function (k) { return k.id === b.dataset.id; }); pinBuffer = ''; tampilMasuk.titik(); gayaKasir(); };
    });
    gayaKasir();
    tampilMasuk.titik();
  }
  tampilMasuk.titik = function () { $$('#pinTitik i').forEach(function (i, n) { i.classList.toggle('isi', n < pinBuffer.length); }); };
  function ketikPin(k) {
    if (k === 'hapus') pinBuffer = pinBuffer.slice(0, -1);
    else if (k === 'bersih') pinBuffer = '';
    else if (pinBuffer.length < 4) pinBuffer += k;
    tampilMasuk.titik();
    if (pinBuffer.length === 4) {
      if (kasirDipilih && kasirDipilih.pin === pinBuffer) { masuk(kasirDipilih); }
      else { var t = $('#pinTitik'); t.classList.add('salah'); toast('PIN tidak cocok untuk ' + (kasirDipilih ? kasirDipilih.nama : 'akun ini')); setTimeout(function () { t.classList.remove('salah'); pinBuffer = ''; tampilMasuk.titik(); }, 350); }
    }
  }
  function masuk(k) {
    pengguna = k; try { sessionStorage.setItem('kasir-sesi', k.id); } catch (e) {}
    $('#layarMasuk').hidden = true; $('#aplikasi').hidden = false;
    var labelKasir = k.nama + ' (' + (k.peran === 'admin' ? 'Akses Penuh' : 'Kasir') + ')';
    $('#namaKasir').textContent = labelKasir;
    var km = $('#namaKasirMobile'); if (km) km.textContent = labelKasir;
    $$('[data-tema-nama]').forEach(function (e) { e.textContent = D.toko.nama; });
    $$('[data-hal="produk"],[data-hal="atur"]').forEach(function (b) { b.hidden = !isAdmin(); });
    var tg = $('#tglHariIni'); if (tg) tg.textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var av = $('#avatarKasir'); if (av) av.textContent = inisial(k.nama);
    buka('kasir');
  }

  // ---------- Navigasi ----------
  function buka(hal) {
    $$('.hal').forEach(function (s) { s.classList.toggle('aktif', s.id === 'hal-' + hal); });
    try { $('main').scrollTop = 0; } catch (e) {}
    $$('.nav').forEach(function (b) { b.classList.toggle('aktif', b.dataset.hal === hal); });
    ({ kasir: renderPOS, produk: renderKelola, riwayat: renderRiwayat, laporan: renderLaporan, atur: renderAtur })[hal]();
  }

  // ---------- POS ----------
  var keranjang = [], katAktif = 'Semua';
  function stokTerpakai(pid) { return keranjang.filter(function (i) { return i.pid === pid; }).reduce(function (s, i) { return s + i.qty; }, 0); }

  function renderPOS() {
    var kats = ['Semua'].concat(D.kategori);
    $('#chipKategori').innerHTML = kats.map(function (k) {
      var n = k === 'Semua' ? D.produk.length : D.produk.filter(function (p) { return p.kategori === k; }).length;
      var on = k === katAktif;
      return '<button type="button" class="chip shrink-0 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition ' +
        (on ? 'aktif border-emerald-600 bg-emerald-600 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300') +
        '" data-k="' + esc(k) + '" aria-pressed="' + on + '"><span>' + esc(k) + '</span><span class="rounded-full px-2 py-0.5 text-[11px] ' + (on ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400') + '">' + n + '</span></button>';
    }).join('');
    var q = $('#cariProduk').value.trim().toLowerCase();
    var clr = $('#btnClearCari'); if (clr) clr.hidden = !q;
    var list = D.produk.filter(function (p) { return (katAktif === 'Semua' || p.kategori === katAktif) && p.nama.toLowerCase().indexOf(q) > -1; });
    $('#gridProduk').innerHTML = list.length ? list.map(function (p) {
      var sisa = p.stok - stokTerpakai(p.id), diKer = stokTerpakai(p.id);
      var min = Math.min.apply(null, p.varian.map(function (v) { return v.harga; }));
      return '<button type="button" class="kartu-produk group flex flex-col gap-2.5 rounded-2xl border bg-white p-2.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 ' +
        (diKer ? 'border-emerald-500 ring-1 ring-emerald-500/40' : 'border-slate-200/90 dark:border-slate-800') +
        '" data-id="' + p.id + '"' + (sisa <= 0 ? ' disabled' : '') + ' aria-label="' + esc(p.nama) + ', ' + rp(min) + '">' +
        '<div class="thumb aspect-[5/4] w-full rounded-xl' + (sisa <= 0 ? ' grayscale' : '') + '">' + ilustrasi(p) +
        (diKer ? '<span class="absolute right-2 top-2 z-10 grid h-7 min-w-[28px] place-items-center rounded-full bg-emerald-600 px-2 text-xs font-extrabold text-white shadow">' + diKer + '</span>' : '') +
        (sisa <= 0 ? '<span class="absolute bottom-2 left-2 z-10 rounded-full bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-white dark:text-slate-900">Habis</span>' : '') +
        '</div>' +
        '<div class="px-1"><b class="line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">' + esc(p.nama) + '</b>' +
        '<span class="mt-0.5 block text-xs ' + (sisa <= 5 ? 'font-bold text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400') + '">' +
        (sisa <= 0 ? 'Stok habis' : (sisa <= 5 ? 'Sisa ' : 'Stok ') + sisa) + (p.varian.length > 1 ? ' · ' + p.varian.length + ' varian' : '') + '</span></div>' +
        '<div class="mt-auto flex items-center justify-between gap-2 px-1 pt-1">' +
        '<span class="text-sm font-extrabold text-slate-900 dark:text-white">' + (p.varian.length > 1 ? '<small class="font-medium text-slate-400">mulai </small>' : '') + rp(min) + '</span>' +
        '<span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-600 text-white transition group-hover:bg-emerald-500" aria-hidden="true"><svg viewBox="0 0 24 24" class="h-4 w-4"><path d="M12 5v14M5 12h14"/></svg></span>' +
        '</div></button>';
    }).join('') : '<div class="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-14 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400"><svg viewBox="0 0 24 24" class="mb-2 h-9 w-9 opacity-60"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><b class="text-sm text-slate-700 dark:text-slate-200">Produk tidak ditemukan</b><span class="text-xs">Coba kata kunci lain atau pilih kategori "Semua".</span></div>';
    renderKeranjang();
  }

  function tambahKeKeranjang(p, v) {
    if (p.stok - stokTerpakai(p.id) <= 0) return toast('Stok ' + p.nama + ' habis');
    var ada = keranjang.find(function (i) { return i.pid === p.id && i.varian === v.nama; });
    if (ada) ada.qty++; else keranjang.push({ pid: p.id, nama: p.nama, varian: v.nama, harga: v.harga, qty: 1 });
    renderPOS();
    var c = $('.kartu-produk[data-id="' + p.id + '"]'); if (c) c.classList.add('bump');
    ['#kerJumlah', '#fabKeranjang'].forEach(function (q) { var e = $(q); if (e) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } });
  }

  function hitung() {
    var sub = keranjang.reduce(function (s, i) { return s + i.harga * i.qty; }, 0);
    var nilai = Math.max(0, parseFloat($('#inDiskon').value) || 0);
    var dis = $('#tipeDiskon').value === 'persen' ? Math.round(sub * Math.min(nilai, 100) / 100) : Math.min(nilai, sub);
    return { subtotal: sub, diskon: dis, total: sub - dis };
  }

  function renderKeranjang() {
    var h = hitung(), jml = keranjang.reduce(function (s, i) { return s + i.qty; }, 0);
    $('#kerDaftar').innerHTML = keranjang.length ? keranjang.map(function (i, n) {
      var p = D.produk.find(function (x) { return x.id === i.pid; }) || { nama: i.nama, kategori: '', varian: [] };
      return '<li class="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 py-3">' +
        '<span class="thumb h-12 w-12 rounded-xl">' + ilustrasi(p) + '</span>' +
        '<span class="min-w-0"><span class="block truncate text-sm font-bold text-slate-900 dark:text-white">' + esc(i.nama) + '</span><span class="block text-xs text-slate-500 dark:text-slate-400">' + esc(i.varian) + ' · ' + rp(i.harga) + '</span></span>' +
        '<span class="flex flex-col items-end gap-1.5"><b class="text-sm font-bold text-slate-900 dark:text-white">' + rp(i.harga * i.qty) + '</b>' +
        '<span class="inline-flex items-center gap-1 rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">' +
        '<button type="button" data-n="' + n + '" data-d="-1" aria-label="Kurangi ' + esc(i.nama) + '" class="grid h-7 w-7 place-items-center rounded-full bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-700 dark:text-slate-100"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5"><path d="M6 12h12"/></svg></button>' +
        '<span class="min-w-[22px] text-center text-xs font-extrabold" aria-live="polite">' + i.qty + '</span>' +
        '<button type="button" data-n="' + n + '" data-d="1" aria-label="Tambah ' + esc(i.nama) + '" class="grid h-7 w-7 place-items-center rounded-full bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-700 dark:text-slate-100"><svg viewBox="0 0 24 24" class="h-3.5 w-3.5"><path d="M12 6v12M6 12h12"/></svg></button>' +
        '</span></span></li>';
    }).join('') : '<li class="flex flex-col items-center justify-center py-12 text-center text-slate-400"><svg viewBox="0 0 64 64" class="mb-2 h-14 w-14 opacity-50" aria-hidden="true"><rect x="14" y="10" width="36" height="46" rx="6"/><path d="M22 22h20M22 30h20M22 38h12"/></svg><b class="text-sm text-slate-700 dark:text-slate-200">Belum ada pesanan</b><span class="text-xs">Ketuk menu di kiri untuk menambah.</span></li>';
    $('#kerNomor').textContent = '#' + String((D.nomor || 0) + 1).padStart(4, '0');
    $('#kerJumlah').textContent = jml + ' item';
    $('#kSubtotal').textContent = rp(h.subtotal);
    $('#kTotal').textContent = rp(h.total);
    $('#btnBayar').disabled = !keranjang.length;
    $('#fabJumlah').textContent = jml; $('#fabTotal').textContent = rp(h.total);
    var kd = $('#kDiskonBaris'); if (kd) kd.classList.toggle('ada', h.diskon > 0);
  }

  function dialog(html, siap) {
    var d = $('#dlg'); $('#dlgIsi').innerHTML = html;
    if (!d.open) d.showModal();
    if (siap) siap($('#dlgIsi'));
    return d;
  }
  function tutupDialog() { var d = $('#dlg'); if (d.open) d.close(); }

  function pilihVarian(p) {
    if (p.varian.length === 1) return tambahKeKeranjang(p, p.varian[0]);
    dialog('<h3 class="mb-3 text-lg font-bold">' + esc(p.nama) + '</h3><div class="grid gap-2">' + p.varian.map(function (v, i) {
      return '<button type="button" data-i="' + i + '" class="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-bold transition hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-emerald-500"><span>' + esc(v.nama) + '</span><span>' + rp(v.harga) + '</span></button>';
    }).join('') + '</div><div class="mt-4 flex justify-end"><button class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold dark:border-slate-700" value="batal">Batal</button></div>', function (f) {
      $$('[data-i]', f).forEach(function (b) { b.onclick = function () { tambahKeKeranjang(p, p.varian[+b.dataset.i]); tutupDialog(); }; });
    });
  }

  function dialogBayar() {
    var h = hitung();
    var cepat = [h.total, Math.ceil(h.total / 5000) * 5000, Math.ceil(h.total / 10000) * 10000, Math.ceil(h.total / 50000) * 50000, 100000]
      .filter(function (v, i, a) { return v >= h.total && a.indexOf(v) === i; }).slice(0, 4);
    var IK = {
      tunai: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/></svg>',
      qris: '<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>',
      transfer: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/></svg>'
    };
    var pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'hapus'];
    dialog('<div class="bayar grid gap-5 md:grid-cols-2"><div class="flex flex-col gap-3.5"><div class="flex items-baseline justify-between gap-2"><h3 class="text-lg font-extrabold">Pembayaran</h3><span class="text-xs text-slate-500 dark:text-slate-400">' + keranjang.reduce(function (s, i) { return s + i.qty; }, 0) + ' item' + (h.diskon ? ' · diskon ' + rp(h.diskon) : '') + '</span></div>' +
      '<div class="rounded-2xl bg-emerald-600 p-4 text-white"><small class="block text-xs font-semibold text-emerald-100">Total tagihan</small><b class="text-3xl font-extrabold tracking-tight">' + rp(h.total) + '</b></div>' +
      '<div class="metode grid grid-cols-3 gap-2" role="radiogroup" aria-label="Metode bayar">' + ['tunai', 'qris', 'transfer'].map(function (m, i) {
        return '<label class="relative flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-200 p-2 text-xs font-bold transition dark:border-slate-700"><input type="radio" name="metode" value="' + m + '"' + (i ? '' : ' checked') + '>' + IK[m] + '<span>' + { tunai: 'Tunai', qris: 'QRIS', transfer: 'Transfer' }[m] + '</span></label>';
      }).join('') + '</div>' +
      '<div id="areaQris" class="rounded-2xl bg-white p-3 text-center text-slate-600" hidden><img src="qris.svg" alt="QRIS toko" class="mx-auto h-44 w-44"><p class="mt-2 text-xs">Minta pelanggan memindai, cek notifikasi masuk, lalu selesaikan.</p></div>' +
      '<div id="areaTransfer" hidden class="rounded-2xl bg-slate-100 p-3.5 text-sm dark:bg-slate-800"><small class="block text-xs text-slate-500 dark:text-slate-400">Rekening tujuan</small><b class="block font-bold">' + esc(D.toko.rekening || 'Atur nomor rekening di Pengaturan') + '</b><p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Cek mutasi sebelum menyelesaikan.</p></div>' +
      '<div class="kembali mt-auto flex items-center justify-between rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200" id="kembali"><span>Kembalian</span><b>Rp0</b></div></div>' +
      '<div class="flex flex-col gap-3" id="areaTunai"><label class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/70"><small class="block text-xs font-bold text-slate-500 dark:text-slate-400">Uang diterima</small><div class="mt-1 flex items-baseline gap-2"><span class="text-lg font-bold text-slate-400">Rp</span><input id="inBayar" type="number" inputmode="numeric" min="0" value="' + h.total + '" class="w-full bg-transparent text-3xl font-extrabold focus:outline-none"></div></label>' +
      '<div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">' + cepat.map(function (v) {
        return '<button type="button" data-v="' + v + '" class="rounded-xl border border-amber-300/70 bg-amber-50 px-2 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-200">' + (v === h.total ? 'Uang pas' : rp(v)) + '</button>';
      }).join('') + '</div>' +
      '<div class="numpad grid grid-cols-3 gap-2">' + pad.map(function (k) {
        return '<button type="button" data-np="' + k + '" aria-label="' + (k === 'hapus' ? 'Hapus angka' : k) + '" class="grid min-h-[50px] place-items-center rounded-xl border border-slate-200 bg-white text-lg font-bold transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">' + (k === 'hapus' ? '<svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7z"/><path d="M13 9l5 6M18 9l-5 6"/></svg>' : k) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800 md:col-span-2"><button class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold dark:border-slate-700" value="batal">Batal</button><button class="flex-1 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-500 md:max-w-sm" type="button" id="btnSelesai">Selesaikan Pembayaran</button></div></div>', function (f) {
        var inB = $('#inBayar', f), baru = true;
        function upd() {
          var m = $('input[name=metode]:checked', f).value;
          $('#areaTunai', f).hidden = m !== 'tunai'; $('#areaQris', f).hidden = m !== 'qris'; $('#areaTransfer', f).hidden = m !== 'transfer';
          $('.bayar', f).classList.toggle('md:grid-cols-2', m === 'tunai');
          var k = (parseFloat(inB.value) || 0) - h.total, el = $('#kembali', f);
          el.hidden = m !== 'tunai';
          el.className = 'kembali mt-auto flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold ' + (k < 0 ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300' : 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200');
          el.innerHTML = '<span>' + (k < 0 ? 'Kurang' : 'Kembalian') + '</span><b class="text-lg">' + rp(Math.abs(k)) + '</b>';
        }
        $$('input[name=metode]', f).forEach(function (r) { r.onchange = upd; });
        inB.oninput = function () { baru = false; upd(); };
        $$('[data-v]', f).forEach(function (b) { b.onclick = function () { inB.value = b.dataset.v; baru = true; upd(); }; });
        $('.numpad', f).onclick = function (e) {
          var b = e.target.closest('[data-np]'); if (!b) return;
          var v = baru ? '' : String(inB.value || ''); baru = false;
          if (b.dataset.np === 'hapus') v = v.slice(0, -1); else if (v.length < 10) v = (v + b.dataset.np).replace(/^0+(?=\d)/, '');
          inB.value = v || 0; upd();
        };
        $('#btnSelesai', f).onclick = function () {
          var m = $('input[name=metode]:checked', f).value;
          var bayar = m === 'tunai' ? (parseFloat(inB.value) || 0) : h.total;
          if (bayar < h.total) { var k = $('#kembali', f); k.classList.remove('bump'); void k.offsetWidth; k.classList.add('bump'); return toast('Uang diterima masih kurang'); }
          selesaikan(m, bayar);
        };
        upd();
      });
  }

  function selesaikan(metode, bayar) {
    var h = hitung(), w = new Date(), catEl = $('#inCatatan'), catatan = catEl ? catEl.value.trim() : '';
    D.nomor = (D.nomor || 0) + 1;
    var trx = { id: noTrx(w, D.nomor), waktu: w.toISOString(), kasir: pengguna.nama, items: keranjang.map(function (i) { return Object.assign({}, i); }), subtotal: h.subtotal, diskon: h.diskon, total: h.total, metode: metode, bayar: bayar, kembali: bayar - h.total, catatan: catatan };
    trx.items.forEach(function (i) { var p = D.produk.find(function (x) { return x.id === i.pid; }); if (p) p.stok = Math.max(0, p.stok - i.qty); });
    D.transaksi.push(trx); simpan();
    keranjang = []; $('#inDiskon').value = 0; if (catEl) catEl.value = ''; $('#panelKeranjang').classList.remove('buka');
    dialog('<div class="grid justify-items-center gap-3 text-center"><svg class="centang" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h3 class="text-xl font-extrabold">Transaksi Berhasil</h3><div class="w-full rounded-2xl bg-emerald-600 p-4 text-white"><small class="block text-xs font-semibold text-emerald-100">' + { tunai: 'Tunai', qris: 'QRIS', transfer: 'Transfer' }[metode] + '</small><b class="text-3xl font-extrabold">' + rp(trx.total) + '</b></div></div>' +
      (metode === 'tunai' ? '<div class="mt-3 flex items-center justify-between rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200"><span>Kembalian</span><b class="text-lg">' + rp(trx.kembali) + '</b></div>' : '') +
      '<p class="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">' + trx.id + '</p>' +
      '<div class="mt-4 flex flex-wrap justify-end gap-2"><button class="rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold dark:border-slate-700" type="button" id="btnCetak">Cetak Struk</button><a class="rounded-xl border border-emerald-600/30 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" href="' + teksStrukWA(trx) + '" target="_blank" rel="noopener">Kirim WA</a><button class="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white" value="ok">Transaksi Baru</button></div>', function (f) {
        $('#btnCetak', f).onclick = function () { cetak(trx); };
      });
    renderPOS();
  }

  // ---------- Struk 58mm ----------
  function cetak(trx) {
    var t = D.toko;
    $('#struk').innerHTML = '<div class="tengah">' + (KONFIG.logo ? '<img class="struk-logo" src="' + esc(KONFIG.logo) + '" alt="" onerror="this.style.display=\'none\'">' : '') + '<h4>' + esc(t.nama) + '</h4>' + (t.alamat ? '<div>' + esc(t.alamat) + '</div>' : '') + (t.telp ? '<div>' + esc(t.telp) + '</div>' : '') + '</div>' +
      '<div class="gr"></div><div>' + trx.id + '</div><div>' + fmtWaktu(trx.waktu) + '</div><div>Kasir: ' + esc(trx.kasir) + '</div>' +
      (trx.catatan ? '<div>Catatan: ' + esc(trx.catatan) + '</div>' : '') + '<div class="gr"></div>' +
      trx.items.map(function (i) { return '<div>' + esc(i.nama) + (i.varian ? ' (' + esc(i.varian) + ')' : '') + '</div><div class="br"><span>' + i.qty + ' x ' + rp(i.harga) + '</span><span>' + rp(i.qty * i.harga) + '</span></div>'; }).join('') +
      '<div class="gr"></div><div class="br"><span>Subtotal</span><span>' + rp(trx.subtotal) + '</span></div>' +
      (trx.diskon ? '<div class="br"><span>Diskon</span><span>-' + rp(trx.diskon) + '</span></div>' : '') +
      '<div class="br"><b>TOTAL</b><b>' + rp(trx.total) + '</b></div>' +
      '<div class="br"><span>' + trx.metode.toUpperCase() + '</span><span>' + rp(trx.bayar) + '</span></div>' +
      (trx.metode === 'tunai' ? '<div class="br"><span>Kembali</span><span>' + rp(trx.kembali) + '</span></div>' : '') +
      '<div class="gr"></div><div class="tengah">' + esc(t.footer) + '</div>';
    window.print();
  }

  // ---------- Kelola produk ----------
  function renderKelola() {
    var q = $('#cariKelola').value.trim().toLowerCase();
    var fs = $('#filterStok') ? $('#filterStok').value : 'semua';
    var list = D.produk.filter(function (p) {
      if (p.nama.toLowerCase().indexOf(q) < 0) return false;
      if (fs === 'tipis') return p.stok > 0 && p.stok <= 5;
      if (fs === 'habis') return p.stok <= 0;
      return true;
    });
    $('#tabelProduk').innerHTML = '<thead class="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400"><tr><th class="px-4 py-3">Produk</th><th class="px-4 py-3">Kategori</th><th class="px-4 py-3">Varian &amp; Harga</th><th class="px-4 py-3">Stok</th><th class="px-4 py-3 text-right">Aksi</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800">' +
      (list.map(function (p) {
        var badge = p.stok <= 0
          ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
          : (p.stok <= 5 ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300');
        return '<tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"><td class="px-4 py-3 font-bold text-slate-900 dark:text-white">' + esc(p.nama) + '</td><td class="px-4 py-3 text-slate-600 dark:text-slate-300">' + esc(p.kategori) + '</td><td class="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">' + p.varian.map(function (v) { return esc(v.nama) + ' <b>' + rp(v.harga) + '</b>'; }).join('<br>') + '</td>' +
          '<td class="px-4 py-3"><span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ' + badge + '">' + p.stok + '</span></td>' +
          '<td class="whitespace-nowrap px-4 py-3 text-right"><button class="mr-2 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400" data-stok="' + p.id + '">+Stok</button><button class="text-xs font-bold text-slate-600 hover:underline dark:text-slate-300" data-edit="' + p.id + '">Ubah</button></td></tr>';
      }).join('') || '<tr><td colspan="5" class="px-4 py-10 text-center text-xs text-slate-500">Belum ada produk yang cocok.</td></tr>') + '</tbody>';
  }

  function formTambahStok(p) {
    dialog('<h3 class="mb-1 text-lg font-extrabold">Tambah Stok</h3><p class="mb-4 text-xs text-slate-500 dark:text-slate-400">' + esc(p.nama) + ' · Stok saat ini: <b>' + p.stok + '</b></p>' +
      '<div class="mb-3 flex flex-wrap gap-2">' + [5, 10, 25, 50].map(function (n) {
        return '<button type="button" data-add="' + n + '" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800">+' + n + '</button>';
      }).join('') + '</div>' +
      '<label class="grid gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">Jumlah tambah<input id="inStokTambah" type="number" value="10" min="1" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"></label>' +
      '<div class="mt-4 flex justify-end gap-2"><button class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold dark:border-slate-700" value="batal">Batal</button><button type="button" id="btnSimpanStok" class="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white">Tambahkan</button></div>', function (f) {
        var inp = $('#inStokTambah', f);
        $$('[data-add]', f).forEach(function (b) { b.onclick = function () { inp.value = b.dataset.add; }; });
        $('#btnSimpanStok', f).onclick = function () {
          var n = parseInt(inp.value, 10) || 0;
          if (n <= 0) return toast('Masukkan jumlah yang valid');
          p.stok = Math.max(0, p.stok + n); simpan(); tutupDialog(); renderKelola(); toast('Stok ' + p.nama + ' jadi ' + p.stok);
        };
      });
  }

  function formProduk(p) {
    var baru = !p; p = p || { nama: '', kategori: D.kategori[0] || '', stok: 0, varian: [{ nama: 'Reguler', harga: 0 }] };
    function barisV(v) { return '<div class="varian-baris grid grid-cols-[1fr_110px_38px] gap-2"><input placeholder="Nama varian" value="' + esc(v.nama) + '" required class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"><input type="number" min="0" placeholder="Harga" value="' + v.harga + '" required class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"><button type="button" aria-label="Hapus varian" class="rounded-xl border border-slate-200 text-base dark:border-slate-700">×</button></div>'; }
    dialog('<h3 class="mb-4 text-lg font-extrabold">' + (baru ? 'Tambah' : 'Ubah') + ' Produk</h3><div class="grid gap-3">' +
      '<label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Nama<input id="fNama" required value="' + esc(p.nama) + '" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"></label>' +
      '<div class="grid grid-cols-2 gap-3"><label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Kategori<select id="fKat" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">' + D.kategori.map(function (k) { return '<option' + (k === p.kategori ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></label>' +
      '<label class="grid gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Stok<input id="fStok" type="number" min="0" value="' + p.stok + '" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"></label></div>' +
      '<div class="flex flex-wrap items-center gap-3"><span class="thumb h-14 w-14 shrink-0 rounded-xl" id="fFotoPra">' + (p.foto ? '<img class="ilus foto-produk" src="' + esc(p.foto) + '" alt="">' : '<img class="ilus foto-produk opacity-40" src="' + esc(KONFIG.fotoContoh) + '" alt="">') + '</span><label class="grid flex-1 gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Foto produk (opsional)<input id="fFoto" type="file" accept="image/*" class="text-xs"></label><button type="button" class="text-xs font-semibold text-red-600" id="fFotoHapus">Hapus foto</button></div>' +
      '<div><b class="text-xs font-bold text-slate-700 dark:text-slate-300">Varian &amp; Harga</b><div id="fVarian" class="mt-2 grid gap-2">' + p.varian.map(barisV).join('') + '</div>' +
      '<button type="button" class="mt-2 text-xs font-bold text-emerald-600 dark:text-emerald-400" id="fTambahV">+ Tambah varian</button></div></div>' +
      '<div class="mt-5 flex flex-wrap justify-end gap-2">' + (baru ? '' : '<button type="button" class="mr-auto rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-400" id="fHapus">Hapus</button>') +
      '<button class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold dark:border-slate-700" value="batal" formnovalidate>Batal</button><button class="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white" type="button" id="fSimpan">Simpan</button></div>', function (f) {
        function ikatHapus() { $$('.varian-baris button', f).forEach(function (b) { b.onclick = function () { if ($$('.varian-baris', f).length > 1) b.parentNode.remove(); }; }); }
        ikatHapus();
        var fotoBaru = p.foto || '';
        $('#fFoto', f).onchange = function () { var fl = this.files[0]; if (fl) kecilkanFoto(fl, function (u) { fotoBaru = u; $('#fFotoPra', f).innerHTML = '<img class="ilus foto-produk" src="' + u + '" alt="">'; }); };
        $('#fFotoHapus', f).onclick = function () { fotoBaru = ''; $('#fFoto', f).value = ''; $('#fFotoPra', f).innerHTML = ''; };
        $('#fTambahV', f).onclick = function () { $('#fVarian', f).insertAdjacentHTML('beforeend', barisV({ nama: '', harga: 0 })); ikatHapus(); };
        if (!baru) $('#fHapus', f).onclick = function () { if (confirm('Hapus ' + p.nama + '?')) { D.produk = D.produk.filter(function (x) { return x.id !== p.id; }); simpan(); tutupDialog(); renderKelola(); } };
        $('#fSimpan', f).onclick = function () {
          var nama = $('#fNama', f).value.trim();
          var varian = $$('.varian-baris', f).map(function (r) { var i = $$('input', r); return { nama: i[0].value.trim() || 'Reguler', harga: Math.max(0, +i[1].value || 0) }; });
          if (!nama) return toast('Nama produk wajib diisi');
          if (!D.kategori.length) return toast('Buat kategori dulu');
          var data = { nama: nama, kategori: $('#fKat', f).value, stok: Math.max(0, parseInt($('#fStok', f).value, 10) || 0), foto: fotoBaru, varian: varian };
          if (baru) D.produk.push(Object.assign({ id: uid() }, data)); else Object.assign(p, data);
          simpan(); tutupDialog(); renderKelola(); toast('Produk disimpan');
        };
      });
  }

  function formKategori() {
    function isi() {
      return '<h3 class="mb-3 text-lg font-extrabold">Kategori</h3><ul class="divide-y divide-dashed divide-slate-200 dark:divide-slate-800">' + D.kategori.map(function (k, i) {
        var n = D.produk.filter(function (p) { return p.kategori === k; }).length;
        return '<li class="flex items-center justify-between py-2.5 text-sm"><span><b>' + esc(k) + '</b> <span class="text-xs text-slate-500">(' + n + ' produk)</span></span><button type="button" class="text-xs font-bold text-red-600 disabled:opacity-40" data-h="' + i + '"' + (n ? ' disabled title="Masih dipakai"' : '') + '>Hapus</button></li>';
      }).join('') + '</ul><div class="mt-3 flex gap-2"><input id="kBaru" placeholder="Kategori baru" class="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"><button type="button" class="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white dark:bg-emerald-600" id="kTambah">Tambah</button></div><div class="mt-4 flex justify-end"><button class="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white" value="ok">Selesai</button></div>';
    }
    function ikat(f) {
      $('#kTambah', f).onclick = function () { var v = $('#kBaru', f).value.trim(); if (v && D.kategori.indexOf(v) < 0) { D.kategori.push(v); simpan(); dialog(isi(), ikat); } };
      $$('[data-h]', f).forEach(function (b) { b.onclick = function () { D.kategori.splice(+b.dataset.h, 1); simpan(); dialog(isi(), ikat); }; });
    }
    dialog(isi(), ikat);
  }

  // ---------- Riwayat ----------
  function trxFilter() {
    var t = $('#filterTanggal').value;
    var q = $('#cariTrx') ? $('#cariTrx').value.trim().toLowerCase() : '';
    var mt = $('#filterMetode') ? $('#filterMetode').value : 'semua';
    return D.transaksi.filter(function (x) {
      if (t && tglKey(new Date(x.waktu)) !== t) return false;
      if (mt !== 'semua' && x.metode !== mt) return false;
      if (q) {
        var teks = (x.id + ' ' + x.kasir + ' ' + (x.catatan || '') + ' ' + x.items.map(function (i) { return i.nama; }).join(' ')).toLowerCase();
        if (teks.indexOf(q) < 0) return false;
      }
      return true;
    }).slice().reverse();
  }
  function renderRiwayat() {
    var list = trxFilter();
    $('#daftarTrx').innerHTML = list.length ? list.slice(0, 200).map(function (x) {
      return '<div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">' +
        '<div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><b class="text-sm font-extrabold text-slate-900 dark:text-white">' + x.id + '</b><span class="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">' + x.metode.toUpperCase() + '</span></div>' +
        '<div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">' + fmtWaktu(x.waktu) + ' · ' + esc(x.kasir) + ' · ' + x.items.reduce(function (s, i) { return s + i.qty; }, 0) + ' item</div>' +
        '<div class="mt-1 text-xs text-slate-700 dark:text-slate-300">' + x.items.map(function (i) { return esc(i.nama) + ' ×' + i.qty; }).join(', ') + '</div>' +
        (x.catatan ? '<div class="mt-1 text-xs italic text-emerald-700 dark:text-emerald-400">Catatan: ' + esc(x.catatan) + '</div>' : '') +
        '</div><div class="flex flex-col items-end gap-2"><b class="text-base font-extrabold text-slate-900 dark:text-white">' + rp(x.total) + '</b>' +
        '<div class="flex flex-wrap gap-1.5"><button class="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold hover:border-emerald-500 dark:border-slate-700" data-cetak="' + x.id + '">Cetak</button>' +
        '<a class="rounded-lg border border-emerald-600/30 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300" href="' + teksStrukWA(x) + '" target="_blank" rel="noopener">WA</a>' +
        (isAdmin() ? '<button class="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-400" data-hapus="' + x.id + '">Batalkan</button>' : '') +
        '</div></div></div>';
    }).join('') : '<div class="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-xs text-slate-500 dark:border-slate-700">Belum ada transaksi yang sesuai filter.</div>';
  }

  function eksporTrx() {
    var rows = [['id', 'waktu', 'kasir', 'produk', 'varian', 'qty', 'harga', 'subtotal_item', 'diskon_trx', 'total_trx', 'metode', 'catatan']];
    trxFilter().reverse().forEach(function (x) { x.items.forEach(function (i) { rows.push([x.id, x.waktu, x.kasir, i.nama, i.varian, i.qty, i.harga, i.qty * i.harga, x.diskon, x.total, x.metode, x.catatan || '']); }); });
    unduh('transaksi-' + ($('#filterTanggal').value || 'semua') + '.csv', '\ufeff' + rows.map(function (r) { return r.map(csvSel).join(','); }).join('\n'), 'text/csv');
  }

  // ---------- Laporan ----------
  var modeLap = 'hari';
  function ringkasan(list) {
    var omzet = 0, item = 0, perProduk = {}, metode = { tunai: 0, qris: 0, transfer: 0 };
    list.forEach(function (x) {
      omzet += x.total; metode[x.metode] = (metode[x.metode] || 0) + x.total;
      x.items.forEach(function (i) { item += i.qty; var k = i.nama; perProduk[k] = perProduk[k] || { nama: k, qty: 0, nilai: 0 }; perProduk[k].qty += i.qty; perProduk[k].nilai += i.qty * i.harga; });
    });
    var top = Object.keys(perProduk).map(function (k) { return perProduk[k]; }).sort(function (a, b) { return b.qty - a.qty || b.nilai - a.nilai; });
    return { omzet: omzet, trx: list.length, item: item, rata: list.length ? omzet / list.length : 0, top: top, metode: metode };
  }
  function renderLaporan() {
    var inp = $('#tglLaporan'); if (!inp.value) inp.value = tglKey(new Date());
    var t = new Date(inp.value + 'T00:00:00');
    var list = D.transaksi.filter(function (x) { var d = new Date(x.waktu); return modeLap === 'hari' ? tglKey(d) === inp.value : d.getFullYear() === t.getFullYear() && d.getMonth() === t.getMonth(); });
    var r = ringkasan(list);
    $('#kartuAngka').innerHTML =
      '<div class="rounded-2xl bg-emerald-600 p-4 text-white shadow-sm"><small class="text-xs font-semibold text-emerald-100">Omzet</small><b class="mt-1.5 block text-2xl font-extrabold">' + rp(r.omzet) + '</b></div>' +
      '<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"><small class="text-xs font-semibold text-slate-500 dark:text-slate-400">Transaksi</small><b class="mt-1.5 block text-2xl font-extrabold text-slate-900 dark:text-white">' + r.trx + '</b></div>' +
      '<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"><small class="text-xs font-semibold text-slate-500 dark:text-slate-400">Item Terjual</small><b class="mt-1.5 block text-2xl font-extrabold text-slate-900 dark:text-white">' + r.item + '</b></div>' +
      '<div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"><small class="text-xs font-semibold text-slate-500 dark:text-slate-400">Rata-rata / Struk</small><b class="mt-1.5 block text-2xl font-extrabold text-slate-900 dark:text-white">' + rp(r.rata) + '</b></div>';
    var batang = [];
    if (modeLap === 'hari') {
      $('#judulGrafik').textContent = 'Penjualan per jam';
      for (var j = 7; j <= 22; j++) batang.push({ l: j, v: 0 });
      list.forEach(function (x) { var h = new Date(x.waktu).getHours(); var b = batang.find(function (z) { return z.l === h; }); if (b) b.v += x.total; });
    } else {
      $('#judulGrafik').textContent = 'Penjualan per tanggal';
      var hari = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
      for (var d = 1; d <= hari; d++) batang.push({ l: d, v: 0 });
      list.forEach(function (x) { batang[new Date(x.waktu).getDate() - 1].v += x.total; });
    }
    var maks = Math.max.apply(null, batang.map(function (b) { return b.v; }).concat([1]));
    $('#grafik').innerHTML = batang.map(function (b, i) {
      var lbl = modeLap === 'bulan' && i % 5 !== 0 && b.l !== batang.length ? '&nbsp;' : b.l;
      return '<div class="kol flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5" title="' + b.l + ': ' + rp(b.v) + '"><div class="batang' + (b.v ? '' : ' nol') + '" style="height:' + (b.v / maks * 100) + '%"></div><small class="text-[10px] text-slate-500">' + lbl + '</small></div>';
    }).join('');
    $('#terlaris').innerHTML = r.top.slice(0, 7).map(function (p) { return '<li class="text-sm"><span class="truncate font-medium text-slate-800 dark:text-slate-200">' + esc(p.nama) + '</span><b class="text-slate-900 dark:text-white">' + p.qty + '×</b></li>'; }).join('') || '<li style="display:block" class="py-4 text-xs text-slate-500">Belum ada penjualan.</li>';
    $('#metodeRingkas').innerHTML = ['tunai', 'qris', 'transfer'].map(function (m) {
      return '<div class="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70"><small class="text-xs font-bold text-slate-500 dark:text-slate-400">' + m.toUpperCase() + '</small><b class="mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-white">' + rp(r.metode[m]) + '</b></div>';
    }).join('');
  }

  // ---------- Pengaturan ----------
  function renderAtur() {
    var f = $('#formToko');
    ['nama', 'alamat', 'telp', 'footer', 'rekening'].forEach(function (k) { f.elements[k].value = D.toko[k] || ''; });
    $('#daftarKasirAtur').innerHTML = D.kasir.map(function (k) {
      return '<li class="flex items-center justify-between py-2.5 text-sm"><span><b>' + esc(k.nama) + '</b> <span class="ml-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">' + k.peran + '</span></span>' +
        (k.id === pengguna.id ? '<span class="text-xs text-slate-400">sedang masuk</span>' : '<button class="text-xs font-bold text-red-600 hover:underline" data-hk="' + k.id + '">Hapus</button>') + '</li>';
    }).join('');
  }

  function eksporProdukCSV() {
    var rows = [['nama', 'kategori', 'stok', 'varian']].concat(D.produk.map(function (p) { return [p.nama, p.kategori, p.stok, p.varian.map(function (v) { return v.nama + ':' + v.harga; }).join('|')]; }));
    unduh('produk.csv', '\ufeff' + rows.map(function (r) { return r.map(csvSel).join(','); }).join('\n'), 'text/csv');
  }
  function imporProdukCSV(teks) {
    var rows = parseCSV(teks.replace(/^\ufeff/, ''));
    if (rows.length && /nama/i.test(rows[0][0])) rows.shift();
    var n = 0;
    rows.forEach(function (r) {
      var nama = (r[0] || '').trim(); if (!nama) return;
      var kat = (r[1] || 'Umum').trim();
      if (D.kategori.indexOf(kat) < 0) D.kategori.push(kat);
      var varian = (r[3] || 'Reguler:0').split('|').map(function (s) { var a = s.split(':'); return { nama: (a[0] || 'Reguler').trim(), harga: Math.max(0, parseInt(a[1], 10) || 0) }; });
      var ada = D.produk.find(function (p) { return p.nama.toLowerCase() === nama.toLowerCase(); });
      var data = { nama: nama, kategori: kat, stok: Math.max(0, parseInt(r[2], 10) || 0), varian: varian };
      if (ada) Object.assign(ada, data); else D.produk.push(Object.assign({ id: uid() }, data));
      n++;
    });
    simpan(); return n;
  }
  function bacaFile(input, cb) {
    var file = input.files[0]; if (!file) return;
    var r = new FileReader(); r.onload = function () { cb(String(r.result)); input.value = ''; }; r.readAsText(file);
  }

  // ---------- Event ----------
  function ikatEvent() {
    var pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'bersih', '0', 'hapus'];
    $('#padPin').innerHTML = pad.map(function (k) {
      var lbl = k === 'hapus' ? 'Hapus satu digit' : (k === 'bersih' ? 'Reset PIN' : k);
      var isi = k === 'hapus' ? '<svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7z"/><path d="M13 9l5 6M18 9l-5 6"/></svg>' : (k === 'bersih' ? '<span class="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Reset</span>' : k);
      return '<button type="button" data-k="' + k + '" aria-label="' + lbl + '" class="grid min-h-[50px] place-items-center rounded-xl border border-slate-200 bg-slate-50/80 text-lg font-bold text-slate-900 transition hover:border-emerald-500/60 hover:bg-emerald-50/70 active:scale-95 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:hover:bg-slate-700">' + isi + '</button>';
    }).join('');
    $('#padPin').onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) ketikPin(b.dataset.k); };

    document.addEventListener('keydown', function (e) {
      if (!$('#layarMasuk').hidden) {
        if (/^\d$/.test(e.key)) ketikPin(e.key);
        if (e.key === 'Backspace') ketikPin('hapus');
        if (e.key === 'Escape') ketikPin('bersih');
      } else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        var cp = $('#cariProduk'); if (cp && $('#hal-kasir').classList.contains('aktif')) { e.preventDefault(); cp.focus(); }
      }
    });

    ['#btnTemaMasuk', '#btnTemaApp', '#btnTemaMobile'].forEach(function (id) {
      var b = $(id); if (b) b.onclick = toggleTema;
    });

    $('#navBawah').innerHTML = $$('.samping .nav').map(function (b) {
      return '<button class="nav flex items-center justify-center rounded-xl font-semibold transition" data-hal="' + b.dataset.hal + '">' + b.querySelector('svg').outerHTML + '<span>' + b.querySelector('span').textContent + '</span></button>';
    }).join('');
    document.addEventListener('click', function (e) { var n = e.target.closest('.nav'); if (n) buka(n.dataset.hal); });

    function keluar() { pengguna = null; keranjang = []; try { sessionStorage.removeItem('kasir-sesi'); } catch (er) {} tampilMasuk(); }
    $('#btnKeluar').onclick = keluar;
    var km = $('#btnKeluarMobile'); if (km) km.onclick = keluar;

    $('#cariProduk').oninput = renderPOS;
    var clr = $('#btnClearCari'); if (clr) clr.onclick = function () { $('#cariProduk').value = ''; renderPOS(); $('#cariProduk').focus(); };
    $('#chipKategori').onclick = function (e) { var c = e.target.closest('.chip'); if (c) { katAktif = c.dataset.k; renderPOS(); } };
    $('#gridProduk').onclick = function (e) { var k = e.target.closest('.kartu-produk'); if (k) pilihVarian(D.produk.find(function (p) { return p.id === k.dataset.id; })); };
    $('#kerDaftar').onclick = function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      var it = keranjang[+b.dataset.n], d = +b.dataset.d;
      if (d > 0) { var p = D.produk.find(function (x) { return x.id === it.pid; }); if (p && p.stok - stokTerpakai(p.id) <= 0) return toast('Stok tidak cukup'); }
      it.qty += d; if (it.qty <= 0) keranjang.splice(+b.dataset.n, 1);
      renderPOS();
    };
    $('#inDiskon').oninput = renderKeranjang; $('#tipeDiskon').onchange = renderKeranjang;
    $('#btnKosongkan').onclick = function () { if (!keranjang.length) return; keranjang = []; renderPOS(); };
    $('#btnBayar').onclick = dialogBayar;
    $('#fabKeranjang').onclick = function () { $('#panelKeranjang').classList.toggle('buka'); };
    var tutupK = $('#btnTutupKeranjang'); if (tutupK) tutupK.onclick = function () { $('#panelKeranjang').classList.remove('buka'); };
    document.addEventListener('click', function (e) {
      var pk = $('#panelKeranjang');
      if (pk.classList.contains('buka') && !pk.contains(e.target) && !e.target.closest('#fabKeranjang') && !e.target.closest('dialog')) pk.classList.remove('buka');
    });

    $('#cariKelola').oninput = renderKelola;
    var fs = $('#filterStok'); if (fs) fs.onchange = renderKelola;
    $('#btnTambahProduk').onclick = function () { formProduk(null); };
    $('#btnKategori').onclick = formKategori;
    $('#tabelProduk').onclick = function (e) {
      var ed = e.target.closest('[data-edit]'), st = e.target.closest('[data-stok]');
      if (ed) formProduk(D.produk.find(function (p) { return p.id === ed.dataset.edit; }));
      if (st) formTambahStok(D.produk.find(function (x) { return x.id === st.dataset.stok; }));
    };

    $('#filterTanggal').onchange = renderRiwayat;
    var ct = $('#cariTrx'); if (ct) ct.oninput = renderRiwayat;
    var fm = $('#filterMetode'); if (fm) fm.onchange = renderRiwayat;
    $('#btnEksporTrx').onclick = eksporTrx;
    $('#daftarTrx').onclick = function (e) {
      var c = e.target.closest('[data-cetak]'), h = e.target.closest('[data-hapus]');
      if (c) cetak(D.transaksi.find(function (x) { return x.id === c.dataset.cetak; }));
      if (h && confirm('Batalkan transaksi ini? Stok akan dikembalikan.')) {
        var x = D.transaksi.find(function (t) { return t.id === h.dataset.hapus; });
        x.items.forEach(function (i) { var p = D.produk.find(function (q) { return q.id === i.pid; }); if (p) p.stok += i.qty; });
        D.transaksi = D.transaksi.filter(function (t) { return t !== x; }); simpan(); renderRiwayat(); toast('Transaksi dibatalkan');
      }
    };

    $('#segLaporan').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; modeLap = b.dataset.mode; $$('#segLaporan button').forEach(function (x) { x.classList.toggle('aktif', x === b); }); renderLaporan(); };
    $('#tglLaporan').onchange = renderLaporan;

    $('#formToko').onsubmit = function (e) {
      e.preventDefault(); var f = e.target;
      var namaLama = D.toko.nama;
      ['nama', 'alamat', 'telp', 'footer', 'rekening'].forEach(function (k) { D.toko[k] = f.elements[k].value.trim(); });
      if (D.toko.nama !== namaLama) D.toko.namaDariTema = false;
      simpan();
      $$('[data-tema-nama]').forEach(function (el) { el.textContent = D.toko.nama; });
      toast('Profil toko disimpan');
    };
    $('#formKasir').onsubmit = function (e) {
      e.preventDefault(); var f = e.target;
      D.kasir.push({ id: uid(), nama: f.elements.nama.value.trim(), pin: f.elements.pin.value, peran: f.elements.peran.value });
      simpan(); f.reset(); renderAtur(); toast('Kasir ditambahkan');
    };
    $('#daftarKasirAtur').onclick = function (e) { var b = e.target.closest('[data-hk]'); if (b && confirm('Hapus kasir ini?')) { D.kasir = D.kasir.filter(function (k) { return k.id !== b.dataset.hk; }); simpan(); renderAtur(); } };
    $('#btnBackup').onclick = function () { unduh('backup-kasir-' + tglKey(new Date()) + '.json', JSON.stringify(D, null, 1), 'application/json'); };
    $('#fileBackup').onchange = function () {
      bacaFile(this, function (t) {
        try { var x = JSON.parse(t); if (!x.produk || !x.kasir) throw 0; if (confirm('Timpa semua data dengan backup ini?')) { D = x; simpan(); toast('Backup dipulihkan'); tampilMasuk(); } }
        catch (er) { toast('File backup tidak valid'); }
      });
    };
    $('#btnEksporProduk').onclick = eksporProdukCSV;
    $('#fileCsv').onchange = function () { bacaFile(this, function (t) { toast(imporProdukCSV(t) + ' produk diimpor'); }); };
    $('#btnContoh').onclick = function () { if (confirm('Ganti data dengan data contoh?')) { D = dataContoh(); simpan(); tampilMasuk(); } };
    $('#btnReset').onclick = function () { if (confirm('Yakin hapus SEMUA data? Backup dulu ya.')) { D = dataKosong(); simpan(); toast('Data dikosongkan. PIN Admin: 2580 | Pengguna: 1379'); tampilMasuk(); } };
  }

  // ---------- Mulai ----------
  muat(); ikatEvent(); perbaruiLabelTema();
  var sesi = null; try { sesi = sessionStorage.getItem('kasir-sesi'); } catch (e) {}
  var k = sesi && D.kasir.find(function (x) { return x.id === sesi; });
  if (k) masuk(k); else if (/[?&]demo\b/.test(location.search)) { masuk(D.kasir[0]); [0, 0, 3, 8].forEach(function (i, n) { var p = D.produk[i]; if (p) tambahKeKeranjang(p, p.varian[n % p.varian.length]); }); } else tampilMasuk();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () {});

  window.__kasir = { hitung: hitung, ringkasan: ringkasan, parseCSV: parseCSV, imporProdukCSV: imporProdukCSV, data: function () { return D; }, tema: terapkanTema, keranjang: function () { return keranjang; }, tambah: tambahKeKeranjang, selesaikan: selesaikan };
})();
