// DanaKeluarga — data awal: contoh keluarga Santoso (4 orang, Jakarta), November 2026.
// Semua angka adalah contoh yang konsisten satu sama lain; angka pembanding nasional
// dikutip dari BPS dan dicantumkan sumber + tahunnya di panel "Acuan nasional".

// Kategori belanja beserta warna bagan dan anggaran bulanan (Rp) untuk November 2026.
const CATEGORIES = [
  { id: 'belanja',    name: 'Belanja Harian',   color: '#0b6e5d', budget: 3500000 },
  { id: 'makan',      name: 'Makan & Minum',    color: '#d97706', budget: 800000 },
  { id: 'transport',  name: 'Transportasi',     color: '#2563eb', budget: 600000 },
  { id: 'listrik',    name: 'Listrik & Air',    color: '#0891b2', budget: 700000 },
  { id: 'internet',   name: 'Internet & Pulsa', color: '#7c3aed', budget: 500000 },
  { id: 'pendidikan', name: 'Pendidikan',       color: '#db2777', budget: 1800000 },
  { id: 'kesehatan',  name: 'Kesehatan',        color: '#dc2626', budget: 500000 },
  { id: 'hiburan',    name: 'Hiburan',          color: '#65a30d', budget: 300000 },
  { id: 'cicilan',    name: 'Cicilan',          color: '#475569', budget: 850000 },
  { id: 'pakaian',    name: 'Pakaian',          color: '#ea580c', budget: 400000 },
  { id: 'lainnya',    name: 'Lainnya',          color: '#94a3b8', budget: 300000 },
];

// Pemasukan November 2026 (Rp). Total: 12.500.000.
const SEED_INCOME = [
  { id: 'in1', date: '2026-11-01', source: 'Gaji Budi (karyawan)', amount: 9000000 },
  { id: 'in2', date: '2026-11-15', source: 'Usaha warung Sari', amount: 3350000 },
  { id: 'in3', date: '2026-11-30', source: 'Bunga tabungan', amount: 150000 },
];

// Pengeluaran November 2026 (Rp). Total: 9.461.000 — cocok dengan jumlah per kategori
// yang dipakai bagan dan perencana anggaran, jadi semua halaman konsisten.
const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', category: 'cicilan',    note: 'Cicilan motor', amount: 850000 },
  { id: 't02', date: '2026-11-01', category: 'pendidikan', note: 'SPP sekolah anak', amount: 1200000 },
  { id: 't03', date: '2026-11-02', category: 'belanja',    note: 'Belanja pasar pagi', amount: 320000 },
  { id: 't04', date: '2026-11-03', category: 'transport',  note: 'BBM Pertalite', amount: 150000 },
  { id: 't05', date: '2026-11-04', category: 'listrik',    note: 'Listrik PLN', amount: 485000 },
  { id: 't06', date: '2026-11-05', category: 'internet',   note: 'Internet rumah', amount: 350000 },
  { id: 't07', date: '2026-11-06', category: 'belanja',    note: 'Belanja supermarket', amount: 540000 },
  { id: 't08', date: '2026-11-07', category: 'makan',      note: 'Makan di luar bersama keluarga', amount: 185000 },
  { id: 't09', date: '2026-11-08', category: 'transport',  note: 'Ojek online', amount: 96000 },
  { id: 't10', date: '2026-11-09', category: 'belanja',    note: 'Belanja pasar pagi', amount: 275000 },
  { id: 't11', date: '2026-11-10', category: 'listrik',    note: 'Air PAM', amount: 165000 },
  { id: 't12', date: '2026-11-11', category: 'pendidikan', note: 'Les matematika anak', amount: 400000 },
  { id: 't13', date: '2026-11-12', category: 'belanja',    note: 'Belanja supermarket', amount: 610000 },
  { id: 't14', date: '2026-11-13', category: 'transport',  note: 'BBM Pertalite', amount: 150000 },
  { id: 't15', date: '2026-11-14', category: 'makan',      note: 'Makan di luar', amount: 240000 },
  { id: 't16', date: '2026-11-15', category: 'kesehatan',  note: 'BPJS Kesehatan', amount: 210000 },
  { id: 't17', date: '2026-11-16', category: 'belanja',    note: 'Belanja pasar pagi', amount: 295000 },
  { id: 't18', date: '2026-11-17', category: 'internet',   note: 'Pulsa & paket data', amount: 120000 },
  { id: 't19', date: '2026-11-18', category: 'hiburan',    note: 'Nonton bioskop', amount: 175000 },
  { id: 't20', date: '2026-11-19', category: 'belanja',    note: 'Belanja supermarket', amount: 480000 },
  { id: 't21', date: '2026-11-20', category: 'transport',  note: 'Tol & parkir', amount: 85000 },
  { id: 't22', date: '2026-11-21', category: 'kesehatan',  note: 'Obat & vitamin', amount: 230000 },
  { id: 't23', date: '2026-11-22', category: 'belanja',    note: 'Belanja pasar pagi', amount: 310000 },
  { id: 't24', date: '2026-11-23', category: 'pendidikan', note: 'Buku & alat tulis', amount: 145000 },
  { id: 't25', date: '2026-11-24', category: 'makan',      note: 'Makan di luar', amount: 210000 },
  { id: 't26', date: '2026-11-25', category: 'belanja',    note: 'Belanja supermarket', amount: 555000 },
  { id: 't27', date: '2026-11-26', category: 'pakaian',    note: 'Pakaian anak', amount: 350000 },
  { id: 't28', date: '2026-11-27', category: 'lainnya',    note: 'Servis AC', amount: 280000 },
];

// Target tabungan keluarga (Rp).
const SEED_GOALS = [
  { id: 'g1', name: 'Dana Darurat', target: 10000000, saved: 6250000, note: 'Untuk keadaan tak terduga, 3x pengeluaran bulanan' },
  { id: 'g2', name: 'Liburan Keluarga ke Bandung', target: 5000000, saved: 2100000, note: 'Liburan akhir tahun, berangkat Desember' },
  { id: 'g3', name: 'Renovasi Dapur', target: 8000000, saved: 1500000, note: 'Ganti kompor dan meja dapur' },
  { id: 'g4', name: 'Pendidikan Anak', target: 12000000, saved: 7800000, note: 'Tabungan masuk SMP tahun depan' },
];

// Tagihan rutin November 2026 (Rp). "paid" menandai yang sudah dibayar.
const SEED_BILLS = [
  { id: 'b1', name: 'SPP Sekolah Anak', amount: 1200000, due: '2026-11-01', paid: true },
  { id: 'b2', name: 'Cicilan Motor', amount: 850000, due: '2026-11-01', paid: true },
  { id: 'b3', name: 'Listrik PLN', amount: 485000, due: '2026-11-05', paid: true },
  { id: 'b4', name: 'Iuran RT/RW', amount: 50000, due: '2026-11-05', paid: false },
  { id: 'b5', name: 'Air PAM', amount: 165000, due: '2026-11-10', paid: true },
  { id: 'b6', name: 'BPJS Kesehatan', amount: 210000, due: '2026-11-10', paid: true },
  { id: 'b7', name: 'Les Matematika', amount: 400000, due: '2026-11-11', paid: true },
  { id: 'b8', name: 'Internet Rumah', amount: 350000, due: '2026-11-15', paid: true },
  { id: 'b9', name: 'Langganan Streaming', amount: 54000, due: '2026-11-28', paid: false },
];

// Pemasukan dan pengeluaran Januari–Oktober 2026 (Rp), untuk bagan tren.
// November dihitung langsung dari transaksi di atas, jadi bagan selalu mutakhir.
// byCategory adalah rincian per kategori Juni–Oktober (jumlahnya sama dengan spending).
const TREND = [
  { month: 'Jan 2026', income: 12100000, spending: 9850000 },
  { month: 'Feb 2026', income: 11900000, spending: 9420000 },
  { month: 'Mar 2026', income: 12300000, spending: 10050000 },
  { month: 'Apr 2026', income: 12000000, spending: 9680000 },
  { month: 'Mei 2026', income: 12450000, spending: 9920000 },
  { month: 'Jun 2026', income: 12200000, spending: 10180000, byCategory: { belanja: 3650000, makan: 700000, transport: 520000, listrik: 690000, internet: 470000, pendidikan: 1750000, kesehatan: 380000, hiburan: 220000, cicilan: 850000, pakaian: 420000, lainnya: 530000 } },
  { month: 'Jul 2026', income: 12600000, spending: 9750000, byCategory: { belanja: 3420000, makan: 660000, transport: 490000, listrik: 640000, internet: 470000, pendidikan: 1700000, kesehatan: 350000, hiburan: 180000, cicilan: 850000, pakaian: 300000, lainnya: 690000 } },
  { month: 'Agu 2026', income: 12350000, spending: 10320000, byCategory: { belanja: 3700000, makan: 720000, transport: 540000, listrik: 710000, internet: 470000, pendidikan: 1800000, kesehatan: 460000, hiburan: 250000, cicilan: 850000, pakaian: 380000, lainnya: 440000 } },
  { month: 'Sep 2026', income: 12500000, spending: 9890000, byCategory: { belanja: 3480000, makan: 640000, transport: 500000, listrik: 660000, internet: 470000, pendidikan: 1740000, kesehatan: 400000, hiburan: 200000, cicilan: 850000, pakaian: 360000, lainnya: 590000 } },
  { month: 'Okt 2026', income: 12400000, spending: 10110000, byCategory: { belanja: 3560000, makan: 680000, transport: 510000, listrik: 680000, internet: 470000, pendidikan: 1760000, kesehatan: 420000, hiburan: 230000, cicilan: 850000, pakaian: 340000, lainnya: 610000 } },
];

// Angka acuan nasional — semuanya dikutip dari sumber resmi, dicek November 2026.
const REFERENCES = [
  { text: 'Rata-rata pengeluaran per kapita sebulan Rp 1.500.556; porsi makanan 50,1% (Rp 751.789).', source: 'BPS, Pengeluaran untuk Konsumsi Penduduk Indonesia, Susenas Maret 2024' },
  { text: 'Pengeluaran riil per kapita 2024 Rp 12,34 juta/tahun (sekitar Rp 1,02 juta/bulan); DKI Jakarta tertinggi Rp 19,95 juta/tahun (sekitar Rp 1,66 juta/bulan).', source: 'BPS, Indikator Kesejahteraan Rakyat 2024' },
  { text: 'Garis kemiskinan Maret 2024 Rp 582.932 per kapita/bulan; tingkat kemiskinan 9,03%.', source: 'BPS, Profil Kemiskinan di Indonesia, Maret 2024' },
  { text: 'UMP DKI Jakarta 2025 Rp 5.396.761; UMP 2026 Rp 5.729.876.', source: 'Kepgub DKI Jakarta No. 829/2024; Pemprov DKI Jakarta, 2025' },
];

// Nama bulan Indonesia untuk format tanggal.
const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function formatIDR(n) {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatShortIDR(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return formatIDR(n);
}

function formatDateID(iso) {
  const parts = iso.split('-');
  return parseInt(parts[2], 10) + ' ' + MONTH_NAMES[parseInt(parts[1], 10) - 1] + ' ' + parts[0];
}
