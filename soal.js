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
