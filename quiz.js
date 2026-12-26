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
      const benar = soal.filter((s, i) => jawab[i] === s.j).length;
      const box = layar('Hasil: ' + paket.nama, btn('Kembali', 'btn-primary', () => daftar(jalur)));
      const nilai = el('div', 'q-card');
      nilai.append(el('h1', '', Math.round(benar / soal.length * 100)), el('p', '', benar + ' benar dari ' + soal.length + ' soal'));
      box.append(nilai);
      soal.forEach((s, i) => {
        const c = el('div', 'q-card'), ok = jawab[i] === s.j;
        c.append(el('div', ok ? 'q-ok' : 'q-no', (i + 1) + '. ' + (ok ? 'Benar' : 'Salah')), el('div', 'q-text', s.t),
          el('p', '', 'Jawabanmu: ' + (jawab[i] === null ? '(kosong)' : s.o[jawab[i]])), el('p', 'q-ok', 'Kunci: ' + s.o[s.j]), el('p', '', 'Pembahasan: ' + s.p));
        box.append(c);
      });
    }
    timer = setInterval(detak, 500); detak(); tampil();
  }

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
