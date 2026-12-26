/* BANK SOAL CUGO ACADEMY
   Tambah soal: salin satu baris {t, o, j, p} lalu ubah isinya.
   t = teks soal, o = pilihan jawaban, j = nomor jawaban benar (0=A, 1=B, dst), p = pembahasan
   menit = waktu pengerjaan paket */
window.BANK_SOAL = {
  UTBK: [
    { nama: "Penalaran Umum", menit: 6, soal: [
      { t: "Semua peserta tryout mendapat kartu ujian. Sebagian peserta tryout membawa kalkulator. Simpulan yang pasti benar adalah...", o: ["Semua yang membawa kalkulator adalah peserta tryout","Sebagian yang mendapat kartu ujian membawa kalkulator","Semua yang mendapat kartu ujian membawa kalkulator","Tidak ada peserta tryout yang membawa kalkulator","Sebagian yang membawa kalkulator tidak mendapat kartu ujian"], j: 1, p: "Peserta yang membawa kalkulator juga peserta tryout, sehingga mereka pasti mendapat kartu ujian." },
      { t: "Jika hujan deras, lapangan tergenang. Lapangan tidak tergenang. Maka...", o: ["Hujan deras","Lapangan basah","Tidak hujan deras","Tidak ada hujan sama sekali","Tidak dapat disimpulkan"], j: 2, p: "Modus tollens: jika P maka Q, bukan Q, maka bukan P. Yang dapat disimpulkan hanya tidak hujan DERAS." },
      { t: "Pola bilangan: 3, 6, 11, 18, 27, ...", o: ["34","36","38","39","40"], j: 2, p: "Selisihnya 3, 5, 7, 9, lalu 11. Jadi 27 + 11 = 38." },
      { t: "Semua dokter pernah kuliah. Budi tidak pernah kuliah. Maka...", o: ["Budi seorang dokter", "Budi bukan dokter", "Budi mungkin dokter", "Semua yang kuliah adalah dokter", "Budi ingin kuliah"], j: 1, p: "Jika semua dokter pernah kuliah, orang yang tidak pernah kuliah pasti bukan dokter." },
      { t: "Pola bilangan: 2, 6, 18, 54, ...", o: ["108", "128", "148", "162", "216"], j: 3, p: "Setiap suku dikali 3, sehingga 54 × 3 = 162." }
    ]},
    { nama: "Pengetahuan & Pemahaman Umum", menit: 5, soal: [
      { t: "Sinonim kata 'signifikan' adalah...", o: ["Samar","Berarti","Sementara","Serupa","Sederhana"], j: 1, p: "Signifikan berarti penting atau berarti." },
      { t: "Antonim kata 'abadi' adalah...", o: ["Kekal","Langgeng","Fana","Tetap","Awet"], j: 2, p: "Fana berarti tidak kekal." },
      { t: "Imbuhan 'ke-an' yang bermakna 'terlalu' terdapat pada kata...", o: ["kebesaran (baju itu kebesaran)","kerajaan","kehujanan","kemanusiaan","kedutaan"], j: 0, p: "'Kebesaran' pada kalimat tersebut berarti terlalu besar." },
      { t: "Sinonim kata 'akurat' adalah...", o: ["tepat", "cepat", "rumit", "luas", "dekat"], j: 0, p: "Akurat berarti teliti, cermat, atau tepat." },
      { t: "Antonim kata 'optimis' adalah...", o: ["percaya", "yakin", "pesimis", "antusias", "realistis"], j: 2, p: "Optimis berpengharapan baik; pesimis sebaliknya." }
    ]},
    { nama: "Pemahaman Bacaan & Menulis", menit: 5, soal: [
      { t: "Manakah kalimat yang efektif?", o: ["Bagi semua siswa-siswa harap berkumpul.","Semua siswa diharapkan berkumpul.","Kepada para siswa-siswa agar supaya berkumpul.","Untuk siswa diharap untuk dapat berkumpul.","Para semua siswa harap berkumpul."], j: 1, p: "Kalimat ini tidak boros kata dan subjeknya jelas." },
      { t: "Penulisan kata baku yang tepat adalah...", o: ["apotik, resiko","apotek, risiko","apotek, resiko","apotik, risiko","apothek, risiko"], j: 1, p: "Menurut KBBI, bentuk bakunya 'apotek' dan 'risiko'." },
      { t: "'Ia rajin berlatih, ... nilainya meningkat.' Konjungsi yang tepat adalah...", o: ["tetapi","meskipun","sehingga","sedangkan","atau"], j: 2, p: "Hubungan kedua klausa adalah sebab-akibat." },
      { t: "Penulisan kata baku yang tepat adalah...", o: ["analisa, praktek", "analisis, praktik", "analisis, praktek", "analisa, praktik", "analisys, praktik"], j: 1, p: "Bentuk bakunya 'analisis' dan 'praktik'." },
      { t: "Penggunaan tanda koma yang tepat adalah...", o: ["Karena hujan, kami menunda perjalanan.", "Kami menunda, perjalanan karena hujan.", "Karena, hujan kami menunda perjalanan.", "Kami, menunda perjalanan karena hujan.", "Karena hujan kami menunda, perjalanan."], j: 0, p: "Anak kalimat yang mendahului induk kalimat diikuti koma." }
    ]},
    { nama: "Pengetahuan Kuantitatif", menit: 7, soal: [
      { t: "Jika 2x + 5 = 17, nilai 3x - 4 adalah...", o: ["12","14","16","18","22"], j: 1, p: "x = 6, sehingga 3(6) - 4 = 14." },
      { t: "Rata-rata 4 bilangan adalah 15. Setelah ditambah satu bilangan, rata-ratanya 17. Bilangan tersebut adalah...", o: ["19","21","23","25","27"], j: 3, p: "5 × 17 - 4 × 15 = 85 - 60 = 25." },
      { t: "Sisa pembagian 2^10 oleh 7 adalah...", o: ["1","2","3","4","5"], j: 1, p: "2^10 = 1024 dan 1024 = 7 × 146 + 2." },
      { t: "Jika 30% dari suatu bilangan adalah 24, bilangan itu adalah...", o: ["60", "72", "80", "90", "120"], j: 2, p: "24 ÷ 0,3 = 80." },
      { t: "Luas sebuah persegi 64 cm². Kelilingnya adalah...", o: ["16 cm", "24 cm", "32 cm", "48 cm", "64 cm"], j: 2, p: "Sisinya 8 cm, sehingga kelilingnya 4 × 8 = 32 cm." }
    ]},
    { nama: "Literasi Bahasa Indonesia", menit: 6, soal: [
      { t: "Bacaan: \"Membaca sedikit demi sedikit setiap hari membantu otak mengulang informasi secara berkala. Cara ini umumnya lebih tahan lama daripada belajar semalam suntuk.\"\n\nGagasan utama bacaan adalah...", o: ["Belajar semalam suntuk dilarang","Belajar bertahap membuat ingatan lebih tahan lama","Otak tidak mampu menyimpan informasi","Membaca hanya perlu dilakukan sebelum ujian","Semua orang belajar dengan cara sama"], j: 1, p: "Bacaan menekankan keunggulan belajar berkala untuk daya ingat." },
      { t: "Bacaan: \"Kota itu menambah jalur sepeda. Setahun kemudian, jumlah pesepeda naik, tetapi kemacetan hampir tidak berubah.\"\n\nPernyataan yang sesuai dengan bacaan adalah...", o: ["Jalur sepeda menghilangkan kemacetan","Jumlah pesepeda menurun","Kenaikan pesepeda tidak diikuti perubahan berarti pada kemacetan","Kemacetan makin parah karena sepeda","Jalur sepeda dibongkar"], j: 2, p: "Teks menyebut pesepeda naik dan kemacetan hampir tetap." },
      { t: "Bacaan: \"Sampah organik yang dipilah dapat diolah menjadi kompos. Tanpa pemilahan, sampah tercampur dan sulit diolah.\"\n\nSimpulan yang tepat adalah...", o: ["Semua sampah dapat jadi kompos","Pemilahan memudahkan pengolahan sampah","Kompos tidak berguna","Sampah organik tidak perlu dipilah","Pengolahan sampah tidak mungkin dilakukan"], j: 1, p: "Pemilahan adalah syarat agar pengolahan lebih mudah." },
      { t: "\"Perpustakaan desa kini buka hingga malam. Warga yang bekerja pada siang hari mulai dapat berkunjung.\"\n\nManfaat perubahan jam buka adalah...", o: ["jumlah buku bertambah", "pekerja siang dapat berkunjung", "perpustakaan tutup lebih cepat", "warga tidak perlu bekerja", "biaya pinjam turun"], j: 1, p: "Bacaan menyebut warga yang bekerja siang kini bisa datang." },
      { t: "\"Menanam pohon di tepi jalan memberi keteduhan. Namun, jenis pohon perlu dipilih agar akarnya tidak merusak trotoar.\"\n\nSaran penulis adalah...", o: ["menebang semua pohon", "menghapus trotoar", "memilih jenis pohon dengan cermat", "menanam pohon sebanyak mungkin tanpa syarat", "menanam di tengah jalan"], j: 2, p: "Penulis menekankan pemilihan jenis pohon." }
    ]},
    { nama: "Literasi Bahasa Inggris", menit: 6, soal: [
      { t: "Text: \"Lina used to study only before exams. Now she reviews her notes for twenty minutes every evening, and she feels less nervous on test days.\"\n\nWhat changed in Lina's habit?", o: ["She stopped taking notes","She studies regularly","She only studies before exams","She avoids tests","She studies all night"], j: 1, p: "She now reviews her notes every evening." },
      { t: "Text: \"The library will be closed on Friday for repairs. Books due that day may be returned on Monday without a fine.\"\n\nThe purpose of the text is to...", o: ["sell books","announce a temporary closure","invite people to repair books","introduce a new librarian","increase fines"], j: 1, p: "The text informs readers that the library closes temporarily." },
      { t: "The word 'scarce' in \"Water is scarce during the dry season\" is closest in meaning to...", o: ["plentiful","limited","clean","cold","cheap"], j: 1, p: "Scarce means limited or insufficient." },
      { t: "\"Rudi missed the bus, so he walked to school and arrived late.\"\n\nWhy was Rudi late?", o: ["He woke up at school", "He missed the bus and had to walk", "The school was closed", "He took the wrong bus", "He was sick"], j: 1, p: "Missing the bus made him walk." },
      { t: "The word 'assist' is closest in meaning to...", o: ["help", "refuse", "delay", "ignore", "copy"], j: 0, p: "Assist means help." }
    ]},
    { nama: "Penalaran Matematika", menit: 7, soal: [
      { t: "Sebuah tas seharga Rp200.000 didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama. Harga akhirnya...", o: ["Rp140.000","Rp144.000","Rp150.000","Rp156.000","Rp160.000"], j: 1, p: "200.000 × 0,8 × 0,9 = 144.000." },
      { t: "Tarif parkir Rp3.000 untuk jam pertama dan Rp2.000 untuk tiap jam berikutnya. Biaya parkir 5 jam adalah...", o: ["Rp10.000","Rp11.000","Rp12.000","Rp13.000","Rp15.000"], j: 1, p: "3.000 + 4 × 2.000 = 11.000." },
      { t: "Kotak berisi 3 bola merah dan 2 bola biru. Dua bola diambil sekaligus. Peluang keduanya merah adalah...", o: ["1/5","3/10","2/5","3/5","9/25"], j: 1, p: "C(3,2) / C(5,2) = 3/10." },
      { t: "5 pekerja menyelesaikan pekerjaan dalam 12 hari. Dengan kecepatan kerja sama, 10 pekerja memerlukan...", o: ["4 hari", "6 hari", "8 hari", "18 hari", "24 hari"], j: 1, p: "Perbandingan berbalik nilai: 5 × 12 ÷ 10 = 6." },
      { t: "Mobil melaju 60 km/jam. Waktu untuk menempuh 150 km adalah...", o: ["2 jam", "2 jam 15 menit", "2 jam 30 menit", "2 jam 50 menit", "3 jam"], j: 2, p: "150 ÷ 60 = 2,5 jam." }
    ]}
  ],
  TKA: [
    { nama: "Matematika", menit: 8, soal: [
      { t: "Akar-akar persamaan x² - 5x + 6 = 0 adalah...", o: ["1 dan 6","2 dan 3","-2 dan -3","-1 dan 6","3 dan 4"], j: 1, p: "(x - 2)(x - 3) = 0." },
      { t: "Diketahui f(x) = 2x - 1 dan g(x) = x + 3. Nilai f(g(2)) adalah...", o: ["6","7","8","9","10"], j: 3, p: "g(2) = 5, lalu f(5) = 9." },
      { t: "Suku ke-10 barisan aritmetika 4, 7, 10, ... adalah...", o: ["28","31","34","37","40"], j: 1, p: "4 + 9 × 3 = 31." },
      { t: "Segitiga siku-siku memiliki sisi penyiku 9 cm dan 12 cm. Panjang sisi miringnya...", o: ["13 cm","14 cm","15 cm","17 cm","21 cm"], j: 2, p: "√(81 + 144) = √225 = 15." },
      { t: "Gradien garis yang melalui (1, 2) dan (3, 8) adalah...", o: ["2", "3", "4", "5", "6"], j: 1, p: "(8 - 2) ÷ (3 - 1) = 3." },
      { t: "Jika 2^x = 32, nilai x adalah...", o: ["3", "4", "5", "6", "16"], j: 2, p: "32 = 2^5." }
    ]},
    { nama: "Bahasa Indonesia", menit: 6, soal: [
      { t: "Teks yang bertujuan meyakinkan pembaca dengan pendapat dan alasan disebut teks...", o: ["deskripsi","narasi","argumentasi","prosedur","berita"], j: 2, p: "Argumentasi berisi pendapat yang didukung alasan atau bukti." },
      { t: "Kalimat yang merupakan fakta adalah...", o: ["Pantai itu sangat indah.","Menurut saya, film itu membosankan.","Air membeku pada suhu 0°C pada tekanan normal.","Sebaiknya kita bangun lebih pagi.","Makanan ini paling enak."], j: 2, p: "Fakta dapat diuji kebenarannya." },
      { t: "Majas pada kalimat 'Angin berbisik di telingaku' adalah...", o: ["hiperbola","personifikasi","metonimia","litotes","ironi"], j: 1, p: "Angin diberi sifat manusia, yaitu berbisik." },
      { t: "Penulisan kata depan yang benar adalah...", o: ["Dia tinggal dirumah.","Buku itu di baca Andi.","Kami bertemu di sekolah.","Ia pergi kepasar.","Surat itu di kirim kemarin."], j: 2, p: "Kata depan 'di' dipisah dari kata tempat." },
      { t: "Kalimat utama yang berada di awal paragraf membentuk paragraf...", o: ["induktif", "deduktif", "campuran", "naratif", "deskriptif"], j: 1, p: "Paragraf deduktif dimulai dari gagasan umum." },
      { t: "Kata hubung yang menyatakan pertentangan adalah...", o: ["karena", "sehingga", "namun", "serta", "lalu"], j: 2, p: "'Namun' menyatakan pertentangan." }
    ]},
    { nama: "Bahasa Inggris", menit: 6, soal: [
      { t: "If it rains tomorrow, we ... the match.", o: ["postpone","will postpone","postponed","would have postponed","postponing"], j: 1, p: "First conditional: if + simple present, will + verb." },
      { t: "She has lived here ... 2020.", o: ["for","since","during","from","at"], j: 1, p: "'Since' is used with a starting point in time." },
      { t: "The letter ... by Rina yesterday.", o: ["writes","wrote","was written","has write","is writing"], j: 2, p: "Simple past passive: was/were + past participle." },
      { t: "\"Could you close the window?\" The speaker is...", o: ["making a request","giving a compliment","apologizing","introducing someone","expressing regret"], j: 0, p: "'Could you...?' is a polite request." },
      { t: "This book is ... than that one.", o: ["interesting", "more interesting", "most interesting", "interestinger", "the more interest"], j: 1, p: "Long adjectives use 'more ... than'." },
      { t: "My birthday is ... May.", o: ["on", "at", "in", "by", "to"], j: 2, p: "Use 'in' with months." }
    ]}
  ]
};

window.BANK_SOAL.UTBK.unshift({ nama: "Penalaran Induktif", menit: 10, soal: [
  ["Pola: 5, 10, 20, 40, ...", ["80","60","70","100","120"], "Setiap suku dikali 2."],
  ["Pola: 1, 4, 9, 16, 25, ...", ["36","30","34","40","49"], "Bilangan kuadrat: 6² = 36."],
  ["Pola: 2, 3, 5, 8, 12, 17, ...", ["23","21","22","24","25"], "Selisihnya 1, 2, 3, 4, 5, lalu 6."],
  ["Pola: 81, 27, 9, 3, ...", ["1","0","2","6","1/3"], "Setiap suku dibagi 3."],
  ["Pola: 3, 4, 7, 11, 18, 29, ...", ["47","40","45","48","58"], "Jumlah dua suku sebelumnya."],
  ["Pola huruf: A, C, F, J, O, ...", ["U","S","T","V","W"], "Loncatannya 2, 3, 4, 5, lalu 6."],
  ["Pola: 1, 2, 4, 7, 11, 16, ...", ["22","20","21","23","32"], "Selisihnya 1, 2, 3, 4, 5, lalu 6."],
  ["Dengan cahaya yang sama, tanaman yang disiram tumbuh segar dan yang tidak disiram layu. Simpulan paling tepat adalah...", ["Penyiraman berpengaruh pada kesegaran tanaman","Cahaya tidak diperlukan tanaman","Semua tanaman layu tanpa cahaya","Air adalah satu-satunya kebutuhan tanaman","Tanaman segar tidak perlu disiram lagi"], "Perbedaan perlakuannya hanya penyiraman."],
  ["Selama sebulan, penjualan payung di sebuah toko selalu naik pada hari hujan. Simpulan paling tepat adalah...", ["Penjualan payung di toko itu cenderung naik saat hujan","Semua toko hanya menjual payung saat hujan","Payung menyebabkan hujan","Toko itu tutup saat cerah","Semua pembeli membawa pulang dua payung"], "Simpulan mengikuti pola yang diamati."],
  ["Dari 50 siswa yang dipilih acak dari semua kelas, 45 sarapan sebelum sekolah. Simpulan paling tepat adalah...", ["Sebagian besar siswa sekolah itu kemungkinan sarapan","Semua siswa sekolah itu sarapan","Hanya 45 siswa di sekolah itu yang sarapan","Siswa sekolah lain pasti sarapan","Sarapan membuat siswa juara"], "Sampel acak mendukung generalisasi yang tidak mutlak."]
].map(([t, o, p]) => ({ t, o, j: 0, p })) });

window.BANK_SOAL.UTBK.splice(1, 0, { nama: "Penalaran Deduktif", menit: 10, soal: [
  ["Semua atlet rajin berlatih. Rina adalah atlet. Simpulannya...", ["Rina rajin berlatih","Rina bukan atlet","Semua yang rajin berlatih adalah atlet","Rina mungkin malas","Rina selalu juara"], "Rina termasuk atlet, jadi sifat atlet berlaku baginya."],
  ["Jika Sinta belajar, ia lulus. Sinta tidak lulus. Simpulannya...", ["Sinta tidak belajar","Sinta belajar","Sinta akan lulus","Sinta sakit","Tidak dapat disimpulkan"], "Modus tollens: akibat tidak terjadi, maka sebabnya tidak terjadi."],
  ["Jika hujan, jalan licin. Jika jalan licin, kendaraan melambat. Simpulannya...", ["Jika hujan, kendaraan melambat","Jika kendaraan melambat, pasti hujan","Jika tidak hujan, kendaraan cepat","Jalan selalu licin","Jika jalan licin, pasti hujan"], "Silogisme: hujan → licin → melambat."],
  ["Andi berangkat naik bus atau sepeda. Hari ini ia tidak naik bus. Simpulannya...", ["Andi naik sepeda","Andi berjalan kaki","Andi tidak berangkat","Andi naik bus","Andi naik motor"], "Dari dua pilihan, satu gugur sehingga yang lain berlaku."],
  ["Semua ikan bernapas dengan insang. Paus tidak bernapas dengan insang. Simpulannya...", ["Paus bukan ikan","Paus adalah ikan","Semua ikan adalah paus","Paus tidak bernapas","Sebagian ikan adalah paus"], "Yang tidak memiliki ciri wajib ikan pasti bukan ikan."],
  ["Semua anggota OSIS disiplin. Sebagian siswa kelas 12 anggota OSIS. Simpulannya...", ["Sebagian siswa kelas 12 disiplin","Semua siswa kelas 12 disiplin","Semua yang disiplin anggota OSIS","Tidak ada siswa kelas 12 yang disiplin","Semua anggota OSIS kelas 12"], "Siswa kelas 12 yang anggota OSIS pasti disiplin."],
  ["Tidak ada reptil yang berbulu. Semua ular adalah reptil. Simpulannya...", ["Tidak ada ular yang berbulu","Sebagian ular berbulu","Semua reptil adalah ular","Semua yang tidak berbulu adalah ular","Ular bukan reptil"], "Ular termasuk reptil, jadi tidak berbulu."],
  ["Ingkaran dari \"Semua siswa hadir\" adalah...", ["Ada siswa yang tidak hadir","Semua siswa tidak hadir","Tidak ada siswa","Ada siswa yang hadir","Semua yang hadir adalah siswa"], "Ingkaran 'semua' adalah 'ada yang tidak'."],
  ["Ali lebih tinggi dari Budi. Budi lebih tinggi dari Citra. Dodi lebih tinggi dari Ali. Siapa paling pendek?", ["Citra","Ali","Budi","Dodi","Tidak dapat ditentukan"], "Urutannya Dodi, Ali, Budi, Citra."],
  ["Pernyataan yang setara dengan \"Jika lampu mati, ruangan gelap\" adalah...", ["Jika ruangan tidak gelap, lampu tidak mati","Jika ruangan gelap, lampu mati","Jika lampu tidak mati, ruangan tidak gelap","Lampu mati dan ruangan terang","Jika ruangan gelap, lampu menyala"], "Kontraposisi setara dengan pernyataan awal."]
].map(([t, o, p]) => ({ t, o, j: 0, p })) });

;(() => {
const U = window.BANK_SOAL.UTBK;
// format baris: soal | jawaban benar | 4 pengecoh | pembahasan
const q = (teks, bacaan) => teks.trim().split('\n').map(b => { const [t, ...r] = b.split('|'); return { t: bacaan ? bacaan + '\n\n' + t : t, o: r.slice(0, 5), j: 0, p: r[5] }; });
const isi = (nama, menit, soal) => { let k = U.find(x => x.nama === nama); if (!k) { k = { nama, soal: [] }; U.splice(2, 0, k); } k.menit = menit; k.soal.push(...soal); };
const lama = U.findIndex(x => x.nama === 'Penalaran Umum'); if (lama > -1) U.splice(lama, 1);

isi('Penalaran Kuantitatif', 10, q(`
Jika 3 pensil Rp6.000, harga 7 pensil adalah...|Rp14.000|Rp12.000|Rp13.000|Rp16.000|Rp21.000|Satu pensil Rp2.000.
Pola: 7, 14, 21, 28, ...|35|32|34|36|42|Kelipatan 7.
Jika a = 2b dan b = 6, nilai a + b adalah...|18|12|16|20|24|a = 12, b = 6.
Perbandingan pria dan wanita 2 : 3 dari 30 orang. Banyak wanita...|18|12|15|20|21|3/5 × 30 = 18.
Bilangan yang habis dibagi 3 dan 4 adalah...|36|18|28|32|40|36 kelipatan 12.
Jika x > 5, yang pasti benar adalah...|x + 2 > 7|x > 7|x < 10|2x > 12|x = 6|Tambahkan 2 pada kedua ruas.
Sebuah angka dikali 4 lalu dikurangi 3 menjadi 25. Angkanya...|7|5|6|8|9|4x = 28.
Rata-rata 6, 8, dan 10 adalah...|8|7|9|10|12|24 ÷ 3.
Uang Rp50.000 dibelanjakan 40%. Sisanya...|Rp30.000|Rp20.000|Rp25.000|Rp35.000|Rp40.000|Sisa 60%.
Jika p bilangan genap, yang pasti ganjil adalah...|p + 3|p + 2|2p|p²|3p|Genap ditambah ganjil.`));

isi('Pengetahuan & Pemahaman Umum', 15, q(`
Sinonim "konkret" adalah...|nyata|abstrak|semu|rumit|samar|Konkret berarti berwujud.
Sinonim "efisien" adalah...|berdaya guna|boros|lambat|mewah|sulit|Hemat tenaga dan biaya.
Antonim "statis" adalah...|dinamis|diam|tetap|stabil|kaku|Statis berarti tidak bergerak.
Antonim "mayoritas" adalah...|minoritas|prioritas|otoritas|sebagian|massa|Jumlah terkecil.
Sinonim "kolaborasi" adalah...|kerja sama|persaingan|perbedaan|pemisahan|pertikaian|Bekerja bersama.
Antonim "eksplisit" adalah...|implisit|jelas|tegas|lugas|terang|Implisit berarti tersirat.
Sinonim "relevan" adalah...|berkaitan|bertentangan|berlebihan|terpisah|usang|Ada hubungannya.
Antonim "surplus" adalah...|defisit|laba|lebih|bonus|untung|Surplus berarti berlebih.
Makna "me-kan" pada "memanaskan air" adalah...|membuat jadi panas|merasa panas|terkena panas|mirip panas|mencari panas|Membuat jadi.
Kata bermakna "tidak sengaja" adalah...|terinjak|diinjak|menginjak|injakan|penginjak|Awalan ter-.
Ungkapan "buah tangan" berarti...|oleh-oleh|hasil kebun|pukulan|tulisan|bantuan|Bawaan dari bepergian.
Sinonim "prediksi" adalah...|perkiraan|kepastian|kenangan|laporan|bukti|Ramalan atau dugaan.
Antonim "konsumtif" adalah...|produktif|boros|pasif|royal|impulsif|Menghasilkan, bukan memakai.
Kata "ambigu" berarti...|bermakna ganda|sangat jelas|tidak penting|sangat singkat|tidak baku|Lebih dari satu tafsir.
Sinonim "esensial" adalah...|pokok|tambahan|sepele|sementara|pilihan|Mendasar.`));

isi('Pemahaman Bacaan & Menulis', 25, q(`
Penulisan baku yang tepat...|jadwal|jadual|jadwel|jadawal|jad'wal|KBBI: jadwal.
Penulisan baku yang tepat...|izin|ijin|idzin|izn|ijhin|KBBI: izin.
Penulisan baku yang tepat...|kualitas|kwalitas|kwalitet|qualitas|kualiti|KBBI: kualitas.
Penulisan baku yang tepat...|nasihat|nasehat|nashihat|nasihad|nasehad|KBBI: nasihat.
Kalimat yang efektif...|Kami membahas rencana itu.|Kami membahas tentang rencana itu.|Kami membahas mengenai tentang rencana itu.|Rencana itu kami membahasnya.|Kami ada membahas rencana itu.|"Membahas" tidak perlu "tentang".
Kalimat yang efektif...|Ia datang agar dapat membantu.|Ia datang agar supaya membantu.|Ia datang demi untuk membantu.|Ia datang guna untuk membantu.|Ia datang supaya untuk membantu.|Hindari konjungsi ganda.
Penulisan "di" yang benar...|Surat ditulis di kamar.|Surat di tulis dikamar.|Surat ditulis dikamar.|Surat di tulis di kamar.|Surat di-tulis di-kamar.|Awalan digabung, kata depan dipisah.
"Dia sakit, ... tetap masuk sekolah."|tetapi|sehingga|karena|maka|sebab|Pertentangan.
"... hujan reda, kami berangkat."|Setelah|Meskipun|Padahal|Sedangkan|Atau|Urutan waktu.
Huruf kapital yang tepat...|Kami berlibur ke Danau Toba.|Kami berlibur ke danau Toba.|Kami Berlibur ke Danau Toba.|kami berlibur ke Danau toba.|Kami berlibur Ke Danau Toba.|Nama geografis berkapital.
Penulisan gabungan kata yang tepat...|tanggung jawab|tanggungjawab|tanggung-jawab|Tanggung Jawab|tang gung jawab|Ditulis terpisah.
Penulisan yang tepat...|antarkota|antar kota|antar-kota|antar Kota|Antar-Kota|"Antar" bentuk terikat.
Tanda baca yang tepat...|Ibu membeli apel, jeruk, dan pir.|Ibu membeli apel jeruk dan pir.|Ibu membeli, apel, jeruk dan pir.|Ibu membeli apel; jeruk; dan, pir.|Ibu membeli: apel, jeruk, dan, pir.|Koma dalam perincian.
Kalimat dengan subjek jelas...|Peserta wajib membawa kartu.|Bagi peserta wajib membawa kartu.|Kepada peserta wajib membawa kartu.|Untuk peserta wajib membawa kartu.|Dalam peserta wajib membawa kartu.|Subjek tidak diawali kata depan.
"Ia menabung ... dapat membeli buku."|agar|walaupun|tetapi|sedangkan|ketika|Menyatakan tujuan.`));

isi('Pengetahuan Kuantitatif', 20, q(`
Jika 5x − 7 = 18, maka x =|5|3|4|6|7|5x = 25.
Nilai 3² + 4³ adalah...|73|25|43|64|91|9 + 64.
FPB 24 dan 36 adalah...|12|4|6|18|72|Faktor bersama terbesar.
KPK 6 dan 8 adalah...|24|12|16|36|48|Kelipatan bersama terkecil.
Nilai √144 + √25 adalah...|17|13|15|19|169|12 + 5.
0,25 + 3/4 =|1|0,5|0,75|1,25|2|0,25 + 0,75.
Luas segitiga alas 10, tinggi 8 adalah...|40|18|36|80|90|½ × 10 × 8.
Volume kubus rusuk 5 adalah...|125|25|75|100|150|5³.
Jika f(x) = x² − 1, f(4) =|15|7|9|16|17|16 − 1.
Jika x + y = 10 dan x − y = 4, x =|7|3|5|6|8|2x = 14.
Peluang muncul angka genap pada satu dadu...|1/2|1/6|1/3|2/3|5/6|Tiga dari enam.
Median 3, 9, 4, 7, 5 adalah...|5|4|6|7|9|Urut: 3,4,5,7,9.
Sudut ketiga segitiga bersudut 50° dan 60°...|70°|60°|80°|90°|110°|180 − 110.
(−3) × (−4) + (−5) =|7|−17|−7|17|12|12 − 5.
Keliling lingkaran berjari-jari 7 (π = 22/7)...|44|22|49|88|154|2 × 22/7 × 7.`));

const b1 = 'Bacaan 1: "Terumbu karang menjadi tempat hidup dan berlindung banyak ikan. Saat suhu laut naik terlalu lama, karang dapat mengeluarkan alga yang hidup di jaringannya sehingga tampak memutih. Karang yang memutih belum tentu mati, tetapi menjadi lemah. Ia dapat pulih jika suhu segera normal."';
const b2 = 'Bacaan 2: "Tidur membantu otak memperkuat ingatan. Siswa yang begadang menjelang ujian mungkin membaca lebih banyak halaman, tetapi sering sulit berkonsentrasi. Karena itu, belajar bertahap disertai tidur cukup lebih disarankan."';
const b3 = 'Bacaan 3: "Sebuah pasar tradisional mulai menerima pembayaran digital. Pedagang tidak lagi repot mencari uang kembalian. Namun, sebagian pedagang lanjut usia belum terbiasa, sehingga pengelola mengadakan pendampingan."';
const b4 = 'Bacaan 4: "Hutan mangrove meredam gelombang dan mengurangi pengikisan pantai. Akarnya juga menjadi tempat ikan kecil tumbuh. Menanam mangrove perlu disertai perawatan karena banyak bibit mati jika lokasinya tidak sesuai."';
const b5 = 'Bacaan 5: "Koperasi sekolah mencatat penjualan setiap hari. Dari catatan itu, pengurus tahu air minum paling laris saat ada pelajaran olahraga. Stok pun ditambah pada hari tersebut."';
isi('Literasi Bahasa Indonesia', 42.5, [
...q(`
Gagasan utama bacaan...|Kenaikan suhu laut dapat melemahkan karang|Semua karang sudah mati|Ikan merusak karang|Alga selalu berbahaya|Suhu laut tidak berpengaruh|Inti bacaan tentang pemutihan.
Penyebab karang tampak memutih...|Alga keluar dari jaringannya|Ikan memakan warnanya|Air menjadi tawar|Karang bertambah tua|Cahaya hilang|Disebut pada kalimat kedua.
Karang yang memutih...|masih mungkin pulih|pasti mati|makin kuat|berubah jadi ikan|tidak terpengaruh|Belum tentu mati.
Syarat pemulihan karang...|suhu segera normal|alga dibuang|ikan dipindahkan|suhu terus naik|karang dipotong|Kalimat terakhir.
Makna "berlindung" adalah...|mencari tempat aman|berpindah jauh|mencari makan|berkembang cepat|bersaing|Sesuai konteks.`, b1),
...q(`
Fungsi tidur menurut bacaan...|memperkuat ingatan|menambah halaman bacaan|menggantikan belajar|mengurangi ingatan|menghapus ujian|Kalimat pertama.
Dampak begadang yang disebut...|sulit berkonsentrasi|pasti tidak lulus|makin cepat paham|lupa jadwal|sakit parah|Disebut "sering".
Saran penulis...|belajar bertahap dan tidur cukup|belajar semalam suntuk|tidur sepanjang hari|tidak perlu membaca|belajar saat ujian|Kalimat terakhir.
Kata "karena itu" menunjukkan...|simpulan|pertentangan|contoh|waktu|pilihan|Menarik simpulan.
Judul yang tepat...|Pentingnya Tidur untuk Belajar|Cara Cepat Membaca|Bahaya Ujian|Sejarah Tidur|Jadwal Sekolah|Mencakup isi.`, b2),
...q(`
Manfaat pembayaran digital bagi pedagang...|tidak repot mencari kembalian|harga naik|pembeli berkurang|pasar tutup|modal gratis|Kalimat kedua.
Kendala yang muncul...|sebagian pedagang lanjut usia belum terbiasa|tidak ada pembeli|listrik padam|uang tunai dilarang|pengelola menolak|Kalimat ketiga.
Tindakan pengelola...|mengadakan pendampingan|menghentikan program|mengganti pedagang|menaikkan sewa|menutup kios|Solusi kendala.
Simpulan yang tepat...|Perubahan memberi manfaat tetapi perlu pendampingan|Semua pedagang menolak|Uang tunai sudah hilang|Digital selalu merugikan|Lansia tidak boleh berdagang|Gabungan isi.
"Namun" pada bacaan menyatakan...|pertentangan|sebab|tujuan|urutan|penambahan|Mengontraskan manfaat dan kendala.`, b3),
...q(`
Manfaat mangrove terhadap pantai...|mengurangi pengikisan|menaikkan gelombang|membuat air tawar|mengusir ikan|memperluas jalan|Kalimat pertama.
Bagi ikan kecil, akar mangrove menjadi...|tempat tumbuh|ancaman|sumber racun|penghalang hidup|jalur kapal|Kalimat kedua.
Penyebab bibit banyak mati...|lokasi tidak sesuai|terlalu banyak ikan|gelombang hilang|akarnya kuat|terlalu dirawat|Kalimat terakhir.
Pernyataan yang sesuai...|Penanaman perlu diikuti perawatan|Menanam saja sudah cukup|Mangrove tidak berguna|Semua lokasi cocok|Bibit tidak bisa mati|Disebut langsung.
Makna "meredam" adalah...|mengurangi kekuatan|menambah|memindahkan|membentuk|mengukur|Sesuai konteks gelombang.`, b4),
...q(`
Kegiatan koperasi setiap hari...|mencatat penjualan|menambah semua stok|mengadakan olahraga|menaikkan harga|menutup kas seminggu|Kalimat pertama.
Barang paling laris saat olahraga...|air minum|buku|pensil|seragam|roti|Kalimat kedua.
Keputusan pengurus didasarkan pada...|catatan penjualan|tebakan|permintaan guru saja|cuaca|harga pasar|Berbasis data.
Tindakan pengurus...|menambah stok air pada hari olahraga|menghentikan penjualan|menambah stok buku|menurunkan harga|menghapus catatan|Kalimat terakhir.
Pelajaran dari bacaan...|data membantu mengambil keputusan|olahraga merugikan|stok tidak perlu diatur|catatan hanya formalitas|koperasi tidak untung|Simpulan umum.`, b5)]);

const e1 = 'Text 1: "Maya started a small garden behind her house last year. At first, many plants died because she watered them too much. She read about soil and began watering only when it felt dry. Now she grows tomatoes and shares them with her neighbors."';
const e2 = 'Text 2: "The city museum will offer free entry for students every first Sunday of the month. Students must show a valid card at the gate. Guided tours are limited to thirty people, so early registration is advised."';
const e3 = 'Text 3: "Many people use their phones just before sleeping. Bright screens and endless content can keep the mind alert. Experts often suggest putting devices away a while before bed to make falling asleep easier."';
isi('Literasi Bahasa Inggris', 20, [
...q(`
Why did many plants die at first?|She watered them too much|She never watered them|Insects ate them|The weather was cold|She planted them indoors|Second sentence.
What did Maya do to improve?|Read about soil|Bought new plants only|Stopped gardening|Asked neighbors to water|Moved house|She read about soil.
When does she water now?|When the soil feels dry|Every hour|Only on Sundays|When it rains|Never|Third sentence.
What does Maya share?|Tomatoes|Soil|Books|Water|Seeds|Last sentence.
The text mainly shows that...|learning from mistakes helps|gardening is impossible|neighbors dislike tomatoes|water is useless|reading wastes time|Her results improved.`, e1),
...q(`
When is entry free for students?|Every first Sunday of the month|Every Sunday|Every Monday|Once a year|On weekdays|First sentence.
What must students show?|A valid card|A ticket receipt|A parent letter|A uniform|A photo album|Second sentence.
How many can join a guided tour?|Thirty|Thirteen|Twenty|Fifty|Unlimited|Third sentence.
"Advised" is closest in meaning to...|recommended|forbidden|cancelled|ignored|punished|Advise = recommend.
The text is mainly...|an announcement|a fairy tale|a recipe|a complaint|a biography|It informs the public.`, e2),
...q(`
What is the text about?|Phone use before sleep|Buying new phones|Morning exercise|School rules|Screen repairs|Main topic.
What can bright screens do?|Keep the mind alert|Cure tiredness|Improve eyesight|Charge the body|Stop all dreams|Second sentence.
What do experts suggest?|Put devices away before bed|Use phones longer|Sleep with screens on|Increase brightness|Skip sleep|Third sentence.
"Alert" is closest in meaning to...|awake|sleepy|bored|hungry|calm|Alert = awake and attentive.
"Endless" means...|seeming to have no limit|very short|expensive|silent|broken|Without end.`, e3)]);

isi('Penalaran Matematika', 42.5, q(`
Baju Rp80.000 didiskon 25%. Harga bayar...|Rp60.000|Rp55.000|Rp65.000|Rp70.000|Rp75.000|75% × 80.000.
Peta berskala 1 : 100.000. Jarak 4 cm berarti...|4 km|0,4 km|40 km|400 km|1 km|400.000 cm.
Tabungan awal Rp100.000, tiap minggu Rp20.000. Setelah 8 minggu...|Rp260.000|Rp160.000|Rp240.000|Rp280.000|Rp960.000|100.000 + 160.000.
Tangki 200 liter diisi 8 liter per menit. Penuh dalam...|25 menit|20 menit|24 menit|30 menit|40 menit|200 ÷ 8.
Kue untuk 4 orang butuh 200 g tepung. Untuk 10 orang...|500 g|400 g|450 g|600 g|800 g|50 g per orang.
Ojek: Rp5.000 ditambah Rp2.500/km. Biaya 6 km...|Rp20.000|Rp15.000|Rp17.500|Rp22.500|Rp45.000|5.000 + 15.000.
Lantai 6 m × 4 m dipasangi ubin 50 cm × 50 cm. Banyak ubin...|96|24|48|100|120|24 m² ÷ 0,25 m².
Modal Rp40.000, dijual Rp50.000. Persentase untung...|25%|20%|10%|40%|50%|10.000 ÷ 40.000.
Nilai 4 ujian: 70, 80, 90, x. Rata-rata 82. x =|88|82|84|86|92|328 − 240.
Kereta menempuh 240 km dalam 3 jam. Kecepatannya...|80 km/jam|60 km/jam|72 km/jam|90 km/jam|120 km/jam|240 ÷ 3.
Pukul 07.45 ditambah 2 jam 35 menit...|10.20|09.80|10.10|10.30|10.35|07.45 + 02.35.
3 keran mengisi kolam 8 jam. Dengan 4 keran...|6 jam|5 jam|7 jam|9 jam|11 jam|3 × 8 ÷ 4.
Simpanan Rp1.000.000 berbunga tunggal 6% per tahun. Setelah 2 tahun...|Rp1.120.000|Rp1.060.000|Rp1.123.600|Rp1.200.000|Rp1.012.000|Bunga 2 × 60.000.
Dari 40 siswa, 25 suka futsal, 20 suka basket, 10 suka keduanya. Tidak suka keduanya...|5|0|10|15|20|40 − 35.
Antrean melayani 1 orang tiap 3 menit. Untuk 15 orang perlu...|45 menit|18 menit|30 menit|50 menit|60 menit|15 × 3.`));
})();

;(() => {
const T = window.BANK_SOAL.TKA;
// format baris: soal | jawaban benar | 4 pengecoh | pembahasan
const q = (teks, bacaan) => teks.trim().split('\n').map(b => { const [t, ...r] = b.split('|'); return { t: bacaan ? bacaan + '\n\n' + t : t, o: r.slice(0, 5), j: 0, p: r[5] }; });
const isi = (nama, soal) => { const k = T.find(x => x.nama === nama); k.menit = 75; k.soal.push(...soal); };

isi('Matematika', q(`
Nilai x dari 3x + 4 = 19 adalah...|5|3|4|6|7|3x = 15.
Bentuk sederhana 2³ × 2⁴ adalah...|2⁷|2¹²|4⁷|4¹²|2|Pangkat dijumlahkan.
Nilai log 100 (basis 10) adalah...|2|1|10|50|100|10² = 100.
Jumlah akar x² − 7x + 10 = 0 adalah...|7|−7|10|3|−10|−b/a = 7.
Jika f(x) = 3x + 2, invers f(x) =|(x − 2)/3|(x + 2)/3|3x − 2|(x − 3)/2|x/3 + 2|y = 3x + 2.
Suku ke-5 barisan geometri 2, 6, 18, ... adalah...|162|54|108|216|486|2 × 3⁴.
Jumlah 10 suku pertama 1, 2, 3, ... adalah...|55|45|50|60|100|10 × 11 / 2.
Penyelesaian 2x − 3 > 7 adalah...|x > 5|x < 5|x > 2|x > 10|x < 2|2x > 10.
Jika x + y = 8 dan 2x − y = 7, nilai y =|3|2|4|5|6|x = 5.
Titik puncak y = x² − 4x + 3 adalah...|(2, −1)|(2, 1)|(−2, −1)|(4, 3)|(1, 0)|x = 2.
Luas lingkaran berjari-jari 14 (π = 22/7)...|616|88|154|308|1232|22/7 × 196.
Volume tabung r = 7, t = 10 (π = 22/7)...|1540|440|154|770|3080|154 × 10.
Jarak titik (0, 0) ke (6, 8) adalah...|10|7|12|14|100|√100.
Nilai sin 30° adalah...|1/2|0|1|√3/2|√2/2|Sudut istimewa.
Persegi panjang keliling 30, panjang 9. Lebarnya...|6|12|21|3|7|15 − 9.
Modus data 2, 3, 3, 5, 7, 3, 5 adalah...|3|2|5|7|4|Muncul tiga kali.
Peluang jumlah dua dadu sama dengan 7...|1/6|1/12|7/36|1/36|1/7|6 dari 36.
Banyak susunan 3 buku berbeda dalam satu baris...|6|3|9|12|27|3!.
Gradien garis 2x + y = 5 adalah...|−2|2|5|1/2|−5|y = −2x + 5.`));

const b1 = 'Teks 1: "Banyak sekolah mulai membuat bank sampah. Siswa menyetor botol dan kertas yang sudah dipilah, lalu nilainya dicatat sebagai tabungan. Selain mengurangi sampah, kegiatan ini melatih siswa bertanggung jawab."';
const b2 = 'Teks 2: "Membaca berita perlu disertai pemeriksaan sumber. Judul yang menghebohkan sering dibuat agar orang segera menyebarkannya. Pembaca yang cermat membandingkan informasi dengan sumber tepercaya sebelum membagikannya."';
const b3 = 'Teks 3: "Sore itu hujan belum juga reda. Raka menatap sepeda tua peninggalan kakeknya. Rantainya berkarat, tetapi ia tersenyum, lalu mengambil kain lap dan sebotol minyak."';
const b4 = 'Teks 4: "Air putih penting bagi tubuh. Kekurangan cairan dapat membuat orang lemas dan sulit berkonsentrasi. Karena itu, siswa dianjurkan membawa botol minum ke sekolah."';
isi('Bahasa Indonesia', [
...q(`
Gagasan utama teks...|Bank sampah bermanfaat bagi lingkungan dan karakter siswa|Siswa dilarang membawa botol|Kertas tidak bisa dipilah|Tabungan hanya berupa uang jajan|Sekolah menghasilkan banyak limbah cair|Mencakup dua manfaat.
Yang disetor siswa...|botol dan kertas terpilah|sisa makanan|baterai bekas|pakaian|daun kering|Kalimat kedua.
Nilai setoran dicatat sebagai...|tabungan|utang|nilai rapor|denda|hadiah undian|Disebut di teks.
Makna "dipilah"...|dipisahkan menurut jenis|dibakar|dijual|dicuci|ditimbun|Sesuai konteks.
Frasa "selain" menyatakan...|penambahan|pertentangan|sebab|syarat|waktu|Menambah manfaat.
Sikap yang dilatih...|bertanggung jawab|berani bersaing|hidup boros|pandai berpidato|suka bermain|Kalimat terakhir.`, b1),
...q(`
Ide pokok teks...|Periksa sumber sebelum membagikan berita|Semua berita palsu|Judul tidak penting|Berita harus segera disebar|Membaca berita membuang waktu|Inti teks.
Tujuan judul menghebohkan...|agar segera disebarkan|agar mudah diperiksa|agar tidak dibaca|agar pembaca tenang|agar sumber jelas|Kalimat kedua.
Ciri pembaca cermat...|membandingkan dengan sumber tepercaya|hanya membaca judul|langsung membagikan|percaya pada semua pesan|menghindari membaca|Kalimat terakhir.
Jenis teks tersebut...|persuasi|puisi|dongeng|anekdot|biografi|Mengajak pembaca.
Antonim "cermat"...|ceroboh|teliti|saksama|hati-hati|jeli|Ceroboh = tidak teliti.`, b2),
...q(`
Latar suasana awal cerita...|sore yang hujan|pagi yang cerah|malam berbintang|siang terik|fajar berkabut|Kalimat pertama.
Sepeda itu peninggalan...|kakek Raka|ayah Raka|teman Raka|guru Raka|paman Raka|Disebut di teks.
Kemungkinan tindakan Raka selanjutnya...|membersihkan dan merawat sepeda|membuang sepeda|menjual kain lap|tidur|membeli payung|Ia mengambil lap dan minyak.
Sifat Raka yang tergambar...|menghargai kenangan|pemarah|boros|penakut|sombong|Merawat peninggalan.
Sudut pandang cerita...|orang ketiga|orang pertama tunggal|orang pertama jamak|orang kedua|campuran|Memakai nama dan "ia".`, b3),
...q(`
Akibat kekurangan cairan...|lemas dan sulit berkonsentrasi|cepat tinggi|mudah hafal|tidak perlu makan|tidur nyenyak|Kalimat kedua.
Anjuran dalam teks...|membawa botol minum|membeli minuman manis|minum hanya saat malam|tidak minum di kelas|berolahraga terus|Kalimat terakhir.
Konjungsi "karena itu" menunjukkan...|akibat atau simpulan|pertentangan|pilihan|perbandingan|syarat|Menarik simpulan.`, b4),
...q(`
Penulisan baku yang tepat...|aktivitas|aktifitas|aktipitas|aktivitaz|aktifiti|KBBI: aktivitas.
Kalimat efektif...|Kita harus menjaga kebersihan.|Kita semua harus wajib menjaga kebersihan.|Menjaga kebersihan adalah merupakan tugas kita.|Demi untuk bersih kita menjaga.|Bagi kita harus menjaga kebersihan.|Tidak boros kata.
Majas "Suaranya menggelegar membelah langit"...|hiperbola|litotes|ironi|metonimia|eufemisme|Melebih-lebihkan.
Kalimat imperatif...|Tutuplah pintu itu!|Pintu itu tertutup.|Apakah pintu ditutup?|Pintunya indah sekali.|Ia menutup pintu.|Berisi perintah.
Sinonim "gigih"...|ulet|malas|ragu|lemah|lambat|Tidak mudah menyerah.`)]);

const e1 = 'Text 1: "Dani wanted to join the school debate team, but he was afraid of speaking in public. His teacher suggested practicing in front of a mirror, then with two friends. After a month, he delivered his first speech confidently."';
const e2 = 'Text 2: "Bees do more than make honey. As they move from flower to flower, they carry pollen that helps plants produce fruit and seeds. Protecting bees therefore also protects part of our food supply."';
const e3 = 'Text 3: "Dear members, the science club meeting will move from Tuesday to Thursday this week because the lab is being cleaned. Please bring your project notes. Regards, Sinta."';
isi('Bahasa Inggris', [
...q(`
What was Dani afraid of?|Speaking in public|Joining friends|Looking at mirrors|His teacher|Writing essays|First sentence.
Who gave him advice?|His teacher|His father|His classmate|A debater|His sister|Second sentence.
Where did he practice first?|In front of a mirror|On stage|In the library|With the team|At home with parents|Second sentence.
How did he deliver his first speech?|Confidently|Nervously|Quietly|Lazily|Angrily|Last sentence.
The text shows that...|practice builds confidence|mirrors are magical|debate is useless|friends cause fear|speeches are avoided|Main idea.`, e1),
...q(`
What do bees carry between flowers?|Pollen|Water|Seeds|Leaves|Soil|Second sentence.
Plants are helped to produce...|fruit and seeds|honey|roots only|soil|wax|Second sentence.
The main idea is that bees...|are important to our food supply|only make honey|damage plants|live in labs|dislike flowers|Main idea.
"Therefore" shows...|a conclusion|a contrast|a time|a choice|an example|Cause and effect.
"Protecting" is closest to...|keeping safe|harming|selling|counting|ignoring|Protect = keep safe.`, e2),
...q(`
The meeting is moved to...|Thursday|Tuesday|Monday|Friday|Sunday|From Tuesday to Thursday.
Why is it moved?|The lab is being cleaned|Sinta is sick|It is a holiday|Members are busy|Notes are lost|Because clause.
What should members bring?|Project notes|Lab coats|Food|Money|Chairs|Third sentence.
The text is a...|short notice|poem|recipe|news report|story|It informs members.`, e3),
...q(`
He ... football every Sunday.|plays|play|playing|is play|played yesterday|Simple present.
They ... dinner when I arrived.|were having|are having|have|has had|will have|Past continuous.
If I had money, I ... a laptop.|would buy|will buy|buy|bought|am buying|Second conditional.
She is the girl ... won the contest.|who|which|whom is|whose|where|Relative pronoun for people.
There aren't ... chairs here.|many|much|a little|an|a|Countable plural.
Antonym of "difficult"...|easy|hard|complex|tough|heavy|Opposite meaning.
"I have finished my homework." The tense is...|present perfect|simple past|past perfect|future|present continuous|have + V3.
We must arrive ... 7 a.m.|at|on|in|of|from|"At" for clock time.
"Congratulations!" is used to...|praise an achievement|apologize|refuse|complain|ask for help|Expression of congratulation.
The cake ... by my mother yesterday.|was baked|is baking|baked has|bake|has bake|Passive past.`)]);
})();
window.BANK_SOAL.UTBK.push({ nama: "Latihan HOTS", menit: 10, soal: [
  { t: "Ani, Beni, dan Caca ditanya siapa yang memecahkan vas. Pelakunya satu orang, dan tepat satu pernyataan benar.\nAni: \"Beni pelakunya.\"\nBeni: \"Bukan saya.\"\nCaca: \"Bukan saya.\"\nPelakunya adalah...", o: ["Ani","Beni","Caca","Ani atau Beni","Tidak dapat ditentukan"], j: 2, p: "Jika Caca pelakunya, hanya pernyataan Beni yang benar. Jika Ani atau Beni pelakunya, ada dua pernyataan benar." },
  { t: "Harga suatu barang naik 25%. Agar kembali ke harga semula, harga baru harus diturunkan...", o: ["15%","20%","25%","30%","75%"], j: 1, p: "Misal harga 100, naik menjadi 125. Turun 25 dari 125 = 20%." },
  { t: "Rata-rata nilai 30 siswa adalah 72. Rata-rata siswa perempuan 75 dan laki-laki 70. Banyak siswa perempuan adalah...", o: ["10","12","15","18","20"], j: 1, p: "75p + 70(30 - p) = 30 × 72, sehingga 5p = 60 dan p = 12." },
  { t: "Ali menyelesaikan suatu pekerjaan dalam 12 hari, Budi dalam 18 hari. Mereka bekerja bersama 4 hari, lalu Ali berhenti. Budi menyelesaikan sisanya dalam...", o: ["6 hari","7 hari","8 hari","9 hari","10 hari"], j: 2, p: "Bersama 4 hari = 4 × (1/12 + 1/18) = 5/9. Sisa 4/9, dikerjakan Budi 4/9 × 18 = 8 hari." },
  { t: "Angka satuan dari 7^2026 adalah...", o: ["1","3","5","7","9"], j: 4, p: "Angka satuan pangkat 7 berulang: 7, 9, 3, 1. Sisa 2026 dibagi 4 adalah 2, jadi angka satuannya 9." }
]});

