// Halaman profil Cugo Academy (ditambahkan di atas kartu profil yang lama)
(function () {
  const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const aman = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const tgl = d => new Date(d).toLocaleDateString("en-CA");
  const NAGA = '<svg viewBox="0 0 40 40" width="76" height="76"><path fill="#15803d" d="M9 16 1 12l6 11zM31 16l8-4-6 11z"/><path fill="#facc15" d="M11 12 8 2l10 7zM29 12l3-10-10 7z"/><ellipse fill="#22c55e" cx="20" cy="22" rx="15" ry="14"/><ellipse fill="#bbf7d0" cx="20" cy="29" rx="9" ry="5.5"/><g fill="#111827"><ellipse cx="14" cy="20" rx="3" ry="4"/><ellipse cx="26" cy="20" rx="3" ry="4"/></g><g fill="#fff"><circle cx="15" cy="18.5" r="1.3"/><circle cx="27" cy="18.5" r="1.3"/></g></svg>';

  // Medali: pita, bingkai, dan gambar sendiri-sendiri
  const GAMBAR = {
    pensil: '<path d="M38 70l3-11 17-17 8 8-17 17z" fill="#fff"/><path d="M60 40l4-4 8 8-4 4z" fill="#fde047"/>',
    api: '<path d="M52 36c3 12 15 15 15 28a15 15 0 0 1-30 0c0-8 5-12 8-16 0 6 2 8 5 9-2-9-1-15 2-21z" fill="#fff"/><path d="M52 58c5 6 7 8 7 13a7 7 0 0 1-14 0c0-5 4-7 7-13z" fill="#fde047"/>',
    bintang: '<path d="M52 36l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" fill="#fff"/>',
    mahkota: '<path d="M35 70l-3-28 12 11 8-17 8 17 12-11-3 28z" fill="#fff"/><circle cx="52" cy="62" r="4" fill="#fde047"/>'
  };
  const medali = (gambar, c1, c2, ok) => `<svg viewBox="0 0 104 112" width="100%" height="92">
    <path d="M30 76L18 108l14-4 8 8 10-30zM74 76l12 32-14-4-8 8-10-30z" fill="${ok ? c2 : "#b9bccd"}"/>
    <path d="M52 8l39 22v44L52 98 13 74V30z" fill="${ok ? c1 : "#d5d7e3"}" stroke="${ok ? "#facc15" : "#b9bccd"}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M52 17l31 17v36L52 89 21 70V34z" fill="${ok ? c2 : "#c4c6d6"}"/>
    <g opacity="${ok ? 1 : .35}">${GAMBAR[gambar].replace(/#fde047/g, ok ? "#fde047" : "#fff")}</g>
    ${ok ? '<path d="M84 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#facc15"/>' : '<g transform="translate(70 62)"><circle cx="12" cy="14" r="17" fill="#14135a"/><path d="M7 12V9a5 5 0 0 1 10 0v3" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="5" y="11" width="14" height="11" rx="2" fill="#facc15"/></g>'}
  </svg>`;

  const css = document.createElement("style");
  css.textContent = `
  .p-atas{background:linear-gradient(135deg,#3b2fc0,#7c5cf0);color:#fff;text-align:center;border-radius:22px;padding:22px;margin-bottom:14px}
  .p-avatar{width:104px;height:104px;border-radius:50%;background:#fff;display:grid;place-items:center;margin:0 auto 10px}
  .p-pil{display:inline-block;background:#ffffff30;border-radius:20px;padding:5px 12px;margin:4px;font-size:12px}
  .p-bar{height:10px;background:#e8e6fb;border-radius:9px;margin:10px 0 4px;overflow:hidden}.p-bar i{display:block;height:100%;background:#4a35d1}
  .p-empat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}
  .p-empat .kartu{padding:12px 2px}.p-empat b{display:block;font-size:19px}
  .p-medali{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;margin:0 auto 5px;background:linear-gradient(#fde047,#f59e0b);color:#713f12;font-weight:900}
  .p-lencana{display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center}
  .p-lencana>div{border-radius:16px;padding:12px 8px;background:linear-gradient(#fff,#eeebff);border:1px solid #e7e5f6}
  .p-lencana b{display:block;font-size:13px}.p-lencana .p-bar{height:6px;margin:6px 10px 2px}
  .p-kal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
  .p-kal span{height:30px;border-radius:7px;background:#e8e6fb;display:grid;place-items:center;font-size:11px;color:#6f7396}
  .p-kal .on{background:#22c55e;color:#fff;font-weight:800}`;
  document.head.appendChild(css);

  // XP dan lencana disimpan terpisah, jadi tidak hilang walau riwayat dihapus
  function catat() {
    const sesi = baca("cugo-sesi", null);
    if (!sesi) return { xp: 0, dihitung: [], lencana: [] };
    const simpanan = baca("cugo_profil:" + sesi, { xp: 0, dihitung: [], lencana: [] });
    const riwayat = baca("cugo-riwayat:" + sesi, []);
    const data = baca("cugo_streak", {});
    let berubah = false;
    riwayat.forEach(h => {
      if (simpanan.dihitung.includes(h.waktu)) return;
      const betul = h.detail.filter(d => d.pilih === d.j).length;
      simpanan.xp += 50 + betul * 5;
      simpanan.dihitung.push(h.waktu);
      berubah = true;
    });
    const paket = new Set(riwayat.map(h => h.jalur + "|" + h.paket)).size;
    const total = Object.values(window.BANK_SOAL || {}).flat().length;
    [["pensil", riwayat.length > 0],
     ["api", data.streak >= 7],
     ["bintang", riwayat.some(h => h.detail.filter(d => d.pilih === d.j).length / h.detail.length >= .8)],
     ["mahkota", total > 0 && paket >= total]].forEach(([id, ok]) => {
      if (ok && !simpanan.lencana.includes(id)) { simpanan.lencana.push(id); berubah = true; }
    });
    if (berubah) localStorage.setItem("cugo_profil:" + sesi, JSON.stringify(simpanan));
    return simpanan;
  }

  function gambar() {
    const simpanan = catat();
    const main = document.querySelector("main");
    const judul = main && main.querySelector(".kartu h2");
    if (!judul || !judul.textContent.includes("Profil") || main.querySelector("#profil-baru")) return;

    const sesi = baca("cugo-sesi", "tamu");
    const riwayat = baca("cugo-riwayat:" + sesi, []);
    const data = baca("cugo_streak", {});
    const streak = [tgl(Date.now()), tgl(Date.now() - 864e5)].includes(data.terakhir) ? data.streak : 0;
    const benar = h => h.detail.filter(d => d.pilih === d.j).length;
    const nilai = h => benar(h) / h.detail.length * 1000;
    const soal = riwayat.reduce((a, h) => a + h.detail.length, 0);
    const persen = soal ? Math.round(riwayat.reduce((a, h) => a + benar(h), 0) / soal * 100) : 0;
    const terbaik = riwayat.length ? Math.round(Math.max(...riwayat.map(nilai))) : 0;
    const terakhir = {};
    riwayat.forEach(h => { terakhir[h.jalur + "|" + h.paket] ??= nilai(h); });
    const daftar = Object.values(terakhir);
    const skor = daftar.length ? Math.round(daftar.reduce((a, b) => a + b, 0) / daftar.length) : 0;
    const jumlahPaket = Object.values(window.BANK_SOAL || {}).flat().length;
    const xp = simpanan.xp;
    const level = Math.floor(xp / 200) + 1;
    const gelar = level >= 8 ? "Master" : level >= 3 ? "Pejuang" : "Pemula";
    const nama = sesi === "tamu" ? "Tamu" : String(sesi).split("@")[0];
    const target = baca("cugo_target:" + sesi, null);
    const belajar = new Set(riwayat.map(h => tgl(h.waktu)));

    const lencana = [["pensil", "#38bdf8", "#0369a1", "Langkah Pertama", riwayat.length, 1],
      ["api", "#fb923c", "#c2410c", "Api Konsisten", streak, 7],
      ["bintang", "#a78bfa", "#6d28d9", "Penakluk 800", terbaik, 800],
      ["mahkota", "#f472b6", "#be185d", "Raja Subtes", daftar.length, jumlahPaket || 1]];
    const hari = Array.from({ length: 28 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - 27 + i);
      return `<span class="${belajar.has(tgl(d)) ? "on" : ""}">${d.getDate()}</span>`;
    }).join("");

    const kotak = document.createElement("div");
    kotak.id = "profil-baru";
    kotak.innerHTML = `
      <div class="p-atas"><div class="p-avatar">${NAGA}</div><h2>${aman(nama)}</h2>
        <span class="p-pil">Level ${level} · ${gelar}</span><span class="p-pil">${xp} XP</span><span class="p-pil">Streak ${streak} hari</span></div>
      <div class="kartu"><h3>Level ${level} · ${gelar}</h3>
        <div class="p-bar"><i style="width:${(xp % 200) / 2}%"></i></div>
        <p class="kecil">${200 - xp % 200} XP lagi ke Level ${level + 1}. Selesai latihan +50 XP, tiap jawaban benar +5 XP.</p></div>
      <div class="kartu"><h3>Target Latihan</h3>
        <b>${target ? aman(target.jurusan) : "Belum diisi"}</b>
        <div class="p-bar"><i style="width:${target ? Math.min(100, skor / target.skor * 100) : 0}%"></i></div>
        <p class="kecil">${target ? `Skor latihan ${skor} dari target ${Number(target.skor)}` : "Isi target biar progresnya kelihatan."}</p>
        <button type="button" class="btn putih" id="p-target">Ubah target</button><p class="kecil" style="margin-top:8px">Bukan skor UTBK resmi dan tidak menjamin kelulusan.</p></div>
      <div class="p-empat">${[[riwayat.length, "Latihan"], [soal, "Soal"], [persen + "%", "Benar"], [terbaik, "Terbaik"]]
        .map(([a, b]) => `<div class="kartu"><b>${a}</b><span class="kecil">${b}</span></div>`).join("")}</div>
      <div class="kartu"><h3>Lencana</h3><div class="p-lencana">${lencana.map(([g, c1, c2, nama, punya, butuh]) => {
        const ok = simpanan.lencana.includes(g);
        return `<div>${medali(g, c1, c2, ok)}<b>${nama}</b><span class="kecil">${ok ? "Terbuka" : punya + " / " + butuh}</span>
          ${ok ? "" : `<div class="p-bar"><i style="width:${punya / butuh * 100}%"></i></div>`}</div>`;
      }).join("")}</div></div>
      <div class="kartu"><h3>Kalender Belajar (28 hari)</h3><div class="p-kal">${hari}</div></div>`;
    main.prepend(kotak);

    kotak.querySelector("#p-target").onclick = () => {
      const jurusan = prompt("Jurusan dan kampus impian:", target ? target.jurusan : "");
      if (!jurusan) return;
      const angka = Number(prompt("Target skor latihan (1-1000):", target ? target.skor : 700));
      if (!(angka > 0 && angka <= 1000)) { alert("Skor harus 1 sampai 1000."); return; }
      localStorage.setItem("cugo_target:" + sesi, JSON.stringify({ jurusan, skor: angka }));
      kotak.remove();
      gambar();
    };
  }
  new MutationObserver(gambar).observe(document.getElementById("app"), { childList: true, subtree: true });
  gambar();
})();
