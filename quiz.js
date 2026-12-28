/* Mesin latihan Cugo Academy. Soal ada di soal.js */
(() => {
  const bank = window.BANK_SOAL;
  if (!bank) return;
  const css = document.createElement('style');
  css.textContent = `
  .q-layer{position:fixed;inset:0;z-index:50;background:var(--bg);overflow:auto;padding:20px 16px 50px}
  .q-box{max-width:680px;margin:0 auto}
  .q-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;font-weight:800;font-size:14px}
  .q-card{background:#fff;border:1px solid var(--line);border-radius:17px;box-shadow:var(--shadow);padding:20px;margin-bottom:14px}
  .q-text{white-space:pre-line;font-size:15px;margin-bottom:14px}
  .q-opt{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:11px;padding:12px 14px;margin-bottom:9px;color:var(--ink);font-size:14px}
  .q-opt.on{border-color:var(--blue);background:#edf1ff}
  .q-row{display:flex;justify-content:space-between;gap:10px}
  .q-skor{font-size:44px;font-weight:900;letter-spacing:-1.5px;line-height:1.1}
  .q-tengah{text-align:center}
  .q-wrap{overflow-x:auto}
  .q-wrap th,.q-wrap td{padding:9px 4px}
  .q-wrap .btn-primary{padding:8px 10px;font-size:11px}
  .q-tabel{width:100%;border-collapse:collapse;font-size:12px}
  .q-tengah .q-tabel{white-space:normal}
  .q-tabel th,.q-tabel td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line)}
  .h-hero{background:linear-gradient(120deg,#3b2fc0,#6a52e8);color:#fff;border-radius:18px;padding:20px;margin-bottom:14px;text-align:center}
  .h-hero small{display:block;margin-top:8px;opacity:.85}.h-piala{font-size:36px}
  .h-dua{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center}
  .h-besar{font-size:38px;font-weight:900;letter-spacing:-1.5px;color:#14135a}.h-sedang{font-size:28px;font-weight:900}
  .h-hijau{background:#dcf7e6;color:#10793f;border-radius:14px;padding:14px;text-align:center}
  .h-ungu{display:flex;gap:12px;align-items:center;background:#e3defc;border-radius:17px;padding:18px;margin-bottom:14px;font-size:13px}
  .h-maskot{width:110px;flex:none}
  .h-pil{display:inline-block;background:#4a35d1;color:#fff;border-radius:20px;padding:6px 14px;margin-top:8px;font-weight:800}
  .h-grup{border-radius:9px;padding:8px 10px;margin-top:10px;font-weight:800}.h-g0{background:#dbe7ff;color:#163a9a}.h-g1{background:#eae4ff;color:#44289c}
  .h-baris{display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:7px 10px}
  .h-cincin{width:140px;height:140px;border-radius:50%;display:grid;place-items:center;margin:auto}
  .h-cincin>div{width:108px;height:108px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:19px}
  .h-kuning{background:#ffefcc;border-radius:17px;padding:16px;margin-bottom:14px;font-size:13px}
  .h-tombol{width:100%;border:0;border-radius:30px;background:#4a35d1;color:#fff;font-weight:800;padding:15px}
  .h-judul{margin:14px 0 8px}
  .q-ok{color:var(--green);font-weight:800}.q-no{color:#d24b4b;font-weight:800}`;
  document.head.appendChild(css);

  let layer, timer;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, cls, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const acak = a => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };

  function tutup() { clearInterval(timer); layer.remove(); layer = null; document.body.style.overflow = ''; }
  function layar(judul, kanan) {
    if (!layer) { layer = el('div', 'q-layer'); document.body.appendChild(layer); document.body.style.overflow = 'hidden'; }
    layer.textContent = ''; layer.scrollTop = 0;
    const box = el('div', 'q-box'), head = el('div', 'q-head');
    head.append(el('span', '', judul), kanan); box.append(head); layer.append(box);
    return box;
  }
  function daftar(jalur) {
    clearInterval(timer);
    const box = layar('Latihan ' + jalur, btn('Tutup', 'btn-primary', tutup));
    bank[jalur].forEach(paket => {
      const c = el('div', 'q-card');
      c.append(el('h3', '', paket.nama), el('p', 'q-text', paket.soal.length + ' soal · ' + paket.menit + ' menit'), btn('Mulai', 'btn-primary', () => kerjakan(jalur, paket)));
      box.append(c);
    });
  }
  function kerjakan(jalur, paket) {
    const soal = paket.soal.map(s => ({ ...s, urut: acak(s.o.map((_, i) => i)) }));
    const jawab = Array(soal.length).fill(null);
    const akhir = Date.now() + paket.menit * 60000;
    const jam = el('span');
    let no = 0;
    const sisa = () => Math.max(0, Math.ceil((akhir - Date.now()) / 1000));
    const detak = () => { const s = sisa(); jam.textContent = '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) selesai(); };
    function tampil() {
      const box = layar(paket.nama, jam), s = soal[no], c = el('div', 'q-card');
      c.append(el('div', 'eyebrow', 'Soal ' + (no + 1) + ' dari ' + soal.length), el('div', 'q-text', s.t));
      s.urut.forEach((asli, i) => c.append(btn('ABCDE'[i] + '. ' + s.o[asli], 'q-opt' + (jawab[no] === asli ? ' on' : ''), () => { jawab[no] = asli; tampil(); })));
      const row = el('div', 'q-row');
      row.append(
        btn(no ? '← Sebelumnya' : 'Keluar', 'btn-primary', () => { if (no) { no--; tampil(); } else if (confirm('Keluar dari latihan? Jawaban tidak disimpan.')) daftar(jalur); }),
        btn(no < soal.length - 1 ? 'Berikutnya →' : 'Selesai', 'btn-primary', () => {
          if (no < soal.length - 1) { no++; tampil(); return; }
          const kosong = jawab.filter(j => j === null).length;
          if (!kosong || confirm(kosong + ' soal belum dijawab. Selesaikan?')) selesai();
        }));
      box.append(c, row);
    }
    function selesai() {
      clearInterval(timer);
      const hasil = {
        waktu: Date.now(), jalur, paket: paket.nama, menit: paket.menit,
        detail: soal.map((q, i) => ({ t: q.t, o: q.o, j: q.j, p: q.p, pilih: jawab[i] }))
      };
      riwayat.unshift(hasil); riwayat.splice(50);
      try { localStorage.setItem(KUNCI, JSON.stringify(riwayat)); } catch (e) {}
      beranda();
      halamanHasil(hasil, () => daftar(jalur));
            if (window.NagaStreak) NagaStreak.selesai();
    }
    timer = setInterval(detak, 500); detak(); tampil();
  }

  const KUNCI = 'cugo-riwayat';
  let riwayat = [];
  try { riwayat = JSON.parse(localStorage.getItem(KUNCI)) || []; } catch (e) {}

  const jumlahBenar = h => h.detail.filter(d => d.pilih === d.j).length;
  const skor = h => (jumlahBenar(h) / h.detail.length * 1000).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tanggal = h => new Date(h.waktu).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const pesan = h => { const n = jumlahBenar(h) / h.detail.length; return n >= .8 ? '🏆 Luar Biasa!' : n >= .5 ? '👍 Bagus, terus tingkatkan!' : '💪 Ayo coba lagi!'; };

  const format = n => n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nilai = h => jumlahBenar(h) / h.detail.length * 1000;
  const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const IKON = { 'Penalaran Umum': '🧠', 'Pengetahuan & Pemahaman Umum': '🌐', 'Pemahaman Bacaan & Menulis': '📖', 'Pengetahuan Kuantitatif': '🧮', 'Literasi Bahasa Indonesia': '📝', 'Literasi Bahasa Inggris': '🔤', 'Penalaran Matematika': '∑', 'Matematika': '📐', 'Bahasa Indonesia': '📝', 'Bahasa Inggris': '🔤' };

  // Nilai TERAKHIR tiap subtes/mapel
  function rekap() {
    return Object.keys(bank).map(jalur => {
      const bagian = bank[jalur].map(p => ({ nama: p.nama, h: riwayat.find(r => r.jalur === jalur && r.paket === p.nama) }));
      const sudah = bagian.filter(b => b.h).map(b => b.h);
      return { jalur, bagian, sudah, rata: rata(sudah.map(nilai)) };
    });
  }
  function pembahasan(daftarHasil, kembali) {
    const box = layar('Pembahasan', btn('Kembali', 'btn-primary', kembali));
    daftarHasil.forEach(h => {
      box.append(el('h3', 'h-judul', h.jalur + ' · ' + h.paket));
      h.detail.forEach((d, i) => {
        const c = el('div', 'q-card'), ok = d.pilih === d.j;
        c.append(el('div', ok ? 'q-ok' : 'q-no', (i + 1) + '. ' + (ok ? 'Benar' : 'Salah')), el('div', 'q-text', d.t),
          el('p', '', 'Jawabanmu: ' + (d.pilih === null ? '(kosong)' : d.o[d.pilih])), el('p', 'q-ok', 'Kunci: ' + d.o[d.j]), el('p', '', 'Pembahasan: ' + d.p));
        box.append(c);
      });
    });
  }
  function halamanHasil(h, kembali) {
    const data = rekap(), semua = data.flatMap(d => d.sudah);
    const total = rata(semua.map(nilai)), jumlahBagian = data.reduce((a, d) => a + d.bagian.length, 0);
    const box = layar('Cugo Academy', btn('✕ Tutup', 'btn-primary', kembali));
    const kartu = (cls, ...isi) => { const c = el('div', cls); c.append(...isi); box.append(c); return c; };

    kartu('h-hero', el('div', 'h-piala', '🏆'), el('h2', '', 'Hasil Latihan'), el('p', '', h.jalur + ' · ' + h.paket),
      el('small', '', '📅 ' + new Date(h.waktu).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' }) + '  ·  🕘 ' + h.menit + ' menit'));

    const kiri = el('div'), kanan = el('div', 'h-hijau');
    kiri.append(el('b', '', 'Skor Total'), el('div', 'h-besar', format(total)), el('small', 'stat-label', '/ 1.000'));
    kanan.append(el('b', '', 'Progres'), el('div', 'h-sedang', semua.length + '/' + jumlahBagian), el('small', '', 'bagian selesai'));
    kartu('q-card h-dua', kiri, kanan);

    const semangat = el('div'), maskot = el('img', 'h-maskot');
    maskot.alt = 'Maskot Cugo'; maskot.onerror = () => maskot.remove(); maskot.src = 'maskot.png';
    semangat.append(el('h3', '', total >= 700 ? 'Mantap, Sobat Cugo!' : total >= 400 ? 'Bagus, Sobat Cugo!' : 'Ayo, Sobat Cugo!'),
      el('p', '', total >= 700 ? 'Skor kamu sudah sangat baik. Pertahankan!' : 'Pelajari pembahasannya, lalu coba lagi.'), el('span', 'h-pil', 'Semangat terus! 💪'));
    kartu('h-ungu', maskot, semangat);

    const rincian = kartu('q-card', el('h3', '', '📊 Rincian Nilai'));
    data.forEach((d, n) => {
      rincian.append(el('div', 'h-grup h-g' + n, d.jalur));
      d.bagian.forEach(b => { const r = el('div', 'h-baris'); r.append(el('span', '', (IKON[b.nama] || '•') + '  ' + b.nama), el('b', '', b.h ? format(nilai(b.h)) : '—')); rincian.append(r); });
      const t = el('div', 'h-baris h-grup h-g' + n); t.append(el('span', '', 'Rata-rata ' + d.jalur), el('b', '', d.rata === null ? '—' : format(d.rata))); rincian.append(t);
    });

    const cincin = el('div', 'h-cincin'), tengah = el('div'), legenda = el('div', 'h-legenda');
    cincin.style.background = 'conic-gradient(#2f6bf0 ' + total / 10 + '%, #dfe6fb 0)';
    tengah.append(el('b', '', format(total)), el('small', 'stat-label', 'Skor Total')); cincin.append(tengah);
    data.forEach(d => { const r = el('div', 'h-baris'); r.append(el('span', '', '● ' + d.jalur), el('b', '', d.rata === null ? '—' : format(d.rata))); legenda.append(r); });
    const grafik = el('div', 'h-dua'); grafik.append(cincin, legenda);
    kartu('q-card', el('h3', '', '📈 Grafik Performa'), grafik);

    const urut = semua.slice().sort((a, b) => nilai(b) - nilai(a));
    const lemah = urut[urut.length - 1];
    kartu('h-kuning', el('b', '', '💡 Analisis Hasil'), el('p', '', urut.length < 2
      ? 'Kerjakan lebih banyak bagian agar kekuatan dan kelemahanmu terlihat.'
      : nilai(urut[0]) === nilai(lemah) ? 'Nilaimu merata di semua bagian yang sudah dikerjakan.'
      : 'Terkuat: ' + urut[0].paket + ' (' + urut[0].jalur + '). Perlu latihan: ' + lemah.paket + ' (' + lemah.jalur + ').'));

    kartu('h-aksi', btn('Lihat Pembahasan Lengkap  ›', 'h-tombol', () => pembahasan(semua, () => halamanHasil(h, kembali))));
  }

  // Ringkasan dan riwayat di halaman depan
  function beranda() {
    if (!riwayat.length) return;
    let area = document.getElementById('hasil');
    if (!area) {
      area = el('section'); area.id = 'hasil'; area.style.marginTop = '24px';
      const bawah = document.getElementById('aktivitas');
      bawah.parentNode.insertBefore(area, bawah);
    }
    area.textContent = '';
    const ringkas = el('div', 'h-hero'), tabel = el('table', 'q-tabel'), wrap = el('div', 'q-wrap'), panel = el('div', 'panel');
    ringkas.append(el('h2', '', '🏆 ' + format(rata(rekap().flatMap(d => d.sudah).map(nilai))) + ' / 1.000'), el('p', '', 'Skor total kamu saat ini'),
      btn('Lihat Hasil Lengkap  ›', 'btn-white', () => halamanHasil(riwayat[0], tutup)));
    ringkas.style.marginBottom = '14px';
    riwayat.forEach(h => {
      const baris = tabel.insertRow(), info = baris.insertCell();
      info.append(el('div', '', h.jalur + ' · ' + h.paket), el('div', 'stat-label', tanggal(h) + ' · ' + h.detail.length + ' soal'));
      baris.insertCell().textContent = skor(h);
      baris.insertCell().append(btn('Detail', 'btn-primary', () => pembahasan([h], tutup)));
    });
    wrap.append(tabel); panel.append(el('h3', '', '🕘 Riwayat Latihan'), wrap);
    area.append(ringkas, panel);
    const progres = document.querySelectorAll('.stat-value')[2];
    if (progres) progres.textContent = riwayat.length + ' latihan';
    const jumlah = document.querySelector('.activity-score');
    if (jumlah) jumlah.textContent = riwayat.length + ' aktivitas';
  }
  beranda();

  // Tombol UTBK/TKA sekarang membuka latihan (menggantikan notifikasi "segera hadir")
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-feature]');
    if (!b || !bank[b.dataset.feature]) return;
    e.stopPropagation(); daftar(b.dataset.feature);
  }, true);
  document.querySelectorAll('[data-feature]').forEach(b => {
    if (!bank[b.dataset.feature]) return;
    b.textContent = 'Mulai latihan';
    const pill = b.closest('.exam-card').querySelector('.pill');
    if (pill) pill.textContent = 'TERSEDIA';
  });
  const stat = document.querySelector('.stat-value');
  if (stat) stat.textContent = Object.values(bank).flat().length + ' paket';
})();
