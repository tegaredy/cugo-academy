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
  .q-tabel{width:100%;border-collapse:collapse;font-size:12px;white-space:nowrap}
  .q-tengah .q-tabel{white-space:normal}
  .q-tabel th,.q-tabel td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--line)}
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
      lihatHasil(hasil, () => daftar(jalur));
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

  function kartuSkor(h) {
    const c = el('div', 'q-card q-tengah');
    c.append(el('p', '', h.jalur + ' · ' + h.paket), el('p', 'stat-label', tanggal(h) + ' · ' + h.detail.length + ' soal · ' + h.menit + ' menit'),
      el('p', 'stat-label', 'Skor Kamu'), el('div', 'q-skor', skor(h)), el('p', 'stat-label', 'dari 1000'),
      el('p', '', jumlahBenar(h) + ' benar dari ' + h.detail.length), el('p', 'q-ok', pesan(h)));
    return c;
  }
  function lihatHasil(h, kembali) {
    const box = layar('Hasil: ' + h.paket, btn('Kembali', 'btn-primary', kembali));
    box.append(kartuSkor(h));
    const gabungan = kartuTotal(h.jalur);
    if (gabungan) box.append(gabungan);
    h.detail.forEach((d, i) => {
      const c = el('div', 'q-card'), ok = d.pilih === d.j;
      c.append(el('div', ok ? 'q-ok' : 'q-no', (i + 1) + '. ' + (ok ? 'Benar' : 'Salah')), el('div', 'q-text', d.t),
        el('p', '', 'Jawabanmu: ' + (d.pilih === null ? '(kosong)' : d.o[d.pilih])), el('p', 'q-ok', 'Kunci: ' + d.o[d.j]), el('p', '', 'Pembahasan: ' + d.p));
      box.append(c);
    });
  }

  // Skor gabungan: nilai TERAKHIR tiap subtes/mapel yang sudah dikerjakan
  function kartuTotal(jalur) {
    const semua = bank[jalur];
    const baris = semua.map(p => ({ nama: p.nama, h: riwayat.find(r => r.jalur === jalur && r.paket === p.nama) }));
    const sudah = baris.filter(b => b.h);
    if (!sudah.length) return null;
    const total = sudah.reduce((a, b) => a + jumlahBenar(b.h) / b.h.detail.length * 1000, 0);
    const format = n => n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const c = el('div', 'q-card q-tengah'), tabel = el('table', 'q-tabel');
    c.append(el('p', '', 'Skor Gabungan ' + jalur), el('div', 'q-skor', format(total / sudah.length)),
      el('p', 'stat-label', 'rata-rata dari 1000'),
      el('p', '', 'Total poin: ' + format(total) + ' dari ' + (sudah.length * 1000).toLocaleString('id-ID')),
      el('p', sudah.length === semua.length ? 'q-ok' : 'stat-label',
        sudah.length + ' dari ' + semua.length + ' bagian selesai' + (sudah.length === semua.length ? ' ✓' : ' (skor sementara)')));
    baris.forEach(b => { const r = tabel.insertRow(); r.insertCell().textContent = b.nama; r.insertCell().textContent = b.h ? skor(b.h) : 'Belum'; });
    c.append(tabel);
    return c;
  }

  // Hasil Terbaru dan Riwayat Latihan di halaman depan
  function beranda() {
    if (!riwayat.length) return;
    let area = document.getElementById('hasil');
    if (!area) {
      area = el('section'); area.id = 'hasil'; area.style.marginTop = '24px';
      const bawah = document.getElementById('aktivitas');
      bawah.parentNode.insertBefore(area, bawah);
    }
    area.textContent = '';
    const baru = el('div'), tabel = el('table', 'q-tabel'), wrap = el('div', 'q-wrap'), panel = el('div', 'panel');
    baru.append(el('h3', '', '📊 Hasil Terbaru'), kartuSkor(riwayat[0]));
    const kepala = tabel.insertRow();
    ['Tanggal', 'Jenis Ujian', 'Soal', 'Skor', 'Aksi'].forEach(t => kepala.append(el('th', '', t)));
    riwayat.forEach(h => {
      const baris = tabel.insertRow();
      [tanggal(h), h.jalur + ' · ' + h.paket, h.detail.length, skor(h)].forEach(t => baris.insertCell().textContent = t);
      baris.insertCell().append(btn('Lihat Detail', 'btn-primary', () => lihatHasil(h, tutup)));
    });
    wrap.append(tabel); panel.append(el('h3', '', '🕘 Riwayat Latihan'), wrap);
    Object.keys(bank).forEach(j => { const k = kartuTotal(j); if (k) area.append(k); });
    area.append(baru, panel);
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
