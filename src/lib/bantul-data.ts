export type RegionId = "pesisir" | "dlingo" | "kasongan" | "imogiri";
export type ExperienceId = "alam" | "hutan" | "budaya" | "kuliner";

export interface Destination {
  slug: string;
  name: string;
  regionId: RegionId;
  regionLabel: string;
  district: string;
  experienceId: ExperienceId;
  experienceLabel: string;
  tagline: string;
  summary: string;
  story: string[];
  image: string;
  imageAlt: string;
  openHours: string;
  bestTime: string;
  distanceFromCity: string;
  entryEstimate: string;
  lat: number;
  lng: number;
  activities: string[];
  tips: string[];
  featuredRank?: number;
}

export interface RegionZone {
  id: RegionId;
  name: string;
  subtitle: string;
  highlights: string;
  lat: number;
  lng: number;
  zoom: number;
}

export interface ExperienceCategory {
  id: ExperienceId;
  title: string;
  lead: string;
  description: string;
  routeHint: string;
}

export interface TravelIdea {
  slug: string;
  title: string;
  duration: string;
  category: string;
  excerpt: string;
  stops: string[];
}

export interface SeasonEvent {
  month: string;
  name: string;
  location: string;
  note: string;
}

export const REGION_ZONES: RegionZone[] = [
  {
    id: "pesisir",
    name: "Pesisir Selatan",
    subtitle: "Kretek & Sanden",
    highlights: "Pantai Parangtritis, Gumuk Pasir, Pantai Goa Cemara",
    lat: -8.015,
    lng: 110.295,
    zoom: 12,
  },
  {
    id: "dlingo",
    name: "Perbukitan Dlingo",
    subtitle: "Dlingo & Mangunan",
    highlights: "Hutan Pinus Mangunan, Kebun Buah, Puncak Becici",
    lat: -7.916,
    lng: 110.435,
    zoom: 13,
  },
  {
    id: "kasongan",
    name: "Kasongan & Sewon",
    subtitle: "Kasihan & Sewon",
    highlights: "Desa Wisata Kasongan, Pasar Seni Gabusan",
    lat: -7.845,
    lng: 110.337,
    zoom: 14,
  },
  {
    id: "imogiri",
    name: "Imogiri & Jejeran",
    subtitle: "Imogiri & Pleret",
    highlights: "Makam Raja Mataram, Sate Klathak Jejeran",
    lat: -7.895,
    lng: 110.394,
    zoom: 12,
  },
];

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: "alam",
    title: "Alam dan Pesisir",
    lead: "Garis pantai pasir vulkanik hingga gumuk pasir aktif di tepi Samudra Hindia.",
    description:
      "Jelajahi tebing kapur sisi timur Parangtritis, lorong cemara udang Pantai Goa Cemara, dan hamparan pasir Gumuk Pasir Parangkusumo.",
    routeHint: "Arah selatan lewat Jalan Parangtritis KM 27.",
  },
  {
    id: "hutan",
    title: "Hutan dan Kabut",
    lead: "Deretan tegakan pinus Dlingo dengan udara sejuk dan kabut lembah Sungai Oyo.",
    description:
      "Dari pukul lima pagi hingga senja, perbukitan Mangunan menghadirkan panggung kayu menghadap lembah hijau di timur Bantul.",
    routeHint: "Mendaki melalui jalur Imogiri ke arah Mangunan.",
  },
  {
    id: "budaya",
    title: "Kriya dan Warisan",
    lead: "Kampung gerabah bersejarah dan situs keraton Mataram yang masih lestari.",
    description:
      "Belajar memutar tanah liat bersama perajin generasi ketiga di Kasongan atau menapaki ratusan anak tangga batu di Pajimatan Imogiri.",
    routeHint: "Rute barat Kasihan lalu menyambung ke selatan Imogiri.",
  },
  {
    id: "kuliner",
    title: "Kuliner Projotamansari",
    lead: "Sate klathak tusuk jeruji besi, mie lethek, dan kudapan manis geplak.",
    description:
      "Cita rasa gurih kuah gulai dan bumbu garam ketumbar sederhana yang menjadi ciri khas malam hari di kawasan Jejeran, Wonokromo.",
    routeHint: "Kawasan Jalan Imogiri Timur KM 10.",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    slug: "pantai-parangtritis",
    name: "Pantai Parangtritis",
    regionId: "pesisir",
    regionLabel: "Pesisir Selatan",
    district: "Kretek, Bantul",
    experienceId: "alam",
    experienceLabel: "Alam dan Pesisir",
    tagline: "Pesisir legendaris dengan pasir vulkanik gelap dan tebing senja di selatan Jogja.",
    summary:
      "Ikon wisata Bantul tempat ombak Samudra Hindia bertemu tebing karst Parangendog dan tradisi bendi tepi pantai.",
    story: [
      "Pantai Parangtritis berada sekitar 27 kilometer di sebelah selatan pusat Kota Yogyakarta dan menjadi wajah paling dikenal dari pesisir selatan Bantul. Garis pantainya membentang luas dengan pasir vulkanik keperakan yang memantulkan cahaya keemasan saat matahari turun.",
      "Di sisi timur pantai, perbukitan batu kapur menanjak curam membentuk titik pandang alami ke arah samudra lepas. Pengunjung kerap memilih berjalan menyusuri bibir pantai pada sore hari atau menaiki bendi tradisional sebelum lampu-lampu warung pesisir menyala.",
    ],
    image: "/images/bantul/parangtritis.jpg",
    imageAlt: "Pantai Parangtritis Bantul saat senja dengan ombak Samudra Hindia dan tebing kapur",
    openHours: "Buka 24 jam (loket retribusi 06.00 hingga 18.00 WIB)",
    bestTime: "16.30 hingga 18.15 WIB untuk matahari terbenam",
    distanceFromCity: "27 km dari Titik Nol Yogyakarta",
    entryEstimate: "Rp 15.000 per orang (simulasi retribusi kawasan pantai)",
    lat: -8.0254,
    lng: 110.3333,
    activities: [
      "Menyusuri bibir pantai dengan bendi atau jalan santai sore",
      "Menikmati panorama senja dari lereng tebing sisi timur",
      "Menyaksikan layang-layang hias saat angin musim kemarau",
    ],
    tips: [
      "Ombak selatan berarus balik kuat sehingga pengunjung disarankan bermain air hanya di tepi yang aman.",
      "Kombinasikan kunjungan langsung dengan Gumuk Pasir Parangkusumo karena berada dalam satu kawasan.",
    ],
    featuredRank: 1,
  },
  {
    slug: "hutan-pinus-mangunan",
    name: "Hutan Pinus Mangunan",
    regionId: "dlingo",
    regionLabel: "Perbukitan Dlingo",
    district: "Dlingo, Bantul",
    experienceId: "hutan",
    experienceLabel: "Hutan dan Kabut",
    tagline: "Hamparan pinus merkusii berkabut dengan panggung kayu dan udara sejuk pegunungan.",
    summary:
      "Kawasan hutan lindung di dataran tinggi timur Bantul yang tenang untuk jalan pagi, piknik keluarga, dan melihat kabut lembah.",
    story: [
      "Terletak di gugusan perbukitan Dlingo pada ketinggian sekitar 500 meter di atas permukaan laut, Hutan Pinus Mangunan dulunya adalah lahan tandus yang ditanami kembali hingga tumbuh menjadi tegakan pinus rapat.",
      "Saat pagi hari antara pukul enam hingga delapan, sinar matahari menembus celah batang pohon dan menyinari kabut tipis di sela ranting. Amfiteater kayu terbuka di bagian tengah kerap menjadi ruang berkumpul untuk pertunjukan akustik maupun acara komunitas.",
    ],
    image: "/images/bantul/mangunan.jpg",
    imageAlt: "Cahaya pagi menembus tegakan pohon pinus berkabut di Hutan Pinus Mangunan Bantul",
    openHours: "06.00 hingga 17.30 WIB",
    bestTime: "06.00 hingga 09.00 WIB saat kabut pagi belum turun",
    distanceFromCity: "23 km ke arah tenggara Yogyakarta",
    entryEstimate: "Rp 10.000 per orang (simulasi tiket masuk)",
    lat: -7.9265,
    lng: 110.4317,
    activities: [
      "Jalan santai di jalur setapak bawah kanopi pohon pinus",
      "Berfoto dan duduk menikmati udara sejuk di amfiteater kayu",
      "Minum wedang jahe dan menikmati gorengan hangat di kios warga",
    ],
    tips: [
      "Bawa jaket tipis bila datang sebelum pukul delapan pagi.",
      "Gunakan alas kaki yang tidak licin karena embun pagi sering membasahi jalan setapak tanah.",
    ],
    featuredRank: 2,
  },
  {
    slug: "desa-wisata-kasongan",
    name: "Desa Wisata Kasongan",
    regionId: "kasongan",
    regionLabel: "Kasongan & Sewon",
    district: "Kasihan, Bantul",
    experienceId: "budaya",
    experienceLabel: "Kriya dan Warisan",
    tagline: "Sentra kriya gerabah tanah liat warisan pengrajin Bantul sejak era kolonial.",
    summary:
      "Kampung pengrajin di barat daya kota tempat wisatawan bisa melihat proses pembakaran tradisional dan mencoba memutar roda gerabah.",
    story: [
      "Di sepanjang jalan kampung Bangunjiwo, Kasihan, puluhan bengkel dan galeri gerabah berjajar rapat menampilkan guci besar, pot terakota, lampu taman, hingga cendera mata tanah liat halus.",
      "Alih-alih sekadar berbelanja, pengunjung dapat mampir ke studio pengrajin lokal untuk mengikuti lokakarya singkat membentuk vas dari tanah liat basah di atas roda putar manual sebelum dikeringkan.",
    ],
    image: "/images/bantul/kasongan.jpg",
    imageAlt: "Tangan perajin membentuk guci tanah liat di roda putar di Desa Wisata Kasongan Bantul",
    openHours: "08.00 hingga 17.00 WIB setiap hari",
    bestTime: "09.00 hingga 11.30 WIB saat bengkel pengrajin aktif bekerja",
    distanceFromCity: "7 km dari Titik Nol Yogyakarta",
    entryEstimate: "Gratis masuk kawasan (lokakarya kriya mulai Rp 35.000)",
    lat: -7.8453,
    lng: 110.3371,
    activities: [
      "Mengikuti kelas singkat membentuk tanah liat bersama perajin lokal",
      "Berbelanja guci terakota dan aksesori dekorasi rumah buatan tangan",
      "Melihat teknik pewarnaan alami dan pembakaran tungku tradisional",
    ],
    tips: [
      "Datang di hari kerja pagi hari agar lebih leluasa mengobrol dengan perajin di dalam studio.",
      "Tanyakan layanan pengemasan kayu bila membeli gerabah berukuran besar.",
    ],
    featuredRank: 3,
  },
  {
    slug: "gumuk-pasir-parangkusumo",
    name: "Gumuk Pasir Parangkusumo",
    regionId: "pesisir",
    regionLabel: "Pesisir Selatan",
    district: "Kretek, Bantul",
    experienceId: "alam",
    experienceLabel: "Alam dan Pesisir",
    tagline: "Fenomena bentang pasir tipe barchan langka di Asia Tenggara dengan latar cemara laut.",
    summary:
      "Bentangan gundukan pasir alami dari material abu Gunung Merapi yang terbawa aliran Sungai Opak menuju pantai selatan.",
    story: [
      "Gumuk Pasir Parangkusumo terbentuk dari proses alam panjang ketika material vulkanik Merapi bermuara di Samudra Hindia lalu ditiup angin musim tenggara hingga mengendap membentuk bukit pasir tipe sabit.",
      "Hamparan berbukit ini menjadi laboratorium geografi terbuka sekaligus arena sandboarding populer. Pada akhir sore, bayangan gundukan pasir membentuk garis kontur tajam yang disukai penggemar fotografi lanskap.",
    ],
    image: "/images/bantul/gumuk-pasir.jpg",
    imageAlt: "Bukit pasir vulkanik beriak angin di Gumuk Pasir Parangkusumo Bantul",
    openHours: "07.00 hingga 18.00 WIB",
    bestTime: "07.00 hingga 09.00 WIB atau 16.00 hingga 17.45 WIB",
    distanceFromCity: "26 km selatan Yogyakarta",
    entryEstimate: "Masuk retribusi kawasan Pantai Parangtritis",
    lat: -8.0176,
    lng: 110.3198,
    activities: [
      "Mencoba papan seluncur pasir (sandboarding) di lereng gumuk",
      "Fotografi lanskap bertekstur riak angin saat matahari rendah",
      "Mengenal zona konservasi geologi bentang alam pantai selatan",
    ],
    tips: [
      "Hindari siang hari terik antara pukul sebelas hingga dua karena pasir sangat panas.",
      "Gunakan kacamata pelindung dan simpan kamera rapat saat angin pantai bertiup kencang.",
    ],
    featuredRank: 4,
  },
  {
    slug: "makam-raja-raja-imogiri",
    name: "Kompleks Pajimatan Imogiri",
    regionId: "imogiri",
    regionLabel: "Imogiri & Jejeran",
    district: "Imogiri, Bantul",
    experienceId: "budaya",
    experienceLabel: "Kriya dan Warisan",
    tagline: "Situs arsitektur batu bata dan tangga sakral raja-raja Mataram sejak abad ke-17.",
    summary:
      "Kompleks bersejarah di puncak Bukit Merak yang memadukan tata ruang Hindu-Jawa dan tradisi Islam Mataraman dalam suasana hening.",
    story: [
      "Dibangun pada masa Sultan Agung Hanyokrokusumo tahun 1632, kompleks Pajimatan Imogiri menjadi tempat peristirahatan raja-raja Kasultanan Yogyakarta dan Kasunanan Surakarta. Gapura bata merah tanpa semen berdiri berderet menaiki lereng bukit.",
      "Pendakian ratusan anak tangga batu dinaungi pepohonan kamboja tua menghadirkan suasana kontemplatif. Di sekitar kaki bukit, wisatawan juga dapat singgah ke sentra batik tulis Imogiri di Desa Wukirsari.",
    ],
    image: "/images/bantul/imogiri.jpg",
    imageAlt: "Gapura bata merah tradisional Jawa dan tangga batu di kompleks bersejarah Imogiri Bantul",
    openHours: "Minggu dan Senin 09.00 hingga 16.00 WIB, Jumat 13.00 hingga 16.00 WIB (halaman luar buka harian)",
    bestTime: "08.00 hingga 10.30 WIB sebelum tengah hari",
    distanceFromCity: "17 km tenggara Yogyakarta",
    entryEstimate: "Sukarela (sewa busana adat Jawa bagi peziarah inti)",
    lat: -7.9195,
    lng: 110.3958,
    activities: [
      "Menapaki ratusan anak tangga batu bersejarah di bawah rindang pohon kamboja",
      "Mengamati detail ukiran gapura Paduraksa dan Candi Bentar era Mataram",
      "Melanjutkan kunjungan ke sentra batik tulis Wukirsari di kaki bukit",
    ],
    tips: [
      "Kenakan pakaian sopan dan patuhi aturan tidak mengambil foto di area cungkup makam inti.",
      "Siapkan air minum karena rute tangga menuju pelataran atas cukup panjang.",
    ],
  },
  {
    slug: "sate-klathak-jejeran",
    name: "Sentra Sate Klathak Jejeran",
    regionId: "imogiri",
    regionLabel: "Imogiri & Jejeran",
    district: "Pleret, Bantul",
    experienceId: "kuliner",
    experienceLabel: "Kuliner Projotamansari",
    tagline: "Kuliner ikonik daging kambing muda bertusuk jeruji besi dengan kuah gulai hangat.",
    summary:
      "Pengalaman bersantap khas Bantul dengan teknik bakar jeruji sepeda yang menghantarkan panas merata sampai ke bagian dalam daging.",
    story: [
      "Berbeda dari sate berlumur kecap manis pekat, sate klathak khas Jejeran hanya dibumbui garam dan sedikit ketumbar sebelum dibakar di atas bara arang. Tusukan besi jeruji sepeda menghantarkan panas dari dalam sehingga daging kambing tetap empuk.",
      "Seporsi sate klathak disajikan bersama kuah gulai kuning gurih tanpa santan berlebihan, irisan bawang merah segar, serta cabai rawit utuh yang menjadi penutup sempurna setelah seharian berkeliling Dlingo atau Parangtritis.",
    ],
    image: "/images/bantul/sate-klathak.jpg",
    imageAlt: "Sate klathak tusuk besi dengan kuah gulai dan bawang merah di atas meja kayu Bantul",
    openHours: "10.00 hingga 23.00 WIB (paling ramai sore hingga malam)",
    bestTime: "18.00 hingga 21.00 WIB selepas dari pantai atau Dlingo",
    distanceFromCity: "10 km selatan Kota Yogyakarta",
    entryEstimate: "Rp 30.000 sampai Rp 45.000 per porsi (simulasi harga menu)",
    lat: -7.8693,
    lng: 110.3911,
    activities: [
      "Menikmati sate klathak bakar jeruji besi langsung dari panggangan arang",
      "Mencoba tengkleng, tongseng, atau nasi goreng kambing khas Pleret",
      "Menyeruput teh poci gula batu setelah perjalanan jauh",
    ],
    tips: [
      "Datang sebelum pukul tujuh malam saat akhir pekan untuk menghindari antrean panjang.",
      "Minta kuah gulai dipisah jika ingin rasa bakar garam lebih menonjol.",
    ],
  },
  {
    slug: "pantai-goa-cemara",
    name: "Pantai Goa Cemara",
    regionId: "pesisir",
    regionLabel: "Pesisir Selatan",
    district: "Sanden, Bantul",
    experienceId: "alam",
    experienceLabel: "Alam dan Pesisir",
    tagline: "Lorong rindang pohon cemara udang yang teduh menuju pesisir barat Bantul.",
    summary:
      "Pantai keluarga dengan kanopi pohon cemara yang membentuk terowongan hijau alami serta lokasi konservasi tukik musiman.",
    story: [
      "Bergeser ke barat dari kawasan Parangtritis, Pantai Goa Cemara menawarkan suasana jauh lebih teduh berkat ratusan pohon cemara udang yang ditanam warga sejak awal 2000-an untuk menahan angin laut.",
      "Ranting cemara yang saling bertaut membentuk lorong alami tempat keluarga menggelar tikar di atas pasir. Area ini juga menjadi titik pengamatan konservasi penyu laut pada bulan tertentu.",
    ],
    image: "/images/bantul/parangtritis.jpg",
    imageAlt: "Pesisir selatan Bantul dengan naungan pantai yang tenang",
    openHours: "06.00 hingga 18.00 WIB",
    bestTime: "08.00 hingga 11.00 WIB atau 15.30 hingga 17.30 WIB",
    distanceFromCity: "31 km barat daya Yogyakarta",
    entryEstimate: "Rp 15.000 per orang (simulasi retribusi kawasan pantai barat)",
    lat: -7.9991,
    lng: 110.2493,
    activities: [
      "Piknik keluarga di bawah kanopi rindang terowongan cemara udang",
      "Berjalan kaki di sepanjang jalur pantai Sanden yang lebih lengang",
      "Mencicipi hidangan ikan laut segar di warung kelompok nelayan",
    ],
    tips: [
      "Cocok untuk wisatawan yang ingin suasana pantai teduh tanpa paparan matahari langsung.",
      "Lanjutkan berkendara ke arah Pantai Baru untuk melihat kuliner seafood pesisir.",
    ],
  },
  {
    slug: "puncak-becici",
    name: "Puncak Becici",
    regionId: "dlingo",
    regionLabel: "Perbukitan Dlingo",
    district: "Dlingo, Bantul",
    experienceId: "hutan",
    experienceLabel: "Hutan dan Kabut",
    tagline: "Menara pandang pinus Dlingo menghadap siluet Merapi hingga garis pantai selatan.",
    summary:
      "Titik pandang puncak bukit kapur dan hutan pinus yang memperlihatkan lanskap Yogyakarta dari utara ke selatan saat cuaca cerah.",
    story: [
      "Terletak tidak jauh di sebelah utara Hutan Pinus Mangunan, Puncak Becici berada di tepi tebing yang menghadap ke dataran rendah Bantul. Dari gardu kayu setinggi tajuk pinus, siluet Gunung Merapi dan Candi Prambanan dapat terlihat di kejauhan pada pagi yang bersih.",
      "Jalur pejalan kaki ditata sederhana mengikuti kontur batuan bukit, menjadikan kawasan ini persinggahan yang pas menjelang matahari tenggelam.",
    ],
    image: "/images/bantul/mangunan.jpg",
    imageAlt: "Pemandangan hutan pinus di dataran tinggi Dlingo Bantul saat pagi hari",
    openHours: "06.00 hingga 20.00 WIB",
    bestTime: "16.30 hingga 18.00 WIB untuk melihat cahaya senja di balik bukit",
    distanceFromCity: "24 km tenggara Yogyakarta",
    entryEstimate: "Rp 10.000 per orang (simulasi tiket masuk)",
    lat: -7.9016,
    lng: 110.4383,
    activities: [
      "Menikmati pemandangan horizon Kota Yogyakarta dari gardu pandang pinus",
      "Beristirahat di area berkemah dan kursi kayu lereng bukit",
      "Mengunjungi kedai kopi lokal Dlingo di sepanjang jalan pulang",
    ],
    tips: [
      "Cuaca cerah di sore hari memberikan jarak pandang terbaik ke arah barat.",
      "Gabungkan dalam satu rute dengan Hutan Pinus Mangunan dan Kebun Buah Mangunan.",
    ],
  },
];

export const TRAVEL_IDEAS: TravelIdea[] = [
  {
    slug: "rute-satu-hari-timur-ke-selatan",
    title: "Sehari di Bantul: Kabut Pinus hingga Senja Samudra",
    duration: "1 Hari Penuh (06.00 – 20.00 WIB)",
    category: "Itinerary Alam",
    excerpt:
      "Mulai dari udara dingin Hutan Pinus Mangunan, menyusuri sentra batik Imogiri, lalu menutup sore di Gumuk Pasir dan Sate Klathak Jejeran.",
    stops: [
      "Hutan Pinus Mangunan",
      "Kompleks Pajimatan Imogiri",
      "Pantai Parangtritis",
      "Sentra Sate Klathak Jejeran",
    ],
  },
  {
    slug: "jelajah-kriya-dan-pesisir-barat",
    title: "Rute Santai Kriya Gerabah dan Teduh Pesisir",
    duration: "Setengah Hari (09.00 – 17.00 WIB)",
    category: "Budaya & Keluarga",
    excerpt:
      "Cocok untuk keluarga: mencoba roda putar tanah liat di Kasongan sebelum piknik teduh di bawah cemara Pantai Goa Cemara.",
    stops: ["Desa Wisata Kasongan", "Pantai Goa Cemara", "Gumuk Pasir Parangkusumo"],
  },
];

export const SEASON_EVENTS: SeasonEvent[] = [
  {
    month: "Mei",
    name: "Upacara Adat Labuhan Parangkusumo (Jadwal Contoh)",
    location: "Cepuri Parangkusumo, Kretek",
    note: "Prosesi tradisional pesisir selatan sebagai wujud syukur masyarakat.",
  },
  {
    month: "Agustus",
    name: "Festival Layang-Layang Nusantara (Jadwal Contoh)",
    location: "Pantai Parangkusumo, Bantul",
    note: "Angin kemarau selatan mengudara dengan puluhan layangan kreasi tradisional.",
  },
  {
    month: "Oktober",
    name: "Pekan Kriya & Gerabah Kasongan (Jadwal Contoh)",
    location: "Desa Wisata Kasongan, Kasihan",
    note: "Pameran terakota terbuka, lokakarya keluarga, dan pertunjukan seni rakyat.",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((item) => item.slug === slug);
}

export function filterDestinations(options: {
  query?: string;
  region?: string;
  experience?: string;
}): Destination[] {
  const q = (options.query ?? "").trim().toLowerCase();
  const region = (options.region ?? "semua").toLowerCase();
  const experience = (options.experience ?? "semua").toLowerCase();

  return DESTINATIONS.filter((item) => {
    if (region !== "semua" && item.regionId !== region) return false;
    if (experience !== "semua" && item.experienceId !== experience) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.district.toLowerCase().includes(q) ||
      item.regionLabel.toLowerCase().includes(q) ||
      item.tagline.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q)
    );
  });
}
