import type { product } from './product';

export type ProductKey = keyof typeof product;

export interface CategoryItem {
  n: string;
  name: string;
  slug: string;
  productKey: ProductKey;
  desc: string;
  image: string;
  tone: 'gold' | 'silver-light' | 'silver';
}

export const STATS = [
  { value: '2001', label: 'Tahun berdiri' },
  { value: '10.000+', label: 'Output bulanan' },
  { value: '30+', label: 'Pengrajin ahli' },
  { value: '8', label: 'Jenis tas yang kami produksi' },
];

export const CATEGORIES: CategoryItem[] = [
  {
    n: '01',
    name: 'Backpack',
    slug: 'backpack',
    productKey: 'backpack',
    desc: 'Ransel harian dan kerja, dengan opsi bordir dan sablon logo.',
    image: '/assets/product/backpack/backpack18.png',
    tone: 'gold',
  },
  {
    n: '02',
    name: 'Tote Bag',
    slug: 'tote-bag',
    productKey: 'totebag',
    desc: 'Tas jinjing untuk merchandise dan koleksi brand.',
    image: '/assets/product/totebag/totebag1.png',
    tone: 'silver-light',
  },
  {
    n: '03',
    name: 'Sling Bag',
    slug: 'sling-bag',
    productKey: 'slingbag',
    desc: 'Tas selempang ringkas untuk gaya sehari-hari.',
    image: '/assets/product/sling-bag/slingbag6.png',
    tone: 'silver',
  },
  {
    n: '04',
    name: 'Waist Bag',
    slug: 'waist-bag',
    productKey: 'waistbag',
    desc: 'Tas pinggang untuk aktivitas luar ruang dan streetwear.',
    image: '/assets/product/waistbag/waistbag11.png',
    tone: 'gold',
  },
  {
    n: '05',
    name: 'Travel Bag',
    slug: 'travel-bag',
    productKey: 'travelbag',
    desc: 'Tas perjalanan berkapasitas besar.',
    image: '/assets/product/travel-bag/travel-bag.jpeg',
    tone: 'silver',
  },
  {
    n: '06',
    name: 'Shoes Bag',
    slug: 'shoes-bag',
    productKey: 'shoesbag',
    desc: 'Tas sepatu untuk olahraga dan perjalanan.',
    image: '/assets/product/shoes-bag/shoes-bag.png',
    tone: 'gold',
  },
  {
    n: '07',
    name: 'Totepack',
    slug: 'totepack',
    productKey: 'totepack',
    desc: 'Perpaduan tote dan ransel dalam satu tas.',
    image: '/assets/product/totepack/totepack3.png',
    tone: 'silver-light',
  },
  {
    n: '08',
    name: 'Pouch',
    slug: 'pouch',
    productKey: 'pouch',
    desc: 'Pouch kecil untuk aksesoris dan perlengkapan.',
    image: '/assets/product/pouch/pouch1.png',
    tone: 'silver',
  },
];

export const SERVICES = [
  {
    n: '01',
    text: 'Produksi backpack, tote bag, sling bag, waistbag, travel bag, shoes bag, totepack, dan pouch.',
  },
  {
    n: '02',
    text: 'Pembuatan tas custom sesuai desain dan spesifikasi brand (OEM).',
  },
  {
    n: '03',
    text: 'Bordir dan sablon logo dengan fasilitas produksi sendiri.',
  },
  {
    n: '04',
    text: 'Material Cordura serta aksesoris YKK dan acetal.',
  },
  {
    n: '05',
    text: 'Minimal order 50 pcs dengan kapasitas lebih dari 10.000 unit per bulan.',
  },
];

export const PROCESS_STEPS = [
  {
    n: '01',
    title: 'Brief & desain',
    desc: 'Kirim desain atau referensi, jenis tas, dan perkiraan jumlah. Kami bantu menerjemahkannya ke spesifikasi produksi.',
  },
  {
    n: '02',
    title: 'Sampel',
    desc: 'Kami buat sampel untuk Anda setujui sebelum produksi massal dimulai.',
  },
  {
    n: '03',
    title: 'Produksi massal',
    desc: 'Pemotongan, penjahitan, bordir, dan sablon dikerjakan di fasilitas kami sendiri.',
  },
  {
    n: '04',
    title: 'QC & pengiriman',
    desc: 'Setiap tas diperiksa sebelum dikemas dan dikirim ke gudang atau toko Anda.',
  },
];

export const HIGHLIGHT_MATERIALS = [
  {
    name: 'Cordura 1000D',
    desc: 'Pilihan untuk tas yang butuh ketahanan ekstra.',
  },
  {
    name: 'Cordura 750D',
    desc: 'Nylon Cordura untuk tas harian dengan bobot lebih ringan.',
  },
  {
    name: 'Cordura 600D',
    desc: 'Seimbang antara kekuatan dan bobot untuk banyak jenis tas.',
  },
  {
    name: 'YKK & acetal',
    desc: 'Aksesoris resleting dan pengait yang kuat dipakai berulang.',
  },
];

export const FACILITIES_HIGHLIGHT = [
  {
    title: 'Bordir',
    desc: 'Mesin bordir otomatis untuk aplikasi logo dan detail grafis dengan ketajaman serta kerapihan tinggi.',
    image: '/assets/facility/Bordir.png',
    alt: 'Fasilitas mesin bordir otomatis PT Wartiwan Industri Nusantara',
    tone: 'silver' as const,
  },
  {
    title: 'Proses pengerjaan',
    desc: 'Setiap tahap perakitan dilakukan dengan standar operasional yang ketat demi menjaga konsistensi kualitas.',
    image: '/assets/facility/pengerjaan.png',
    alt: 'Proses pengerjaan dan penjahitan tas di pabrik Wartiwan',
    tone: 'silver-light' as const,
  },
  {
    title: 'Area produksi',
    desc: 'Lantai produksi luas dengan alur kerja terintegrasi untuk menangani pesanan volume besar secara efisien.',
    image: '/assets/facility/tempat produksi.png',
    alt: 'Area produksi utama pabrik tas Wartiwan di Bandung',
    tone: 'gold' as const,
  },
];

export const VISION_MISSION = {
  vision: {
    label: 'Visi',
    title: 'Menjadi mitra manufaktur global',
    desc: 'Menjadi manufaktur tas terpercaya dengan kualitas unggul, inovasi berkelanjutan, dan sistem produksi efisien untuk mendukung pertumbuhan brand klien di pasar internasional.',
  },
  mission: {
    label: 'Misi',
    title: 'Inovasi & kualitas konsisten',
    desc: 'Memberdayakan pengrajin lokal, memakai teknologi modern, dan menjaga kontrol kualitas yang ketat agar setiap produk berdaya saing tinggi.',
  },
};

// 9 brand partner sesuai bagian 4.10 (YKK tidak masuk daftar brand karena merupakan pemasok aksesoris)
export const PARTNER_BRANDS = [
  { name: '3Second', logo: '/assets/partner/1.png' },
  { name: 'Greenlight', logo: '/assets/partner/10.jpg' },
  { name: 'Mills', logo: '/assets/partner/8.png' },
  { name: 'Tweely', logo: '/assets/partner/2.jpeg' },
  { name: 'Torch', logo: '/assets/partner/3.png' },
  { name: 'Wallt', logo: '/assets/partner/4.avif' },
  { name: 'Fila', logo: '/assets/partner/5.png' },
  { name: 'Gurls Club', logo: '/assets/partner/9.png' },
  { name: 'WNRS', logo: '/assets/partner/7.png' },
];

export const FAQ_ITEMS = [
  {
    q: 'Di mana lokasi pabrik Wartiwan?',
    a: 'Kantor pusat dan fasilitas produksi kami di Jl. Mekarjati RT 03 RW 05, Pasir Biru, Kec. Cibiru, Kota Bandung 40615.',
  },
  {
    q: 'Berapa minimal order untuk tas custom?',
    a: 'Minimal order 50 pcs per artikel. Untuk kebutuhan skala besar, kapasitas produksi kami lebih dari 10.000 unit per bulan.',
  },
  {
    q: 'Jenis tas apa saja yang bisa diproduksi?',
    a: 'Backpack, waistbag, totepack, travel bag, sling bag, shoes bag, tote bag, dan pouch, dengan opsi branding kustom seperti bordir dan sablon.',
  },
  {
    q: 'Brand apa saja yang pernah bekerja sama dengan Wartiwan?',
    a: 'Antara lain 3Second, Greenlight, Mills, dan Tweely for Bag. Selengkapnya ada di bagian berita.',
  },
  {
    q: 'Bagaimana cara memulai kerja sama produksi?',
    a: 'Hubungi kami lewat formulir di bagian kontak atau tombol WhatsApp yang tersedia, sertakan spesifikasi produk atau rencana kerja sama Anda.',
  },
];
