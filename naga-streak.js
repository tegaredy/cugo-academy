// Streak Naga untuk Cugo Academy
(function () {
const wadah = document.createElement("div");
document.body.appendChild(wadah);
// Shadow DOM: CSS naga tidak akan bentrok dengan CSS website
const root = wadah.attachShadow({ mode: "open" });
root.innerHTML = `<style>
button{font:bold 15px Arial;border:0;border-radius:14px;padding:13px 18px;cursor:pointer}
button:active{transform:scale(.95)}
#buka{position:fixed;right:16px;bottom:16px;z-index:9998;background:linear-gradient(90deg,#7c3aed,#ec4899);color:#fff;font-size:18px;box-shadow:0 8px 25px #7c3aed77;animation:denyut 1.4s infinite}
#layar{z-index:9999;color:#fff;font-family:Arial,sans-serif;position:fixed;inset:0;display:none;place-items:center;background:#0b1026;overflow:auto}
#layar.aktif{display:grid}
#layar.kilat{animation:kilat .5s}
.kartu{--a:#22c55e;--b:#bbf7d0;--c:#15803d;width:min(340px,90vw);text-align:center;position:relative}
#naga{width:250px;height:250px;cursor:pointer;filter:drop-shadow(0 0 14px var(--a)) drop-shadow(0 0 34px var(--a));animation:melayang 2s ease-in-out infinite}
#naga.lompat{animation:lompat .9s}
.badan{fill:var(--a)}.perut{fill:var(--b)}.gelap{fill:var(--c)}
.badan,.perut,.gelap{transition:fill .4s}
.sayap{transform-origin:100px 120px;animation:kepak .6s ease-in-out infinite alternate}
.ekor{transform-origin:125px 160px;animation:ekor 1s ease-in-out infinite alternate}
.sayap,.tanduk,.mahkota,.napas,.anak,.telur{display:none}
[data-level="0"] .telur{display:inline}
[data-level="1"] .anak,[data-level="2"] .anak,[data-level="3"] .anak,[data-level="4"] .anak{display:inline}
[data-level="2"] .sayap,[data-level="3"] .sayap,[data-level="4"] .sayap{display:inline}
[data-level="3"] .tanduk,[data-level="4"] .tanduk{display:inline}
[data-level="4"] .mahkota,[data-level="4"] .napas{display:inline}
.napas{animation:napas .25s infinite alternate}
.angka{font-size:70px;font-weight:bold;text-shadow:0 0 10px var(--a),0 0 30px var(--a)}
.angka.pop{animation:pop .6s}
.tombol{display:grid;gap:8px;margin-top:8px}
#belajar{background:var(--a);color:#fff;text-shadow:0 1px 3px #0008;box-shadow:0 0 22px var(--a)}
.abu{background:#ffffff22;color:#fff}
.partikel,.cincin{position:fixed;pointer-events:none;border-radius:50%}
.partikel{animation:terbang 1.5s cubic-bezier(.1,.7,.3,1) forwards}
.cincin{width:80px;height:80px;margin:-40px;border:12px solid;animation:cincin 1s ease-out forwards}
@keyframes denyut{50%{transform:scale(1.07)}}
@keyframes melayang{50%{transform:translateY(-10px)}}
@keyframes lompat{30%{transform:translateY(-45px) scale(1.15) rotate(-10deg)}60%{transform:scale(1.2,.85)}80%{transform:translateY(-15px) rotate(8deg)}}
@keyframes kepak{to{transform:scale(1.12,.8)}}
@keyframes ekor{to{transform:rotate(-14deg)}}
@keyframes napas{to{opacity:.6;transform:translateX(3px)}}
@keyframes pop{50%{transform:scale(1.7)}}
@keyframes kilat{20%{background:#fff}}
@keyframes terbang{to{transform:translate(var(--x),var(--y)) scale(0);opacity:.2}}
@keyframes cincin{to{transform:scale(7);opacity:0}}
</style>
<button id="buka">Lihat Naga Streak</button>

<div id="layar">
  <div class="kartu" id="kartu">
    <svg id="naga" viewBox="0 0 200 200" data-level="0" role="img" aria-label="Naga streak">
      <g class="telur">
        <ellipse class="badan" cx="100" cy="115" rx="52" ry="66"/>
        <circle class="perut" cx="82" cy="90" r="12"/><circle class="perut" cx="122" cy="122" r="16"/><circle class="gelap" cx="85" cy="145" r="9"/>
      </g>
      <g class="sayap">
        <path class="gelap" d="M70 120 L8 62 Q14 102 2 118 Q26 112 30 138 Q48 126 68 148Z"/>
        <path class="gelap" d="M130 120 L192 62 Q186 102 198 118 Q174 112 170 138 Q152 126 132 148Z"/>
      </g>
      <g class="anak">
        <path class="ekor badan" d="M120 160 Q170 180 172 138 L186 140 L172 118 L156 138 L164 140 Q160 162 128 142Z"/>
        <ellipse class="badan" cx="100" cy="148" rx="36" ry="38"/>
        <ellipse class="perut" cx="100" cy="155" rx="22" ry="27"/>
        <ellipse class="gelap" cx="78" cy="184" rx="16" ry="9"/><ellipse class="gelap" cx="122" cy="184" rx="16" ry="9"/>
        <g class="tanduk" fill="#fde68a"><path d="M70 55 L54 18 L88 44Z"/><path d="M130 55 L146 18 L112 44Z"/></g>
        <path class="gelap" d="M58 70 L30 62 L54 98Z M142 70 L170 62 L146 98Z"/>
        <ellipse class="badan" cx="100" cy="82" rx="52" ry="44"/>
        <ellipse class="perut" cx="100" cy="103" rx="30" ry="18"/>
        <g fill="#111827"><ellipse cx="78" cy="78" rx="11" ry="14"/><ellipse cx="122" cy="78" rx="11" ry="14"/></g>
        <g fill="#fff"><circle cx="82" cy="72" r="5"/><circle cx="126" cy="72" r="5"/></g>
        <circle class="gelap" cx="91" cy="97" r="3"/><circle class="gelap" cx="109" cy="97" r="3"/>
        <path d="M86 107 Q100 119 114 107" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
        <path class="mahkota" d="M78 40 L74 10 L89 24 L100 4 L111 24 L126 10 L122 40Z" fill="#facc15" stroke="#b45309" stroke-width="3"/>
        <g class="napas"><path d="M128 108 Q160 92 196 100 Q178 108 194 120 Q158 126 128 108Z" fill="#f97316"/><path d="M130 108 Q152 100 172 108 Q152 116 130 108Z" fill="#fde047"/></g>
      </g>
    </svg>
    <div class="angka" id="angka">0</div>
    <b>hari beruntun</b>
    <p id="pesan">Ada telur misterius. Selesaikan latihan biar menetas!</p>
    <div class="tombol">
      <button class="abu" id="tutup">Tutup</button>
    </div>
  </div>
</div>`;

const WARNA = [
  ["#22c55e","#bbf7d0","#15803d"], // hijau
  ["#0ea5e9","#bae6fd","#0369a1"], // biru
  ["#a855f7","#e9d5ff","#6b21a8"], // ungu
  ["#ec4899","#fbcfe8","#9d174d"], // pink
  ["#ef4444","#fecaca","#991b1b"], // merah
  ["#14b8a6","#ccfbf1","#0f766e"], // toska
  ["#eab308","#fef9c3","#a16207"]  // emas
];
const el = id => root.getElementById(id);
let streak = 0, warna = 0;

function gantiWarna(i) {
  warna = i % WARNA.length;
  ["--a","--b","--c"].forEach((v, k) => el("kartu").style.setProperty(v, WARNA[warna][k]));
}

function ulang(elemen, kelas) {
  elemen.classList.remove(kelas);
  void elemen.getBoundingClientRect(); // supaya animasi bisa diulang
  elemen.classList.add(kelas);
}

function tambah(kelas, x, y, gaya) {
  const d = document.createElement("div");
  d.className = kelas;
  Object.assign(d.style, {left: x + "px", top: y + "px"}, gaya);
  el("layar").appendChild(d);
  setTimeout(() => d.remove(), 1600);
  return d;
}

function ledakan(jumlah) {
  const k = el("naga").getBoundingClientRect();
  const x = k.left + k.width / 2, y = k.top + k.height / 2;
  const acak = () => WARNA[Math.floor(Math.random() * WARNA.length)][0];
  for (let i = 0; i < 3; i++)
    tambah("cincin", x, y, {borderColor: acak(), animationDelay: i * .15 + "s"});
  for (let i = 0; i < jumlah; i++) {
    const c = acak(), ukuran = 8 + Math.random() * 18 + "px";
    const sudut = Math.random() * 6.28, jarak = 100 + Math.random() * 260;
    const p = tambah("partikel", x, y, {width: ukuran, height: ukuran, background: c, boxShadow: `0 0 16px 5px ${c}`});
    p.style.setProperty("--x", Math.cos(sudut) * jarak + "px");
    p.style.setProperty("--y", Math.sin(sudut) * jarak + "px");
  }
}

const level = () => streak >= 14 ? 4 : streak >= 7 ? 3 : streak >= 3 ? 2 : streak >= 1 ? 1 : 0;

// Data disimpan di browser user, dihitung berdasarkan tanggal
const KUNCI = "cugo_streak";
const tanggal = (mundur = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - mundur);
  return d.toLocaleDateString("en-CA"); // format 2026-01-31
};
function baca() {
  try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch { return {}; }
}
function muat() {
  const data = baca();
  const masihJalan = data.terakhir === tanggal() || data.terakhir === tanggal(1);
  streak = masihJalan ? data.streak : 0;
}

function tampil(pesan) {
  el("naga").dataset.level = level();
  el("angka").textContent = streak;
  el("pesan").textContent = pesan || (
    streak === 0 ? "Selesaikan satu latihan biar telurnya menetas!" :
    baca().terakhir === tanggal() ? "Hari ini sudah aman. Balik lagi besok!" :
    "Kerjakan latihan hari ini biar streak nggak putus!");
}

function buka(pesan) {
  muat();
  tampil(pesan);
  el("layar").classList.add("aktif");
  ledakan(70);
}

// Panggil ini saat user selesai mengerjakan latihan
function selesai() {
  muat();
  if (baca().terakhir === tanggal()) return; // cuma dihitung sekali sehari
  streak++;
  try { localStorage.setItem(KUNCI, JSON.stringify({ streak, terakhir: tanggal() })); } catch {}
  gantiWarna(streak);
  const naik = [1, 3, 7, 14].includes(streak);
  buka(naik ? {1:"Telurnya menetas!",3:"Sayapnya tumbuh!",7:"Tanduknya muncul!",14:"Jadi Raja Naga!"}[streak] : "Mantap! Lanjut besok ya.");
  ulang(el("naga"), "lompat");
  ulang(el("angka"), "pop");
  if (naik) ulang(el("layar"), "kilat");
}

el("buka").onclick = () => buka();
el("tutup").onclick = () => el("layar").classList.remove("aktif");
el("naga").onclick = () => { gantiWarna(warna + 1); ulang(el("naga"), "lompat"); ledakan(60); };

muat();
gantiWarna(streak);
window.NagaStreak = { selesai, buka };
})();
