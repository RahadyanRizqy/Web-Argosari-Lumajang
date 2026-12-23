import kepalaDesaImg from "../assets/Pak Asis.png";
import baganVisualImg from "../assets/bagan.png";
import baganFotoImg from "../assets/Bagan Perangkat Desa Desktop.png";
import pegununganImg from "../assets/pegunungan.JPG";
import kabutImg from "../assets/kabut.jpeg";
import sawiImg from "../assets/sawi.jpeg";
import bromoImg from "../assets/bromo.png";
import karoImg from "../assets/karo.JPG";
import semeruImg from "../assets/semeru.jpeg";
import argosariImg from "../assets/argosari.JPG";
import adelImg from "../assets/adel.JPG";
import logoLumajangImg from "../assets/logo-lumajang.png";

// Data Resmi Desa Argosari, Kecamatan Senduro, Kabupaten Lumajang

export const villageAssets = {
  kepalaDesa: kepalaDesaImg,
  logoLumajang: logoLumajangImg,
  baganVisual: baganVisualImg,
  baganFoto: baganFotoImg,
  pegunungan: pegununganImg,
  kabut: kabutImg,
  sawi: sawiImg,
  bromo: bromoImg,
  karo: karoImg,
  semeru: semeruImg,
  argosari: argosariImg,
  adel: adelImg,
};

export const villageInfo = {
  name: "Desa Argosari",
  tagline: "Negeri di Atas Awan — Puncak B29",
  subTagline: "Pemerintahan Desa Argosari, Kecamatan Senduro, Kabupaten Lumajang, Jawa Timur",
  headOfVillage: "Pemerintahan Desa Argosari",
  headName: "Asis Wiyanto",
  headTitle: "Pj. Kepala Desa Argosari",
  headPhoto: kepalaDesaImg,
  elevation: "2.200 MDPL",
  coordinates: "7°59'41\"S · 112°59'57\"E",
  temperature: "10°C",
  contact: {
    phone: "62-857-0639-1284",
    phoneHref: "+6285706391284",
    email: "desaargosari@gmail.com",
    address: "Jl. Bromo, RT.03/RW.03, Argosari, Kec. Senduro, Kabupaten Lumajang, Jawa Timur 67361",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.799793081691!2d112.9969562!3d-7.9947222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd636d1b7d519b7%3A0xb35ec96317b3c22b!2sArgosari%2C%20Senduro%2C%20Lumajang%20Regency%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    qrOneLink: "https://swadarmasenduro2026.github.io/QR-ONE-ARGOSARI/#daftar",
  },
};

export const heroScenes = [
  {
    id: "semeru",
    label: "Fajar Semeru",
    location: "Cakrawala Puncak B29 · 2.900 MDPL",
    image: semeruImg,
    alt: "Fajar keemasan Gunung Semeru di atas lautan awan Desa Argosari",
  },
  {
    id: "awan",
    label: "Lautan Awan",
    location: "Perbukitan Terasering Argosari",
    image: bromoImg,
    alt: "Hamparan lautan awan menyelimuti lereng hijau Desa Argosari",
  },
  {
    id: "lembah",
    label: "Lembah Tengger",
    location: "Permukiman & Ladang Argosari · 2.200 MDPL",
    image: argosariImg,
    alt: "Sinar mentari pagi menembus pepohonan cemara di Lembah Desa Argosari",
  },
];

export const populationStats = {
  totalPopulation: 3233,
  families: 1114,
  male: 1622,
  female: 1611,
};

export const filmStripImages = [
  {
    id: 1,
    title: "Fajar Semeru di Atas Lautan Awan",
    category: "Wisata Alam",
    location: "Puncak B29",
    url: semeruImg,
  },
  {
    id: 2,
    title: "Hamparan Lautan Awan & Bukit Terasering",
    category: "Taman Nasional",
    location: "Kawasan Bromo Tengger",
    url: bromoImg,
  },
  {
    id: 3,
    title: "Mentari Pagi di Lembah Argosari",
    category: "Keasrian Desa",
    location: "Desa Argosari",
    url: argosariImg,
  },
  {
    id: 4,
    title: "Sakralnya Tradisi & Upacara Suku Tengger",
    category: "Budaya",
    location: "Adat Karo Tengger",
    url: karoImg,
  },
  {
    id: 5,
    title: "Pertanian Sayur & Kentang Dataran Tinggi",
    category: "Pertanian",
    location: "Ladang Andosol",
    url: sawiImg,
  },
  {
    id: 6,
    title: "Kabut Pagi Menyelimuti Lereng Senduro",
    category: "Alam",
    location: "Perbukitan Argosari",
    url: kabutImg,
  },
  {
    id: 7,
    title: "Lanskap Pegunungan Tengger",
    category: "Pemandangan",
    location: "Jalur Puncak B29",
    url: pegununganImg,
  },
];

export const geographyData = {
  rtCount: 11,
  rwCount: 4,
  areaSize: "274.565 Ha",
  landType: "Andosol Vulkanik Subur",
  occupations: [
    {
      title: "Petani",
      desc: "Komoditas utama kentang, bawang daun, kubis, sawi, dan tanaman herbal adas khas pegunungan.",
      icon: "Sprout",
    },
    {
      title: "Peternak",
      desc: "Usaha peternakan babi dan ayam yang menopang ketahanan pangan dan ekonomi keluarga.",
      icon: "Beef",
    },
    {
      title: "Pengrajin",
      desc: "Kerajinan tangan bambu dan cendera mata khas budaya Suku Tengger yang otentik.",
      icon: "Hammer",
    },
    {
      title: "Wirausaha",
      desc: "Pengelolaan homestay pegunungan, kuliner hangat lokal, dan jasa transportasi wisata B29.",
      icon: "Store",
    },
  ],
};

export const geographicalConditions = [
  { label: "Ketinggian", value: "2.200 m", unit: "di atas permukaan laut", icon: "Mountain" },
  { label: "Koordinat", value: "7°59'41\"S", unit: "112°59'57\"E", icon: "MapPin" },
  { label: "Curah Hujan", value: "1.992 mm", unit: "rata-rata per tahun", icon: "CloudRain" },
  { label: "Topografi", value: "Dataran Tinggi", unit: "Lereng Pegunungan Tengger", icon: "TrendingUp" },
  { label: "Suhu Rata-rata", value: "10°C", unit: "Sejuk & berkabut alami", icon: "Thermometer" },
  { label: "Jenis Tanah", value: "Andosol", unit: "Vulkanik sangat subur", icon: "Layers" },
];

export const villageBoundaries = {
  north: {
    name: "Taman Nasional Bromo Tengger Semeru",
    desc: "Kawasan konservasi pegunungan & lautan pasir Tengger",
    direction: "Utara",
    code: "N",
  },
  east: {
    name: "Desa Ledok Ombo",
    desc: "Batas administratif sebelah Timur",
    direction: "Timur",
    code: "E",
  },
  south: {
    name: "Desa Kandangtepus",
    desc: "Batas administratif sebelah Selatan",
    direction: "Selatan",
    code: "S",
  },
  west: {
    name: "Desa Ngadirejo",
    desc: "Batas administratif sebelah Barat",
    direction: "Barat",
    code: "W",
  },
};

export const villageHistoryText = [
  {
    chapter: "01",
    title: "Asal-Usul Nama & Gerbang Negeri di Atas Awan",
    body: "Desa Argosari terletak di lereng Pegunungan Bromo Tengger Semeru pada ketinggian 2.200 meter di atas permukaan laut. Nama Argosari berasal dari bahasa Jawa, 'Argo' yang berarti Gunung dan 'Sari' yang berarti Inti atau Kebaikan. Desa ini dikenal sebagai pintu gerbang utama menuju Puncak B29 yang dijuluki 'Negeri di Atas Awan'.",
  },
  {
    chapter: "02",
    title: "Harmoni Keturunan Suku Tengger",
    body: "Secara historis, masyarakat Desa Argosari merupakan bagian dari keturunan Suku Tengger yang memegang teguh kearifan lokal, norma kebersamaan, serta nilai-nilai gotong royong yang luhur. Kehidupan bermasyarakat berjalan harmonis di tengah keindahan alam yang masih sangat murni.",
  },
  {
    chapter: "03",
    title: "Kesuburan Tanah Vulkanik & Agrowisata",
    body: "Tanah vulkanik jenis Andosol yang sangat subur menjadikan pertanian sebagai penopang ekonomi utama desa. Komoditas kentang Argosari, kubis, bawang daun, hingga tanaman herbal adas telah dikenal luas di Jawa Timur. Seiring berjalannya waktu, potensi pariwisata Puncak B29 dan B30 menjadikan Argosari salah satu destinasi agrowisata utama di Kabupaten Lumajang.",
  },
  {
    chapter: "04",
    title: "Visi Tata Kelola Modern & Berkelanjutan",
    body: "Pemerintahan Desa Argosari terus berkomitmen untuk mendorong kemajuan desa yang modern, sejahtera, berkelanjutan, dan berbudaya dengan memanfaatkan teknologi informasi untuk memberikan pelayanan terbaik bagi seluruh warga desa dan wisatawan.",
  },
];

export const orgStructureData = {
  cleanChartImg: baganVisualImg,
  photoChartImg: baganFotoImg,
  leadership: [
    { position: "Pj. Kepala Desa", name: "Asis Wiyanto", group: "Pimpinan Desa" },
    { position: "Badan Permusyawaratan Desa (BPD)", name: "Satum", group: "Lembaga Mitra" },
    { position: "Sekretaris Desa", name: "Nariyo", group: "Sekretariat" },
  ],
  affairs: [
    { position: "Kepala Urusan TU & Umum", name: "Sukrimat", group: "Sekretariat Desa" },
    { position: "Kepala Urusan Perencanaan", name: "Astono", group: "Sekretariat Desa" },
    { position: "Kepala Urusan Keuangan", name: "Sulistyo", group: "Sekretariat Desa" },
  ],
  sections: [
    { position: "Kepala Seksi Pemerintahan", name: "Suyono", group: "Pelaksana Teknis" },
    { position: "Kepala Seksi Kesejahteraan", name: "Ngatari", group: "Pelaksana Teknis" },
    { position: "Kepala Seksi Pelayanan", name: "Supakis", group: "Pelaksana Teknis" },
  ],
  hamlets: [
    { position: "Kepala Dusun Argosari", name: "Misnoyo", group: "Pelaksana Kewilayahan" },
    { position: "Kepala Dusun Pusung Duwur", name: "Duwur", group: "Pelaksana Kewilayahan" },
    { position: "Kepala Dusun Bakalan", name: "Sunarto", group: "Pelaksana Kewilayahan" },
    { position: "Kepala Dusun Gedok", name: "Wisnu", group: "Pelaksana Kewilayahan" },
  ],
};

export const tourismSpots = [
  {
    id: "b29",
    name: "Puncak B29 Argosari",
    subtitle: "Negeri di Atas Awan",
    elevation: "2.900 MDPL",
    bestTime: "04.30 – 07.00 WIB",
    desc: "Destinasi puncak tertinggi dengan panorama lautan awan yang megah, matahari terbit keemasan, serta siluet agung Gunung Semeru dan kaldera Bromo di cakrawala.",
    image: semeruImg,
    tag: "Wisata Unggulan",
  },
  {
    id: "b30",
    name: "Puncak B30 & Terasering Awan",
    subtitle: "Panorama 360 Derajat",
    elevation: "2.980 MDPL",
    bestTime: "05.00 – 09.00 WIB",
    desc: "Titik pengamatan tertinggi di sisi timur kawasan Bromo Tengger dengan bentangan bukit hijau terasering yang langsung menghadap hamparan awan luas.",
    image: bromoImg,
    tag: "Spot Panorama",
  },
  {
    id: "agrowisata",
    name: "Agrowisata Perkebunan Sayur & Kentang",
    subtitle: "Wisata Petik Hasil Bumi",
    elevation: "2.200 MDPL",
    bestTime: "07.00 – 11.00 WIB",
    desc: "Pengalaman menyusuri ladang bertingkat milik petani Tengger—mulai dari kentang unggul, bawang daun, kubis, hingga sawi segar yang tumbuh di tanah vulkanik Andosol.",
    image: sawiImg,
    tag: "Edukasi & Tani",
  },
  {
    id: "budaya",
    name: "Wisata Budaya Suku Tengger",
    subtitle: "Tradisi & Kearifan Leluhur",
    elevation: "Desa Adat Argosari",
    bestTime: "Sepanjang Tahun & Hari Raya Karo",
    desc: "Menyaksikan langsung kehidupan harmonis dan tradisi sakral warisan leluhur Suku Tengger yang lestari dalam kehangatan gotong royong masyarakat Argosari.",
    image: karoImg,
    tag: "Warisan Budaya",
  },
];

export const visitorTips = [
  {
    title: "Waktu Terbaik Fajar",
    detail: "Berangkat menuju Puncak B29 sekitar pukul 04.00 WIB agar menyaksikan semburat fajar emas di atas lautan awan.",
    metric: "04.30 WIB",
  },
  {
    title: "Persiapkan Pakaian Hangat",
    detail: "Suhu rata-rata desa berada di kisaran 10°C dan dapat lebih dingin saat dini hari. Bawa jaket tebal, sarung tangan, dan kupluk.",
    metric: "~10°C",
  },
  {
    title: "Transportasi Lokal",
    detail: "Manfaatkan layanan ojek wisata dan jip warga lokal Argosari yang telah terbiasa melintasi kontur pegunungan B29.",
    metric: "40 km Lumajang",
  },
  {
    title: "Hormati Adat & Alam",
    detail: "Jaga kebersihan jalur wisata, tidak memetik tanaman ladang tanpa izin, dan hormati tata krama masyarakat adat Tengger.",
    metric: "Lestari",
  },
];

export const galleryImages = [
  {
    id: 1,
    title: "Fajar Emas Gunung Semeru & Lautan Awan",
    category: "Wisata",
    location: "Puncak B29 Argosari",
    aspect: "wide",
    url: semeruImg,
  },
  {
    id: 2,
    title: "Hamparan Lautan Awan & Perbukitan Terasering",
    category: "Wisata",
    location: "Puncak B30 Senduro",
    aspect: "wide",
    url: bromoImg,
  },
  {
    id: 3,
    title: "Upacara Adat & Kearifan Suku Tengger",
    category: "Budaya",
    location: "Desa Adat Argosari",
    aspect: "square",
    url: karoImg,
  },
  {
    id: 4,
    title: "Sinar Pagi di Lembah Desa Argosari",
    category: "Alam",
    location: "Permukiman Argosari",
    aspect: "wide",
    url: argosariImg,
  },
  {
    id: 5,
    title: "Kabut Pagi Menyelimuti Ladang Pegunungan",
    category: "Alam",
    location: "Perbukitan Senduro",
    aspect: "tall",
    url: kabutImg,
  },
  {
    id: 6,
    title: "Panen Sayur Segar di Lahan Vulkanik Andosol",
    category: "Pertanian",
    location: "Ladang Bawang & Sawi",
    aspect: "tall",
    url: sawiImg,
  },
  {
    id: 7,
    title: "Panorama Pegunungan Berkabut di Pagi Hari",
    category: "Alam",
    location: "Punggungan Tengger",
    aspect: "wide",
    url: pegununganImg,
  },
  {
    id: 8,
    title: "Suasana Asri & Ramah di Lereng Argosari",
    category: "Alam",
    location: "Bukit Argosari",
    aspect: "wide",
    url: adelImg,
  },
  {
    id: 9,
    title: "Pj. Kepala Desa & Pemerintahan Desa Argosari",
    category: "Pemerintahan",
    location: "Kantor Desa Argosari",
    aspect: "square",
    url: kepalaDesaImg,
  },
];
