/* [PENANDA 1: HELPER SELEKTOR DOM] */
const $=s=>document.querySelector(s),
$$=s=>[...document.querySelectorAll(s)];

/* [PENANDA 2: BANK 150 SOAL SIGAP ECO QUIZ (MUDAH 1-15, SEDANG 16-30, SULIT 31-50)] */
const banks = {
  "easy": [
    [
      "Apa yang sebaiknya dilakukan terhadap botol plastik bekas minuman?",
      "Mendaur ulang menjadi barang berguna",
      "Membuangnya ke aliran sungai",
      "Membakarnya di halaman rumah",
      "Meninggalkannya di pinggir jalan",
      "♻️",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Sampah kulit pisang dan sisa sayuran termasuk jenis sampah apa?",
      "Sampah organik",
      "Sampah anorganik",
      "Sampah B3 beracun",
      "Sampah elektronik",
      "🍌",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Apa manfaat utama menanam pohon di sekitar rumah dan sekolah?",
      "Menghasilkan oksigen dan meneduhkan udara",
      "Menambah polusi asap kendaraan",
      "Mengotori sumber air bersih",
      "Mengurangi resapan air tanah",
      "🌳",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Bagaimana cara paling sederhana menghemat air saat menyikat gigi?",
      "Menutup keran saat tidak digunakan",
      "Membiarkan keran terus mengalir",
      "Menyalakan keran penuh sepanjang waktu",
      "Membuang air bersih ke selokan",
      "💧",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan. Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.'"
    ],
    [
      "Ke mana seharusnya bungkus jajanan dibuang saat berada di taman?",
      "Ke tempat sampah yang tersedia",
      "Ke dalam selokan taman",
      "Ke dalam kolam atau sungai",
      "Ke semak-semak pekarangan",
      "🗑️",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Apa kepanjangan dari prinsip 3R dalam pengelolaan sampah?",
      "Reduce, Reuse, Recycle",
      "Read, Run, Rest",
      "Repair, Return, Remove",
      "Rain, River, Road",
      "🔁",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Contoh tindakan 'Reuse' (menggunakan kembali) dalam kehidupan sehari-hari adalah...",
      "Memakai botol minum isi ulang berulang kali",
      "Membakar kardus bekas di pekarangan",
      "Membuang tas kain yang masih layak pakai",
      "Membeli gelas plastik sekali pakai terus-menerus",
      "🧴",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Apa manfaat kerja bakti membersihkan lingkungan sekitar secara rutin?",
      "Lingkungan menjadi bersih, sehat, dan bebas sarang penyakit",
      "Menambah tumpukan sampah warga",
      "Merusak tanaman hias di jalan",
      "Mencemari air sumur warga",
      "🧹",
      "HR. Tirmidzi — 'Sesungguhnya Allah itu Maha Indah dan menyukai keindahan, Maha Bersih dan menyukai kebersihan.'"
    ],
    [
      "Apa yang sebaiknya dilakukan terhadap lampu dan kipas saat keluar dari ruang kelas?",
      "Mematikannya agar hemat energi",
      "Menyalakannya sepanjang hari",
      "Membiarkannya menyala walau kosong",
      "Membuka keran air di kamar mandi",
      "💡",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Apa yang dapat dibuat dari daun kering yang gugur di halaman?",
      "Pupuk kompos alami untuk menyuburkan tanaman",
      "Botol plastik kemasan",
      "Kaca jendela rumah",
      "Kaleng minuman logam",
      "🍂",
      "HR. Bukhari & Muslim — 'Siapa saja yang menanam tanaman lalu dimakan olehnya, baginya ada pahala sedekah.'"
    ],
    [
      "Mengapa kita dilarang membuang sampah ke sungai?",
      "Mencemari air dan menyumbat aliran hingga memicu banjir",
      "Membuat air sungai menjadi jernih",
      "Memberi makan sehat bagi semua ikan",
      "Menambah kadar oksigen di dalam air",
      "🏞️",
      "QS. Al-Baqarah: 205 — 'Dan apabila ia berpaling, ia berjalan di bumi untuk mengadakan kerusakan padanya, dan merusak tanam-tanaman dan binatang ternak.'"
    ],
    [
      "Tas belanja apa yang paling ramah lingkungan untuk dibawa ke pasar?",
      "Tas kain atau tas belanja pakai ulang",
      "Kantong plastik tipis sekali pakai",
      "Kantong yang dibuang sembarangan",
      "Plastik yang siap dibakar",
      "🛍️",
      "QS. Al-A'raf: 56 — 'Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.'"
    ],
    [
      "Bagaimana cara membiasakan hidup bersih di lingkungan sekolah?",
      "Melaksanakan piket kelas dan membuang sampah pada tempatnya",
      "Mencoret-coret meja dan dinding kelas",
      "Mematahkan ranting tanaman taman sekolah",
      "Menyembunyikan sampah di laci meja",
      "🏫",
      "HR. Muslim — 'Iman itu memiliki tujuh puluh lebih cabang, yang paling utama adalah ucapan La ilaha illallah dan yang paling rendah adalah menyingkirkan gangguan dari jalan.'"
    ],
    [
      "Apa manfaat membawa tumbler (botol minum sendiri) ke sekolah?",
      "Mengurangi sampah botol plastik sekali pakai",
      "Menambah volume sampah plastik",
      "Mencemari tanah di sekitar sekolah",
      "Memboroskan air minum bersih",
      "🥤",
      "QS. Al-A'raf: 31 — 'Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.'"
    ],
    [
      "Tempat sampah organik di lingkungan sekolah umumnya ditandai dengan warna apa?",
      "Warna hijau",
      "Warna merah muda mencolok",
      "Warna ungu tua",
      "Warna hitam pekat khusus logam",
      "🍃",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Mengapa kita perlu merawat tanaman pot di teras rumah?",
      "Membantu menyegarkan udara dan memperindah lingkungan",
      "Membuat halaman menjadi becek dan kotor",
      "Menghalangi cahaya matahari masuk selamanya",
      "Mengundang sampah menumpuk",
      "🪴",
      "HR. Muslim — 'Tidaklah seorang muslim menanam suatu tanaman melainkan apa yang dimakan darinya menjadi sedekah baginya.'"
    ],
    [
      "Apa tindakan tepat jika melihat sampah berserakan di depan rumah?",
      "Memungut dan memasukkannya ke tempat sampah",
      "Melangkahinya dan membiarkannya saja",
      "Menendangnya ke selokan tetangga",
      "Mendorongnya ke tengah jalan raya",
      "🧤",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Mengapa kita tidak boleh membakar sampah sembarangan di dekat rumah?",
      "Asapnya menimbulkan polusi udara dan mengganggu pernapasan",
      "Asapnya menyehatkan paru-paru warga",
      "Menjadikan udara di sekitar menjadi sejuk",
      "Menyuburkan air sumur tetangga",
      "🚭",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa manfaat menyiram tanaman pada pagi atau sore hari?",
      "Mengurangi penguapan air berlebih sehingga air lebih terserap",
      "Membuat daun terbakar sinar matahari",
      "Memboroskan air secara sia-sia",
      "Merusak akar tanaman",
      "🚿",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan.'"
    ],
    [
      "Mengapa kertas bekas yang masih kosong separuhnya sebaiknya dipakai untuk coretan/catatan?",
      "Menghemat penggunaan kertas dan mengurangi penebangan pohon",
      "Menambah jumlah pohon yang ditebang",
      "Membuat buku tulis cepat habis tanpa manfaat",
      "Menambah sampah kertas di kelas",
      "📓",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Bagaimana cara menjaga selokan di depan rumah agar tidak mampet?",
      "Membersihkan lumpur dan sampah secara berkala",
      "Membuang sisa makanan dan plastik ke dalamnya",
      "Menutup seluruh saluran air dengan batu besar",
      "Membiarkannya penuh daun kering bertahun-tahun",
      "🛠️",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Apa dampak positif memelihara burung atau hewan peliharaan dengan baik?",
      "Melatih rasa kasih sayang dan tanggung jawab terhadap makhluk hidup",
      "Membiarkannya kelaparan dan kehausan",
      "Mengurungnya tanpa ruang gerak dan kebersihan",
      "Menyakitinya saat bosan",
      "🐦",
      "HR. Bukhari & Muslim — 'Seorang wanita masuk neraka karena seekor kucing yang ia kurung hingga mati; ia tidak memberinya makan dan minum serta tidak melepaskannya agar bisa memakan serangga bumi.'"
    ],
    [
      "Apa yang sebaiknya dilakukan jika melihat keran air menetes terus-menerus?",
      "Mematikannya dengan rapat atau melapor agar segera diperbaiki",
      "Membiarkannya menetes sepanjang malam",
      "Membuka keran lebih lebar lagi",
      "Mengabaikannya karena hanya setetes",
      "🚰",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Mengapa halaman rumah yang rindang terasa lebih sejuk di siang hari?",
      "Kanopi pepohonan memberi keteduhan dan melepaskan uap air",
      "Pohon menyerap seluruh angin segar",
      "Tanah di bawah pohon menjadi panas membara",
      "Daun memantulkan panas berlebih ke wajah",
      "⛱️",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Contoh sampah anorganik yang dapat didaur ulang adalah...",
      "Botol kaca, kaleng minuman, dan plastik bersih",
      "Sisa nasi basi dan kulit buah",
      "Daun kering dan ranting busuk",
      "Ampas teh dan kulit telur",
      "🥫",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa sikap terbaik saat melihat teman membuang bungkus permen sembarangan?",
      "Mengingatkannya dengan sopan agar membuang ke tempat sampah",
      "Menertawakan dan ikut membuang sampah sembarangan",
      "Memarahinya dengan kasar di depan umum",
      "Berpura-pura tidak melihat sama sekali",
      "💬",
      "QS. Al-Asr: 3 — 'Dan saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.'"
    ],
    [
      "Mengapa kita perlu menjaga kebersihan kamar mandi dan toilet umum?",
      "Mencegah penyebaran kuman dan menjaga kenyamanan bersama",
      "Agar terlihat kotor dan tidak dipakai orang",
      "Untuk menambah bau tidak sedap",
      "Supaya air tergenang di lantai",
      "🧼",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Apa manfaat membuat taman mini di pekarangan sempit?",
      "Menambah area hijau dan memperindah lingkungan rumah",
      "Mempersempit jalan masuk rumah",
      "Menambah sampah dedaunan yang tak terurus",
      "Membuat air hujan tidak mengalir",
      "🌷",
      "HR. Tirmidzi — 'Sesungguhnya Allah itu Maha Indah dan menyukai keindahan.'"
    ],
    [
      "Bagaimana cara mengurangi penggunaan kantong plastik saat jajan?",
      "Membawa wadah atau kantong sendiri dari rumah",
      "Meminta kantong plastik rangkap setiap kali membeli",
      "Membuang plastik ke halaman tetangga",
      "Membeli makanan yang dibungkus plastik berlapis",
      "🥡",
      "QS. Al-A'raf: 31 — 'Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.'"
    ],
    [
      "Apa yang dimaksud menjaga lingkungan sekitar rumah?",
      "Merawat kebersihan, ketertiban, dan kelestarian alam di sekitar kita",
      "Hanya membersihkan kamar sendiri dan mengotori luar rumah",
      "Menebang semua pohon agar halaman gersang",
      "Membuang sampah ke kebun kosong",
      "🏡",
      "QS. Al-Qasas: 77 — 'Dan janganlah kamu berbuat kerusakan di (muka) bumi. Sungguh, Allah tidak menyukai orang-orang yang berbuat kerusakan.'"
    ],
    [
      "Mengapa siswa perlu ikut dalam program sekolah hijau (Adiwiyata/Eco School)?",
      "Membentuk kebiasaan peduli lingkungan sejak dini",
      "Agar tidak perlu belajar di kelas",
      "Untuk menambah tugas tanpa manfaat",
      "Supaya taman sekolah rusak",
      "🎒",
      "HR. Bukhari — 'Setiap kalian adalah pemimpin dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya.'"
    ],
    [
      "Apa yang sebaiknya dilakukan dengan pakaian yang sudah tidak muat namun masih bagus?",
      "Menyumbangkannya kepada yang membutuhkan atau menjadikannya kain lap",
      "Membakarnya di halaman belakang",
      "Membuangnya ke tempat sampah basah",
      "Menumpuknya hingga lapuk dan berjamur",
      "👕",
      "QS. Al-Baqarah: 267 — 'Nafkahkanlah (di jalan Allah) sebagian dari hasil usahamu yang baik-baik.'"
    ],
    [
      "Mengapa air bersih sangat berharga bagi kehidupan?",
      "Dibutuhkan manusia, hewan, dan tumbuhan untuk bertahan hidup",
      "Hanya digunakan untuk mencuci kendaraan",
      "Dapat dibuat tanpa batas oleh manusia",
      "Tidak berpengaruh pada kesehatan",
      "🌊",
      "QS. Al-Anbiya: 30 — 'Dan dari air Kami jadikan segala sesuatu yang hidup.'"
    ],
    [
      "Apa tindakan tepat saat melihat air hujan menggenang di halaman?",
      "Membuat saluran atau lubang resapan agar air cepat meresap",
      "Membiarkannya menjadi sarang nyamuk",
      "Membuang sampah ke dalam genangan",
      "Mengalirkannya ke jalan raya hingga licin",
      "🌧️",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Mengapa kita perlu mematikan TV atau charger saat tidak digunakan?",
      "Menghemat listrik dan mencegah risiko korsleting",
      "Agar perangkat elektronik cepat panas",
      "Supaya tagihan listrik semakin tinggi",
      "Untuk membuang energi secara cuma-cuma",
      "🔌",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Apa dampak baik jika warga saling bekerja sama menjaga lingkungan?",
      "Pekerjaan terasa lebih ringan dan lingkungan lebih asri",
      "Menimbulkan pertengkaran antarwarga",
      "Lingkungan menjadi penuh sampah",
      "Kerja bakti tidak pernah selesai",
      "🤝",
      "QS. Al-Ma'idah: 2 — 'Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa.'"
    ],
    [
      "Manakah kebiasaan yang mendukung udara bersih di sekitar rumah?",
      "Menanam tanaman hijau dan mengurangi pembakaran terbuka",
      "Menghidupkan sepeda motor di dalam ruangan tertutup",
      "Membakar sampah plastik setiap sore",
      "Membiarkan asap kendaraan mengepul tanpa perawatan",
      "🌬️",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa yang harus dilakukan jika melihat keran taman bocor di sekolah?",
      "Melaporkannya kepada guru atau petugas kebersihan sekolah",
      "Membiarkannya air terbuang percuma",
      "Menyumbatnya dengan kertas tisu",
      "Mengajaknya bermain air hingga becek",
      "📢",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Mengapa membuang sampah pada tempatnya disebut perbuatan mulia?",
      "Menjaga kebersihan lingkungan dan menghormati orang lain",
      "Membuat petugas kebersihan tidak bekerja",
      "Menambah bau di sekitar tempat sampah",
      "Merusak keindahan taman",
      "🏅",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Apa manfaat memisahkan sampah kering dan sampah basah di rumah?",
      "Mempermudah proses daur ulang dan pengomposan",
      "Membuat sampah semakin berbau busuk",
      "Menyulitkan pemilahan saat diangkut",
      "Menambah jumlah lalat di dapur",
      "🗂️",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Bagaimana cara merawat buku pelajaran agar awet dan tidak cepat rusak?",
      "Memberi sampul, tidak melipat halaman, dan menyimpannya di tempat kering",
      "Merobek kertasnya untuk pesawat mainan",
      "Meletakkannya di lantai yang basah",
      "Mencoret-coret seluruh halamannya",
      "📚",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Apa sikap peduli lingkungan yang bisa dilakukan anak setiap hari?",
      "Menghemat air, memilah sampah, dan merawat tanaman",
      "Menunggu dewasa baru peduli lingkungan",
      "Membiarkan sampah berserakan di kamar",
      "Memetik bunga taman tanpa izin",
      "🌟",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Mengapa pohon sering disebut sebagai 'paru-paru kota'?",
      "Karena menyerap karbon dioksida dan menghasilkan oksigen",
      "Karena menyerap seluruh air laut",
      "Karena menghasilkan asap kendaraan",
      "Karena menghalangi semua hujan turun",
      "🌲",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Apa akibat jika kita membiarkan selokan penuh sampah saat musim hujan?",
      "Air meluap dan menyebabkan banjir di permukiman",
      "Air menjadi sangat bersih dan jernih",
      "Tanah di sekitar menjadi subur seketika",
      "Tidak ada pengaruh apa pun",
      "🌊",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Mengapa kita perlu bersyukur atas nikmat alam yang bersih dan lestari?",
      "Agar kita terdorong menjaga dan memanfaatkannya dengan bijak",
      "Agar kita bebas merusaknya sekehendak hati",
      "Supaya kita melupakan tanggung jawab",
      "Untuk memboroskan sumber daya alam",
      "🙏",
      "QS. Ibrahim: 7 — 'Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu.'"
    ]
  ],
  "medium": [
    [
      "Mengapa sampah organik sangat cocok diolah menjadi pupuk kompos?",
      "Karena mudah terurai secara alami dan menyuburkan tanah",
      "Karena mengandung logam berat berbahaya",
      "Karena tidak dapat membusuk selamanya",
      "Karena bersifat kedap air seperti plastik",
      "🌱",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Apa keuntungan utama memilah sampah langsung dari sumbernya (rumah/sekolah)?",
      "Mencegah kontaminasi antarjenis sampah dan memudahkan daur ulang",
      "Mencampur semua limbah agar sulit diproses",
      "Mempercepat pembusukan sampah plastik",
      "Menambah biaya pengangkutan tanpa hasil",
      "🧺",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa dampak penggunaan pestisida kimia secara berlebihan di lahan pertanian?",
      "Dapat mencemari tanah, air tanah, dan membunuh serangga bermanfaat",
      "Menghilangkan semua polusi udara di dunia",
      "Menjadikan semua serangga penyerbuk semakin subur",
      "Menambah cadangan air bersih secara instan",
      "🐝",
      "QS. Al-Baqarah: 205 — 'Allah tidak menyukai kebinasaan.'"
    ],
    [
      "Bagaimana hutan yang lebat membantu mencegah terjadinya banjir bandang?",
      "Akar pohon mengikat tanah dan menyerap air hujan ke dalam tanah",
      "Pohon menghentikan awan agar tidak menurunkan hujan",
      "Daun mengubah air hujan menjadi batu kapur",
      "Hutan mempersempit aliran sungai utama",
      "🌲",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa yang dimaksud dengan 'jejak karbon' (carbon footprint)?",
      "Total emisi gas rumah kaca yang dihasilkan dari aktivitas manusia atau produk",
      "Bekas telapak kaki di tanah berlumpur",
      "Luas wilayah hutan lindung suatu negara",
      "Jumlah curah hujan dalam satu tahun",
      "🌍",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Pilihan transportasi mana yang paling membantu mengurangi emisi pada perjalanan dekat?",
      "Berjalan kaki atau bersepeda untuk jarak dekat",
      "Menggunakan kendaraan pribadi sendirian untuk jarak 200 meter",
      "Membiarkan mesin mobil menyala lama saat parkir",
      "Menggunakan kendaraan dengan asap knalpot pekat",
      "🚲",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Apa fungsi utama lubang resapan biopori di halaman rumah?",
      "Meningkatkan daya serap air hujan ke tanah dan mengurangi genangan",
      "Menjadi tempat pembuangan limbah beracun",
      "Mengeringkan akar tanaman di sekitarnya",
      "Menghalangi air hujan masuk ke dalam tanah",
      "🕳️",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Mengapa baterai bekas dan lampu neon perlu dipisahkan dari sampah rumah tangga biasa?",
      "Karena berpotensi mengandung bahan berbahaya dan beracun (B3)",
      "Karena mudah hancur menjadi kompos dalam sehari",
      "Karena aman dimakan hewan ternak",
      "Karena selalu menyuburkan air tanah",
      "🔋",
      "QS. Al-A'raf: 56 — 'Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.'"
    ],
    [
      "Manakah yang termasuk contoh sumber energi terbarukan?",
      "Energi matahari, angin, dan air mengalir",
      "Batu bara, minyak bumi, dan gas alam",
      "Limbah plastik dan minyak solar",
      "Gas buang pembangkit fosil",
      "☀️",
      "QS. Yasin: 80 — 'Yaitu (Allah) yang menjadikan api untukmu dari kayu yang hijau, maka seketika itu kamu nyalakan (api) dari kayu itu.'"
    ],
    [
      "Apa dampak ekologis dari penebangan hutan liar (penggundulan hutan)?",
      "Hilangnya habitat satwa, erosi tanah, dan meningkatnya risiko longsor serta banjir",
      "Bertambahnya keanekaragaman satwa liar",
      "Tanah menjadi semakin kokoh tanpa akar",
      "Banjir pasti hilang selamanya",
      "🪵",
      "QS. Al-Baqarah: 205 — 'Merusak tanam-tanaman dan binatang ternak.'"
    ],
    [
      "Mengapa minyak jelantah tidak boleh dibuang langsung ke saluran air atau wastafel?",
      "Dapat menyumbat saluran air dan mencemari perairan",
      "Menambah kadar oksigen terlarut di sungai",
      "Menjernihkan air limbah domestik",
      "Menyuburkan ekosistem sungai secara alami",
      "🫗",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa tujuan utama konservasi keanekaragaman hayati?",
      "Melindungi berbagai jenis makhluk hidup beserta ekosistem dan habitatnya",
      "Menghilangkan spesies tumbuhan lokal",
      "Mengubah kawasan hutan menjadi tempat sampah",
      "Mempersempit habitat satwa endemik",
      "🦋",
      "QS. Al-An'am: 38 — 'Dan tiadalah binatang-binatang yang ada di bumi dan burung-burung yang terbang dengan kedua sayapnya, melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Apa langkah paling tepat saat melihat pipa atau keran air bocor di fasilitas umum?",
      "Melaporkan agar segera diperbaiki sehingga air tidak terus terbuang",
      "Membiarkan air mengalir sepanjang hari",
      "Membuka keran lain agar seimbang",
      "Membuang air bersih ke selokan",
      "🚰",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Mengapa ruang terbuka hijau (RTH) sangat penting bagi wilayah perkotaan?",
      "Membantu menyaring polusi udara, menyerap air hujan, dan menurunkan suhu panas",
      "Menambah efek panas perkotaan",
      "Menghilangkan daerah resapan air",
      "Menambah sumber polusi asap",
      "🌳",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Apa inti dari konsep 'ekonomi sirkular' dalam pengelolaan barang?",
      "Merancang produk dan alur pakai agar material tetap bernilai dan digunakan selama mungkin",
      "Langsung membuang barang setelah sekali pakai",
      "Memperbanyak sampah sekali pakai",
      "Mencampur semua jenis limbah tanpa pengolahan",
      "🔄",
      "QS. Al-A'raf: 31 — 'Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.'"
    ],
    [
      "Bagaimana cara mengurangi sampah makanan (food waste) di rumah tangga?",
      "Mengambil makanan secukupnya dan menyimpan sisa makanan dengan baik",
      "Memasak makanan jauh melebihi kebutuhan lalu membuangnya",
      "Membiarkan bahan makanan membusuk di kulkas",
      "Membuang sisa makanan ke saluran pembuangan",
      "🍚",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan.'"
    ],
    [
      "Apa manfaat menanam tanaman penutup tanah (cover crop) pada lahan miring?",
      "Menahan laju erosi tanah saat hujan deras",
      "Membuat tanah mudah longsor",
      "Menghalangi penyerapan air tanah",
      "Mempercepat pengikisan lereng",
      "🌿",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa penggunaan deterjen ramah lingkungan lebih baik bagi perairan?",
      "Lebih mudah terurai dan mengurangi risiko busa berlebih yang mengganggu biota air",
      "Membuat sungai penuh busa beracun",
      "Membunuh seluruh ikan di kolam",
      "Menghambat cahaya matahari ke dasar air",
      "🫧",
      "QS. Al-Baqarah: 205 — 'Dan Allah tidak menyukai kebinasaan.'"
    ],
    [
      "Apa peran penting cacing tanah dalam proses pembuatan kompos?",
      "Menguraikan bahan organik dan memperbaiki aerasi serta struktur tanah",
      "Merusak seluruh akar tanaman hidup",
      "Menghasilkan sampah plastik baru",
      "Mengeringkan kelembapan kompos secara ekstrem",
      "🪱",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Mengapa kita perlu mengurangi penggunaan kemasan berlapis (multilayer sachet)?",
      "Sulit didaur ulang secara ekonomi dan mudah mencemari lingkungan jika tercecer",
      "Sangat mudah terurai dalam hitungan hari",
      "Selalu bernilai jual tinggi untuk didaur ulang",
      "Menyehatkan tanah jika tertimbun",
      "📦",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa manfaat penampungan air hujan (rainwater harvesting) di rumah?",
      "Menyediakan cadangan air untuk menyiram tanaman atau keperluan non-minum",
      "Menambah genangan banjir di halaman",
      "Membuat air hujan tercemar sampah",
      "Memboroskan air sumur dalam",
      "☔",
      "QS. Al-Mu'minun: 18 — 'Dan Kami turunkan air dari langit menurut suatu ukuran, lalu Kami jadikan air itu menetap di bumi.'"
    ],
    [
      "Mengapa pencahayaan alami di siang hari sebaiknya dimanfaatkan?",
      "Mengurangi konsumsi listrik lampu pada siang hari",
      "Menambah beban tagihan listrik",
      "Membuat ruangan semakin gelap",
      "Memboroskan energi penerangan",
      "☀️", 
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Apa dampak pencemaran sampah plastik di laut bagi penyu dan ikan?",
      "Dapat termakan karena dikira makanan atau menjerat tubuh hewan laut",
      "Menjadi sumber nutrisi alami penyu",
      "Membersihkan air laut dari kotoran",
      "Menambah jumlah terumbu karang",
      "🐢",
      "QS. Al-An'am: 38 — 'Dan tiadalah binatang-binatang yang ada di bumi dan burung-burung yang terbang dengan kedua sayapnya, melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Apa langkah bijak saat mengadakan kegiatan/acara di sekolah agar minim sampah?",
      "Menyediakan tempat sampah terpilah dan menghindari gelas/piring plastik sekali pakai",
      "Membagikan air minum kemasan botol kecil secara berlebihan",
      "Membiarkan sisa makanan berserakan",
      "Tidak menyediakan tempat sampah sama sekali",
      "🎪",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Mengapa daerah aliran sungai (DAS) perlu dijaga kelestariannya?",
      "Menjaga tata air, kualitas air, dan mencegah banjir serta kekeringan ekstrem",
      "Agar sungai sering meluap ke permukiman",
      "Supaya air sungai tercemar limbah",
      "Untuk mengurangi cadangan air bersih",
      "🏞️",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa manfaat bank sampah di lingkungan sekolah atau RT/RW?",
      "Mengedukasi warga memilah sampah sekaligus memberi nilai ekonomi dari sampah terpilah",
      "Menumpuk sampah tanpa pengelolaan",
      "Mencemari lingkungan sekitar balai warga",
      "Menghilangkan kebiasaan daur ulang",
      "🏦",
      "QS. Al-Baqarah: 261 — 'Perumpamaan (nafkah yang dikeluarkan oleh) orang-orang yang menafkahkan hartanya di jalan Allah adalah serupa dengan sebutir benih yang menumbuhkan tujuh bulir.'"
    ],
    [
      "Mengapa perbaikan barang rusak (repair) dianjurkan sebelum membeli baru?",
      "Menghemat sumber daya alam dan menekan timbulan limbah elektronik atau barang bekas",
      "Memperbanyak limbah barang rusak",
      "Memboroskan bahan baku bumi",
      "Menambah polusi pabrik",
      "🔧",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Bagaimana peran tumbuhan hijau dalam siklus karbon di alam?",
      "Menyerap karbon dioksida saat fotosintesis dan melepaskan oksigen",
      "Melepaskan gas beracun saat siang hari",
      "Menghilangkan seluruh uap air di udara",
      "Menambah polusi asap hitam",
      "🍃",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Mengapa pembuangan limbah cair domestik ke badan air tanpa pengolahan berbahaya?",
      "Dapat menurunkan kualitas air, menimbulkan bau, dan merusak kehidupan akuatik",
      "Menjadikan air sungai layak minum langsung",
      "Menyuburkan seluruh ikan tanpa batas",
      "Menghilangkan mikroorganisme berbahaya",
      "💧",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa sikap yang mencerminkan kepedulian terhadap satwa liar di sekitar kita?",
      "Tidak berburu liar, tidak merusak habitatnya, dan menjaga keseimbangan alam",
      "Menangkap satwa liar untuk dijual secara ilegal",
      "Merusak sarang burung di pepohonan",
      "Memberi makanan berbahaya bagi satwa",
      "🦉",
      "QS. Al-An'am: 38 — 'Melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Apa tujuan utama penanaman kembali hutan yang gundul (reboisasi)?",
      "Memulihkan fungsi ekologis hutan, resapan air, dan habitat satwa",
      "Mengubah hutan menjadi lahan tandus",
      "Mengurangi pasokan oksigen kawasan",
      "Mempercepat erosi tanah",
      "🌱",
      "HR. Muslim — 'Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.'"
    ],
    [
      "Mengapa kita perlu menghindari penggunaan sedotan plastik sekali pakai?",
      "Sering berakhir sebagai sampah mencemari lingkungan dan sulit terurai alami",
      "Selalu larut dalam air dalam satu jam",
      "Menyehatkan ekosistem laut",
      "Merupakan pupuk alami terbaik",
      "🥤",
      "QS. Al-A'raf: 31 — 'Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.'"
    ],
    [
      "Bagaimana cara menjaga kebersihan udara di sekitar jalan raya?",
      "Merawat kendaraan bermotor, menanam pohon peneduh, dan tidak membakar sampah",
      "Membakar sampah di pinggir jalan",
      "Membiarkan mesin kendaraan menyala tanpa perlu",
      "Menebang pohon di sepanjang jalan",
      "🛣️",
      "HR. Muslim — 'Menyingkirkan gangguan dari jalan adalah sedekah.'"
    ],
    [
      "Apa manfaat menggunakan produk lokal yang berkelanjutan?",
      "Mengurangi jarak distribusi transportasi dan mendukung ekonomi ramah lingkungan",
      "Menambah emisi transportasi jarak jauh",
      "Meningkatkan sampah kemasan impor",
      "Merusak usaha lokal",
      "🛒",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan.'"
    ],
    [
      "Mengapa air tanah bisa mengalami penurunan permukaan di daerah padat penduduk?",
      "Pengambilan air tanah berlebihan dan berkurangnya daerah resapan air",
      "Terlalu banyak hujan turun sepanjang tahun",
      "Terlalu banyak lubang biopori",
      "Adanya hutan kota yang rimbun",
      "📉",
      "QS. Al-Mu'minun: 18 — 'Dan Kami turunkan air dari langit menurut suatu ukuran.'"
    ],
    [
      "Apa tindakan tepat saat melihat sisa cat atau tiner rumah tangga?",
      "Menyimpan atau menyerahkannya ke fasilitas pengelolaan limbah B3/khusus, bukan ke selokan",
      "Menuangkannya ke selokan depan rumah",
      "Membuangnya ke pot tanaman",
      "Menyiramkannya ke sumur resapan",
      "🖌️",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa menjaga kebersihan pantai sangat penting bagi kehidupan laut?",
      "Mencegah sampah plastik merusak terumbu karang dan ekosistem pesisir",
      "Agar sampah pantai terbawa ke tengah laut",
      "Membuat air laut menjadi keruh",
      "Mengurangi populasi ikan pesisir",
      "🏖️",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa yang dimaksud dengan 'hemat energi' di rumah?",
      "Menggunakan energi listrik dan bahan bakar seperlunya secara efisien",
      "Menyalakan semua peralatan elektronik sepanjang hari",
      "Membiarkan AC menyala saat pintu terbuka",
      "Menggunakan lampu berdaya besar tanpa perlu",
      "⚡",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Mengapa gotong royong membersihkan lingkungan berdampak jangka panjang?",
      "Menumbuhkan rasa memiliki bersama dan menjaga keberlanjutan kebersihan wilayah",
      "Hanya dilakukan sekali lalu dilupakan",
      "Menambah perselisihan warga",
      "Membuat lingkungan cepat kotor kembali",
      "🏘️",
      "QS. Al-Ma'idah: 2 — 'Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa.'"
    ],
    [
      "Apa dampak positif penggunaan lampu LED dibanding lampu pijar lama?",
      "Lebih hemat energi listrik dan memiliki umur pakai lebih panjang",
      "Lebih boros energi dan cepat panas",
      "Menghasilkan lebih banyak limbah panas",
      "Tidak dapat menghemat daya",
      "💡",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Mengapa kita perlu menjaga kebersihan mata air dan sumber air pegunungan?",
      "Menjadi hulu kehidupan dan sumber air bersih bagi masyarakat luas",
      "Agar mata air mengering pada musim kemarau",
      "Supaya air tercemar kotoran",
      "Untuk merusak habitat sekitar mata air",
      "⛰️",
      "QS. Al-A'raf: 56 — 'Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.'"
    ],
    [
      "Bagaimana sikap bijak saat mendapati teman menyia-nyiakan makanan di kantin?",
      "Mengingatkan dengan baik agar mengambil makanan secukupnya dan menghabiskannya",
      "Ikut membuang makanan yang masih layak",
      "Mencela dengan kata-kata kasar",
      "Membiarkannya menjadi kebiasaan buruk",
      "🍽️",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan.'"
    ],
    [
      "Apa hubungan antara menjaga kebersihan lingkungan dan kesehatan masyarakat?",
      "Lingkungan bersih menekan risiko penyakit menular dan meningkatkan kualitas hidup",
      "Lingkungan kotor menyehatkan tubuh",
      "Kebersihan tidak berpengaruh pada kesehatan",
      "Kuman berkembang baik di tempat bersih",
      "🩺",
      "HR. Muslim — 'Kebersihan itu adalah sebagian dari iman.'"
    ],
    [
      "Mengapa pendidikan lingkungan hidup penting bagi generasi muda?",
      "Membekali pengetahuan dan sikap tanggung jawab melestarikan bumi masa depan",
      "Agar generasi muda mengabaikan alam",
      "Untuk menambah beban hafalan tanpa aksi",
      "Agar sumber daya cepat habis",
      "🎓",
      "HR. Bukhari — 'Setiap kalian adalah pemimpin dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya.'"
    ],
    [
      "Apa wujud nyata kepedulian lingkungan di tingkat keluarga?",
      "Memilah sampah, menghemat air dan listrik, serta merawat tanaman bersama",
      "Membebankan kebersihan hanya pada satu orang",
      "Membuang sampah di luar pagar",
      "Menggunakan air secara berlebihan",
      "👨‍👩‍👧‍👦",
      "QS. At-Tahrim: 6 — 'Peliharalah dirimu dan keluargamu dari api neraka.'"
    ]
  ],
  "hard": [
    [
      "Gas rumah kaca utama yang meningkat akibat pembakaran bahan bakar fosil dan deforestasi adalah...",
      "Karbon dioksida (CO2)",
      "Gas mulia helium (He)",
      "Gas neon (Ne)",
      "Oksigen murni (O2) berlebih",
      "🌡️",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa yang dimaksud dengan 'eutrofikasi' pada perairan danau atau waduk?",
      "Pengayaan nutrien berlebih yang memicu ledakan populasi alga (algal bloom) dan menurunkan oksigen terlarut",
      "Proses penguapan air laut menjadi awan",
      "Pembentukan lapisan batuan sedimen dasar",
      "Penyaringan air secara alami oleh kerikil",
      "🌊",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa ekosistem lahan gambut tropis harus dijaga agar tetap basah (rewetting)?",
      "Mencegah kebakaran lahan gambut dan pelepasan simpanan karbon dalam jumlah besar ke atmosfer",
      "Agar lahan gambut mudah terbakar saat kemarau",
      "Agar gambut kehilangan kemampuan menyimpan air",
      "Untuk mempercepat pengeringan tanah gambut",
      "🔥",
      "QS. Al-Baqarah: 205 — 'Dan Allah tidak menyukai kebinasaan.'"
    ],
    [
      "Apa risiko ekologis utama dari fragmentasi dan pencemaran mikroplastik di perairan?",
      "Dapat tertelan organisme akuatik, terakumulasi dalam jaringan, dan masuk ke rantai makanan",
      "Selalu berubah menjadi oksigen bebas",
      "Menjadi pakan utama yang menyehatkan ikan",
      "Menghilangkan seluruh zat pencemar di laut",
      "🐟",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa tujuan utama penyusunan Analisis Mengenai Dampak Lingkungan (AMDAL)?",
      "Mengidentifikasi, memprakirakan, dan mengelola dampak penting suatu rencana usaha/kegiatan terhadap lingkungan",
      "Menghitung jumlah gaji seluruh karyawan",
      "Menentukan harga jual produk di pasaran",
      "Mengatur jadwal libur tahunan pegawai",
      "📋",
      "QS. Al-Qasas: 77 — 'Dan janganlah kamu berbuat kerusakan di (muka) bumi.'"
    ],
    [
      "Apa yang dimaksud dengan 'daya dukung lingkungan' (carrying capacity)?",
      "Kemampuan lingkungan hidup mendukung perikehidupan manusia, makhluk hidup lain, dan keseimbangannya",
      "Kapasitas maksimum gedung bertingkat di kota",
      "Kecepatan rata-rata angin muson",
      "Jumlah total kendaraan bermotor di jalan",
      "🏞️",
      "QS. Al-Hijr: 19 — 'Dan Kami telah menghamparkan bumi dan menjadikan padanya gunung-gunung dan Kami tumbuhkan padanya segala sesuatu menurut ukuran.'"
    ],
    [
      "Mengapa koridor satwa liar (wildlife corridor) sangat diperlukan di lanskap terfragmentasi?",
      "Menghubungkan kantong-kantong habitat yang terpisah agar satwa dapat bermigrasi dan menjaga aliran gen",
      "Membatasi pergerakan seluruh satwa liar",
      "Menggantikan seluruh hutan dengan jalan tol",
      "Memperluas area tambang terbuka",
      "🐘",
      "QS. Al-An'am: 38 — 'Melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Apa perbedaan mendasar antara 'mitigasi' dan 'adaptasi' perubahan iklim?",
      "Mitigasi menekan emisi/meningkatkan serapan karbon; adaptasi menyesuaikan sistem agar tahan terhadap dampaknya",
      "Mitigasi berarti mengabaikan perubahan iklim",
      "Adaptasi berarti menambah emisi gas rumah kaca",
      "Keduanya berarti menghentikan rotasi bumi",
      "🌏",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Mengapa pembakaran sampah terbuka (open burning) berbahaya bagi kesehatan dan iklim?",
      "Melepaskan partikulat halus (PM2.5), dioksin, furan, dan karbon hitam yang merusak paru serta iklim",
      "Menghilangkan seluruh senyawa beracun di udara",
      "Menjadikan udara di sekitar steril dari kuman",
      "Menambah kesuburan air sungai di dekatnya",
      "🚫",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa fungsi ekologis penting ekosistem hutan mangrove di wilayah pesisir?",
      "Meredam energi gelombang, menahan abrasi, menyimpan karbon biru, dan menjadi habitat asuhan biota laut",
      "Mempercepat pengikisan garis pantai",
      "Menghilangkan seluruh endapan lumpur pesisir",
      "Mengurangi tempat berlindung ikan dan udang",
      "🌿",
      "QS. Ar-Rahman: 7 — 'Dan Allah telah meninggikan langit dan Dia meletakkan neraca (keadilan).'"
    ],
    [
      "Mengapa kegiatan restorasi ekosistem sebaiknya mengutamakan spesies asli/lokal (native species)?",
      "Lebih beradaptasi dengan iklim dan tanah setempat serta mendukung jaring makanan lokal tanpa menjadi invasif",
      "Agar seluruh ekosistem seragam tanpa variasi",
      "Supaya spesies asing mendominasi dan menyingkirkan spesies lokal",
      "Untuk menurunkan keanekaragaman hayati",
      "🌱",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Apa yang dimaksud dengan 'polutan udara sekunder'?",
      "Polutan yang terbentuk di atmosfer melalui reaksi kimia antarpolutan primer atau cahaya matahari",
      "Polutan yang keluar langsung dari satu cerobong asap",
      "Butiran pasir kasar di tepi pantai",
      "Uap air murni tanpa zat campuran",
      "☁️",
      "QS. Ar-Rum: 41 — 'Disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Bagaimana meningkatnya permukaan kedap air (aspal/beton) memengaruhi hidrologi perkotaan?",
      "Menurunkan infiltrasi air ke tanah dan meningkatkan limpasan permukaan (surface runoff) serta risiko banjir",
      "Meningkatkan penyerapan air tanah secara drastis",
      "Menghilangkan seluruh limpasan air hujan",
      "Menghentikan terjadinya hujan di kota",
      "🏙️",
      "QS. Al-Mu'minun: 18 — 'Dan Kami turunkan air dari langit menurut suatu ukuran, lalu Kami jadikan air itu menetap di bumi.'"
    ],
    [
      "Apa makna prinsip 'polluter pays' (pencemar membayar) dalam kebijakan lingkungan?",
      "Pihak yang menyebabkan pencemaran bertanggung jawab menanggung biaya pencegahan, penanggulangan, dan pemulihan",
      "Biaya pemulihan dibebankan sepenuhnya kepada alam",
      "Pencemaran tidak perlu ditangani siapa pun",
      "Seluruh kerugian ditanggung sendiri oleh korban",
      "⚖️",
      "QS. Al-Mulk: 15 — 'Dialah yang menjadikan bumi itu mudah bagi kamu, maka berjalanlah di segala penjurunya dan makanlah sebagian dari rezeki-Nya.'"
    ],
    [
      "Mengapa keanekaragaman genetik dalam suatu populasi spesies sangat penting?",
      "Meningkatkan peluang populasi beradaptasi menghadapi perubahan lingkungan dan penyakit",
      "Membuat seluruh individu memiliki gen identik",
      "Menghilangkan kemampuan bereproduksi",
      "Selalu menyebabkan kepunahan seketika",
      "🧬",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Apa yang dimaksud dengan 'hipoksia' atau 'zona mati' (dead zone) di perairan?",
      "Kondisi kadar oksigen terlarut sangat rendah sehingga organisme akuatik sulit bertahan hidup",
      "Kondisi air yang kelebihan oksigen murni",
      "Wilayah laut yang sangat dangkal dan jernih",
      "Sungai yang mengalir sangat deras tanpa endapan",
      "🫧",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa penangkapan ikan dengan bom, racun, atau pukat harimau merusak keberlanjutan laut?",
      "Mematikan biota non-target, merusak terumbu karang, dan memutus siklus regenerasi stok ikan",
      "Menambah populasi terumbu karang dengan cepat",
      "Membersihkan dasar laut dari lumpur berlebih",
      "Menjaga keseimbangan rantai makanan laut",
      "🎣",
      "QS. Al-Baqarah: 205 — 'Dan Allah tidak menyukai kebinasaan.'"
    ],
    [
      "Apa peran 'karbon biru' (blue carbon) pada ekosistem pesisir seperti mangrove, lamun, dan rawa asin?",
      "Menyerap dan menyimpan karbon dalam sedimen dan biomassa dengan laju tinggi per satuan luas",
      "Melepaskan gas beracun setiap jam",
      "Meningkatkan suhu permukaan laut secara langsung",
      "Menghilangkan habitat biota pesisir",
      "🌊",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa yang dimaksud dengan 'efek pulau panas perkotaan' (urban heat island)?",
      "Kondisi suhu kawasan perkotaan lebih tinggi dibanding wilayah pedesaan di sekitarnya akibat tutupan bangunan dan minim vegetasi",
      "Pulau kecil yang berada di tengah kawah gunung api",
      "Penurunan suhu ekstrem di daerah tropis",
      "Fenomena turunnya salju di kawasan pesisir",
      "🏙️",
      "QS. Al-A'raf: 56 — 'Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.'"
    ],
    [
      "Mengapa 'bioakumulasi' dan 'biomagnifikasi' zat beracun berbahaya bagi predator puncak?",
      "Konsentrasi zat beracun meningkat semakin tinggi pada tingkat trofik yang lebih atas dalam rantai makanan",
      "Zat beracun menghilang otomatis di tubuh predator",
      "Predator puncak kebal terhadap segala racun",
      "Rantai makanan menjadi lebih stabil dan sehat",
      "🦅",
      "QS. Al-An'am: 38 — 'Dan tiadalah binatang-binatang yang ada di bumi... melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Apa tujuan utama 'daur ulang tertutup' (closed-loop recycling)?",
      "Mengolah limbah suatu material menjadi produk baru dengan kualitas serupa tanpa menurunkan mutu material secara drastis",
      "Membakar sampah menjadi abu tanpa sisa",
      "Menimbun sampah di lahan terbuka",
      "Mencampur limbah B3 dengan sampah organik",
      "♻️",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Mengapa alih fungsi lahan pertanian produktif menjadi kawasan terbangun secara tidak terkendali berisiko?",
      "Mengancam ketahanan pangan lokal dan mengurangi daerah resapan air serta ruang terbuka",
      "Menambah luas panen padi secara otomatis",
      "Menyuburkan tanah pertanian di sekitarnya",
      "Menurunkan kebutuhan pangan penduduk",
      "🌾",
      "QS. Al-Baqarah: 205 — 'Merusak tanam-tanaman dan binatang ternak.'"
    ],
    [
      "Apa manfaat penerapan 'pertanian berkelanjutan' (sustainable agriculture)?",
      "Memenuhi kebutuhan pangan saat ini dengan menjaga kesuburan tanah, keanekaragaman hayati, dan air untuk masa depan",
      "Menguras unsur hara tanah hingga tandus",
      "Menggunakan bahan kimia sebanyak mungkin tanpa batas",
      "Menghilangkan seluruh organisme tanah",
      "🚜",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Apa dampak ekologis dari pencemaran logam berat seperti merkuri (Hg) atau timbal (Pb)?",
      "Bersifat persisten, toksik bagi sistem saraf dan organ tubuh, serta sulit terurai secara biologis",
      "Mudah menguap menjadi nutrisi tanaman",
      "Menyehatkan jaringan saraf makhluk hidup",
      "Menjernihkan air minum secara alami",
      "🧪",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa 'pengomposan aerobik' perlu disertai pembalikan atau aerasi yang cukup?",
      "Menyediakan oksigen bagi mikroba pengurai aerob sehingga proses berjalan cepat dan minim bau busuk akibat pembusukan anaerob",
      "Agar kompos berubah menjadi plastik",
      "Untuk menghentikan aktivitas mikroorganisme",
      "Supaya air lindi tidak terbentuk sama sekali",
      "🍃",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Apa yang dimaksud dengan 'ekosistem riparia' (riparian zone)?",
      "Zona peralihan di sepanjang tepi sungai atau badan air yang berfungsi menyaring polutan dan menstabilkan tebing",
      "Gurun pasir yang kering kerontang",
      "Pusat perbelanjaan di tengah kota",
      "Lapisan es di puncak pegunungan",
      "🏞️",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa 'analisis siklus hidup' (life cycle assessment / LCA) penting dalam menilai produk ramah lingkungan?",
      "Menilai dampak lingkungan suatu produk sejak pengambilan bahan baku, produksi, distribusi, penggunaan, hingga akhir pakainya",
      "Hanya menilai warna kemasan produk",
      "Menghitung keuntungan penjualan satu hari",
      "Mengabaikan tahap pembuangan akhir produk",
      "🔍",
      "QS. Al-Qasas: 77 — 'Dan janganlah kamu berbuat kerusakan di (muka) bumi.'"
    ],
    [
      "Apa dampak kerusakan terumbu karang terhadap ekosistem laut dan pesisir?",
      "Hilangnya habitat ribuan spesies laut serta berkurangnya perlindungan pantai dari gelombang dan abrasi",
      "Bertambahnya populasi ikan karang secara pesat",
      "Gelombang laut menjadi semakin tenang",
      "Meningkatnya keanekaragaman hayati terumbu",
      "🪸",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Mengapa pengelolaan sampah berbasis 'tanggung jawab produsen yang diperluas' (Extended Producer Responsibility / EPR) penting?",
      "Mendorong produsen merancang kemasan yang mudah didaur ulang dan ikut bertanggung jawab atas pascakonsumsinya",
      "Membebaskan produsen dari tanggung jawab limbah kemasan",
      "Menambah timbunan sampah di TPA",
      "Melarang kegiatan daur ulang di masyarakat",
      "🏭",
      "QS. Al-Mulk: 15 — 'Maka berjalanlah di segala penjurunya dan makanlah sebagian dari rezeki-Nya.'"
    ],
    [
      "Apa makna 'keseimbangan ekologi' (ecological balance) dalam pandangan kelestarian lingkungan?",
      "Interaksi harmonis antara komponen biotik dan abiotik yang menjaga keberlangsungan kehidupan di bumi",
      "Dominasi satu spesies dengan memusnahkan yang lain",
      "Eksploitasi sumber daya tanpa batas",
      "Penghentian siklus air dan udara",
      "⚖️",
      "QS. Ar-Rahman: 7 — 'Dan Allah telah meninggikan langit dan Dia meletakkan neraca (keadilan).'"
    ],
    [
      "Bagaimana pencemaran cahaya (light pollution) buatan di malam hari dapat memengaruhi satwa?",
      "Mengganggu navigasi migrasi burung, ritme sirkadian, serta pola makan dan reproduksi satwa malam",
      "Membantu burung bermigrasi lebih akurat",
      "Menyehatkan tidur seluruh satwa nokturnal",
      "Tidak memengaruhi perilaku hewan apa pun",
      "🌃",
      "QS. Al-An'am: 38 — 'Dan tiadalah binatang-binatang yang ada di bumi... melainkan umat (juga) seperti kamu.'"
    ],
    [
      "Mengapa konservasi daerah tangkapan air (catchment area) di hulu sangat menentukan ketersediaan air di hilir?",
      "Hulu yang terjaga menyimpan dan mengatur aliran air secara berkelanjutan untuk kebutuhan wilayah di hilir",
      "Hulu tidak berhubungan dengan ketersediaan air di hilir",
      "Hulu selalu mengeringkan wilayah hilir",
      "Air di hilir muncul tanpa proses hidrologi",
      "🏔️",
      "QS. Al-Mu'minun: 18 — 'Dan Kami turunkan air dari langit menurut suatu ukuran.'"
    ],
    [
      "Apa peran tanah sehat yang kaya bahan organik dalam menghadapi perubahan iklim?",
      "Menyimpan karbon organik tanah, meningkatkan retensi air, dan menjaga produktivitas tanaman",
      "Melepaskan seluruh karbon ke udara",
      "Membuat tanah keras dan kedap air",
      "Menurunkan kesuburan lahan secara permanen",
      "🌍",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Mengapa pembuangan limbah elektronik (e-waste) secara sembarangan sangat berisiko?",
      "Mengandung logam berat dan zat berbahaya seperti timbal, kadmium, serta merkuri yang mencemari tanah dan air",
      "Dapat langsung dimakan hewan ternak",
      "Menjadi pupuk kompos terbaik dalam sepekan",
      "Tidak mengandung bahan kimia apa pun",
      "💻",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa tujuan penetapan kawasan konservasi atau hutan lindung?",
      "Melindungi sistem penyangga kehidupan, pengatur tata air, pencegahan banjir/erosi, dan plasma nutfah",
      "Membuka akses penebangan kayu komersial secara bebas",
      "Menjadikannya lokasi pembuangan limbah industri",
      "Menghapus habitat satwa endemik",
      "🛡️",
      "QS. Al-Baqarah: 205 — 'Dan Allah tidak menyukai kebinasaan.'"
    ],
    [
      "Bagaimana 'zero waste' (minim sampah / nol limbah) dipahami secara realistis dalam praktik sehari-hari?",
      "Meminimalkan timbulan sampah sejak hulu, memilah, menggunakan kembali, dan mendaur ulang agar seminimal mungkin berakhir di TPA",
      "Menghasilkan sampah sebanyak mungkin lalu membakarnya",
      "Mengabaikan pemilahan sampah di rumah",
      "Menganggap sampah tidak perlu dikurangi",
      "♻️",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Apa dampak penurunan muka air tanah (land subsidence) di kawasan pesisir dan perkotaan?",
      "Penurunan permukaan tanah yang memperparah rob/banjir pesisir dan merusak struktur bangunan",
      "Naiknya permukaan tanah secara merata",
      "Hilangnya banjir rob di wilayah pesisir",
      "Menguatnya fondasi bangunan secara otomatis",
      "📉",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Mengapa spesies invasif asing (invasive alien species) dapat mengancam keanekaragaman hayati lokal?",
      "Dapat berkompetisi secara agresif, memangsa, atau membawa penyakit yang menekan spesies asli setempat",
      "Selalu bekerja sama tanpa merugikan spesies lokal",
      "Menambah jumlah spesies asli di habitat tersebut",
      "Menyembuhkan semua penyakit tumbuhan lokal",
      "🌿",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Apa manfaat penerapan 'green building' (bangunan hijau) bagi lingkungan?",
      "Mengurangi konsumsi energi, penggunaan air bersih, dan limbah konstruksi serta meningkatkan kualitas udara dalam ruang",
      "Meningkatkan pemborosan listrik dan air",
      "Memperbanyak limbah bangunan yang beracun",
      "Menghilangkan ventilasi dan pencahayaan alami",
      "🏢",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Mengapa pemantauan kualitas air sungai perlu memperhatikan parameter seperti BOD, COD, pH, dan oksigen terlarut (DO)?",
      "Untuk mengetahui tingkat pencemaran bahan organik dan kemampuan perairan menopang kehidupan organisme akuatik",
      "Untuk mengukur kedalaman laut terdalam",
      "Untuk menentukan warna cat jembatan sungai",
      "Untuk menghitung jumlah perahu yang lewat",
      "🔬",
      "QS. Al-Anbiya: 30 — 'Dan dari air Kami jadikan segala sesuatu yang hidup.'"
    ],
    [
      "Apa yang dimaksud dengan 'jasa ekosistem' (ecosystem services)?",
      "Manfaat langsung maupun tidak langsung yang diperoleh manusia dari ekosistem, seperti penyediaan air bersih, pangan, penyerbukan, dan pengaturan iklim",
      "Biaya pajak kendaraan bermotor",
      "Kerugian akibat membuang sampah sembarangan",
      "Penurunan jumlah pohon di hutan",
      "🌳",
      "QS. Al-Hijr: 19 — 'Dan Kami tumbuhkan padanya segala sesuatu menurut ukuran.'"
    ],
    [
      "Mengapa penggunaan pupuk kimia sintetis berlebihan dalam jangka panjang dapat merugikan lahan?",
      "Dapat menurunkan bahan organik tanah, mengasamkan tanah, dan memicu pencemaran nitrat pada perairan",
      "Menjadikan tanah semakin kaya mikroba alami secara abadi",
      "Menghilangkan seluruh pencemaran air tanah",
      "Membuat tanaman tidak pernah terserang hama",
      "🧪",
      "QS. Al-Baqarah: 205 — 'Merusak tanam-tanaman dan binatang ternak.'"
    ],
    [
      "Bagaimana cara mengurangi 'jejak air' (water footprint) tidak langsung dalam kehidupan sehari-hari?",
      "Mengurangi pemborosan pangan dan produk berintensitas air tinggi serta menggunakan air secara efisien",
      "Membiarkan keran terbuka saat mencuci tangan",
      "Membuang makanan layak makan secara rutin",
      "Mengabaikan kebocoran pipa air",
      "💧",
      "QS. Al-A'raf: 31 — 'Makan dan minumlah, tetapi jangan berlebihan.'"
    ],
    [
      "Apa peran penting penyerbuk (polinator) seperti lebah, kupu-kupu, dan kelelawar bagi ekosistem?",
      "Membantu penyerbukan tanaman berbunga dan tanaman pangan sehingga menjaga produksi buah, biji, dan keanekaragaman hayati",
      "Merusak seluruh bunga di taman",
      "Menyebarkan limbah plastik ke hutan",
      "Menghambat pertumbuhan buah dan biji",
      "🐝",
      "QS. An-Nahl: 68-69 — 'Dan Tuhanmu mewahyukan kepada lebah: Buatlah sarang-sarang di bukit-bukit, di pohon-tanaman kayu, dan di tempat-tempat yang dibikin manusia. Kemudian makanlah dari tiap-tiap (macam) buah-buahan...'"
    ],
    [
      "Mengapa pengelolaan sampah di Tempat Pemrosesan Akhir (TPA) sebaiknya beralih dari open dumping ke sanitary/controlled landfill dan pemilahan?",
      "Mengurangi pencemaran air lindi (leachate), bau, emisi gas metana (CH4), dan risiko longsor sampah",
      "Agar sampah menumpuk tanpa kendali",
      "Untuk meningkatkan emisi gas rumah kaca",
      "Supaya lalat dan hama berkembang pesat",
      "♻️",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Apa yang dimaksud dengan 'pembangunan berkelanjutan' (sustainable development)?",
      "Pembangunan yang memenuhi kebutuhan generasi sekarang tanpa mengurangi kemampuan generasi mendatang memenuhi kebutuhannya",
      "Pembangunan yang menghabiskan seluruh sumber daya hari ini",
      "Menghentikan seluruh aktivitas ekonomi tanpa perencanaan",
      "Mengutamakan keuntungan jangka pendek dengan merusak alam",
      "🌐",
      "QS. Al-Qasas: 77 — 'Dan janganlah kamu berbuat kerusakan di (muka) bumi. Sungguh, Allah tidak menyukai orang-orang yang berbuat kerusakan.'"
    ],
    [
      "Mengapa pemulihan lahan terdegradasi atau bekas tambang memerlukan reklamasi dan revegetasi terencana?",
      "Menstabilkan permukaan tanah, mengendalikan erosi dan air asam/limbah, serta memulihkan tutupan vegetasi",
      "Membiarkan lubang galian terbuka berbahaya selamanya",
      "Menambah pencemaran air di sekitar lokasi",
      "Menghilangkan seluruh potensi kehidupan tumbuhan",
      "🌱",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa dampak pengasaman laut (ocean acidification) akibat peningkatan penyerapan CO2 oleh air laut?",
      "Menurunkan pH air laut dan menyulitkan organisme pembentuk cangkang serta terumbu karang membangun kalsium karbonat",
      "Meningkatkan kadar kalsium terumbu karang secara pesat",
      "Menjadikan air laut tawar sepenuhnya",
      "Menghilangkan seluruh gelombang laut",
      "🌊",
      "QS. Ar-Rum: 41 — 'Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Mengapa menjaga kelestarian hutan hujan tropis sangat penting bagi iklim global?",
      "Menyimpan cadangan karbon dalam jumlah besar, menjaga siklus air regional, dan melindungi keanekaragaman hayati tertinggi",
      "Melepaskan panas berlebih ke seluruh dunia",
      "Menghentikan hujan di seluruh benua",
      "Mengurangi keanekaragaman hayati bumi",
      "🌳",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Apa yang dimaksud dengan 'emisi gas rumah kaca' (greenhouse gas emissions)?",
      "Pelepasan gas-gas ke atmosfer yang memerangkap panas radiasi infra merah sehingga memicu pemanasan global",
      "Gas oksigen yang dikeluarkan tumbuhan saat fotosintesis",
      "Udara bersih di puncak pegunungan",
      "Uap air murni dari embun pagi",
      "🌡️",
      "QS. Ar-Rum: 41 — 'Disebabkan karena perbuatan tangan manusia.'"
    ],
    [
      "Mengapa kolaborasi lintas pihak (pemerintah, sekolah, masyarakat, dan dunia usaha) diperlukan dalam pelestarian lingkungan?",
      "Masalah lingkungan bersifat lintas batas dan kompleks sehingga memerlukan tanggung jawab dan aksi bersama",
      "Agar tanggung jawab dibebankan pada satu pihak saja",
      "Untuk memperumit penanganan sampah",
      "Supaya kebijakan lingkungan tidak berjalan",
      "🤝",
      "QS. Al-Ma'idah: 2 — 'Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa.'"
    ],
    [
      "Apa manfaat penggunaan kompos matang dibanding pupuk kimia sintetis berlebih bagi struktur tanah?",
      "Memperbaiki agregasi tanah, meningkatkan kapasitas menahan air dan udara, serta mendukung mikroba menguntungkan",
      "Merusak struktur pori tanah dalam waktu singkat",
      "Menyebabkan tanah mengeras seperti batu",
      "Membunuh seluruh mikroorganisme tanah",
      "🌿",
      "QS. Al-A'raf: 58 — 'Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.'"
    ],
    [
      "Mengapa pengurangan limbah kemasan sekali pakai di hulu lebih efektif dibanding hanya mengandalkan pembersihan di hilir?",
      "Mencegah sampah terbentuk sejak awal sehingga mengurangi beban pengangkutan, pengolahan, dan pencemaran lingkungan",
      "Membuat sampah plastik semakin banyak di sungai",
      "Menghilangkan peran tempat sampah",
      "Memboroskan energi pengelolaan limbah",
      "📦",
      "QS. Al-Isra: 27 — 'Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.'"
    ],
    [
      "Apa peran vegetasi penyaring di sepanjang sempadan sungai atau danau?",
      "Menyerap sebagian nutrien berlebih, sedimen, dan polutan sebelum masuk ke badan air utama",
      "Menambah tumpukan sampah langsung ke sungai",
      "Menyumbat aliran sungai secara sengaja",
      "Meningkatkan pencemaran air sungai",
      "🍃",
      "QS. Al-A'raf: 56 — 'Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.'"
    ],
    [
      "Mengapa kesadaran etika lingkungan (environmental ethics) penting dalam pengambilan keputusan sehari-hari?",
      "Menempatkan alam sebagai amanah yang harus dihormati dan dijaga, bukan sekadar objek eksploitasi tanpa batas",
      "Membenarkan perusakan alam demi keuntungan sesaat",
      "Mengabaikan dampak perbuatan terhadap makhluk lain",
      "Menghapus rasa tanggung jawab moral",
      "🧭",
      "QS. Al-Qasas: 77 — 'Dan janganlah kamu berbuat kerusakan di (muka) bumi. Sungguh, Allah tidak menyukai orang-orang yang berbuat kerusakan.'"
    ],
    [
      "Apa yang terjadi jika rantai makanan dalam suatu ekosistem terganggu akibat kepunahan satu kelompok organisme?",
      "Dapat memicu ketidakseimbangan populasi organisme lain dan menurunkan stabilitas ekosistem tersebut",
      "Ekosistem menjadi semakin seimbang tanpa gangguan",
      "Semua populasi hewan langsung berlipat ganda",
      "Tidak ada perubahan pada jaring makanan",
      "🔗",
      "QS. Al-Furqan: 2 — 'Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.'"
    ],
    [
      "Mengapa kebiasaan hemat energi dan bijak mengonsumsi barang merupakan bentuk kepedulian iklim?",
      "Mengurangi permintaan energi berbasis fosil dan produksi berlebih yang memicu emisi gas rumah kaca",
      "Menambah emisi karbon di atmosfer",
      "Mempercepat pencairan es di kutub",
      "Memboroskan sumber daya alam",
      "🌍",
      "QS. Al-Isra: 26 — 'Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.'"
    ],
    [
      "Apa komitmen paling tepat bagi seorang 'Siswa Gerak Aktif Peduli Lingkungan' (SIGAP) di kehidupan sehari-hari?",
      "Konsisten memilah sampah, menghemat air dan energi, menanam/merawat hijau, serta mengajak sesama menjaga lingkungan",
      "Hanya peduli saat ada lomba atau kegiatan tertentu",
      "Membuang sampah sembarangan jika tidak ada yang melihat",
      "Mengabaikan kelestarian lingkungan sekitar",
      "🏆",
      "QS. Al-Baqarah: 148 — 'Maka berlomba-lombalah kamu dalam kebaikan.'"
    ],
    [
      "Mengapa menjaga kelestarian bumi merupakan amanah jangka panjang bagi seluruh umat manusia?",
      "Bumi adalah tempat tinggal dan sumber kehidupan bersama yang harus diwariskan dalam keadaan layak bagi generasi mendatang",
      "Bumi dapat diganti dengan planet lain kapan saja",
      "Kerusakan bumi tidak berdampak pada manusia",
      "Sumber daya alam tidak pernah terbatas",
      "🌏",
      "QS. Al-A'raf: 56 — 'Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.'"
    ],
    [
      "Apa pesan utama gabungan antara sains lingkungan dan nilai dalil tentang menjaga alam?",
      "Ilmu membantu kita memahami cara merawat alam dengan tepat, sedangkan nilai moral dan dalil menguatkan tanggung jawab hati untuk menjaganya",
      "Ilmu dan nilai kebaikan saling bertentangan dalam menjaga alam",
      "Cukup mengetahui teori tanpa praktik menjaga lingkungan",
      "Alam tidak perlu dijaga karena akan pulih sendiri tanpa usaha",
      "🌿",
      "QS. Ar-Rahman: 7 — 'Dan Allah telah meninggikan langit dan Dia meletakkan neraca (keadilan).'"
    ]
  ]
};

/* [PENANDA 2B: KAMUS TERJEMAHAN SOAL, JAWABAN & DALIL KE BAHASA INGGRIS] */
const enQuestionMap = {
  // Easy (1-45)
  "Apa yang sebaiknya dilakukan terhadap botol plastik bekas minuman?": "What should be done with used plastic drink bottles?",
  "Mendaur ulang menjadi barang berguna": "Recycle them into useful items",
  "Membuangnya ke aliran sungai": "Throw them into a river stream",
  "Membakarnya di halaman rumah": "Burn them in the yard",
  "Meninggalkannya di pinggir jalan": "Leave them on the side of the road",

  "Sampah kulit pisang dan sisa sayuran termasuk jenis sampah apa?": "What type of waste are banana peels and vegetable scraps?",
  "Sampah organik": "Organic waste",
  "Sampah anorganik": "Inorganic waste",
  "Sampah B3 beracun": "Toxic hazardous waste",
  "Sampah elektronik": "Electronic waste",

  "Apa manfaat utama menanam pohon di sekitar rumah dan sekolah?": "What is the main benefit of planting trees around homes and schools?",
  "Menghasilkan oksigen dan meneduhkan udara": "Produce oxygen and provide shade/cool air",
  "Menambah polusi asap kendaraan": "Increase vehicle smoke pollution",
  "Mengotori sumber air bersih": "Pollute clean water sources",
  "Mengurangi resapan air tanah": "Reduce groundwater absorption",

  "Bagaimana cara paling sederhana menghemat air saat menyikat gigi?": "What is the simplest way to save water while brushing your teeth?",
  "Menutup keran saat tidak digunakan": "Turn off the tap when not in use",
  "Membiarkan keran terus mengalir": "Leave the tap running continuously",
  "Menyalakan keran penuh sepanjang waktu": "Keep the tap on full blast the whole time",
  "Membuang air bersih ke selokan": "Pour clean water into the drain",

  "Ke mana seharusnya bungkus jajanan dibuang saat berada di taman?": "Where should snack wrappers be thrown away when at a park?",
  "Ke tempat sampah yang tersedia": "Into an available trash bin",
  "Ke dalam selokan taman": "Into the park gutter",
  "Ke dalam kolam atau sungai": "Into a pond or river",
  "Ke semak-semak pekarangan": "Into yard bushes",

  "Apa kepanjangan dari prinsip 3R dalam pengelolaan sampah?": "What does the 3R principle in waste management stand for?",
  "Reduce, Reuse, Recycle": "Reduce, Reuse, Recycle",
  "Read, Run, Rest": "Read, Run, Rest",
  "Repair, Return, Remove": "Repair, Return, Remove",
  "Rain, River, Road": "Rain, River, Road",

  "Contoh tindakan 'Reuse' (menggunakan kembali) dalam kehidupan sehari-hari adalah...": "An example of 'Reuse' in daily life is...",
  "Memakai botol minum isi ulang berulang kali": "Using a refillable drink bottle repeatedly",
  "Membakar kardus bekas di pekarangan": "Burning used cardboard in the yard",
  "Membuang tas kain yang masih layak pakai": "Throwing away a usable cloth bag",
  "Membeli gelas plastik sekali pakai terus-menerus": "Buying disposable plastic cups continuously",

  "Apa manfaat kerja bakti membersihkan lingkungan sekitar secara rutin?": "What is the benefit of regular community clean-up around the neighborhood?",
  "Lingkungan menjadi bersih, sehat, dan bebas sarang penyakit": "The environment becomes clean, healthy, and free of disease breeding spots",
  "Menambah tumpukan sampah warga": "Increase residents' trash piles",
  "Merusak tanaman hias di jalan": "Damage ornamental plants along the street",
  "Mencemari air sumur warga": "Pollute residents' well water",

  "Apa yang sebaiknya dilakukan terhadap lampu dan kipas saat keluar dari ruang kelas?": "What should be done with lights and fans when leaving a classroom?",
  "Mematikannya agar hemat energi": "Turn them off to save energy",
  "Menyalakannya sepanjang hari": "Leave them on all day",
  "Membiarkannya menyala walau kosong": "Leave them on even when empty",
  "Membuka keran air di kamar mandi": "Open the bathroom water tap",

  "Apa yang dapat dibuat dari daun kering yang gugur di halaman?": "What can be made from fallen dry leaves in the yard?",
  "Pupuk kompos alami untuk menyuburkan tanaman": "Natural compost fertilizer to enrich plants",
  "Botol plastik kemasan": "Plastic packaging bottles",
  "Kaca jendela rumah": "House window glass",
  "Kaleng minuman logam": "Metal drink cans",

  "Mengapa kita dilarang membuang sampah ke sungai?": "Why are we prohibited from throwing trash into rivers?",
  "Mencemari air dan menyumbat aliran hingga memicu banjir": "It pollutes water and clogs flow, triggering floods",
  "Membuat air sungai menjadi jernih": "It makes river water crystal clear",
  "Memberi makan sehat bagi semua ikan": "It feeds healthy food to all fish",
  "Menambah kadar oksigen di dalam air": "It increases oxygen levels in the water",

  "Tas belanja apa yang paling ramah lingkungan untuk dibawa ke pasar?": "Which shopping bag is most eco-friendly to bring to the market?",
  "Tas kain atau tas belanja pakai ulang": "Cloth bags or reusable shopping bags",
  "Kantong plastik tipis sekali pakai": "Thin single-use plastic bags",
  "Kantong yang dibuang sembarangan": "Bags thrown away carelessly",
  "Plastik yang siap dibakar": "Plastic ready to be burned",

  "Bagaimana cara membiasakan hidup bersih di lingkungan sekolah?": "How do we build clean living habits at school?",
  "Melaksanakan piket kelas dan membuang sampah pada tempatnya": "Do class duty and throw trash in its proper place",
  "Mencoret-coret meja dan dinding kelas": "Scribble on classroom desks and walls",
  "Mematahkan ranting tanaman taman sekolah": "Break branches of school garden plants",
  "Menyembunyikan sampah di laci meja": "Hide trash inside desk drawers",

  "Apa manfaat membawa tumbler (botol minum sendiri) ke sekolah?": "What is the benefit of bringing your own tumbler (water bottle) to school?",
  "Mengurangi sampah botol plastik sekali pakai": "Reduce single-use plastic bottle waste",
  "Menambah volume sampah plastik": "Increase plastic waste volume",
  "Mencemari tanah di sekitar sekolah": "Pollute soil around the school",
  "Memboroskan air minum bersih": "Waste clean drinking water",

  "Tempat sampah organik di lingkungan sekolah umumnya ditandai dengan warna apa?": "What color usually marks organic waste bins at school?",
  "Warna hijau": "Green",
  "Warna merah muda mencolok": "Bright pink",
  "Warna ungu tua": "Dark purple",
  "Warna hitam pekat khusus logam": "Pitch black specifically for metal",

  "Mengapa kita perlu merawat tanaman pot di teras rumah?": "Why should we care for potted plants on the front porch?",
  "Membantu menyegarkan udara dan memperindah lingkungan": "They refresh the air and beautify the surroundings",
  "Membuat halaman menjadi becek dan kotor": "They make the yard muddy and dirty",
  "Menghalangi cahaya matahari masuk selamanya": "They block sunlight permanently",
  "Mengundang sampah menumpuk": "They attract trash to pile up",

  "Apa tindakan tepat jika melihat sampah berserakan di depan rumah?": "What is the right action when seeing scattered trash in front of the house?",
  "Memungut dan memasukkannya ke tempat sampah": "Pick it up and put it in the trash bin",
  "Melangkahinya dan membiarkannya saja": "Step over it and ignore it",
  "Menendangnya ke selokan tetangga": "Kick it into a neighbor's drain",
  "Mendorongnya ke tengah jalan raya": "Push it into the middle of the road",

  "Mengapa kita tidak boleh membakar sampah sembarangan di dekat rumah?": "Why must we not burn trash carelessly near houses?",
  "Asapnya menimbulkan polusi udara dan mengganggu pernapasan": "The smoke causes air pollution and harms breathing",
  "Asapnya menyehatkan paru-paru warga": "The smoke makes residents' lungs healthy",
  "Menjadikan udara di sekitar menjadi sejuk": "It makes surrounding air cool",
  "Menyuburkan air sumur tetangga": "It fertilizes neighbors' well water",

  "Apa manfaat menyiram tanaman pada pagi atau sore hari?": "What is the benefit of watering plants in the morning or late afternoon?",
  "Mengurangi penguapan air berlebih sehingga air lebih terserap": "It reduces excessive evaporation so water absorbs better",
  "Membuat daun terbakar sinar matahari": "It burns leaves with sunlight",
  "Memboroskan air secara sia-sia": "It wastes water pointlessly",
  "Merusak akar tanaman": "It damages plant roots",

  "Mengapa kertas bekas yang masih kosong separuhnya sebaiknya dipakai untuk coretan/catatan?": "Why should used paper with half a blank side be used for notes/scratchpad?",
  "Menghemat penggunaan kertas dan mengurangi penebangan pohon": "It saves paper and reduces tree cutting",
  "Menambah jumlah pohon yang ditebang": "It increases the number of trees cut down",
  "Membuat buku tulis cepat habis tanpa manfaat": "It wastes notebooks without benefit",
  "Menambah sampah kertas di kelas": "It adds paper trash in class",

  "Bagaimana cara menjaga selokan di depan rumah agar tidak mampet?": "How do we keep the drainage ditch in front of the house from clogging?",
  "Membersihkan lumpur dan sampah secara berkala": "Clean mud and trash regularly",
  "Membuang sisa makanan dan plastik ke dalamnya": "Throw food scraps and plastic into it",
  "Menutup seluruh saluran air dengan batu besar": "Block the entire waterway with big stones",
  "Membiarkannya penuh daun kering bertahun-tahun": "Leave it full of dry leaves for years",

  "Apa dampak positif memelihara burung atau hewan peliharaan dengan baik?": "What is a positive impact of caring well for birds or pets?",
  "Melatih rasa kasih sayang dan tanggung jawab terhadap makhluk hidup": "It builds compassion and responsibility toward living creatures",
  "Membiarkannya kelaparan dan kehausan": "Leaving them hungry and thirsty",
  "Mengurungnya tanpa ruang gerak dan kebersihan": "Caging them without space or cleanliness",
  "Menyakitinya saat bosan": "Hurting them when bored",

  "Apa yang sebaiknya dilakukan jika melihat keran air menetes terus-menerus?": "What should be done when seeing a water tap dripping continuously?",
  "Mematikannya dengan rapat atau melapor agar segera diperbaiki": "Close it tightly or report it for prompt repair",
  "Membiarkannya menetes sepanjang malam": "Let it drip all night",
  "Membuka keran lebih lebar lagi": "Open the tap even wider",
  "Mengabaikannya karena hanya setetes": "Ignore it because it's only a drop",

  "Mengapa halaman rumah yang rindang terasa lebih sejuk di siang hari?": "Why does a shady yard feel cooler at midday?",
  "Kanopi pepohonan memberi keteduhan dan melepaskan uap air": "Tree canopies provide shade and release water vapor",
  "Pohon menyerap seluruh angin segar": "Trees absorb all fresh breeze",
  "Tanah di bawah pohon menjadi panas membara": "Soil under trees becomes scorching hot",
  "Daun memantulkan panas berlebih ke wajah": "Leaves reflect excess heat onto faces",

  "Contoh sampah anorganik yang dapat didaur ulang adalah...": "An example of recyclable inorganic waste is...",
  "Botol kaca, kaleng minuman, dan plastik bersih": "Glass bottles, drink cans, and clean plastic",
  "Sisa nasi basi dan kulit buah": "Spoiled rice and fruit peels",
  "Daun kering dan ranting busuk": "Dry leaves and rotten twigs",
  "Ampas teh dan kulit telur": "Tea dregs and eggshells",

  "Apa sikap terbaik saat melihat teman membuang bungkus permen sembarangan?": "What is the best attitude when seeing a friend litter a candy wrapper?",
  "Mengingatkannya dengan sopan agar membuang ke tempat sampah": "Politely remind them to put it in a trash bin",
  "Menertawakan dan ikut membuang sampah sembarangan": "Laugh and litter carelessly too",
  "Memarahinya dengan kasar di depan umum": "Scold them harshly in public",
  "Berpura-pura tidak melihat sama sekali": "Pretend not to see at all",

  "Mengapa kita perlu menjaga kebersihan kamar mandi dan toilet umum?": "Why must we keep bathrooms and public toilets clean?",
  "Mencegah penyebaran kuman dan menjaga kenyamanan bersama": "To prevent germs from spreading and maintain shared comfort",
  "Agar terlihat kotor dan tidak dipakai orang": "So they look dirty and unused",
  "Untuk menambah bau tidak sedap": "To add foul odors",
  "Supaya air tergenang di lantai": "So water puddles on the floor",

  "Apa manfaat membuat taman mini di pekarangan sempit?": "What is the benefit of making a mini garden in a small yard?",
  "Menambah area hijau dan memperindah lingkungan rumah": "It adds green space and beautifies the home environment",
  "Mempersempit jalan masuk rumah": "It narrows the house entrance",
  "Menambah sampah dedaunan yang tak terurus": "It adds unmanaged leaf litter",
  "Membuat air hujan tidak mengalir": "It stops rainwater from flowing",

  "Bagaimana cara mengurangi penggunaan kantong plastik saat jajan?": "How can we reduce plastic bag use when buying snacks?",
  "Membawa wadah atau kantong sendiri dari rumah": "Bring your own container or bag from home",
  "Meminta kantong plastik rangkap setiap kali membeli": "Ask for double plastic bags every purchase",
  "Membuang plastik ke halaman tetangga": "Throw plastic into a neighbor's yard",
  "Membeli makanan yang dibungkus plastik berlapis": "Buy food wrapped in layered plastic",

  "Apa yang dimaksud menjaga lingkungan sekitar rumah?": "What does caring for the environment around your home mean?",
  "Merawat kebersihan, ketertiban, dan kelestarian alam di sekitar kita": "Maintaining cleanliness, order, and nature conservation around us",
  "Hanya membersihkan kamar sendiri dan mengotori luar rumah": "Only cleaning your own room and dirtying outside",
  "Menebang semua pohon agar halaman gersang": "Cutting down all trees so the yard is barren",
  "Membuang sampah ke kebun kosong": "Dumping trash in an empty plot",

  "Mengapa siswa perlu ikut dalam program sekolah hijau (Adiwiyata/Eco School)?": "Why should students join green school (Adiwiyata/Eco School) programs?",
  "Membentuk kebiasaan peduli lingkungan sejak dini": "To build eco-friendly habits from an early age",
  "Agar tidak perlu belajar di kelas": "To skip studying in class",
  "Untuk menambah tugas tanpa manfaat": "To add assignments with no benefit",
  "Supaya taman sekolah rusak": "So the school garden gets damaged",

  "Apa yang sebaiknya dilakukan dengan pakaian yang sudah tidak muat namun masih bagus?": "What should be done with clothes that no longer fit but are still in good condition?",
  "Menyumbangkannya kepada yang membutuhkan atau menjadikannya kain lap": "Donate them to those in need or turn them into cleaning rags",
  "Membakarnya di halaman belakang": "Burn them in the backyard",
  "Membuangnya ke tempat sampah basah": "Throw them in the wet waste bin",
  "Menumpuknya hingga lapuk dan berjamur": "Pile them up until rotten and moldy",

  "Mengapa air bersih sangat berharga bagi kehidupan?": "Why is clean water precious for life?",
  "Dibutuhkan manusia, hewan, dan tumbuhan untuk bertahan hidup": "Humans, animals, and plants need it to survive",
  "Hanya digunakan untuk mencuci kendaraan": "It is only used to wash vehicles",
  "Dapat dibuat tanpa batas oleh manusia": "It can be manufactured endlessly by humans",
  "Tidak berpengaruh pada kesehatan": "It has no effect on health",

  "Apa tindakan tepat saat melihat air hujan menggenang di halaman?": "What is the right action when seeing rainwater puddling in the yard?",
  "Membuat saluran atau lubang resapan agar air cepat meresap": "Create a channel or infiltration hole so water absorbs quickly",
  "Membiarkannya menjadi sarang nyamuk": "Leave it to become a mosquito breeding spot",
  "Membuang sampah ke dalam genangan": "Throw trash into the puddle",
  "Mengalirkannya ke jalan raya hingga licin": "Drain it onto the highway making it slippery",

  "Mengapa kita perlu mematikan TV atau charger saat tidak digunakan?": "Why should we unplug or turn off TVs and chargers when unused?",
  "Menghemat listrik dan mencegah risiko korsleting": "To save electricity and prevent short-circuit risks",
  "Agar perangkat elektronik cepat panas": "So electronics heat up fast",
  "Supaya tagihan listrik semakin tinggi": "So electricity bills rise higher",
  "Untuk membuang energi secara cuma-cuma": "To waste energy for free",

  "Apa dampak baik jika warga saling bekerja sama menjaga lingkungan?": "What is a good effect when neighbors cooperate to care for the environment?",
  "Pekerjaan terasa lebih ringan dan lingkungan lebih asri": "Work feels lighter and the environment becomes greener",
  "Menimbulkan pertengkaran antarwarga": "It causes quarrels among neighbors",
  "Lingkungan menjadi penuh sampah": "The environment becomes full of trash",
  "Kerja bakti tidak pernah selesai": "Community clean-ups never finish",

  "Manakah kebiasaan yang mendukung udara bersih di sekitar rumah?": "Which habit supports clean air around the house?",
  "Menanam tanaman hijau dan mengurangi pembakaran terbuka": "Planting green plants and reducing open burning",
  "Menghidupkan sepeda motor di dalam ruangan tertutup": "Running a motorcycle inside a closed room",
  "Membakar sampah plastik setiap sore": "Burning plastic waste every afternoon",
  "Membiarkan asap kendaraan mengepul tanpa perawatan": "Letting vehicle smoke billow without maintenance",

  "Apa yang harus dilakukan jika melihat keran taman bocor di sekolah?": "What should be done when seeing a leaking garden tap at school?",
  "Melaporkannya kepada guru atau petugas kebersihan sekolah": "Report it to a teacher or school cleaning staff",
  "Membiarkannya air terbuang percuma": "Let water go to waste",
  "Menyumbatnya dengan kertas tisu": "Plug it with tissue paper",
  "Mengajaknya bermain air hingga becek": "Play with water until muddy",

  "Mengapa membuang sampah pada tempatnya disebut perbuatan mulia?": "Why is throwing trash in its proper place called a noble act?",
  "Menjaga kebersihan lingkungan dan menghormati orang lain": "It keeps the environment clean and respects others",
  "Membuat petugas kebersihan tidak bekerja": "It makes cleaning staff jobless",
  "Menambah bau di sekitar tempat sampah": "It increases odor around bins",
  "Merusak keindahan taman": "It ruins garden beauty",

  "Apa manfaat memisahkan sampah kering dan sampah basah di rumah?": "What is the benefit of separating dry and wet waste at home?",
  "Mempermudah proses daur ulang dan pengomposan": "It makes recycling and composting easier",
  "Membuat sampah semakin berbau busuk": "It makes waste smell worse",
  "Menyulitkan pemilahan saat diangkut": "It makes sorting harder during collection",
  "Menambah jumlah lalat di dapur": "It increases flies in the kitchen",

  "Bagaimana cara merawat buku pelajaran agar awet dan tidak cepat rusak?": "How do we care for textbooks so they last and don't wear out quickly?",
  "Memberi sampul, tidak melipat halaman, dan menyimpannya di tempat kering": "Cover them, don't fold pages, and keep them in a dry place",
  "Merobek kertasnya untuk pesawat mainan": "Tear pages for paper airplanes",
  "Meletakkannya di lantai yang basah": "Place them on a wet floor",
  "Mencoret-coret seluruh halamannya": "Scribble all over the pages",

  "Apa sikap peduli lingkungan yang bisa dilakukan anak setiap hari?": "What eco-caring attitude can children practice every day?",
  "Menghemat air, memilah sampah, dan merawat tanaman": "Save water, sort waste, and care for plants",
  "Menunggu dewasa baru peduli lingkungan": "Wait until adulthood to care for nature",
  "Membiarkan sampah berserakan di kamar": "Leave trash scattered in the room",
  "Memetik bunga taman tanpa izin": "Pick garden flowers without permission",

  "Mengapa pohon sering disebut sebagai 'paru-paru kota'?": "Why are trees often called the 'lungs of the city'?",
  "Karena menyerap karbon dioksida dan menghasilkan oksigen": "Because they absorb carbon dioxide and produce oxygen",
  "Karena menyerap seluruh air laut": "Because they absorb all seawater",
  "Karena menghasilkan asap kendaraan": "Because they produce vehicle exhaust",
  "Karena menghalangi semua hujan turun": "Because they block all rain from falling",

  "Apa akibat jika kita membiarkan selokan penuh sampah saat musim hujan?": "What happens if we leave drains full of trash during rainy season?",
  "Air meluap dan menyebabkan banjir di permukiman": "Water overflows and causes flooding in neighborhoods",
  "Air menjadi sangat bersih dan jernih": "Water becomes very clean and clear",
  "Tanah di sekitar menjadi subur seketika": "Surrounding soil becomes fertile instantly",
  "Tidak ada pengaruh apa pun": "There is no effect at all",

  "Mengapa kita perlu bersyukur atas nikmat alam yang bersih dan lestari?": "Why should we be grateful for the blessing of clean and sustainable nature?",
  "Agar kita terdorong menjaga dan memanfaatkannya dengan bijak": "So we are motivated to protect and use it wisely",
  "Agar kita bebas merusaknya sekehendak hati": "So we are free to damage it at will",
  "Supaya kita melupakan tanggung jawab": "So we forget our responsibility",
  "Untuk memboroskan sumber daya alam": "To waste natural resources",

  // Medium (1-45)
  "Mengapa sampah organik sangat cocok diolah menjadi pupuk kompos?": "Why is organic waste well-suited to be processed into compost?",
  "Karena mudah terurai secara alami dan menyuburkan tanah": "Because it decomposes naturally and enriches soil",
  "Karena mengandung logam berat berbahaya": "Because it contains dangerous heavy metals",
  "Karena tidak dapat membusuk selamanya": "Because it never rots",
  "Karena bersifat kedap air seperti plastik": "Because it is waterproof like plastic",

  "Apa keuntungan utama memilah sampah langsung dari sumbernya (rumah/sekolah)?": "What is the main advantage of sorting waste right at the source (home/school)?",
  "Mencegah kontaminasi antarjenis sampah dan memudahkan daur ulang": "Prevents cross-contamination between waste types and eases recycling",
  "Mencampur semua limbah agar sulit diproses": "Mixes all waste to make processing hard",
  "Mempercepat pembusukan sampah plastik": "Speeds up plastic waste decay",
  "Menambah biaya pengangkutan tanpa hasil": "Increases transport cost with no result",

  "Apa dampak penggunaan pestisida kimia secara berlebihan di lahan pertanian?": "What is the impact of excessive chemical pesticide use on farmland?",
  "Dapat mencemari tanah, air tanah, dan membunuh serangga bermanfaat": "Can pollute soil and groundwater and kill beneficial insects",
  "Menghilangkan semua polusi udara di dunia": "Eliminates all air pollution worldwide",
  "Menjadikan semua serangga penyerbuk semakin subur": "Makes all pollinators thrive more",
  "Menambah cadangan air bersih secara instan": "Increases clean water reserves instantly",

  "Bagaimana hutan yang lebat membantu mencegah terjadinya banjir bandang?": "How do dense forests help prevent flash floods?",
  "Akar pohon mengikat tanah dan menyerap air hujan ke dalam tanah": "Tree roots bind soil and absorb rainwater into the ground",
  "Pohon menghentikan awan agar tidak menurunkan hujan": "Trees stop clouds from releasing rain",
  "Daun mengubah air hujan menjadi batu kapur": "Leaves turn rainwater into limestone",
  "Hutan mempersempit aliran sungai utama": "Forests narrow main river channels",

  "Apa yang dimaksud dengan 'jejak karbon' (carbon footprint)?": "What is meant by a 'carbon footprint'?",
  "Total emisi gas rumah kaca yang dihasilkan dari aktivitas manusia atau produk": "Total greenhouse gas emissions generated by human activities or products",
  "Bekas telapak kaki di tanah berlumpur": "Footprints in muddy soil",
  "Luas wilayah hutan lindung suatu negara": "Area of a country's protected forest",
  "Jumlah curah hujan dalam satu tahun": "Annual rainfall amount",

  "Pilihan transportasi mana yang paling membantu mengurangi emisi pada perjalanan dekat?": "Which transport choice best helps reduce emissions for short trips?",
  "Berjalan kaki atau bersepeda untuk jarak dekat": "Walking or cycling for short distances",
  "Menggunakan kendaraan pribadi sendirian untuk jarak 200 meter": "Driving a private car alone for 200 meters",
  "Membiarkan mesin mobil menyala lama saat parkir": "Leaving car engines idling long while parked",
  "Menggunakan kendaraan dengan asap knalpot pekat": "Using vehicles with thick exhaust smoke",

  "Apa fungsi utama lubang resapan biopori di halaman rumah?": "What is the main function of biopore infiltration holes in a yard?",
  "Meningkatkan daya serap air hujan ke tanah dan mengurangi genangan": "Increases rainwater absorption into soil and reduces puddles",
  "Menjadi tempat pembuangan limbah beracun": "Serves as a toxic waste dump",
  "Mengeringkan akar tanaman di sekitarnya": "Dries out nearby plant roots",
  "Menghalangi air hujan masuk ke dalam tanah": "Blocks rainwater from entering soil",

  "Mengapa baterai bekas dan lampu neon perlu dipisahkan dari sampah rumah tangga biasa?": "Why must used batteries and fluorescent lamps be separated from ordinary household trash?",
  "Karena berpotensi mengandung bahan berbahaya dan beracun (B3)": "Because they may contain hazardous and toxic materials (B3)",
  "Karena mudah hancur menjadi kompos dalam sehari": "Because they turn into compost in a day",
  "Karena aman dimakan hewan ternak": "Because they are safe for livestock to eat",
  "Karena selalu menyuburkan air tanah": "Because they always enrich groundwater",

  "Manakah yang termasuk contoh sumber energi terbarukan?": "Which is an example of a renewable energy source?",
  "Energi matahari, angin, dan air mengalir": "Solar, wind, and flowing water energy",
  "Batu bara, minyak bumi, dan gas alam": "Coal, petroleum, and natural gas",
  "Limbah plastik dan minyak solar": "Plastic waste and diesel fuel",
  "Gas buang pembangkit fosil": "Fossil plant exhaust gas",

  "Apa dampak ekologis dari penebangan hutan liar (penggundulan hutan)?": "What is the ecological impact of illegal logging (deforestation)?",
  "Hilangnya habitat satwa, erosi tanah, dan meningkatnya risiko longsor serta banjir": "Loss of wildlife habitat, soil erosion, and higher landslide and flood risks",
  "Bertambahnya keanekaragaman satwa liar": "Increased wildlife biodiversity",
  "Tanah menjadi semakin kokoh tanpa akar": "Soil becomes stronger without roots",
  "Banjir pasti hilang selamanya": "Floods disappear forever",

  "Mengapa minyak jelantah tidak boleh dibuang langsung ke saluran air atau wastafel?": "Why should used cooking oil not be poured directly into drains or sinks?",
  "Dapat menyumbat saluran air dan mencemari perairan": "It can clog drainage pipes and pollute waterways",
  "Menambah kadar oksigen terlarut di sungai": "It increases dissolved oxygen in rivers",
  "Menjernihkan air limbah domestik": "It purifies domestic wastewater",
  "Menyuburkan ekosistem sungai secara alami": "It naturally fertilizes river ecosystems",

  "Apa tujuan utama konservasi keanekaragaman hayati?": "What is the main goal of biodiversity conservation?",
  "Melindungi berbagai jenis makhluk hidup beserta ekosistem dan habitatnya": "To protect diverse living species along with their ecosystems and habitats",
  "Menghilangkan spesies tumbuhan lokal": "To eliminate native plant species",
  "Mengubah kawasan hutan menjadi tempat sampah": "To turn forest areas into landfills",
  "Mempersempit habitat satwa endemik": "To shrink endemic wildlife habitats",

  "Apa langkah paling tepat saat melihat pipa atau keran air bocor di fasilitas umum?": "What is the best step when seeing a leaking pipe or tap in a public facility?",
  "Melaporkannya agar segera diperbaiki sehingga air tidak terus terbuang": "Report it for prompt repair so water isn't continuously wasted",
  "Membiarkannya air mengalir sepanjang hari": "Let water run all day",
  "Membuka keran lain agar seimbang": "Open another tap to balance it",
  "Membuang air bersih ke selokan": "Pour clean water into the gutter",

  "Mengapa ruang terbuka hijau (RTH) sangat penting bagi wilayah perkotaan?": "Why is green open space (RTH) vital for urban areas?",
  "Membantu menyaring polusi udara, menyerap air hujan, dan menurunkan suhu panas": "Helps filter air pollution, absorb rainwater, and lower heat",
  "Menambah efek panas perkotaan": "Increases urban heat effect",
  "Menghilangkan daerah resapan air": "Removes water absorption areas",
  "Menambah sumber polusi asap": "Adds smoke pollution sources",

  "Apa inti dari konsep 'ekonomi sirkular' dalam pengelolaan barang?": "What is the core of the 'circular economy' concept in goods management?",
  "Merancang produk dan alur pakai agar material tetap bernilai dan digunakan selama mungkin": "Designing products and usage flows so materials stay valuable and used as long as possible",
  "Langsung membuang barang setelah sekali pakai": "Discarding items immediately after single use",
  "Memperbanyak sampah sekali pakai": "Increasing single-use waste",
  "Mencampur semua jenis limbah tanpa pengolahan": "Mixing all waste types without treatment",

  "Bagaimana cara mengurangi sampah makanan (food waste) di rumah tangga?": "How can households reduce food waste?",
  "Mengambil makanan secukupnya dan menyimpan sisa makanan dengan baik": "Take only enough food and store leftovers properly",
  "Memasak makanan jauh melebihi kebutuhan lalu membuangnya": "Cook far more food than needed and throw it away",
  "Membiarkan bahan makanan membusuk di kulkas": "Let ingredients rot in the fridge",
  "Membuang sisa makanan ke saluran pembuangan": "Dump food scraps into drains",

  "Apa manfaat menanam tanaman penutup tanah (cover crop) pada lahan miring?": "What is the benefit of planting cover crops on sloped land?",
  "Menahan laju erosi tanah saat hujan deras": "Holds back soil erosion during heavy rain",
  "Membuat tanah mudah longsor": "Makes soil prone to landslides",
  "Menghalangi penyerapan air tanah": "Blocks groundwater absorption",
  "Mempercepat pengikisan lereng": "Speeds up slope erosion",

  "Mengapa penggunaan deterjen ramah lingkungan lebih baik bagi perairan?": "Why is using eco-friendly detergent better for waterways?",
  "Lebih mudah terurai dan mengurangi risiko busa berlebih yang mengganggu biota air": "Decomposes more easily and reduces excess foam harmful to aquatic life",
  "Membuat sungai penuh busa beracun": "Fills rivers with toxic foam",
  "Membunuh seluruh ikan di kolam": "Kills all fish in ponds",
  "Menghambat cahaya matahari ke dasar air": "Blocks sunlight from reaching the bottom",

  "Apa peran penting cacing tanah dalam proses pembuatan kompos?": "What is an important role of earthworms in composting?",
  "Menguraikan bahan organik dan memperbaiki aerasi serta struktur tanah": "Decomposes organic matter and improves soil aeration and structure",
  "Merusak seluruh akar tanaman hidup": "Destroys all living plant roots",
  "Menghasilkan sampah plastik baru": "Produces new plastic waste",
  "Mengeringkan kelembapan kompos secara ekstrem": "Dries out compost moisture extremely",

  "Mengapa kita perlu mengurangi penggunaan kemasan berlapis (multilayer sachet)?": "Why should we reduce using multilayer sachets?",
  "Sulit didaur ulang secara ekonomi dan mudah mencemari lingkungan jika tercecer": "Economically hard to recycle and easily pollutes nature if littered",
  "Sangat mudah terurai dalam hitungan hari": "Decomposes easily within days",
  "Selalu bernilai jual tinggi untuk didaur ulang": "Always has high resale value for recycling",
  "Menyehatkan tanah jika tertimbun": "Makes soil healthy when buried",

  "Apa manfaat penampungan air hujan (rainwater harvesting) di rumah?": "What is the benefit of rainwater harvesting at home?",
  "Menyediakan cadangan air untuk menyiram tanaman atau keperluan non-minum": "Provides water reserve for watering plants or non-drinking uses",
  "Menambah genangan banjir di halaman": "Increases yard flood puddles",
  "Membuat air hujan tercemar sampah": "Makes rainwater polluted with trash",
  "Memboroskan air sumur dalam": "Wastes deep well water",

  "Mengapa pencahayaan alami di siang hari sebaiknya dimanfaatkan?": "Why should natural daylight be utilized during the day?",
  "Mengurangi konsumsi listrik lampu pada siang hari": "Reduces daytime electric lighting consumption",
  "Menambah beban tagihan listrik": "Increases electricity bill burden",
  "Membuat ruangan semakin gelap": "Makes rooms darker",
  "Memboroskan energi penerangan": "Wastes lighting energy",

  "Apa dampak pencemaran sampah plastik di laut bagi penyu dan ikan?": "What is the impact of marine plastic pollution on sea turtles and fish?",
  "Dapat termakan karena dikira makanan atau menjerat tubuh hewan laut": "Can be eaten thinking it's food or entangle marine animals",
  "Menjadi sumber nutrisi alami penyu": "Becomes natural nutrition for turtles",
  "Membersihkan air laut dari kotoran": "Cleans seawater of dirt",
  "Menambah jumlah terumbu karang": "Increases coral reef count",

  "Apa langkah bijak saat mengadakan kegiatan/acara di sekolah agar minim sampah?": "What is a wise step when holding school events to minimize waste?",
  "Menyediakan tempat sampah terpilah dan menghindari gelas/piring plastik sekali pakai": "Provide sorted trash bins and avoid single-use plastic cups/plates",
  "Membagikan air minum kemasan botol kecil secara berlebihan": "Distribute excessive small bottled water",
  "Membiarkan sisa makanan berserakan": "Leave food scraps scattered",
  "Tidak menyediakan tempat sampah sama sekali": "Provide no trash bins at all",

  "Mengapa daerah aliran sungai (DAS) perlu dijaga kelestariannya?": "Why must watersheds (DAS) be preserved?",
  "Menjaga tata air, kualitas air, dan mencegah banjir serta kekeringan ekstrem": "Maintains water balance, water quality, and prevents floods and droughts",
  "Agar sungai sering meluap ke permukiman": "So rivers often overflow into neighborhoods",
  "Supaya air sungai tercemar limbah": "So river water gets polluted by waste",
  "Untuk mengurangi cadangan air bersih": "To reduce clean water reserves",

  "Apa manfaat bank sampah di lingkungan sekolah atau RT/RW?": "What is the benefit of a waste bank in schools or neighborhoods?",
  "Mengedukasi warga memilah sampah sekaligus memberi nilai ekonomi dari sampah terpilah": "Educates residents to sort waste while giving economic value to sorted waste",
  "Menumpuk sampah tanpa pengelolaan": "Piling waste without management",
  "Mencemari lingkungan sekitar balai warga": "Polluting around community halls",
  "Menghilangkan kebiasaan daur ulang": "Eliminating recycling habits",

  "Mengapa perbaikan barang rusak (repair) dianjurkan sebelum membeli baru?": "Why is repairing broken items encouraged before buying new ones?",
  "Menghemat sumber daya alam dan menekan timbulan limbah elektronik atau barang bekas": "Saves natural resources and reduces e-waste or discarded goods",
  "Memperbanyak limbah barang rusak": "Increases broken item waste",
  "Memboroskan bahan baku bumi": "Wastes Earth's raw materials",
  "Menambah polusi pabrik": "Increases factory pollution",

  "Bagaimana peran tumbuhan hijau dalam siklus karbon di alam?": "How do green plants contribute to nature's carbon cycle?",
  "Menyerap karbon dioksida saat fotosintesis dan melepaskan oksigen": "Absorb carbon dioxide during photosynthesis and release oxygen",
  "Melepaskan gas beracun saat siang hari": "Release toxic gas during daytime",
  "Menghilangkan seluruh uap air di udara": "Remove all water vapor in the air",
  "Menambah polusi asap hitam": "Add black smoke pollution",

  "Mengapa pembuangan limbah cair domestik ke badan air tanpa pengolahan berbahaya?": "Why is discharging untreated domestic liquid waste into water bodies harmful?",
  "Dapat menurunkan kualitas air, menimbulkan bau, dan merusak kehidupan akuatik": "Lowers water quality, causes odor, and harms aquatic life",
  "Menjadikan air sungai layak minum langsung": "Makes river water directly drinkable",
  "Menyuburkan seluruh ikan tanpa batas": "Fertilizies all fish endlessly",
  "Menghilangkan mikroorganisme berbahaya": "Eliminates harmful microorganisms",

  "Apa sikap yang mencerminkan kepedulian terhadap satwa liar di sekitar kita?": "What attitude reflects care for wildlife around us?",
  "Tidak berburu liar, tidak merusak habitatnya, dan menjaga keseimbangan alam": "No poaching, no habitat destruction, and keeping ecological balance",
  "Menangkap satwa liar untuk dijual secara ilegal": "Catching wildlife for illegal sale",
  "Merusak sarang burung di pepohonan": "Destroying bird nests in trees",
  "Memberi makanan berbahaya bagi satwa": "Giving harmful food to wildlife",

  "Apa tujuan utama penanaman kembali hutan yang gundul (reboisasi)?": "What is the main purpose of reforesting bare land (reforestation)?",
  "Memulihkan fungsi ekologis hutan, resapan air, dan habitat satwa": "Restores forest ecological function, water infiltration, and wildlife habitat",
  "Mengubah hutan menjadi lahan tandus": "Turns forests into barren land",
  "Mengurangi pasokan oksigen kawasan": "Reduces regional oxygen supply",
  "Mempercepat erosi tanah": "Speeds up soil erosion",

  "Mengapa kita perlu menghindari penggunaan sedotan plastik sekali pakai?": "Why should we avoid using single-use plastic straws?",
  "Sering berakhir sebagai sampah mencemari lingkungan dan sulit terurai alami": "Often end up as polluting litter and resist natural breakdown",
  "Selalu larut dalam air dalam satu jam": "Always dissolve in water within an hour",
  "Menyehatkan ekosistem laut": "Makes marine ecosystems healthy",
  "Merupakan pupuk alami terbaik": "Is the best natural fertilizer",

  "Bagaimana cara menjaga kebersihan udara di sekitar jalan raya?": "How do we keep air clean around highways?",
  "Merawat kendaraan bermotor, menanam pohon peneduh, dan tidak membakar sampah": "Maintain vehicles, plant shade trees, and avoid burning waste",
  "Membakar sampah di pinggir jalan": "Burning trash by the roadside",
  "Membiarkan mesin kendaraan menyala tanpa perlu": "Leaving vehicle engines running unnecessarily",
  "Menebang pohon di sepanjang jalan": "Cutting trees along the road",

  "Apa manfaat menggunakan produk lokal yang berkelanjutan?": "What is the benefit of using sustainable local products?",
  "Mengurangi jarak distribusi transportasi dan mendukung ekonomi ramah lingkungan": "Reduces transport distance and supports eco-friendly local economy",
  "Menambah emisi transportasi jarak jauh": "Increases long-distance transport emissions",
  "Meningkatkan sampah kemasan impor": "Increases imported packaging waste",
  "Merusak usaha lokal": "Harms local businesses",

  "Mengapa air tanah bisa mengalami penurunan permukaan di daerah padat penduduk?": "Why can groundwater levels drop in densely populated areas?",
  "Pengambilan air tanah berlebihan dan berkurangnya daerah resapan air": "Excessive groundwater extraction and reduced water infiltration areas",
  "Terlalu banyak hujan turun sepanjang tahun": "Too much rain falling all year",
  "Terlalu banyak lubang biopori": "Too many biopore holes",
  "Adanya hutan kota yang rimbun": "Presence of lush urban forests",

  "Apa tindakan tepat saat melihat sisa cat atau tiner rumah tangga?": "What is the right action when seeing leftover household paint or thinner?",
  "Menyimpan atau menyerahkannya ke fasilitas pengelolaan limbah B3/khusus, bukan ke selokan": "Store or hand over to B3/special waste facilities, not drains",
  "Menuangkannya ke selokan depan rumah": "Pour it into the front drain",
  "Membuangnya ke pot tanaman": "Dump it in a plant pot",
  "Menyiramkannya ke sumur resapan": "Pour it into an infiltration well",

  "Mengapa menjaga kebersihan pantai sangat penting bagi kehidupan laut?": "Why is keeping beaches clean vital for marine life?",
  "Mencegah sampah plastik merusak terumbu karang dan ekosistem pesisir": "Prevents plastic waste from damaging coral reefs and coastal ecosystems",
  "Agar sampah pantai terbawa ke tengah laut": "So beach trash drifts into the open sea",
  "Membuat air laut menjadi keruh": "Makes seawater murky",
  "Mengurangi populasi ikan pesisir": "Reduces coastal fish populations",

  "Apa yang dimaksud dengan 'hemat energi' di rumah?": "What does 'energy conservation' at home mean?",
  "Menggunakan energi listrik dan bahan bakar seperlunya secara efisien": "Using electricity and fuel efficiently only as needed",
  "Menyalakan semua peralatan elektronik sepanjang hari": "Keeping all electronics on all day",
  "Membiarkan AC menyala saat pintu terbuka": "Leaving AC on with doors open",
  "Menggunakan lampu berdaya besar tanpa perlu": "Using high-wattage bulbs unnecessarily",

  "Mengapa gotong royong membersihkan lingkungan berdampak jangka panjang?": "Why does communal clean-up have long-term impact?",
  "Menumbuhkan rasa memiliki bersama dan menjaga keberlanjutan kebersihan wilayah": "Builds shared ownership and sustains neighborhood cleanliness",
  "Hanya dilakukan sekali lalu dilupakan": "Done once and forgotten",
  "Menambah perselisihan warga": "Increases resident disputes",
  "Membuat lingkungan cepat kotor kembali": "Makes the area dirty again quickly",

  "Apa dampak positif penggunaan lampu LED dibanding lampu pijar lama?": "What is a positive impact of LED bulbs compared to old incandescent bulbs?",
  "Lebih hemat energi listrik dan memiliki umur pakai lebih panjang": "More energy-efficient and has a longer lifespan",
  "Lebih boros energi dan cepat panas": "Uses more energy and heats up fast",
  "Menghasilkan lebih banyak limbah panas": "Produces more heat waste",
  "Tidak dapat menghemat daya": "Cannot save power",

  "Mengapa kita perlu menjaga kebersihan mata air dan sumber air pegunungan?": "Why must we keep springs and mountain water sources clean?",
  "Menjadi hulu kehidupan dan sumber air bersih bagi masyarakat luas": "They are headwaters of life and clean water sources for communities",
  "Agar mata air mengering pada musim kemarau": "So springs dry up in dry season",
  "Supaya air tercemar kotoran": "So water gets polluted by dirt",
  "Untuk merusak habitat sekitar mata air": "To damage habitats around springs",

  "Bagaimana sikap bijak saat mendapati teman menyia-nyiakan makanan di kantin?": "What is a wise attitude when seeing a friend waste food in the canteen?",
  "Mengingatkan dengan baik agar mengambil makanan secukupnya dan menghabiskannya": "Kindly remind them to take only enough and finish it",
  "Ikut membuang makanan yang masih layak": "Join throwing away edible food",
  "Mencela dengan kata-kata kasar": "Criticize with harsh words",
  "Membiarkannya menjadi kebiasaan buruk": "Let it become a bad habit",

  "Apa hubungan antara menjaga kebersihan lingkungan dan kesehatan masyarakat?": "What is the connection between environmental cleanliness and public health?",
  "Lingkungan bersih menekan risiko penyakit menular dan meningkatkan kualitas hidup": "Clean environments lower infectious disease risk and improve quality of life",
  "Lingkungan kotor menyehatkan tubuh": "Dirty environments make bodies healthy",
  "Kebersihan tidak berpengaruh pada kesehatan": "Cleanliness has no effect on health",
  "Kuman berkembang baik di tempat bersih": "Germs thrive in clean places",

  "Mengapa pendidikan lingkungan hidup penting bagi generasi muda?": "Why is environmental education important for young generations?",
  "Membekali pengetahuan dan sikap tanggung jawab melestarikan bumi masa depan": "Equips knowledge and responsibility to preserve Earth for the future",
  "Agar generasi muda mengabaikan alam": "So youth ignore nature",
  "Untuk menambah beban hafalan tanpa aksi": "To add memorization without action",
  "Agar sumber daya cepat habis": "So resources run out fast",

  "Apa wujud nyata kepedulian lingkungan di tingkat keluarga?": "What is a concrete form of environmental care at the family level?",
  "Memilah sampah, menghemat air dan listrik, serta merawat tanaman bersama": "Sorting waste, saving water and electricity, and tending plants together",
  "Membebankan kebersihan hanya pada satu orang": "Putting cleaning duty on one person only",
  "Membuang sampah di luar pagar": "Throwing trash outside the fence",
  "Menggunakan air secara berlebihan": "Using water excessively",

  // Hard (1-54)
  "Gas rumah kaca utama yang meningkat akibat pembakaran bahan bakar fosil dan deforestasi adalah...": "The main greenhouse gas rising due to fossil fuel burning and deforestation is...",
  "Karbon dioksida (CO2)": "Carbon dioxide (CO2)",
  "Gas mulia helium (He)": "Noble gas helium (He)",
  "Gas neon (Ne)": "Neon gas (Ne)",
  "Oksigen murni (O2) berlebih": "Excess pure oxygen (O2)",

  "Apa yang dimaksud dengan 'eutrofikasi' pada perairan danau atau waduk?": "What is meant by 'eutrophication' in lakes or reservoirs?",
  "Pengayaan nutrien berlebih yang memicu ledakan populasi alga (algal bloom) dan menurunkan oksigen terlarut": "Excess nutrient enrichment triggering algal blooms and lowering dissolved oxygen",
  "Proses penguapan air laut menjadi awan": "Evaporation of seawater into clouds",
  "Pembentukan lapisan batuan sedimen dasar": "Formation of bottom sediment rock layers",
  "Penyaringan air secara alami oleh kerikil": "Natural water filtering by gravel",

  "Mengapa ekosistem lahan gambut tropis harus dijaga agar tetap basah (rewetting)?": "Why must tropical peatland ecosystems be kept wet (rewetting)?",
  "Mencegah kebakaran lahan gambut dan pelepasan simpanan karbon dalam jumlah besar ke atmosfer": "Prevents peat fires and massive release of stored carbon into the atmosphere",
  "Agar lahan gambut mudah terbakar saat kemarau": "So peatlands burn easily in dry season",
  "Agar gambut kehilangan kemampuan menyimpan air": "So peat loses water-holding capacity",
  "Untuk mempercepat pengeringan tanah gambut": "To speed up peat soil drying",

  "Apa risiko ekologis utama dari fragmentasi dan pencemaran mikroplastik di perairan?": "What is a key ecological risk of microplastic fragmentation and pollution in waters?",
  "Dapat tertelan organisme akuatik, terakumulasi dalam jaringan, dan masuk ke rantai makanan": "Can be ingested by aquatic organisms, accumulate in tissues, and enter food chains",
  "Selalu berubah menjadi oksigen bebas": "Always turns into free oxygen",
  "Menjadi pakan utama yang menyehatkan ikan": "Becomes healthy staple feed for fish",
  "Menghilangkan seluruh zat pencemar di laut": "Removes all pollutants in oceans",

  "Apa tujuan utama penyusunan Analisis Mengenai Dampak Lingkungan (AMDAL)?": "What is the main purpose of preparing an Environmental Impact Assessment (AMDAL)?",
  "Mengidentifikasi, memprakirakan, dan mengelola dampak penting suatu rencana usaha/kegiatan terhadap lingkungan": "Identify, predict, and manage significant environmental impacts of a planned activity",
  "Menghitung jumlah gaji seluruh karyawan": "Calculate all employees' salaries",
  "Menentukan harga jual produk di pasaran": "Set product selling prices in the market",
  "Mengatur jadwal libur tahunan pegawai": "Schedule annual employee holidays",

  "Apa yang dimaksud dengan 'daya dukung lingkungan' (carrying capacity)?": "What is meant by environmental 'carrying capacity'?",
  "Kemampuan lingkungan hidup mendukung perikehidupan manusia, makhluk hidup lain, dan keseimbangannya": "Environment's ability to support human life, other organisms, and their balance",
  "Kapasitas maksimum gedung bertingkat di kota": "Maximum capacity of city high-rises",
  "Kecepatan rata-rata angin muson": "Average monsoon wind speed",
  "Jumlah total kendaraan bermotor di jalan": "Total number of motor vehicles on roads",

  "Mengapa koridor satwa liar (wildlife corridor) sangat diperlukan di lanskap terfragmentasi?": "Why are wildlife corridors needed in fragmented landscapes?",
  "Menghubungkan kantong-kantong habitat yang terpisah agar satwa dapat bermigrasi dan menjaga aliran gen": "Connects isolated habitat patches so wildlife can migrate and maintain gene flow",
  "Membatasi pergerakan seluruh satwa liar": "Restricts all wildlife movement",
  "Menggantikan seluruh hutan dengan jalan tol": "Replaces all forests with toll roads",
  "Memperluas area tambang terbuka": "Expands open-pit mining areas",

  "Apa perbedaan mendasar antara 'mitigasi' dan 'adaptasi' perubahan iklim?": "What is the fundamental difference between climate change 'mitigation' and 'adaptation'?",
  "Mitigasi menekan emisi/meningkatkan serapan karbon; adaptasi menyesuaikan sistem agar tahan terhadap dampaknya": "Mitigation cuts emissions/boosts carbon sinks; adaptation adjusts systems to withstand impacts",
  "Mitigasi berarti mengabaikan perubahan iklim": "Mitigation means ignoring climate change",
  "Adaptasi berarti menambah emisi gas rumah kaca": "Adaptation means increasing greenhouse gas emissions",
  "Keduanya berarti menghentikan rotasi bumi": "Both mean stopping Earth's rotation",

  "Mengapa pembakaran sampah terbuka (open burning) berbahaya bagi kesehatan dan iklim?": "Why is open burning of waste harmful to health and climate?",
  "Melepaskan partikulat halus (PM2.5), dioksin, furan, dan karbon hitam yang merusak paru serta iklim": "Releases fine particulates (PM2.5), dioxins, furans, and black carbon harming lungs and climate",
  "Menghilangkan seluruh senyawa beracun di udara": "Removes all toxic compounds from air",
  "Menjadikan udara di sekitar steril dari kuman": "Makes surrounding air germ-free",
  "Menambah kesuburan air sungai di dekatnya": "Increases nearby river water fertility",

  "Apa fungsi ekologis penting ekosistem hutan mangrove di wilayah pesisir?": "What is an important ecological function of coastal mangrove ecosystems?",
  "Meredam energi gelombang, menahan abrasi, menyimpan karbon biru, dan menjadi habitat asuhan biota laut": "Dampens wave energy, prevents abrasion, stores blue carbon, and nurses marine life",
  "Mempercepat pengikisan garis pantai": "Speeds up shoreline erosion",
  "Menghilangkan seluruh endapan lumpur pesisir": "Removes all coastal mud deposits",
  "Mengurangi tempat berlindung ikan dan udang": "Reduces shelter for fish and shrimp",

  "Mengapa kegiatan restorasi ekosistem sebaiknya mengutamakan spesies asli/lokal (native species)?": "Why should ecosystem restoration prioritize native species?",
  "Lebih beradaptasi dengan iklim dan tanah setempat serta mendukung jaring makanan lokal tanpa menjadi invasif": "Better adapted to local climate/soil and supports local food webs without becoming invasive",
  "Agar seluruh ekosistem seragam tanpa variasi": "So all ecosystems look identical without variation",
  "Supaya spesies asing mendominasi dan menyingkirkan spesies lokal": "So alien species dominate and replace native ones",
  "Untuk menurunkan keanekaragaman hayati": "To lower biodiversity",

  "Apa yang dimaksud dengan 'polutan udara sekunder'?": "What is meant by a 'secondary air pollutant'?",
  "Polutan yang terbentuk di atmosfer melalui reaksi kimia antarpolutan primer atau cahaya matahari": "Pollutants formed in the atmosphere via chemical reactions of primary pollutants or sunlight",
  "Polutan yang keluar langsung dari satu cerobong asap": "Pollutants coming straight from one smokestack",
  "Butiran pasir kasar di tepi pantai": "Coarse sand grains on a beach",
  "Uap air murni tanpa zat campuran": "Pure water vapor without mixtures",

  "Bagaimana meningkatnya permukaan kedap air (aspal/beton) memengaruhi hidrologi perkotaan?": "How does increasing impervious surfaces (asphalt/concrete) affect urban hydrology?",
  "Menurunkan infiltrasi air ke tanah dan meningkatkan limpasan permukaan (surface runoff) serta risiko banjir": "Lowers soil infiltration and increases surface runoff and flood risk",
  "Meningkatkan penyerapan air tanah secara drastis": "Drastically boosts groundwater absorption",
  "Menghilangkan seluruh limpasan air hujan": "Eliminates all rainwater runoff",
  "Menghentikan terjadinya hujan di kota": "Stops rain from falling in the city",

  "Apa makna prinsip 'polluter pays' (pencemar membayar) dalam kebijakan lingkungan?": "What does the 'polluter pays' principle mean in environmental policy?",
  "Pihak yang menyebabkan pencemaran bertanggung jawab menanggung biaya pencegahan, penanggulangan, dan pemulihan": "Those causing pollution bear the cost of prevention, control, and restoration",
  "Biaya pemulihan dibebankan sepenuhnya kepada alam": "Restoration cost is borne entirely by nature",
  "Pencemaran tidak perlu ditangani siapa pun": "Pollution need not be handled by anyone",
  "Seluruh kerugian ditanggung sendiri oleh korban": "All losses are borne solely by victims",

  "Mengapa keanekaragaman genetik dalam suatu populasi spesies sangat penting?": "Why is genetic diversity within a species population important?",
  "Meningkatkan peluang populasi beradaptasi menghadapi perubahan lingkungan dan penyakit": "Increases chances of adapting to environmental changes and diseases",
  "Membuat seluruh individu memiliki gen identik": "Makes all individuals have identical genes",
  "Menghilangkan kemampuan bereproduksi": "Removes ability to reproduce",
  "Selalu menyebabkan kepunahan seketika": "Always causes instant extinction",

  "Apa yang dimaksud dengan 'hipoksia' atau 'zona mati' (dead zone) di perairan?": "What is meant by 'hypoxia' or a 'dead zone' in aquatic environments?",
  "Kondisi kadar oksigen terlarut sangat rendah sehingga organisme akuatik sulit bertahan hidup": "Very low dissolved oxygen levels where aquatic organisms struggle to survive",
  "Kondisi air yang kelebihan oksigen murni": "Water with excess pure oxygen",
  "Wilayah laut yang sangat dangkal dan jernih": "Very shallow and clear ocean area",
  "Sungai yang mengalir sangat deras tanpa endapan": "Fast-flowing river with no sediment",

  "Mengapa penangkapan ikan dengan bom, racun, atau pukat harimau merusak keberlanjutan laut?": "Why does fishing with bombs, poison, or trawls harm marine sustainability?",
  "Mematikan biota non-target, merusak terumbu karang, dan memutus siklus regenerasi stok ikan": "Kills non-target life, damages coral reefs, and breaks fish stock regeneration",
  "Menambah populasi terumbu karang dengan cepat": "Rapidly increases coral reef populations",
  "Membersihkan dasar laut dari lumpur berlebih": "Cleans excess mud from the seabed",
  "Menjaga keseimbangan rantai makanan laut": "Maintains marine food chain balance",

  "Apa peran 'karbon biru' (blue carbon) pada ekosistem pesisir seperti mangrove, lamun, dan rawa asin?": "What is the role of 'blue carbon' in coastal ecosystems like mangroves, seagrass, and salt marshes?",
  "Menyerap dan menyimpan karbon dalam sedimen dan biomassa dengan laju tinggi per satuan luas": "Absorbs and stores carbon in sediment and biomass at high rates per unit area",
  "Melepaskan gas beracun setiap jam": "Releases toxic gas every hour",
  "Meningkatkan suhu permukaan laut secara langsung": "Directly raises sea surface temperature",
  "Menghilangkan habitat biota pesisir": "Eliminates coastal wildlife habitats",

  "Apa yang dimaksud dengan 'efek pulau panas perkotaan' (urban heat island)?": "What is meant by the 'urban heat island' effect?",
  "Kondisi suhu kawasan perkotaan lebih tinggi dibanding wilayah pedesaan di sekitarnya akibat tutupan bangunan dan minim vegetasi": "Urban areas being warmer than surrounding rural areas due to buildings and low vegetation",
  "Pulau kecil yang berada di tengah kawah gunung api": "Small island inside a volcanic crater",
  "Penurunan suhu ekstrem di daerah tropis": "Extreme temperature drop in tropics",
  "Fenomena turunnya salju di kawasan pesisir": "Snowfall occurring on coastlines",

  "Mengapa 'bioakumulasi' dan 'biomagnifikasi' zat beracun berbahaya bagi predator puncak?": "Why are 'bioaccumulation' and 'biomagnification' of toxins dangerous to apex predators?",
  "Konsentrasi zat beracun meningkat semakin tinggi pada tingkat trofik yang lebih atas dalam rantai makanan": "Toxin concentrations become higher at upper trophic levels in food chains",
  "Zat beracun menghilang otomatis di tubuh predator": "Toxins vanish automatically in predators",
  "Predator puncak kebal terhadap segala racun": "Apex predators are immune to all toxins",
  "Rantai makanan menjadi lebih stabil dan sehat": "Food chains become more stable and healthy",

  "Apa tujuan utama 'daur ulang tertutup' (closed-loop recycling)?": "What is the main goal of 'closed-loop recycling'?",
  "Mengolah limbah suatu material menjadi produk baru dengan kualitas serupa tanpa menurunkan mutu material secara drastis": "Processing waste material into similar-quality products without sharp quality loss",
  "Membakar sampah menjadi abu tanpa sisa": "Burning trash to ash with no residue",
  "Menimbun sampah di lahan terbuka": "Burying waste in open land",
  "Mencampur limbah B3 dengan sampah organik": "Mixing hazardous waste with organic waste",

  "Mengapa alih fungsi lahan pertanian produktif menjadi kawasan terbangun secara tidak terkendali berisiko?": "Why is uncontrolled conversion of productive farmland into built-up areas risky?",
  "Mengancam ketahanan pangan lokal dan mengurangi daerah resapan air serta ruang terbuka": "Threatens local food security and reduces water infiltration and open green space",
  "Menambah luas panen padi secara otomatis": "Automatically increases rice harvest area",
  "Menyuburkan tanah pertanian di sekitarnya": "Fertilizies surrounding farmland",
  "Menurunkan kebutuhan pangan penduduk": "Lowers population food demand",

  "Apa manfaat penerapan 'pertanian berkelanjutan' (sustainable agriculture)?": "What is the benefit of applying 'sustainable agriculture'?",
  "Memenuhi kebutuhan pangan saat ini dengan menjaga kesuburan tanah, keanekaragaman hayati, dan air untuk masa depan": "Meets current food needs while protecting soil fertility, biodiversity, and water for the future",
  "Menguras unsur hara tanah hingga tandus": "Depleting soil nutrients until barren",
  "Menggunakan bahan kimia sebanyak mungkin tanpa batas": "Using unlimited chemicals",
  "Menghilangkan seluruh organisme tanah": "Eliminating all soil organisms",

  "Apa dampak ekologis dari pencemaran logam berat seperti merkuri (Hg) atau timbal (Pb)?": "What is the ecological impact of heavy metal pollution like mercury (Hg) or lead (Pb)?",
  "Bersifat persisten, toksik bagi sistem saraf dan organ tubuh, serta sulit terurai secara biologis": "Persistent, toxic to nervous systems and organs, and resistant to biodegradation",
  "Mudah menguap menjadi nutrisi tanaman": "Easily evaporates into plant nutrients",
  "Menyehatkan jaringan saraf makhluk hidup": "Makes nerve tissues healthy",
  "Menjernihkan air minum secara alami": "Naturally purifies drinking water",

  "Mengapa 'pengomposan aerobik' perlu disertai pembalikan atau aerasi yang cukup?": "Why does 'aerobic composting' need sufficient turning or aeration?",
  "Menyediakan oksigen bagi mikroba pengurai aerob sehingga proses berjalan cepat dan minim bau busuk akibat pembusukan anaerob": "Supplies oxygen to aerobic microbes for fast composting with minimal foul odor",
  "Agar kompos berubah menjadi plastik": "So compost turns into plastic",
  "Untuk menghentikan aktivitas mikroorganisme": "To stop microorganism activity",
  "Supaya air lindi tidak terbentuk sama sekali": "So leachate never forms at all",

  "Apa yang dimaksud dengan 'ekosistem riparia' (riparian zone)?": "What is meant by a 'riparian zone'?",
  "Zona peralihan di sepanjang tepi sungai atau badan air yang berfungsi menyaring polutan dan menstabilkan tebing": "Transition zone along riverbanks/waterways that filters pollutants and stabilizes banks",
  "Gurun pasir yang kering kerontang": "Bone-dry sand desert",
  "Pusat perbelanjaan di tengah kota": "Shopping mall in city center",
  "Lapisan es di puncak pegunungan": "Ice cap on mountain peaks",

  "Mengapa 'analisis siklus hidup' (life cycle assessment / LCA) penting dalam menilai produk ramah lingkungan?": "Why is 'life cycle assessment (LCA)' important in evaluating eco-friendly products?",
  "Menilai dampak lingkungan suatu produk sejak pengambilan bahan baku, produksi, distribusi, penggunaan, hingga akhir pakainya": "Assesses environmental impacts from raw materials, production, distribution, use, to end of life",
  "Hanya menilai warna kemasan produk": "Only evaluates packaging color",
  "Menghitung keuntungan penjualan satu hari": "Calculates one-day sales profit",
  "Mengabaikan tahap pembuangan akhir produk": "Ignores product disposal stage",

  "Apa dampak kerusakan terumbu karang terhadap ekosistem laut dan pesisir?": "What is the impact of coral reef damage on marine and coastal ecosystems?",
  "Hilangnya habitat ribuan spesies laut serta berkurangnya perlindungan pantai dari gelombang dan abrasi": "Loss of habitat for thousands of marine species and less coastal protection from waves/erosion",
  "Bertambahnya populasi ikan karang secara pesat": "Rapidly increases coral fish populations",
  "Gelombang laut menjadi semakin tenang": "Ocean waves become calmer",
  "Meningkatnya keanekaragaman hayati terumbu": "Increases reef biodiversity",

  "Mengapa pengelolaan sampah berbasis 'tanggung jawab produsen yang diperluas' (Extended Producer Responsibility / EPR) penting?": "Why is 'Extended Producer Responsibility (EPR)' important in waste management?",
  "Mendorong produsen merancang kemasan yang mudah didaur ulang dan ikut bertanggung jawab atas pascakonsumsinya": "Encourages recyclable packaging design and producer responsibility after consumption",
  "Membebaskan produsen dari tanggung jawab limbah kemasan": "Exempts producers from packaging waste responsibility",
  "Menambah timbunan sampah di TPA": "Increases landfill waste piles",
  "Melarang kegiatan daur ulang di masyarakat": "Bans community recycling",

  "Apa makna 'keseimbangan ekologi' (ecological balance) dalam pandangan kelestarian lingkungan?": "What does 'ecological balance' mean in environmental conservation?",
  "Interaksi harmonis antara komponen biotik dan abiotik yang menjaga keberlangsungan kehidupan di bumi": "Harmonious interaction between biotic and abiotic components sustaining life on Earth",
  "Dominasi satu spesies dengan memusnahkan yang lain": "One species dominating by wiping out others",
  "Eksploitasi sumber daya tanpa batas": "Unlimited resource exploitation",
  "Penghentian siklus air dan udara": "Stopping water and air cycles",

  "Bagaimana pencemaran cahaya (light pollution) buatan di malam hari dapat memengaruhi satwa?": "How can artificial night-time light pollution affect wildlife?",
  "Mengganggu navigasi migrasi burung, ritme sirkadian, serta pola makan dan reproduksi satwa malam": "Disrupts bird migration navigation, circadian rhythms, and nocturnal feeding/reproduction",
  "Membantu burung bermigrasi lebih akurat": "Helps birds migrate more accurately",
  "Menyehatkan tidur seluruh satwa nokturnal": "Improves sleep of all nocturnal animals",
  "Tidak memengaruhi perilaku hewan apa pun": "Does not affect any animal behavior",

  "Mengapa konservasi daerah tangkapan air (catchment area) di hulu sangat menentukan ketersediaan air di hilir?": "Why does conserving upstream catchment areas determine downstream water availability?",
  "Hulu yang terjaga menyimpan dan mengatur aliran air secara berkelanjutan untuk kebutuhan wilayah di hilir": "Protected upstream areas store and regulate sustainable water flow for downstream needs",
  "Hulu tidak berhubungan dengan ketersediaan air di hilir": "Upstream has no link to downstream water",
  "Hulu selalu mengeringkan wilayah hilir": "Upstream always dries out downstream",
  "Air di hilir muncul tanpa proses hidrologi": "Downstream water appears without hydrology",

  "Apa peran tanah sehat yang kaya bahan organik dalam menghadapi perubahan iklim?": "What is the role of healthy organic-rich soil in facing climate change?",
  "Menyimpan karbon organik tanah, meningkatkan retensi air, dan menjaga produktivitas tanaman": "Stores soil organic carbon, boosts water retention, and sustains crop productivity",
  "Melepaskan seluruh karbon ke udara": "Releases all carbon into the air",
  "Membuat tanah keras dan kedap air": "Makes soil hard and impermeable",
  "Menurunkan kesuburan lahan secara permanen": "Permanently lowers land fertility",

  "Mengapa pembuangan limbah elektronik (e-waste) secara sembarangan sangat berisiko?": "Why is dumping electronic waste (e-waste) carelessly very risky?",
  "Mengandung logam berat dan zat berbahaya seperti timbal, kadmium, serta merkuri yang mencemari tanah dan air": "Contains heavy metals and toxins like lead, cadmium, and mercury polluting soil and water",
  "Dapat langsung dimakan hewan ternak": "Can be eaten directly by livestock",
  "Menjadi pupuk kompos terbaik dalam sepekan": "Becomes best compost in a week",
  "Tidak mengandung bahan kimia apa pun": "Contains no chemicals at all",

  "Apa tujuan penetapan kawasan konservasi atau hutan lindung?": "What is the purpose of designating conservation areas or protected forests?",
  "Melindungi sistem penyangga kehidupan, pengatur tata air, pencegahan banjir/erosi, dan plasma nutfah": "Protects life-support systems, water regulation, flood/erosion prevention, and germplasm",
  "Membuka akses penebangan kayu komersial secara bebas": "Opens unrestricted commercial logging",
  "Menjadikannya lokasi pembuangan limbah industri": "Turns them into industrial waste dumps",
  "Menghapus habitat satwa endemik": "Removes endemic wildlife habitats",

  "Bagaimana 'zero waste' (minim sampah / nol limbah) dipahami secara realistis dalam praktik sehari-hari?": "How is 'zero waste' realistically understood in daily practice?",
  "Meminimalkan timbulan sampah sejak hulu, memilah, menggunakan kembali, dan mendaur ulang agar seminimal mungkin berakhir di TPA": "Minimizing waste at source, sorting, reusing, and recycling so minimal waste reaches landfills",
  "Menghasilkan sampah sebanyak mungkin lalu membakarnya": "Generating maximum trash and burning it",
  "Mengabaikan pemilahan sampah di rumah": "Ignoring household waste sorting",
  "Menganggap sampah tidak perlu dikurangi": "Thinking waste need not be reduced",

  "Apa dampak penurunan muka air tanah (land subsidence) di kawasan pesisir dan perkotaan?": "What is the impact of land subsidence in coastal and urban areas?",
  "Penurunan permukaan tanah yang memperparah rob/banjir pesisir dan merusak struktur bangunan": "Sinking ground worsens coastal tidal flooding and damages building structures",
  "Naiknya permukaan tanah secara merata": "Evenly rising ground elevation",
  "Hilangnya banjir rob di wilayah pesisir": "Eliminates coastal tidal floods",
  "Menguatnya fondasi bangunan secara otomatis": "Automatically strengthens building foundations",

  "Mengapa spesies invasif asing (invasive alien species) dapat mengancam keanekaragaman hayati lokal?": "Why can invasive alien species threaten local biodiversity?",
  "Dapat berkompetisi secara agresif, memangsa, atau membawa penyakit yang menekan spesies asli setempat": "Can compete aggressively, prey on, or carry diseases that suppress native species",
  "Selalu bekerja sama tanpa merugikan spesies lokal": "Always cooperate without harming native species",
  "Menambah jumlah spesies asli di habitat tersebut": "Increases native species count in the habitat",
  "Menyembuhkan semua penyakit tumbuhan lokal": "Cures all local plant diseases",

  "Apa manfaat penerapan 'green building' (bangunan hijau) bagi lingkungan?": "What is the benefit of applying 'green building' practices for the environment?",
  "Mengurangi konsumsi energi, penggunaan air bersih, dan limbah konstruksi serta meningkatkan kualitas udara dalam ruang": "Reduces energy, clean water, and construction waste while improving indoor air quality",
  "Meningkatkan pemborosan listrik dan air": "Increases electricity and water waste",
  "Memperbanyak limbah bangunan yang beracun": "Increases toxic building waste",
  "Menghilangkan ventilasi dan pencahayaan alami": "Removes ventilation and natural lighting",

  "Mengapa pemantauan kualitas air sungai perlu memperhatikan parameter seperti BOD, COD, pH, dan oksigen terlarut (DO)?": "Why should river water quality monitoring check parameters like BOD, COD, pH, and dissolved oxygen (DO)?",
  "Untuk mengetahui tingkat pencemaran bahan organik dan kemampuan perairan menopang kehidupan organisme akuatik": "To assess organic pollution levels and water's ability to support aquatic organisms",
  "Untuk mengukur kedalaman laut terdalam": "To measure the deepest ocean depth",
  "Untuk menentukan warna cat jembatan sungai": "To choose river bridge paint colors",
  "Untuk menghitung jumlah perahu yang lewat": "To count passing boats",

  "Apa yang dimaksud dengan 'jasa ekosistem' (ecosystem services)?": "What is meant by 'ecosystem services'?",
  "Manfaat langsung maupun tidak langsung yang diperoleh manusia dari ekosistem, seperti penyediaan air bersih, pangan, penyerbukan, dan pengaturan iklim": "Direct and indirect benefits people get from ecosystems, like clean water, food, pollination, and climate regulation",
  "Biaya pajak kendaraan bermotor": "Motor vehicle tax fees",
  "Kerugian akibat membuang sampah sembarangan": "Losses from littering carelessly",
  "Penurunan jumlah pohon di hutan": "Decrease in forest trees",

  "Mengapa penggunaan pupuk kimia sintetis berlebihan dalam jangka panjang dapat merugikan lahan?": "Why can excessive long-term synthetic chemical fertilizer harm farmland?",
  "Dapat menurunkan bahan organik tanah, mengasamkan tanah, dan memicu pencemaran nitrat pada perairan": "Can lower soil organic matter, acidify soil, and trigger nitrate water pollution",
  "Menjadikan tanah semakin kaya mikroba alami secara abadi": "Makes soil permanently richer in natural microbes",
  "Menghilangkan seluruh pencemaran air tanah": "Removes all groundwater pollution",
  "Membuat tanaman tidak pernah terserang hama": "Makes crops never get pests",

  "Bagaimana cara mengurangi 'jejak air' (water footprint) tidak langsung dalam kehidupan sehari-hari?": "How can we reduce our indirect 'water footprint' in daily life?",
  "Mengurangi pemborosan pangan dan produk berintensitas air tinggi serta menggunakan air secara efisien": "Reduce food waste and water-intensive products while using water efficiently",
  "Membiarkan keran terbuka saat mencuci tangan": "Leave taps running while washing hands",
  "Membuang makanan layak makan secara rutin": "Throw away edible food regularly",
  "Mengabaikan kebocoran pipa air": "Ignore water pipe leaks",

  "Apa peran penting penyerbuk (polinator) seperti lebah, kupu-kupu, dan kelelawar bagi ekosistem?": "What is an important role of pollinators like bees, butterflies, and bats in ecosystems?",
  "Membantu penyerbukan tanaman berbunga dan tanaman pangan sehingga menjaga produksi buah, biji, dan keanekaragaman hayati": "Pollinate flowering and food crops, sustaining fruit, seed production, and biodiversity",
  "Merusak seluruh bunga di taman": "Damage all flowers in gardens",
  "Menyebarkan limbah plastik ke hutan": "Spread plastic waste into forests",
  "Menghambat pertumbuhan buah dan biji": "Hinder fruit and seed growth",

  "Mengapa pengelolaan sampah di Tempat Pemrosesan Akhir (TPA) sebaiknya beralih dari open dumping ke sanitary/controlled landfill dan pemilahan?": "Why should landfill waste management shift from open dumping to sanitary/controlled landfills and sorting?",
  "Mengurangi pencemaran air lindi (leachate), bau, emisi gas metana (CH4), dan risiko longsor sampah": "Reduces leachate pollution, odor, methane (CH4) emissions, and waste landslide risks",
  "Agar sampah menumpuk tanpa kendali": "So trash piles up uncontrollably",
  "Untuk meningkatkan emisi gas rumah kaca": "To increase greenhouse gas emissions",
  "Supaya lalat dan hama berkembang pesat": "So flies and pests multiply rapidly",

  "Apa yang dimaksud dengan 'pembangunan berkelanjutan' (sustainable development)?": "What is meant by 'sustainable development'?",
  "Pembangunan yang memenuhi kebutuhan generasi sekarang tanpa mengurangi kemampuan generasi mendatang memenuhi kebutuhannya": "Development meeting present needs without compromising future generations' ability to meet theirs",
  "Pembangunan yang menghabiskan seluruh sumber daya hari ini": "Development exhausting all resources today",
  "Menghentikan seluruh aktivitas ekonomi tanpa perencanaan": "Stopping all economic activity without planning",
  "Mengutamakan keuntungan jangka pendek dengan merusak alam": "Prioritizing short-term profit by harming nature",

  "Mengapa pemulihan lahan terdegradasi atau bekas tambang memerlukan reklamasi dan revegetasi terencana?": "Why does restoring degraded or former mining land need planned reclamation and revegetation?",
  "Menstabilkan permukaan tanah, mengendalikan erosi dan air asam/limbah, serta memulihkan tutupan vegetasi": "Stabilizes ground surfaces, controls erosion and acid/waste runoff, and restores vegetation cover",
  "Membiarkan lubang galian terbuka berbahaya selamanya": "Leaving hazardous open pits forever",
  "Menambah pencemaran air di sekitar lokasi": "Increasing water pollution near the site",
  "Menghilangkan seluruh potensi kehidupan tumbuhan": "Eliminating all plant life potential",

  "Apa dampak pengasaman laut (ocean acidification) akibat peningkatan penyerapan CO2 oleh air laut?": "What is the impact of ocean acidification from increased CO2 absorption by seawater?",
  "Menurunkan pH air laut dan menyulitkan organisme pembentuk cangkang serta terumbu karang membangun kalsium karbonat": "Lowers ocean pH and makes it harder for shell-builders and corals to form calcium carbonate",
  "Meningkatkan kadar kalsium terumbu karang secara pesat": "Rapidly increases coral calcium levels",
  "Menjadikan air laut tawar sepenuhnya": "Makes seawater completely fresh",
  "Menghilangkan seluruh gelombang laut": "Eliminates all ocean waves",

  "Mengapa menjaga kelestarian hutan hujan tropis sangat penting bagi iklim global?": "Why is preserving tropical rainforests vital for the global climate?",
  "Menyimpan cadangan karbon dalam jumlah besar, menjaga siklus air regional, dan melindungi keanekaragaman hayati tertinggi": "Stores huge carbon reserves, maintains regional water cycles, and protects top biodiversity",
  "Melepaskan panas berlebih ke seluruh dunia": "Releases excess heat worldwide",
  "Menghentikan hujan di seluruh benua": "Stops rain across continents",
  "Mengurangi keanekaragaman hayati bumi": "Reduces Earth's biodiversity",

  "Apa yang dimaksud dengan 'emisi gas rumah kaca' (greenhouse gas emissions)?": "What is meant by 'greenhouse gas emissions'?",
  "Pelepasan gas-gas ke atmosfer yang memerangkap panas radiasi infra merah sehingga memicu pemanasan global": "Release of gases into the atmosphere trapping infrared heat and driving global warming",
  "Gas oksigen yang dikeluarkan tumbuhan saat fotosintesis": "Oxygen gas released by plants in photosynthesis",
  "Udara bersih di puncak pegunungan": "Clean air on mountain peaks",
  "Uap air murni dari embun pagi": "Pure water vapor from morning dew",

  "Mengapa kolaborasi lintas pihak (pemerintah, sekolah, masyarakat, dan dunia usaha) diperlukan dalam pelestarian lingkungan?": "Why is multi-stakeholder collaboration (government, schools, communities, business) needed for conservation?",
  "Masalah lingkungan bersifat lintas batas dan kompleks sehingga memerlukan tanggung jawab dan aksi bersama": "Environmental issues cross boundaries and are complex, requiring shared responsibility and action",
  "Agar tanggung jawab dibebankan pada satu pihak saja": "So responsibility falls on one party only",
  "Untuk memperumit penanganan sampah": "To complicate waste handling",
  "Supaya kebijakan lingkungan tidak berjalan": "So environmental policies fail",

  "Apa manfaat penggunaan kompos matang dibanding pupuk kimia sintetis berlebih bagi struktur tanah?": "What is the benefit of mature compost over excess synthetic chemical fertilizer for soil structure?",
  "Memperbaiki agregasi tanah, meningkatkan kapasitas menahan air dan udara, serta mendukung mikroba menguntungkan": "Improves soil aggregation, boosts water and air holding capacity, and supports beneficial microbes",
  "Merusak struktur pori tanah dalam waktu singkat": "Damages soil pore structure quickly",
  "Menyebabkan tanah mengeras seperti batu": "Makes soil harden like stone",
  "Membunuh seluruh mikroorganisme tanah": "Kills all soil microorganisms",

  "Mengapa pengurangan limbah kemasan sekali pakai di hulu lebih efektif dibanding hanya mengandalkan pembersihan di hilir?": "Why is reducing single-use packaging upstream more effective than relying only on downstream cleanup?",
  "Mencegah sampah terbentuk sejak awal sehingga mengurangi beban pengangkutan, pengolahan, dan pencemaran lingkungan": "Prevents waste at source, reducing transport, treatment burdens, and environmental pollution",
  "Membuat sampah plastik semakin banyak di sungai": "Makes plastic waste increase in rivers",
  "Menghilangkan peran tempat sampah": "Eliminates the role of trash bins",
  "Memboroskan energi pengelolaan limbah": "Wastes waste management energy",

  "Apa peran vegetasi penyaring di sepanjang sempadan sungai atau danau?": "What is the role of filtering vegetation along riverbanks or lakeshores?",
  "Menyerap sebagian nutrien berlebih, sedimen, dan polutan sebelum masuk ke badan air utama": "Absorbs excess nutrients, sediment, and pollutants before entering main water bodies",
  "Menambah tumpukan sampah langsung ke sungai": "Adds trash piles directly into rivers",
  "Menyumbat aliran sungai secara sengaja": "Intentionally blocks river flow",
  "Meningkatkan pencemaran air sungai": "Increases river water pollution",

  "Mengapa kesadaran etika lingkungan (environmental ethics) penting dalam pengambilan keputusan sehari-hari?": "Why is environmental ethics awareness important in everyday decision-making?",
  "Menempatkan alam sebagai amanah yang harus dihormati dan dijaga, bukan sekadar objek eksploitasi tanpa batas": "Treats nature as a trust to respect and protect, not an object for limitless exploitation",
  "Membenarkan perusakan alam demi keuntungan sesaat": "Justifies harming nature for short-term gain",
  "Mengabaikan dampak perbuatan terhadap makhluk lain": "Ignores impacts of actions on other beings",
  "Menghapus rasa tanggung jawab moral": "Removes moral responsibility",

  "Apa yang terjadi jika rantai makanan dalam suatu ekosistem terganggu akibat kepunahan satu kelompok organisme?": "What happens if a food chain in an ecosystem is disrupted by a group's extinction?",
  "Dapat memicu ketidakseimbangan populasi organisme lain dan menurunkan stabilitas ekosistem tersebut": "Can trigger population imbalances in other organisms and lower ecosystem stability",
  "Ekosistem menjadi semakin seimbang tanpa gangguan": "Ecosystem becomes more balanced without disruption",
  "Semua populasi hewan langsung berlipat ganda": "All animal populations double instantly",
  "Tidak ada perubahan pada jaring makanan": "No change in the food web",

  "Mengapa kebiasaan hemat energi dan bijak mengonsumsi barang merupakan bentuk kepedulian iklim?": "Why are saving energy and mindful consumption forms of climate care?",
  "Mengurangi permintaan energi berbasis fosil dan produksi berlebih yang memicu emisi gas rumah kaca": "Lowers fossil fuel demand and overproduction that drive greenhouse gas emissions",
  "Menambah emisi karbon di atmosfer": "Increases atmospheric carbon emissions",
  "Mempercepat pencairan es di kutub": "Speeds up polar ice melting",
  "Memboroskan sumber daya alam": "Wastes natural resources",

  "Apa komitmen paling tepat bagi seorang 'Siswa Gerak Aktif Peduli Lingkungan' (SIGAP) di kehidupan sehari-hari?": "What is the most fitting commitment for an 'Active Student Caring for the Environment' (SIGAP) daily?",
  "Konsisten memilah sampah, menghemat air dan energi, menanam/merawat hijau, serta mengajak sesama menjaga lingkungan": "Consistently sort waste, save water/energy, plant/tend greenery, and invite others to protect nature",
  "Hanya peduli saat ada lomba atau kegiatan tertentu": "Only care during contests or special events",
  "Membuang sampah sembarangan jika tidak ada yang melihat": "Litter when nobody is watching",
  "Mengabaikan kelestarian lingkungan sekitar": "Ignore surrounding environmental conservation",

  "Mengapa menjaga kelestarian bumi merupakan amanah jangka panjang bagi seluruh umat manusia?": "Why is preserving Earth a long-term trust for all humanity?",
  "Bumi adalah tempat tinggal dan sumber kehidupan bersama yang harus diwariskan dalam keadaan layak bagi generasi mendatang": "Earth is our shared home and life source to pass on in livable shape for future generations",
  "Bumi dapat diganti dengan planet lain kapan saja": "Earth can be replaced by another planet anytime",
  "Kerusakan bumi tidak berdampak pada manusia": "Earth's damage does not affect humans",
  "Sumber daya alam tidak pernah terbatas": "Natural resources are never limited",

  "Apa pesan utama gabungan antara sains lingkungan dan nilai dalil tentang menjaga alam?": "What is the main combined message of environmental science and scripture/dalil on caring for nature?",
  "Ilmu membantu kita memahami cara merawat alam dengan tepat, sedangkan nilai moral dan dalil menguatkan tanggung jawab hati untuk menjaganya": "Science helps us care for nature properly, while moral values and dalil strengthen heartfelt responsibility to protect it",
  "Ilmu dan nilai kebaikan saling bertentangan dalam menjaga alam": "Science and moral values conflict in protecting nature",
  "Cukup mengetahui teori tanpa praktik menjaga lingkungan": "Knowing theory without practicing care is enough",
  "Alam tidak perlu dijaga karena akan pulih sendiri tanpa usaha": "Nature needs no care as it recovers without effort"
};

function translateDalilToEn(dalilStr) {
  if (!dalilStr) return '';
  const map = {
    "Dan janganlah kamu membuat kerusakan di bumi setelah (diciptakan) dengan baik.": "And do not cause corruption on the earth after it has been set in order.",
    "Kebersihan itu adalah sebagian dari iman.": "Cleanliness is part of faith.",
    "Tidaklah seorang muslim menanam pohon lalu dimakan burung, manusia, atau hewan melainkan menjadi sedekah baginya.": "Whenever a Muslim plants a tree and a bird, person, or animal eats from it, it counts as charity for them.",
    "Makan dan minumlah, tetapi jangan berlebihan. Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.": "Eat and drink, but do not be excessive. Indeed, Allah does not like those who commit excess.",
    "Menyingkirkan gangguan dari jalan adalah sedekah.": "Removing a harmful object from the path is an act of charity.",
    "Telah tampak kerusakan di darat dan di laut disebabkan karena perbuatan tangan manusia.": "Corruption has appeared on land and sea because of what people's hands have earned.",
    "Sesungguhnya orang-orang yang pemboros itu adalah saudara setan.": "Indeed, the wasteful are brothers of the devils.",
    "Sesungguhnya Allah itu Maha Indah dan menyukai keindahan, Maha Bersih dan menyukai kebersihan.": "Indeed, Allah is Beautiful and loves beauty, Clean and loves cleanliness.",
    "Dan janganlah kamu menghambur-hamburkan (hartamu) secara boros.": "And do not squander your wealth wastefully.",
    "Siapa saja yang menanam tanaman lalu dimakan olehnya, baginya ada pahala sedekah.": "Whoever plants a crop and eats from it earns the reward of charity.",
    "Dan apabila ia berpaling, ia berjalan di bumi untuk mengadakan kerusakan padanya, dan merusak tanam-tanaman dan binatang ternak.": "And when they turn away, they strive throughout the land to cause corruption therein and destroy crops and livestock.",
    "Janganlah kamu berbuat kerusakan di bumi sesudah Allah memperbaikinya.": "Do not spread corruption on the earth after Allah has reformed it.",
    "Iman itu memiliki tujuh puluh lebih cabang, yang paling utama adalah ucapan La ilaha illallah dan yang paling rendah adalah menyingkirkan gangguan dari jalan.": "Faith has over seventy branches; the highest is declaring La ilaha illallah, and the lowest is removing a harmful thing from the road.",
    "Sungguh, Allah tidak menyukai orang yang berlebih-lebihan.": "Indeed, Allah does not like transgressors/those who go to excess.",
    "Tidaklah seorang muslim menanam suatu tanaman melainkan apa yang dimakan darinya menjadi sedekah baginya.": "Whenever a Muslim plants a plant, whatever is eaten from it is charity for them.",
    "Makan dan minumlah, tetapi jangan berlebihan.": "Eat and drink, but do not be excessive.",
    "Seorang wanita masuk neraka karena seekor kucing yang ia kurung hingga mati; ia tidak memberinya makan dan minum serta tidak melepaskannya agar bisa memakan serangga bumi.": "A woman entered the Fire because of a cat she confined until it died; she neither fed/watered it nor let it eat vermin of the earth.",
    "Dan saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.": "And advise one another to truth and advise one another to patience.",
    "Sesungguhnya Allah itu Maha Indah dan menyukai keindahan.": "Indeed, Allah is Beautiful and loves beauty.",
    "Dan janganlah kamu berbuat kerusakan di (muka) bumi. Sungguh, Allah tidak menyukai orang-orang yang berbuat kerusakan.": "And do not seek corruption on the earth. Indeed, Allah does not like corrupters.",
    "Setiap kalian adalah pemimpin dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya.": "Each of you is a shepherd and each is responsible for their flock.",
    "Nafkahkanlah (di jalan Allah) sebagian dari hasil usahamu yang baik-baik.": "Spend from the good things you have earned.",
    "Dan dari air Kami jadikan segala sesuatu yang hidup.": "And from water We made every living thing.",
    "Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa.": "And cooperate in righteousness and piety.",
    "Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu.": "If you are grateful, I will surely increase your favor.",
    "Dan tanah yang baik, tanaman-tanamannya tumbuh subur dengan seizin Allah.": "And good land brings forth its vegetation by permission of its Lord.",
    "Allah tidak menyukai kebinasaan.": "Allah does not like corruption/destruction.",
    "Yaitu (Allah) yang menjadikan api untukmu dari kayu yang hijau, maka seketika itu kamu nyalakan (api) dari kayu itu.": "It is He who produces for you fire from the green tree, and lo! from it you kindle.",
    "Merusak tanam-tanaman dan binatang ternak.": "Destroying crops and livestock.",
    "Dan tiadalah binatang-binatang yang ada di bumi dan burung-burung yang terbang dengan kedua sayapnya, melainkan umat (juga) seperti kamu.": "And there is no creature on earth or bird flying with its wings except that they are communities like you.",
    "Dan Kami turunkan air dari langit menurut suatu ukuran, lalu Kami jadikan air itu menetap di bumi.": "And We send down water from the sky in due measure and settle it in the earth.",
    "Perumpamaan (nafkah yang dikeluarkan oleh) orang-orang yang menafkahkan hartanya di jalan Allah adalah serupa dengan sebutir benih yang menumbuhkan tujuh bulir.": "The example of those who spend in Allah's way is like a seed growing seven spikes.",
    "Melainkan umat (juga) seperti kamu.": "Except that they are communities like you.",
    "Dan Kami turunkan air dari langit menurut suatu ukuran.": "And We send down water from the sky in due measure.",
    "Peliharalah dirimu dan keluargamu dari api neraka.": "Protect yourselves and your families from a Fire.",
    "Dan janganlah kamu berbuat kerusakan di (muka) bumi.": "And do not seek corruption on the earth.",
    "Dan Kami telah menghamparkan bumi dan menjadikan padanya gunung-gunung dan Kami tumbuhkan padanya segala sesuatu menurut ukuran.": "And the earth We have spread out and cast therein mountains and caused to grow therein every balanced thing.",
    "Dan Dia telah menciptakan segala sesuatu, lalu Dia menetapkan ukuran-ukurannya dengan serapi-rapinya.": "And He created each thing and determined its measure precisely.",
    "Dan Allah telah meninggikan langit dan Dia meletakkan neraca (keadilan).": "And the heaven He raised and imposed the balance.",
    "Disebabkan karena perbuatan tangan manusia.": "Because of what people's hands have earned.",
    "Dialah yang menjadikan bumi itu mudah bagi kamu, maka berjalanlah di segala penjurunya dan makanlah sebagian dari rezeki-Nya.": "It is He who made the earth tame for you—so walk among its slopes and eat of His provision.",
    "Dan tiadalah binatang-binatang yang ada di bumi... melainkan umat (juga) seperti kamu.": "And there is no creature on earth... except that they are communities like you.",
    "Maka berjalanlah di segala penjurunya dan makanlah sebagian dari rezeki-Nya.": "So walk among its slopes and eat of His provision.",
    "Dan Kami tumbuhkan padanya segala sesuatu menurut ukuran.": "And We caused to grow therein every balanced thing.",
    "Dan Tuhanmu mewahyukan kepada lebah: Buatlah sarang-sarang di bukit-bukit, di pohon-tanaman kayu, dan di tempat-tempat yang dibikin manusia. Kemudian makanlah dari tiap-tiap (macam) buah-buahan...": "And your Lord inspired the bee: Take for yourselves among the mountains, trees, and structures people build, then eat from all fruits...",
    "Maka berlomba-lombalah kamu dalam kebaikan.": "So race to all that is good."
  };
  let out = dalilStr;
  for (const [idQuote, enQuote] of Object.entries(map)) {
    if (out.includes(idQuote)) {
      out = out.replace(idQuote, enQuote);
      break;
    }
  }
  return out;
}

function localizeText(text) {
  if (!text) return '';
  if (lang !== 'en') return text;
  if (enQuestionMap[text]) return enQuestionMap[text];
  return translateDalilToEn(text);
}

function getLocalizedQuestion(rawQ) {
  if (!rawQ) return null;
  return [
    localizeText(rawQ[0]),
    localizeText(rawQ[1]),
    localizeText(rawQ[2]),
    localizeText(rawQ[3]),
    localizeText(rawQ[4]),
    rawQ[5],
    localizeText(rawQ[6] || '')
  ];
}

/* [PENANDA 3: KONFIGURASI GAME & PENYIMPANAN LOCALSTORAGE] */
const cfg = {
  eco: { total: 50 }
};

let prog = JSON.parse(localStorage.getItem('sigapProgress') || '{"eco":1}');
if (typeof prog !== 'object' || prog === null) prog = { eco: 1 };
prog.eco = Math.max(1, Math.min(50, Number(prog.eco) || 1));
delete prog.pai;
localStorage.setItem('sigapProgress', JSON.stringify(prog));

let playerProgressMap = JSON.parse(localStorage.getItem('sigapPlayerProgress') || '{}');
if (typeof playerProgressMap !== 'object' || playerProgressMap === null) playerProgressMap = {};
localStorage.setItem('sigapPlayerProgress', JSON.stringify(playerProgressMap));

let rawScores = JSON.parse(localStorage.getItem('sigapScores') || '{"eco":[]}');
let scores = {
  eco: Array.isArray(rawScores?.eco) ? rawScores.eco : []
};
localStorage.setItem('sigapScores', JSON.stringify(scores));

/* [PENANDA 4: STATE RUNTIME PERMAINAN] */
let cat = 'eco',
    level = 1,
    qi = 0,
    points = 0,
    correctCount = 0,
    levelAnsweredLog = [],
    elapsed = [],
    remain = 40,
    timer = null,
    locked = false,
    sound = true,
    music = false,
    readerEnabled = localStorage.getItem('sigapReaderEnabled') !== 'false',
    lang = 'id',
    audio,
    playerName = '',
    lastEnteredPlayerKey = '';

/* [PENANDA 5: NAVIGASI HALAMAN, EFEK SUARA & TOAST] */
function show(id) {
  if (id !== 'game') stopQuestionReader();
  $$('.screen').forEach(x => x.classList.remove('active'));
  $('#' + id).classList.add('active');
}

function beep(f = 500, d = .1) {
  if (!sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    let o = audio.createOscillator(),
        g = audio.createGain();
    o.frequency.value = f;
    g.gain.value = .06;
    o.connect(g);
    g.connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + d);
  } catch {
  }
}

// Efek klik global: berbunyi setiap tombol ditekan saat Efek Suara aktif.
// Listener capture membantu membuka AudioContext langsung dari interaksi pengguna.
document.addEventListener('pointerdown', (event) => {
  const button = event.target.closest('button, [role=button]');
  if (!button || button.disabled || !sound) return;
  beep(560, 0.065);
}, true);

function toast(t) {
  $('#toast').textContent = t;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2200);
}

/* [PENANDA 6: ATURAN SKOR, WAKTU & PENGAMBILAN SOAL] */
// waktu
function rules() {
  if (level <= 15) return { time: 40, base: 400, step: 10, minus: 40 };
  if (level <= 30) return { time: 30, base: 600, step: 20, minus: 60 };
  return { time: 20, base: 800, step: 40, minus: 80 };
}

function pool() {
  if (level <= 15) return banks.easy;
  if (level <= 30) return banks.medium;
  return banks.hard;
}

function getQuestions() {
  let p = pool();
  let localIdx = level <= 15 ? (level - 1) : level <= 30 ? (level - 16) : (level - 31);
  let start = localIdx * 3;
  return [
    getLocalizedQuestion(p[start]),
    getLocalizedQuestion(p[start + 1]),
    getLocalizedQuestion(p[start + 2])
  ];
}

/* [PENANDA 7: RENDER GRID LEVEL & PROGRESS PEMAIN] */
function syncPlayerProgress(nameKey, lvlValue) {
  if (!nameKey) return;
  const clamped = Math.max(1, Math.min(cfg.eco.total, Number(lvlValue) || 1));
  playerProgressMap[nameKey] = clamped;
  prog.eco = clamped;
  localStorage.setItem('sigapPlayerProgress', JSON.stringify(playerProgressMap));
  localStorage.setItem('sigapProgress', JSON.stringify(prog));
}

function drawLevels() {
  let max = cfg.eco.total;
  let open = prog.eco || 1;
  $('#levelGrid').innerHTML = '';
  for (let n = 1; n <= max; n++) {
    let b = document.createElement('button');
    let tier = n <= 15
      ? (lang === 'en' ? 'EASY' : 'MUDAH')
      : n <= 30
        ? (lang === 'en' ? 'MEDIUM' : 'SEDANG')
        : (lang === 'en' ? 'HARD' : 'SULIT');
    let isLocked = n > open;
    b.className = 'tile ' + (n <= 15 ? '' : n <= 30 ? 'medium' : 'hard') + (isLocked ? ' locked' : '');
    b.disabled = isLocked;
    b.type = 'button';
    let lockLabel = lang === 'en' ? '🔒 LOCKED' : '🔒 TERKUNCI';
    b.innerHTML = `<strong>${n}</strong><small>${isLocked ? lockLabel : tier}</small>`;
    b.onclick = () => {
      level = n;
      startGame();
    };
    $('#levelGrid').append(b);
  }
}

/* [PENANDA 8: ALUR PERMAINAN, TIMER & PENILAIAN JAWABAN] */
function startGame() {
  qi = 0;
  points = 0;
  correctCount = 0;
  levelAnsweredLog = [];
  elapsed = [];
  locked = false;
  $('#score').textContent = 0;
  show('game');
  loadQ();
}

/* PEMBACA SOAL: memakai Speech Synthesis bawaan browser/perangkat */
function stopQuestionReader() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
function readerSpeechText() {
  const question = $('#questionText')?.textContent || '';
  const choices = $$('#answers .answer').map((button) => button.textContent.replace(/^[ABCD]\.\s*/, ''));
  const prefix = lang === 'en' ? 'Question. ' : 'Soal. ';
  return prefix + question + '. ' + choices.map((choice, index) =>
    (lang === 'en' ? 'Option ' : 'Pilihan ') + 'ABCD'[index] + ': ' + choice
  ).join('. ');
}
function speakCurrentQuestion() {
  if (!readerEnabled || !('speechSynthesis' in window)) return;
  stopQuestionReader();
  const utterance = new SpeechSynthesisUtterance(readerSpeechText());
  utterance.lang = lang === 'en' ? 'en-US' : 'id-ID';
  utterance.rate = 0.88;
  utterance.pitch = 1;
  utterance.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => lang === 'en'
    ? /^en(-|_)/i.test(v.lang) && /Google|Microsoft|Natural/i.test(v.name)
    : /^id(-|_)/i.test(v.lang));
  const fallback = voices.find(v => lang === 'en'
    ? /^en(-|_)/i.test(v.lang)
    : /^id(-|_)/i.test(v.lang));
  if (preferred || fallback) utterance.voice = preferred || fallback;
  window.speechSynthesis.speak(utterance);
}
function readerUI() {
  const toggle = $('#readerToggle');
  if (toggle) {
    toggle.textContent = lang === 'en'
      ? (readerEnabled ? 'ON' : 'OFF')
      : (readerEnabled ? 'AKTIF' : 'MATI');
    toggle.classList.toggle('on', readerEnabled);
    toggle.setAttribute('aria-pressed', String(readerEnabled));
  }
  const label = $('#readerSettingLabel');
  if (label) label.textContent = lang === 'en' ? '🗣️ Read Questions Aloud' : '🗣️ Pembaca Soal';
  const read = $('#readQuestionBtn'), stop = $('#stopReadingBtn');
  if (read) read.textContent = lang === 'en' ? '🔊 READ QUESTION' : '🔊 BACA SOAL';
  if (stop) stop.textContent = lang === 'en' ? '⏹ STOP' : '⏹ BERHENTI';
  if (read) read.disabled = !readerEnabled;
}
$('#readerToggle').onclick = () => {
  readerEnabled = !readerEnabled;
  localStorage.setItem('sigapReaderEnabled', String(readerEnabled));
  if (!readerEnabled) stopQuestionReader();
  readerUI();
  toast(lang === 'en'
    ? `Question reader ${readerEnabled ? 'enabled' : 'disabled'}`
    : `Pembaca soal ${readerEnabled ? 'diaktifkan' : 'dinonaktifkan'}`);
};
$('#readQuestionBtn').onclick = speakCurrentQuestion;
$('#stopReadingBtn').onclick = stopQuestionReader;
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {};
}

function renderActiveQuestionTexts() {
  const qs = getQuestions();
  const q = qs[qi];
  if (!q) return;

  $('#categoryLabel').textContent = 'SIGAP ECO QUIZ';
  $('#levelLabel').textContent = (lang === 'en' ? 'LEVEL ' : 'LEVEL ') + level;
  $('#questionNo').textContent = (lang === 'en' ? 'QUESTION ' : 'SOAL ') + (qi + 1) + '/3';
  $('#qEmoji').textContent = q[5];
  $('#questionText').textContent = q[0];

  // Perbarui opsi jawaban jika bahasa diubah saat soal sedang tampil
  const ansBtns = $$('#answers .answer');
  if (ansBtns.length === 4) {
    const rawQ = pool()[(level <= 15 ? (level - 1) : level <= 30 ? (level - 16) : (level - 31)) * 3 + qi];
    ansBtns.forEach((btn, idx) => {
      const origOpt = btn.dataset.rawOpt;
      if (origOpt) {
        const translatedOpt = localizeText(origOpt);
        btn.textContent = 'ABCD'[idx] + '. ' + translatedOpt;
      } else if (rawQ) {
        const cleanText = btn.textContent.replace(/^[ABCD]\.\s*/, '');
        btn.textContent = 'ABCD'[idx] + '. ' + localizeText(cleanText);
      }
    });
  }

  // Perbarui box dalil jika sudah terbuka
  if (!$('#dalilBox').hidden && q[6]) {
    $('#dalilText').textContent = q[6];
  }
}

function loadQ() {
  stopQuestionReader();
  clearInterval(timer);
  locked = false;
  let r = rules();
  let rawPool = pool();
  let localIdx = level <= 15 ? (level - 1) : level <= 30 ? (level - 16) : (level - 31);
  let rawQ = rawPool[localIdx * 3 + qi];
  let q = getQuestions()[qi];
  remain = r.time;

  $('#categoryLabel').textContent = 'SIGAP ECO QUIZ';
  $('#levelLabel').textContent = 'LEVEL ' + level;
  $('#questionNo').textContent = (lang === 'en' ? 'QUESTION ' : 'SOAL ') + (qi + 1) + '/3';
  $('#time').textContent = remain;
  $('#timerBar').style.width = '100%';
  $('#qEmoji').textContent = q[5];
  $('#questionText').textContent = q[0];
  $('#feedback').textContent = '';
  $('#feedback').style.color = '#7c321b';
  $('#dalilBox').hidden = true;
  $('#dalilText').textContent = '';

  let opts = rawQ.slice(1, 5).map((rawVal, i) => ({
    rawVal,
    v: localizeText(rawVal),
    ok: i === 0
  })).sort(() => Math.random() - .5);

  $('#answers').innerHTML = '';
  opts.forEach((o, i) => {
    let b = document.createElement('button');
    b.type = 'button';
    b.className = 'answer';
    b.dataset.correct = o.ok ? '1' : '0';
    b.dataset.rawOpt = o.rawVal;
    b.textContent = 'ABCD'[i] + '. ' + o.v;
    b.onclick = () => answer(o, b, false);
    $('#answers').append(b);
  });
  readerUI();
  if (readerEnabled) setTimeout(speakCurrentQuestion, 350);

  timer = setInterval(() => {
    remain--;
    $('#time').textContent = remain;
    $('#timerBar').style.width = (remain / r.time * 100) + '%';
    if (remain <= 0) answer(null, null, true);
  }, 1000);
}

function answer(opt, btn, timeout) {
  if (locked) return;
  stopQuestionReader();
  locked = true;
  clearInterval(timer);

  let r = rules();
  let rawPool = pool();
  let localIdx = level <= 15 ? (level - 1) : level <= 30 ? (level - 16) : (level - 31);
  let rawQ = rawPool[localIdx * 3 + qi];
  let q = getQuestions()[qi];
  let correctText = q[1];
  let dalilText = q[6] || '';
  let spent = Math.max(1, r.time - remain);
  elapsed.push(spent);

  const allBtns = $$('.answer');
  allBtns.forEach(b => b.disabled = true);

  if (opt?.ok) {
    let add = Math.max(0, r.base - r.step * (spent - 1));
    points += add;
    correctCount++;
    btn.classList.add('correct');
    $('#feedback').style.color = '#196f32';
    $('#feedback').textContent = lang === 'en'
      ? `CORRECT! +${add} points`
      : `BENAR! +${add} poin`;
    levelAnsweredLog.push({
      rawQ: rawQ[0],
      rawChosen: timeout ? 'TIMEOUT' : (opt?.rawVal || '-'),
      rawCorrect: rawQ[1],
      rawDalil: rawQ[6] || '',
      isRight: true
    });
    if (dalilText) {
      $('#dalilBox').hidden = false;
      $('#dalilText').textContent = dalilText;
    }
    setTimeout(nextQ, 2000);
  } else {
    points = Math.max(0, points - r.minus);
    if (!timeout && btn) {
      btn.classList.add('wrong');
    } else if (timeout) {
      allBtns.forEach(b => {
        if (b.dataset.correct !== '1') b.classList.add('wrong');
      });
    }
    allBtns.forEach(b => {
      if (b.dataset.correct === '1') {
        b.classList.add('reveal-blue');
      }
    });

    if (navigator.vibrate) navigator.vibrate([140, 60, 140, 60, 140]);
    $('#feedback').style.color = '#b82222';
    $('#feedback').textContent = timeout
      ? (lang === 'en'
          ? `TIME IS UP! Correct answer (blue): ${correctText}`
          : `WAKTU HABIS! Jawaban benar (biru): ${correctText}`)
      : (lang === 'en'
          ? `WRONG! -${r.minus} pts. Correct answer (blue): ${correctText}`
          : `SALAH! Skor −${r.minus}. Jawaban benar (biru): ${correctText}`);

    levelAnsweredLog.push({
      rawQ: rawQ[0],
      rawChosen: timeout ? 'TIMEOUT' : (opt?.rawVal || '-'),
      rawCorrect: rawQ[1],
      rawDalil: rawQ[6] || '',
      isRight: false
    });

    if (dalilText) {
      $('#dalilBox').hidden = false;
      $('#dalilText').textContent = dalilText;
    }
    setTimeout(nextQ, 2300);
  }

  $('#score').textContent = points;
}

function nextQ() {
  qi++;
  if (qi < 3) loadQ();
  else finish();
}

/* [PENANDA 9: PENYELESAIAN LEVEL, UNLOCK LEVEL & PENYIMPANAN SKOR] */
function renderResultScreen() {
  let max = cfg.eco.total;
  let canUnlockNext = correctCount >= 1;
  const isEn = lang === 'en';

  $('#resultMedal').textContent = canUnlockNext ? '🏅' : '⚠️';
  $('#resultTag').textContent = isEn ? 'CHALLENGE COMPLETE' : 'TANTANGAN SELESAI';
  $('#resultTitle').textContent = canUnlockNext
    ? (isEn ? 'LEVEL COMPLETED!' : 'LEVEL SELESAI!')
    : (isEn ? 'ALL 3 ANSWERS WRONG!' : 'SEMUA JAWABAN (3 SOAL) SALAH!');
  $('#resultInfo').textContent = (isEn ? 'Category SIGAP ECO QUIZ · Level ' : 'Kategori SIGAP ECO QUIZ · Level ') +
    level + (isEn ? ` (Correct: ${correctCount}/3)` : ` (Benar: ${correctCount}/3)`);

  const statusEl = $('#unlockStatus');
  if (canUnlockNext) {
    statusEl.className = 'unlock-status unlocked-msg';
    statusEl.textContent = level < max
      ? (isEn
          ? `✅ You answered ${correctCount} question(s) correctly. Level ${level + 1} is now UNLOCKED!`
          : `✅ Kamu menjawab ${correctCount} soal dengan benar. Level ${level + 1} berhasil DIBUKA!`)
      : (isEn
          ? '🎉 Congratulations! You completed all 50 levels of SIGAP ECO QUIZ!'
          : '🎉 Selamat! Kamu telah menyelesaikan seluruh 50 level SIGAP ECO QUIZ!');
  } else {
    statusEl.className = 'unlock-status locked-msg';
    statusEl.textContent = isEn
      ? `🔒 All 3 questions were answered wrong (0/3). Next level cannot be unlocked! Answer at least 1 question correctly to unlock Level ${Math.min(max, level + 1)}.`
      : `🔒 Semua 3 soal dijawab salah (0/3). Level selanjutnya tidak bisa dibuka! Jawab minimal 1 soal benar untuk membuka Level ${Math.min(max, level + 1)}.`;
  }

  $('#times').innerHTML = elapsed.map((t, i) =>
    `<div class="timebox"><b>${isEn ? 'Q' : 'S'}${i + 1}</b>${t} ${isEn ? 'sec' : 'detik'}</div>`
  ).join('');
  $('#finalScore').textContent = points;

  const nextBtn = $('#nextLevel');
  if (level >= max) {
    nextBtn.disabled = true;
    nextBtn.textContent = isEn ? 'CATEGORY COMPLETED' : 'KATEGORI SELESAI';
  } else if (!canUnlockNext) {
    nextBtn.disabled = true;
    nextBtn.textContent = isEn ? '🔒 NEXT LEVEL LOCKED' : '🔒 LEVEL BERIKUTNYA TERKUNCI';
  } else {
    nextBtn.disabled = false;
    nextBtn.textContent = isEn ? 'NEXT LEVEL →' : 'LEVEL BERIKUTNYA →';
  }

  $('#homeResult').textContent = isEn ? 'MAIN MENU' : 'MENU UTAMA';

  const dalilListEl = $('#resultDalilList');
  dalilListEl.innerHTML = levelAnsweredLog.map((item, idx) => {
    const mark = item.isRight ? '✅' : '❌';
    const qLbl = isEn ? 'Question' : 'Soal';
    const ansLbl = isEn ? 'Correct answer' : 'Jawaban benar';
    const qTxt = localizeText(item.rawQ);
    const ansTxt = localizeText(item.rawCorrect);
    const dalilTxt = localizeText(item.rawDalil);
    return `<div class="result-dalil-item">
      <b>${mark} ${qLbl} ${idx + 1}: ${safe(qTxt)}</b>
      <div>${ansLbl}: <b>${safe(ansTxt)}</b></div>
      <span>📜 ${safe(dalilTxt)}</span>
    </div>`;
  }).join('');
}

function finish() {
  let max = cfg.eco.total;
  let canUnlockNext = correctCount >= 1;

  if (canUnlockNext) {
    if (level >= (prog.eco || 1) && level < max) {
      prog.eco = level + 1;
      localStorage.setItem('sigapProgress', JSON.stringify(prog));
      if (lastEnteredPlayerKey) {
        syncPlayerProgress(lastEnteredPlayerKey, prog.eco);
      }
    }
  }

  renderResultScreen();
  save();
  show('result');
}

function save() {
  let name = playerName.trim() || (lang === 'en' ? 'SIGAP Player' : 'Pemain SIGAP');
  let old = scores.eco.find(x => x.name.toLocaleLowerCase() === name.toLocaleLowerCase());
  if (old) {
    old.score += points;
    old.level = Math.max(old.level, level);
  } else {
    scores.eco.push({
      name,
      score: points,
      level
    });
  }
  scores.eco.sort((a, b) => b.score - a.score);
  scores.eco = scores.eco.slice(0, 30);
  localStorage.setItem('sigapScores', JSON.stringify(scores));
}

/* [PENANDA 10: RENDER PAPAN SKOR & SANITASI TEKS] */
function drawScores() {
  let data = scores.eco || [];
  let emptyMsg = lang === 'en'
    ? '🌱 No scores yet. Complete a level to appear on the scoreboard!'
    : '🌱 Belum ada skor. Selesaikan level untuk masuk papan skor!';
  $('#scoreRows').innerHTML = data.length
    ? data.map((x, i) => `<div class="score-row"><b>${['🥇', '🥈', '🥉'][i] || i + 1}</b><span>${safe(x.name)}<small>${lang === 'en' ? 'Level' : 'Level'} ${x.level}</small></span><strong>${x.score}</strong></div>`).join('')
    : `<div class="empty">${emptyMsg}</div>`;
}

function safe(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

/* PETUNJUK CARA BERMAIN: BUKA/TUTUP SEPERTI MENU */
const howToPlayToggle = $('#howToPlayToggle');
const howToPlayContent = $('#howToPlayContent');
if (howToPlayToggle && howToPlayContent) {
  howToPlayToggle.addEventListener('click', () => {
    const isOpen = howToPlayToggle.getAttribute('aria-expanded') === 'true';
    howToPlayToggle.setAttribute('aria-expanded', String(!isOpen));
    howToPlayContent.hidden = isOpen;
    howToPlayToggle.classList.toggle('open', !isOpen);
  });
}

/* [PENANDA 11: INPUT NAMA PEMAIN BARU/BERBEDA -> MULAI DARI LEVEL 1] */
const startNameInput = $('#startName');
startNameInput.addEventListener('input', () => {
  const pos = startNameInput.selectionStart;
  const before = startNameInput.value;
  startNameInput.value = before.toLocaleUpperCase('id-ID');
  try { startNameInput.setSelectionRange(pos, pos); } catch {}
});

$('#enterGame').onclick = () => {
  let n = $('#startName').value.trim().toLocaleUpperCase('id-ID');
  $('#startName').value = n;
  if (n.split(/\s+/).filter(Boolean).length < 2) {
    toast(lang === 'en' ? 'Please enter your full name (at least two words)' : 'Masukkan nama lengkap minimal dua kata');
    $('#startName').focus();
    return;
  }

  const normalizedKey = n.toLocaleLowerCase('id-ID');
  const isDifferentPlayer = lastEnteredPlayerKey !== '' && normalizedKey !== lastEnteredPlayerKey;
  const isNewPlayer = !Object.prototype.hasOwnProperty.call(playerProgressMap, normalizedKey);

  playerName = n;
  cat = 'eco';

  if (isDifferentPlayer || isNewPlayer) {
    syncPlayerProgress(normalizedKey, 1);
    level = 1;
    lastEnteredPlayerKey = normalizedKey;
    toast(lang === 'en'
      ? `New player "${n}": starting from Level 1!`
      : `Pemain "${n}": level dimulai dari Level 1!`);
  } else {
    prog.eco = Math.max(1, Math.min(cfg.eco.total, Number(playerProgressMap[normalizedKey]) || prog.eco || 1));
    localStorage.setItem('sigapProgress', JSON.stringify(prog));
    level = prog.eco;
  }

  show('home');
  drawLevels();
};

/* [PENANDA 12: NAVIGASI MENU, TOMBOL KEMBALI KE HALAMAN AWAL & KONTROL LEVEL] */
function openMainMenuDestination(id) {
  if (!id) return;
  if (id === 'game') {
    level = prog.eco || 1;
    startGame();
    return;
  }
  if (id === 'levels') drawLevels();
  if (id === 'scores') drawScores();
  show(id);
}

$$('[data-go]').forEach(button => {
  button.addEventListener('click', () => openMainMenuDestination(button.dataset.go));
});

const backToStartBtn = $('#backToStart');
if (backToStartBtn) {
  backToStartBtn.addEventListener('click', () => {
    clearInterval(timer);
    $('#startName').value = '';
    show('start');
    $('#startName').focus();
    toast(lang === 'en' ? 'Enter a new full name to change the username.' : 'Masukkan nama lengkap baru untuk mengganti username.');
  });
}

$$('.back').forEach(b => b.onclick = () => show('home'));
$('#exitGame').onclick = () => {
  clearInterval(timer);
  show('home');
};

$('#nextLevel').onclick = () => {
  if (level < cfg.eco.total && (prog.eco || 1) > level) {
    level++;
    startGame();
  } else if ((prog.eco || 1) <= level && level < cfg.eco.total) {
    toast(lang === 'en' ? 'Next level is still locked. Answer at least 1 question correctly!' : 'Level berikutnya masih terkunci. Jawab minimal 1 soal benar!');
  } else {
    show('home');
  }
};

$('#homeResult').onclick = () => show('home');

/* [PENANDA 13: SINTESIS MUSIK LATAR & KONTROL AUDIO] */
let musicTimer = null, musicStep = 0, musicMaster = null;
const melody = [659.25, 783.99, 880, 783.99, 698.46, 783.99, 987.77, 880, 659.25, 783.99, 880, 1046.5, 987.77, 880, 783.99, 698.46];
const bassline = [164.81, 164.81, 196, 196, 146.83, 146.83, 174.61, 174.61];

function musicTone(freq, duration, volume, wave = 'sine', when = 0) {
  if (!audio || !musicMaster) return;
  const now = audio.currentTime + (when || 0),
      osc = audio.createOscillator(),
      gain = audio.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(.0001, volume), now + .04);
  gain.gain.setValueAtTime(Math.max(.0001, volume), now + Math.max(.06, duration - .12));
  gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
  osc.connect(gain);
  gain.connect(musicMaster);
  osc.start(now);
  osc.stop(now + duration + .02);
}

function playMusicNote() {
  if (!music || !audio || audio.state !== 'running') return;
  const i = musicStep % melody.length;
  musicTone(melody[i], .42, .13, 'triangle');
  if (i % 2 === 0) musicTone(melody[i] * .5, .38, .045, 'sine');
  if (i % 4 === 0) {
    const root = bassline[(musicStep / 2 | 0) % bassline.length];
    musicTone(root, .82, .10, 'sine');
    musicTone(root * 1.5, 1.05, .025, 'sine', .02);
  }
  musicStep++;
}

async function startMusic() {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') await audio.resume();
    if (!music || audio.state !== 'running') return;
    if (!musicMaster) {
      musicMaster = audio.createGain();
      musicMaster.gain.value = .8;
      musicMaster.connect(audio.destination);
    } else {
      musicMaster.gain.cancelScheduledValues(audio.currentTime);
      musicMaster.gain.setTargetAtTime(.8, audio.currentTime, .04);
    }
    if (musicTimer) clearInterval(musicTimer);
    musicStep = 0;
    playMusicNote();
    musicTimer = setInterval(playMusicNote, 360);
  } catch (err) {
    console.warn('Audio belum dapat diputar:', err);
  }
}

function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
  if (musicMaster && audio) {
    musicMaster.gain.cancelScheduledValues(audio.currentTime);
    musicMaster.gain.setTargetAtTime(.0001, audio.currentTime, .08);
  }
}

function audioUI() {
  const st = $('#soundToggle'), mt = $('#musicToggle');
  if (st) {
    st.textContent = lang === 'en' ? (sound ? 'ON' : 'OFF') : (sound ? 'AKTIF' : 'MATI');
    st.classList.toggle('on', sound);
  }
  if (mt) {
    mt.textContent = lang === 'en' ? (music ? 'ON' : 'OFF') : (music ? 'AKTIF' : 'MATI');
    mt.classList.toggle('on', music);
  }
}

$('#soundToggle').onclick = () => { sound = !sound; audioUI(); };
$('#musicToggle').onclick = async () => {
  music = !music;
  audioUI();
  if (music) {
    await startMusic();
    if (!audio || audio.state !== 'running') {
      toast(lang === 'en' ? 'Enable browser audio to hear the music' : 'Aktifkan suara pada browser untuk mendengar musik');
    }
  } else stopMusic();
};

/* [PENANDA 14: MULTIBAHASA (ID / EN) MENYELURUH DI SEMUA LAYAR & SOAL] */
function refreshMainMenuLabels() {
  const isEn = lang === 'en';
  const labels = isEn
    ? ['▶ PLAY', '🧩 LEVEL', '⚙️ SETTINGS', '🏆 SCOREBOARD', '↩ BACK TO START']
    : ['▶ MAIN', '🧩 LEVEL', '⚙️ PENGATURAN', '🏆 PAPAN SKOR', '↩ KEMBALI KE HALAMAN AWAL'];
 
  $$('#home .menu button').forEach((button, index) => {
    if (index >= labels.length) return;
    button.innerHTML = `<span class="menu-title">${labels[index]}</span><small>${descriptions[index]}</small>`;
  });
}

function applyLanguageUI() {
  const isEn = lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'id';

  const startTag = $('#start .tag'); if (startTag) startTag.textContent = isEn ? 'WELCOME TO' : 'SELAMAT DATANG DI';
  const startH2 = $('#start .hero h2'); if (startH2) startH2.textContent = isEn ? 'Active Students Care for the Environment' : 'Siswa Gerak Aktif Peduli Lingkungan';
  const startP = $('#start .hero p:last-child'); if (startP) startP.textContent = isEn ? 'Enter your full name to start SIGAP ECO QUIZ!' : 'Isi nama lengkap untuk memulai permainan SIGAP ECO QUIZ!';
  const nameLbl = $('.start-panel label'); if (nameLbl) nameLbl.textContent = isEn ? 'FULL NAME' : 'NAMA LENGKAP';
  const nameInp = $('#startName'); if (nameInp) nameInp.placeholder = isEn ? 'Enter your full name' : 'Masukkan nama lengkap Anda';
  const catH3 = $('.start-panel h3'); if (catH3) catH3.textContent = isEn ? 'GAME CATEGORY' : 'KATEGORI GAME';
  const catSmall = $('.category-card small'); if (catSmall) catSmall.textContent = isEn ? '50 levels · Environmental care & dalil' : '50 level · Peduli lingkungan & dalil';
  const enterBtn = $('#enterGame'); if (enterBtn) enterBtn.textContent = isEn ? 'START ADVENTURE →' : 'MULAI PETUALANGAN →';
  const howTitle = $('#howToPlayTitle'); if (howTitle) howTitle.textContent = isEn ? '📖 HOW TO PLAY' : '📖 PETUNJUK CARA BERMAIN';
  const howSteps = $$('#start .how-to-play li');
  const howCopy = isEn ? [
    '<strong>Enter your full name.</strong> Use your full name so your game history is recorded correctly.',
    '<strong>Click PLAY</strong> to start the game immediately from the available level.',
    '<strong>Click LEVEL</strong> to see which levels are unlocked and which are still locked.',
    '<strong>Open SETTINGS</strong> to turn sound effects and music on or off, and change the language to Indonesian or English.',
    '<strong>Click SCOREBOARD</strong> to view the history of players who have played the game and their scores.',
    '<strong>Click BACK TO START</strong> if you want to change your username, then enter your new full name.'
  ] : [
    '<strong>Masukkan nama lengkap Anda.</strong> Gunakan nama lengkap agar riwayat permainan tercatat dengan benar.',
    '<strong>Klik MAIN</strong> jika ingin langsung memulai permainan dari level yang tersedia.',
    '<strong>Klik LEVEL</strong> untuk melihat daftar level yang sudah terbuka dan level yang masih terkunci.',
    '<strong>Buka PENGATURAN</strong> untuk mengaktifkan atau menonaktifkan efek suara dan musik, serta mengubah bahasa Indonesia atau English.',
    '<strong>Klik PAPAN SKOR</strong> untuk melihat histori pemain yang sudah memainkan game beserta skor yang diperoleh.',
    '<strong>Klik KEMBALI KE HALAMAN AWAL</strong> jika ingin mengganti username, lalu masukkan nama lengkap yang baru.'
  ];
  howSteps.forEach((item, index) => { if (howCopy[index]) item.innerHTML = howCopy[index]; });
  const howNote = $('.how-to-note'); if (howNote) howNote.textContent = isEn ? '🌱 Answer correctly, collect points, and continue your adventure!' : '🌱 Jawab pertanyaan dengan benar, kumpulkan skor, dan lanjutkan petualanganmu!';

  const homeTag = $('#home .tag'); if (homeTag) homeTag.textContent = isEn ? 'ACTIVE STUDENTS CARE FOR THE ENVIRONMENT' : 'SISWA GERAK AKTIF PEDULI LINGKUNGAN';
  const homeH2 = $('#home .hero h2'); if (homeH2) homeH2.textContent = isEn ? 'Environmental Care Quiz' : 'Quiz Peduli Lingkungan';
  const homeP = $('#home .hero p:last-child'); if (homeP) homeP.textContent = isEn ? 'Learn to protect the environment while playing!' : 'Belajar menjaga lingkungan sambil bermain!';
  const homeFoot = $('#home .foot'); if (homeFoot) homeFoot.textContent = isEn ? '🌱 One small action, a big change for the environment!' : '🌱 Satu aksi kecil, perubahan besar untuk lingkungan!';

  const lvlH2 = $('#levels .heading h2'); if (lvlH2) lvlH2.textContent = isEn ? 'Choose Level · SIGAP ECO QUIZ' : 'Pilih Level · SIGAP ECO QUIZ';
  const levelBack = $('#levels .back'); if (levelBack) levelBack.title = isEn ? 'Back to main menu' : 'Kembali ke menu utama';
  const legend = $('#legend'); if (legend) legend.textContent = isEn ? '🟢 Easy 1–15  🟠 Medium 16–30  🔴 Hard 31–50' : '🟢 Mudah 1–15  🟠 Sedang 16–30  🔴 Sulit 31–50';
  const lvlFoot = $('#levels .foot'); if (lvlFoot) lvlFoot.textContent = isEn
    ? 'Answer at least 1 question correctly to unlock the next level (if all 3 are wrong, the next level stays locked).'
    : 'Jawab minimal 1 soal dengan benar untuk membuka level berikutnya (jika 3 soal salah semua, level berikutnya tetap terkunci).';
// pengaturan game
  const setH2 = $('#settings .heading h2'); if (setH2) setH2.textContent = isEn ? 'Settings' : 'Pengaturan';
  const setSpans = $$('#settings .setting span');
  if (setSpans[0]) setSpans[0].textContent = isEn ? '🔊 Sound Effects' : '🔊 Efek Suara';
  if (setSpans[1]) setSpans[1].textContent = isEn ? '🎵 Music' : '🎵 Musik';
  if (setSpans[2]) setSpans[2].textContent = isEn ? '🌐 Language' : '🌐 Bahasa';
  const setFoot = $('#settings .foot'); if (setFoot) setFoot.textContent = isEn ? 'Adjust sound, question reader, and language to your preference. Device volume also affects speech loudness.' : 'Atur suara, pembaca soal, dan bahasa sesuai kebutuhan. Volume perangkat juga memengaruhi kerasnya suara.';
// papan score untuk di atur
  const scH2 = $('#scores .heading h2'); if (scH2) scH2.textContent = isEn ? '🏆 Scoreboard · SIGAP ECO QUIZ' : '🏆 Papan Skor · SIGAP ECO QUIZ';
  const scoreBack = $('#scores .back'); if (scoreBack) scoreBack.title = isEn ? 'Back to main menu' : 'Kembali ke menu utama';
  const settingsBack = $('#settings .back'); if (settingsBack) settingsBack.title = isEn ? 'Back to main menu' : 'Kembali ke menu utama';
  const delBtn = $('#deleteAllScores'); if (delBtn) delBtn.textContent = isEn ? '🗑️ DELETE ALL PLAYER SCORES' : '🗑️ HAPUS SEMUA SKOR PEMAIN';
  const scHead = $('.scorehead'); if (scHead) scHead.innerHTML = isEn ? '<b>#</b><b>Player Name</b><b>Score</b>' : '<b>#</b><b>Nama Pemain</b><b>Skor</b>';
// menu play
  const qSmall = $('.question small'); if (qSmall) qSmall.textContent = isEn ? 'CHOOSE THE CORRECT ANSWER' : 'PILIH JAWABAN YANG TEPAT';
  const dalilLbl = $('#dalilLabel'); if (dalilLbl) dalilLbl.textContent = isEn ? '📜 RELATED DALIL' : '📜 DALIL TERKAIT';
  const resDalilH3 = $('.result-dalils h3'); if (resDalilH3) resDalilH3.textContent = isEn ? '📜 Dalil for This Level' : '📜 Dalil Soal Level Ini';
  const totalLbl = $('.total'); if (totalLbl && totalLbl.firstChild) totalLbl.firstChild.textContent = isEn ? 'LEVEL SCORE' : 'SKOR LEVEL';
  const gameQuestionLabel = $('.question small'); if (gameQuestionLabel) gameQuestionLabel.textContent = isEn ? 'CHOOSE THE CORRECT ANSWER' : 'PILIH JAWABAN YANG TEPAT';
  const exitBtn = $('#exitGame'); if (exitBtn) exitBtn.title = isEn ? 'Exit to main menu' : 'Keluar ke menu utama';
  const nextBtn = $('#nextLevel');
  if (nextBtn && !nextBtn.disabled) nextBtn.textContent = isEn ? 'NEXT LEVEL →' : 'LEVEL BERIKUTNYA →';
  const resultHomeBtn = $('#homeResult'); if (resultHomeBtn) resultHomeBtn.textContent = isEn ? 'MAIN MENU' : 'MENU UTAMA';
  const resultTotalHeading = $('.result-dalils h3'); if (resultTotalHeading) resultTotalHeading.textContent = isEn ? '📜 Dalil for This Level' : '📜 Dalil Soal Level Ini';
  const resultTag = $('#resultTag'); if (resultTag && !$('#result').classList.contains('active')) resultTag.textContent = isEn ? 'CHALLENGE COMPLETE' : 'TANTANGAN SELESAI';

  $$('.lang').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });

  refreshMainMenuLabels();
  audioUI();
  readerUI();
  drawLevels();
  drawScores();

  if ($('#game').classList.contains('active')) {
    renderActiveQuestionTexts();
    if (readerEnabled) setTimeout(speakCurrentQuestion, 250);
  }
  if ($('#result').classList.contains('active')) {
    renderResultScreen();
  }
}
// pengaturan bahasa
$$('.lang').forEach(b => {
  b.onclick = () => {
    lang = b.dataset.lang;
    applyLanguageUI();
    toast(lang === 'id' ? 'Bahasa Indonesia dipilih' : 'English selected');
  };
});

/* [PENANDA 15: HAPUS SEMUA SKOR PEMAIN & RESET KEMBALI KE LEVEL 1] */
$('#deleteAllScores').onclick = () => {
  let overlay = document.createElement('div');
  overlay.className = 'confirm-overlay';
  const titleTxt = lang === 'en' ? 'DELETE ALL PLAYER SCORES?' : 'HAPUS SEMUA SKOR PEMAIN?';
  const bodyTxt = lang === 'en'
    ? 'All player scores will be deleted and level progress will reset to Level 1.'
    : 'Semua skor pemain akan dihapus dan progress level kembali ke Level 1.';
  const cancelTxt = lang === 'en' ? 'CANCEL' : 'BATAL';
  const delTxt = lang === 'en' ? 'DELETE' : 'HAPUS';
  overlay.innerHTML = `<div class="confirm-box"><h2>${titleTxt}</h2><p>${bodyTxt}</p><button class="confirm-no" type="button">${cancelTxt}</button><button class="confirm-yes" type="button">${delTxt}</button></div>`;
  document.body.append(overlay);
  overlay.querySelector('.confirm-no').onclick = () => overlay.remove();
  overlay.querySelector('.confirm-yes').onclick = () => {
    scores = { eco: [] };
    prog = { eco: 1 };
    playerProgressMap = {};
    localStorage.setItem('sigapScores', JSON.stringify(scores));
    localStorage.setItem('sigapProgress', JSON.stringify(prog));
    localStorage.setItem('sigapPlayerProgress', JSON.stringify(playerProgressMap));
    level = 1;
    overlay.remove();
    drawScores();
    drawLevels();
    toast(lang === 'en' ? 'All scores deleted. Progress reset to Level 1.' : 'Semua skor dihapus. Progress kembali ke Level 1.');
  };
};

/* [PENANDA 16: INISIALISASI AWAL APLIKASI] */
applyLanguageUI();
drawScores();