import KepalaDesa from "../assets/Pak Asis.png";
import BaganDesaDesktop from "../assets/Bagan Perangkat Desa Desktop.png";
import pegunungan from "../assets/pegunungan.JPG";
import kabut from "../assets/kabut.jpeg";
import sawi from "../assets/sawi.jpeg";
import bromo from "../assets/bromo.png";
import karo from "../assets/karo.JPG";
import semeru from "../assets/semeru.jpeg";
import argosari from "../assets/argosari.JPG";
import adel from "../assets/adel.JPG";
import bagan from "../assets/bagan.png"

// Data lengkap Desa Argosari, Kecamatan Senduro, Kabupaten Lumajang

export const villageInfo = {
  name: "Desa Argosari",
  tagline: "Negeri di Atas Awan - Puncak B29",
  subTagline: "Pemerintahan Desa Argosari, Kecamatan Senduro, Kabupaten Lumajang, Jawa Timur",
  headOfVillage: "Pemerintahan Desa Argosari",
  headPhoto: KepalaDesa,
  contact: {
    phone: "62-857-0639-1284",
    email: "desaargosari@gmail.com",
    address: "Jl. Bromo, RT.03/RW.03, Argosari, Kec. Senduro, Kabupaten Lumajang, Jawa Timur 67361",
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.799793081691!2d112.9969562!3d-7.9947222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd636d1b7d519b7%3A0xb35ec96317b3c22b!2sArgosari%2C%20Senduro%2C%20Lumajang%20Regency%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    qrOneLink: "https://swadarmasenduro2026.github.io/QR-ONE-ARGOSARI/#daftar"
  }
};

export const populationStats = {
  totalPopulation: 3233,
  families: 1114,
  male: 1622,
  female: 1611,
};

export const filmStripImages = [
  {
    id: 1,
    title: "Puncak B29 Negeri di Atas Awan",
    category: "Wisata Alam",
    url: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    title: "Pertanian Kentang & Sayur Tengger",
    category: "Pertanian",
    url: sawi
  },
  {
    id: 3,
    title: "Lansdscap Pegunungan Argosari",
    category: "Pemandangan",
    url: pegunungan
  },
  {
    id: 4,
    title: "Budaya & Tradisi Suku Tengger",
    category: "Budaya",
    url: karo
  },
  {
    id: 5,
    title: "Kawasan Bromo Tengger Semeru",
    category: "Taman Nasional",
    url: bromo
  },
  {
    id: 6,
    title: "Kabut Pagi di Perbukitan Senduro",
    category: "Keasrian Desa",
    url: kabut
  }
];

export const geographyData = {
  rtCount: 11,
  rwCount: 4,
  areaSize: "274.565 Ha",
  landType: "Subur Pertanian",
  occupations: [
    { title: "Petani", desc: "Komoditas utama kentang, bawang daun, kubis, dan adas", icon: "Sprout" },
    { title: "Peternak", desc: "Peternak Babi dan Ayam", icon: "Beef" },
    { title: "Pengrajin", desc: "Kerajinan tangan bambu dan souvenir budaya Tengger", icon: "Hammer" },
    { title: "Wirausaha", desc: "Usaha homestay, warung olahan lokal, dan jip wisata", icon: "Store" }
  ]
};

export const geographicalConditions = [
  { label: "Ketinggian", value: "2200 m", unit: "di atas permukaan laut", icon: "Mountain" },
  { label: "Koordinat", value: "7°59'41\"S", unit: "112°59'57\"E", icon: "MapPin" },
  { label: "Curah Hujan", value: "1992 mm", unit: "per tahun", icon: "CloudRain" },
  { label: "Topografi", value: "Dataran Tinggi", unit: "Pegunungan Tengger", icon: "TrendingUp" },
  { label: "Suhu Rata-rata", value: "10°C", unit: "Sejuk & Dingin", icon: "Thermometer" },
  { label: "Jenis Tanah", value: "Andosol", unit: "Vulkanik Sangat Subur", icon: "Layers" }
];

export const villageBoundaries = {
  east: { name: "Desa Ledok Ombo", desc: "Batas sebelah Timur", direction: "Timur" },
  south: { name: "Desa Kandangtepus", desc: "Batas sebelah Selatan", direction: "Selatan" },
  north: { name: "Taman Nasional Bromo Tengger Semeru", desc: "Batas sebelah Utara", direction: "Utara" },
  west: { name: "Desa Ngadirejo", desc: "Batas sebelah Barat", direction: "Barat" }
};

export const villageHistoryText = [
  "Desa Argosari terletak di lereng Pegunungan Bromo Tengger Semeru pada ketinggian 2.200 meter di atas permukaan laut. Nama Argosari berasal dari bahasa Jawa, 'Argo' yang berarti Gunung dan 'Sari' yang berarti Inti atau Kebaikan. Desa ini dikenal sebagai pintu gerbang utama menuju Puncak B29 yang dijuluki 'Negeri di Atas Awan'.",
  "Secara historis, masyarakat Desa Argosari merupakan bagian dari keturunan Suku Tengger yang memegang teguh kearifan lokal, norma kebersamaan, serta nilai-nilai gotong royong yang luhur. Kehidupan bermasyarakat berjalan harmonis di tengah keindahan alam yang masih sangat murni.",
  "Tanah vulkanik jenis Andosol yang sangat subur menjadikan pertanian sebagai penopang ekonomi utama desa. Komoditas kentang Argosari, kubis, bawang daun, hingga tanaman herbal adas telah dikenal luas di Jawa Timur. Seiring berjalannya waktu, potensi pariwisata Puncak B29 dan B30 menjadikan Argosari salah satu destinasi agrowisata utama di Kabupaten Lumajang.",
  "Pemerintahan Desa Argosari terus berkomitmen untuk mendorong kemajuan desa yang modern, sejahtera, berkelanjutan, dan berbudaya dengan memanfaatkan teknologi informasi untuk memberikan pelayanan terbaik bagi seluruh warga desa dan wisatawan."
];

export const orgStructureData = {
  desktopChartImg: bagan,
  mobileChartImg: bagan,
  // members: [
  //   { position: "PJ Desa", name: "Asis Wiyanto", role: "Pimpinan Pemerintah Desa", level: 1 },
  //   { position: "Sekretaris Desa", name: "Nariyo", role: "Koordinator Administrasi & Keuangan", level: 2 },
  //   { position: "Kaur Keuangan", name: "Urusan Keuangan", role: "Pengelola Anggaran APBDes", level: 3 },
  //   { position: "Kaur Umum & Perencanaan", name: "Urusan Umum", role: "Inventaris & Perencanaan Desa", level: 3 },
  //   { position: "Kasi Pemerintahan", name: "Seksi Pemerintahan", role: "Pelayanan Publik & Keamanan", level: 3 },
  //   { position: "Kasi Kesejahteraan & Pelayanan", name: "Seksi Kesra", role: "Pembangunan & Pemberdayaan", level: 3 },
  //   { position: "Kepala Dusun Argosari", name: "Kasun I", role: "Kepala Wilayah Dusun I", level: 4 },
  //   { position: "Kepala Dusun Bakalan", name: "Kasun II", role: "Kepala Wilayah Dusun II", level: 4 },
  //   { position: "Kepala Dusun Gedok", name: "Kasun III", role: "Kepala Wilayah Dusun III", level: 4 }
  // ]
};

export const tourismSpots = [
  {
    id: "b29",
    name: "Puncak B29 Argosari",
    subtitle: "Negeri di Atas Awan",
    desc: "Destinasi puncak tertinggi 2.900 mdpl dengan pemandangan lautan awan, sunrise memukau, dan pemandangan Gunung Bromo & Semeru.",
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=800",
    tag: "Wisata Unggulan"
  },
  {
    id: "b30",
    name: "Puncak B30",
    subtitle: "Panorama 360 Drajat",
    desc: "Spot pengamatan tertinggi di sisi timur kawasan Bromo Tengger dengan pemandangan alami yang menakjubkan dan udara sangat segar.",
    image: bromo,
    tag: "Spot Foto"
  },
  {
    id: "agrowisata",
    name: "Agrowisata Perkebunan Sayur dan Kentang",
    subtitle: "Wisata Petik Sayur Segar",
    desc: "Pengalaman belajar dan berwisata langsung di ladang bertingkat kentang & sayuran khas pegunungan milik warga tempatan.",
    image: sawi,
    tag: "Edukasi & Tani"
  },
  {
    id: "budaya",
    name: "Wisata Budaya Tengger",
    subtitle: "Tradisi & Upacara Adat",
    desc: "Menyaksikan kehidupan harmonis dan tradisi adat warisan leluhur Suku Tengger yang senantiasa dijaga keasriannya.",
    image: karo,
    tag: "Warisan Budaya"
  }
];

export const galleryImages = [
  {
    id: 1,
    title: "Foto Perangkat Desa",
    category: "Pemerintahan",
    aspect: "wide",
    url: pegunungan
  },
  {
    id: 2,
    title: "Lahan Pertanian Sawi",
    category: "Pertanian",
    aspect: "wide",
    url: sawi
  },
  {
    id: 3,
    title: "Sunrise di Puncak B29 Senduro",
    category: "Wisata",
    aspect: "tall",
    url: bromo
  },
  {
    id: 4,
    title: "Masyarakat Adat Suku Tengger",
    category: "Budaya",
    aspect: "square",
    url: karo
  },
  {
    id: 5,
    title: "Keindahan Lembah dan Kabut Pagi",
    category: "Alam",
    aspect: "wide",
    url: kabut
  },
  {
    id: 6,
    title: "Gugusan Pegunungan Bromo Semeru",
    category: "Wisata",
    aspect: "tall",
    url: semeru
  },
  {
    id: 7,
    title: "Landscape Argosari",
    category: "Pertanian",
    aspect: "square",
    url: argosari
  },
  {
    id: 8,
    title: "Foto di Pegunungan Argosari",
    category: "alam",
    aspect: "wide",
    url: adel
  },
  {
    id: 9,
    title: "Pemandangan Lautan Awan B29",
    category: "Alam",
    aspect: "tall",
    url: pegunungan
  },
];