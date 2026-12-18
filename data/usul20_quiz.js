// Interactive 5-Format Quiz Data for Syarah Usul 20 PWA
window.USUL20_QUIZ_GROUPS = [
  {
    id: "g1",
    title: "Bahagian 1: Mukadimah & Usul 1–5",
    desc: "Kesyumulan Islam, rujukan al-Quran & al-Sunnah, ilham/kasyaf, tangkal/jampi, dan ruang ijtihad Imam.",
    range: "Soalan 1 – 5"
  },
  {
    id: "g2",
    title: "Bahagian 2: Usul 6–10",
    desc: "Keutamaan al-Ma‘ṣūm SAW, adab bermazhab, khilaf fiqh, larangan takalluf, dan ayat sifat Allah SWT.",
    range: "Soalan 6 – 10"
  },
  {
    id: "g3",
    title: "Bahagian 3: Usul 11–15",
    desc: "Bidaah hakiki vs bidaah iḍāfiyyah/tarkiyyah, karamah wali, adab ziarah kubur, dan doa bertawasul.",
    range: "Soalan 11 – 15"
  },
  {
    id: "g4",
    title: "Bahagian 4: Usul 16–20",
    desc: "Hakikat istilah syarak, keutamaan amal hati, kebebasan akal & sains, harmonisasi wahyu, dan batas takfīr.",
    range: "Soalan 16 – 20"
  }
];

window.USUL20_QUIZ = [
  // ================= GROUP 1 =================
  {
    id: "q1",
    group: "g1",
    type: "single",
    question: "Apakah dua perkara asas yang menjadi paksi kesemua sepuluh pasangan kesyumulan Islam dalam Usul Pertama?",
    options: [
      "Akidah yang benar (ṣādiqah) dan ibadah yang sahih (ṣaḥīḥah)",
      "Falsafah akal semata-mata dan adat setempat",
      "Kekayaan harta dan kekuasaan ketenteraan sahaja",
      "Taklid mutlak dan pengasingan diri daripada masyarakat"
    ],
    answer: 0,
    explanation: "Usul Pertama menegaskan Islam ialah sistem syumul yang merangkumi negara, akhlak, undang-undang, ekonomi, dan jihad, di samping berdiri atas akidah yang benar serta ibadah yang sahih.",
    refChap: 1,
    refSub: 0
  },
  {
    id: "q2",
    group: "g1",
    type: "multi",
    question: "Pilih TIGA kitab fiqh hadis yang dicadangkan oleh Dr. ‘Abd al-Karīm Zaydān dalam syarahan Usul Kedua untuk memahami makna hadis:",
    options: [
      "Nayl al-Awṭār oleh al-Syawkānī",
      "Subul al-Salām oleh al-Ṣan‘ānī",
      "‘Umdat al-Aḥkām oleh Ibnu Daqīq al-‘Īd",
      "Al-Qānūn fī al-Ṭibb oleh Ibnu Sīnā"
    ],
    answer: [0, 1, 2],
    explanation: "Dalam Usul 2, Dr. Zaydān menamakan Nayl al-Awṭār, Subul al-Salām, dan ‘Umdat al-Aḥkām sebagai rujukan yang baik bagi mengenal fiqh serta hukum hadis.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q3",
    group: "g1",
    type: "tf",
    question: "Menurut Usul Ketiga, ilham, lintasan hati (khawāṭir), kasyaf, dan mimpi merupakan dalil hukum syarak yang setaraf dengan al-Quran dan al-Sunnah.",
    answer: false,
    explanation: "Salah. Usul 3 menegaskan ilham, kasyaf, dan mimpi bukan dalil penetapan hukum syarak dan hanya boleh dijadikan panduan sokongan dengan syarat tidak bercanggah dengan nas agama.",
    refChap: 1,
    refSub: 2
  },
  {
    id: "q4",
    group: "g1",
    type: "fill",
    question: "Lengkapkan prinsip Usul Kelima: Asas utama dalam urusan ibadah ialah ta‘abbud, manakala asas dalam urusan adat dan muamalat ialah meneliti rahsia, hikmah, dan maqāṣid. Dalam ruang tiada nas, kita menerima pandangan Imam atau timbalannya pada perkara ______.",
    answers: ["masalih mursalah", "maṣāliḥ mursalah", "al-masalih al-mursalah", "al-maṣāliḥ al-mursalah"],
    displayAnswer: "al-Maṣāliḥ al-Mursalah",
    explanation: "Usul 5 menetapkan pandangan Imam diterima pada perkara tiada nas, nas berbilang tafsiran, dan al-Maṣāliḥ al-Mursalah selagi tidak menyalahi kaedah syarak.",
    refChap: 1,
    refSub: 4
  },
  {
    id: "q5",
    group: "g1",
    type: "match",
    question: "Padankan istilah dalam Usul 1 hingga Usul 5 dengan huraian tepatnya:",
    pairs: [
      { left: "Dār al-Islām", right: "Wilayah yang didiami Muslim, dikuasai mereka, dan melaksanakan hukum Islam" },
      { left: "Al-Ruqyah al-Ma’thūrah", right: "Doa kesembuhan yang bersumberkan al-Quran atau hadis sahih" },
      { left: "Al-Ta‘abbud", right: "Melaksanakan ibadah kerana taat tanpa bergantung kepada logik akal" },
      { left: "Firāsat al-Mu’min", right: "Cahaya pandangan hati mukmin tanpa usaha yang bukan wahyu" }
    ],
    explanation: "Keempat-empat konsep ini memperkukuh keseimbangan antara tuntutan syarak, pembuktian hadis, dan kawalan terhadap perkara ghaib.",
    refChap: 1,
    refSub: 3
  },

  // ================= GROUP 2 =================
  {
    id: "q6",
    group: "g2",
    type: "single",
    question: "Siapakah satu-satunya insan yang kata-kata dan perbuatannya diterima mutlak tanpa ditolak sedikit pun menurut Usul Keenam?",
    options: [
      "Rasulullah SAW (al-Ma‘ṣūm)",
      "Mana-mana imam mazhab tanpa semakan dalil",
      "Pemimpin negara Islam pada setiap ijtihadnya",
      "Tokoh ahli hikmah terdahulu"
    ],
    answer: 0,
    explanation: "Usul 6 menyatakan setiap orang diambil dan ditinggalkan kata-katanya melainkan Rasulullah SAW yang maksum dan dibimbing wahyu.",
    refChap: 2,
    refSub: 0
  },
  {
    id: "q7",
    group: "g2",
    type: "single",
    question: "Bagaimanakah sikap seseorang Muslim yang mengikut mazhab imam tertentu apabila jelas baginya sesuatu pendapat lain disertai dalil hadis sahih menurut Usul Ketujuh?",
    options: [
      "Menerima bimbingan yang disertai dalil sahih daripada orang yang dipercayai ilmunya",
      "Menolak hadis sahih demi mempertahankan fanatik mazhab",
      "Mencela imam yang diikuti sebelum ini",
      "Meninggalkan terus semua amalan agama"
    ],
    answer: 0,
    explanation: "Usul 7 menjelaskan golongan awam harus mengikut seorang imam, namun digalakkan mengenal dalilnya dan menerima panduan yang disertai dalil sahih.",
    refChap: 2,
    refSub: 1
  },
  {
    id: "q8",
    group: "g2",
    type: "tf",
    question: "Perbezaan pendapat fiqh dalam masalah cabang (furū‘) tidak boleh dijadikan alasan untuk berpecah belah atau bermusuhan dalam agama.",
    answer: true,
    explanation: "Benar. Usul 8 menegaskan setiap mujtahid beroleh pahala dan perbincangan ilmiah hendaklah berlangsung dalam suasana kasih sayang kerana Allah SWT.",
    refChap: 2,
    refSub: 2
  },
  {
    id: "q9",
    group: "g2",
    type: "multi",
    question: "Pilih DUA contoh perbahasan takalluf (tidak membina amal) yang ditegah oleh Usul Kesembilan:",
    options: [
      "Memperbanyakkan persoalan andaian hukum yang belum berlaku",
      "Membahaskan perbandingan kelebihan dan perselisihan para sahabat RA",
      "Mempelajari rukun solat dan kaedah zakat semasa",
      "Menelaah tafsir ayat hukum untuk diamalkan"
    ],
    answer: [0, 1],
    explanation: "Usul 9 menegah memperincikan perkara andaian yang tiada amal serta menghukum atau membicarakan perselisihan para sahabat RA.",
    refChap: 2,
    refSub: 3
  },
  {
    id: "q10",
    group: "g2",
    type: "fill",
    question: "Dalam Usul Kesepuluh, ayat-ayat dan hadis sahih mengenai sifat Allah SWT diimani seadanya mengikut manhaj Salaf tanpa melakukan takwil yang menyimpang dan tanpa ______ (menafikan makna sifat).",
    answers: ["taktil", "ta'til", "ta‘til", "ta‘ṭīl", "ta'ṭīl"],
    displayAnswer: "Ta‘ṭīl",
    explanation: "Usul 10 merumuskan pendirian Salaf: beriman kepada nas sifat Allah SWT sebagaimana datangnya tanpa takwil dan tanpa ta‘ṭīl.",
    refChap: 2,
    refSub: 4
  },

  // ================= GROUP 3 =================
  {
    id: "q11",
    group: "g3",
    type: "single",
    question: "Apakah pendekatan yang wajib diambil ketika membanteras bidaah hakiki dalam masyarakat menurut Usul Ke-11?",
    options: [
      "Menggunakan kaedah terbaik dan berhikmah yang tidak membawa mudarat lebih buruk",
      "Menggunakan kekerasan dan permusuhan terbuka walaupun mencetuskan perpecahan besar",
      "Mendiamkan terus segala kemungkaran tanpa nasihat",
      "Menjatuhkan hukum kafir secara melulu"
    ],
    answer: 0,
    explanation: "Dr. Zaydān menghuraikan bahawa mencegah bidaah mesti menggunakan jalan paling lembut dan bijaksana agar tidak melahirkan fitnah yang lebih besar.",
    refChap: 3,
    refSub: 0
  },
  {
    id: "q12",
    group: "g3",
    type: "match",
    question: "Padankan tiga istilah dalam Usul Ke-12 dengan contoh huraiannya menurut Dr. ‘Abd al-Karīm Zaydān:",
    pairs: [
      { left: "Bid‘ah Iḍāfiyyah", right: "Menambah lafaz rekaan tertentu selepas azan" },
      { left: "Bid‘ah Tarkiyyah", right: "Sengaja meninggalkan solat sunat ba‘diyah Jumaat secara berterusan" },
      { left: "Iltizām ‘Ibādah Muṭlaqah", right: "Menetapkan bilangan dan waktu khusus membaca surah tanpa nas" }
    ],
    explanation: "Usul 12 mengklasifikasikan ketiga-tiga bentuk ini sebagai ruang khilaf fiqh yang dikaji berdasarkan dalil dan hujah.",
    refChap: 3,
    refSub: 1
  },
  {
    id: "q13",
    group: "g3",
    type: "tf",
    question: "Seseorang wali yang dikurniakan karamah oleh Allah SWT berkuasa memberi manfaat atau menolak mudarat terhadap dirinya dan orang lain selepas wafatnya.",
    answer: false,
    explanation: "Salah. Usul 13 menegaskan wali Allah tidak memiliki kuasa manfaat atau mudarat bagi diri mereka sendiri ketika hidup mahupun selepas mati, apatah lagi untuk memberikannya kepada orang lain.",
    refChap: 3,
    refSub: 2
  },
  {
    id: "q14",
    group: "g3",
    type: "multi",
    question: "Pilih TIGA perbuatan yang ditegah keras dan termasuk dosa besar ketika menziarahi kubur menurut Usul Ke-14:",
    options: [
      "Meminta pertolongan dan hajat daripada penghuni kubur",
      "Bernazar, membina binaan berlebih-lebihan, dan menyapu-nyapu kubur",
      "Bersumpah dengan nama selain Allah SWT",
      "Mengucapkan salam serta mendoakan keampunan bagi ahli kubur untuk mengingati mati"
    ],
    answer: [0, 1, 2],
    explanation: "Ziarah kubur yang disyariatkan bertujuan mengambil iktibar dan mendoakan si mati, bukan meminta hajat kepada kubur atau melakukan amalan khurafat.",
    refChap: 3,
    refSub: 3
  },
  {
    id: "q15",
    group: "g3",
    type: "single",
    question: "Bagaimanakah status hukum berdoa kepada Allah SWT sambil bertawasul dengan kedudukan seorang makhluk menurut Usul Ke-15?",
    options: [
      "Khilaf cabang fiqh tentang tatacara berdoa dan bukan isu dasar akidah",
      "Sama seperti menyembah berhala dan mengeluarkan seseorang daripada Islam",
      "Rukun utama doa yang wajib dilakukan dalam setiap solat",
      "Perkara yang disepakati wajib oleh seluruh sahabat"
    ],
    answer: 0,
    explanation: "Usul 15 membezakan antara menyeru selain Allah (syirik) dengan berdoa kepada Allah sambil bertawasul — yang kedua ini termasuk dalam khilaf furū‘ fiqh.",
    refChap: 3,
    refSub: 4
  },

  // ================= GROUP 4 =================
  {
    id: "q16",
    group: "g4",
    type: "tf",
    question: "Menurut Usul Ke-16, apabila sesuatu minuman yang memabukkan dinamakan oleh masyarakat dengan nama yang manis atau sihat, hukum haramnya turut berubah menjadi halal.",
    answer: false,
    explanation: "Salah. Usul 16 menegaskan ukuran hukum bergantung kepada hakikat benda yang dinamakan, bukan pada nama luaran, dan adat yang silap tidak mengubah hakikat syarak.",
    refChap: 4,
    refSub: 0
  },
  {
    id: "q17",
    group: "g4",
    type: "single",
    question: "Mengapakah amalan hati dianggap lebih utama daripada amalan anggota badan menurut Usul Ke-17?",
    options: [
      "Kerana hati ialah sumber penggerak dan penentu keikhlasan seluruh amalan anggota, namun kedua-duanya tetap dituntut",
      "Kerana seseorang yang menjaga amalan hati tidak lagi wajib menunaikan solat dan puasa",
      "Kerana amalan anggota tidak memberi sebarang kesan di akhirat",
      "Kerana syariat hanya menilai niat tanpa memerlukan pelaksanaan fizikal"
    ],
    answer: 0,
    explanation: "Usul 17 menegaskan akidah ialah asas amal dan amalan hati lebih utama, namun kesempurnaan kedua-dua amalan hati dan anggota tetap dituntut oleh syarak.",
    refChap: 4,
    refSub: 1
  },
  {
    id: "q18",
    group: "g4",
    type: "fill",
    question: "Lengkapkan hadis yang dipetik dalam Usul Ke-18 tentang keterbukaan Islam terhadap ilmu bermanfaat: «______ ialah barang hilang milik orang mukmin; di mana sahaja dia menemuinya, maka dialah yang paling berhak mengambilnya.»",
    answers: ["hikmah", "al-hikmah", "kebijaksanaan"],
    displayAnswer: "Al-Ḥikmah (Hikmah)",
    explanation: "Usul 18 menggesa umat Islam membebaskan akal, memerhati alam semesta, dan memanfaatkan penemuan sains serta teknologi yang bermanfaat.",
    refChap: 4,
    refSub: 2
  },
  {
    id: "q19",
    group: "g4",
    type: "single",
    question: "Menurut Usul Ke-19, apakah tindakan yang tepat apabila berlaku pertembungan antara satu nas syarak yang bersifat zannī dengan satu hakikat sains yang telah terbukti secara qaṭ‘ī?",
    options: [
      "Pentafsiran nas yang zannī ditakwilkan agar selaras dengan hakikat yang qaṭ‘ī",
      "Menolak terus al-Quran atau menuduh fakta sains yang terbukti pasti sebagai batil",
      "Mendahulukan teori akal yang masih andaian berbanding nas syarak",
      "Mengabaikan kedua-duanya secara serentak"
    ],
    answer: 0,
    explanation: "Fakta sains yang sahih tidak akan bercanggah dengan kaedah syarak yang qaṭ‘ī; jika salah satunya zannī, ia ditakwil agar sejajar dengan yang qaṭ‘ī, dan jika kedua-duanya zannī, pandangan syarak lebih utama diikuti.",
    refChap: 4,
    refSub: 3
  },
  {
    id: "q20",
    group: "g4",
    type: "multi",
    question: "Pilih TIGA syarat ketat yang membolehkan hukum kafir dijatuhkan mengikut Usul Ke-20:",
    options: [
      "Mengingkari perkara agama yang diketahui secara pasti (ma‘lūm min al-dīn bi al-ḍarūrah)",
      "Mendustakan ayat al-Quran yang jelas atau mentafsirkannya di luar batas bahasa Arab",
      "Melakukan perbuatan kufur nyata yang tiada sebarang kemungkinan takwil lain",
      "Melakukan dosa maksiat dengan masih mengiktiraf asas akidah Islam"
    ],
    answer: [0, 1, 2],
    explanation: "Usul 20 melarang mengkafirkan Muslim yang bersyahadah dan menunaikan fardu semata-mata kerana pendapat atau maksiat, kecuali dengan bukti kekufuran yang pasti tanpa ruang takwil.",
    refChap: 4,
    refSub: 4
  }
];
