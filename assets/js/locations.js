/* Mental Health Safe Zone — Prototype geospatial dataset
   RTH rows are normalized from the uploaded project slide. Non-RTH rows are prototype placeholders
   for demo and must be validated before final presentation or deployment. */

window.MHSZ_LOCATIONS = [
  {
    id: 'rth-001', name: 'Wisdom Park UGM', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.770780, lng: 110.381619, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area UGM, Kecamatan Depok, Sleman',
    recoveryIndex: 91, stressScore: 18, accessibility: 86, privacyLevel: 'Medium', crowdLevel: 'Medium',
    opening: '06.00–18.00', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'jalan kaki', 'hijau', 'kampus'],
    description: 'Ruang hijau kampus yang cocok untuk jeda singkat, berjalan kaki, dan pemulihan ringan dari tekanan akademik.',
    recommendation: 'Cocok untuk micro-break 10–20 menit, refleksi, dan aktivitas ringan.'
  },
  {
    id: 'rth-002', name: 'Lembah UGM', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.769122, lng: 110.382466, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area UGM, Kecamatan Depok, Sleman',
    recoveryIndex: 88, stressScore: 22, accessibility: 82, privacyLevel: 'Low-Medium', crowdLevel: 'Medium-High',
    opening: '06.00–18.00', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'kampus', 'jalan santai'],
    description: 'Area terbuka yang dapat berfungsi sebagai tempat jeda emosi dan aktivitas sosial ringan.',
    recommendation: 'Lebih nyaman dipakai pada pagi atau sore hari.'
  },
  {
    id: 'rth-003', name: 'Sendang Somobetri', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.771835, lng: 110.420873, kelurahan: 'Maguwoharjo', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area Maguwoharjo, Depok, Sleman',
    recoveryIndex: 77, stressScore: 28, accessibility: 67, privacyLevel: 'Medium', crowdLevel: 'Low',
    opening: '06.00–17.30', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'air', 'tenang'],
    description: 'Titik ruang terbuka yang dapat dipakai sebagai lokasi pemulihan berbasis alam.',
    recommendation: 'Perlu validasi akses dan keamanan sebelum direkomendasikan sebagai safe space utama.'
  },
  {
    id: 'rth-004', name: 'Embung Tambakboyo', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.756186, lng: 110.414962, kelurahan: 'Maguwoharjo', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Tambakboyo, Maguwoharjo, Depok, Sleman',
    recoveryIndex: 90, stressScore: 21, accessibility: 78, privacyLevel: 'Medium', crowdLevel: 'Medium',
    opening: '05.30–18.00', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'embung', 'olahraga ringan'],
    description: 'Area air dan ruang terbuka yang kuat untuk aktivitas relaksasi, jalan santai, dan pemulihan visual.',
    recommendation: 'Cocok untuk recovery walk dan observasi alam sekitar.'
  },
  {
    id: 'rth-005', name: 'Taman PTBB FT UNY', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.768753, lng: 110.387859, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area UNY, Caturtunggal, Depok, Sleman',
    recoveryIndex: 74, stressScore: 31, accessibility: 83, privacyLevel: 'Low', crowdLevel: 'Medium',
    opening: 'Jam kampus', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'kampus', 'taman'],
    description: 'Taman kampus yang berpotensi sebagai ruang jeda singkat bagi mahasiswa dan warga sekitar.',
    recommendation: 'Baik untuk jeda pendek, bukan untuk konseling intensif.'
  },
  {
    id: 'rth-006', name: 'Taman Kearifan UGM', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.775314, lng: 110.380433, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area UGM, Caturtunggal, Depok, Sleman',
    recoveryIndex: 86, stressScore: 24, accessibility: 80, privacyLevel: 'Medium', crowdLevel: 'Medium',
    opening: '06.00–18.00', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'kampus', 'hijau'],
    description: 'Taman hijau dengan potensi sebagai titik recovery dekat pusat aktivitas pendidikan.',
    recommendation: 'Cocok untuk jeda akademik dan rute pemulihan pendek.'
  },
  {
    id: 'rth-007', name: 'Hutan Kota', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.773366, lng: 110.396701, kelurahan: 'Condongcatur', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area Condongcatur, Depok, Sleman',
    recoveryIndex: 82, stressScore: 27, accessibility: 70, privacyLevel: 'Medium-High', crowdLevel: 'Low-Medium',
    opening: '06.00–17.30', cost: 'Gratis', validation: 'normalized-from-slide',
    tags: ['rth', 'pepohonan', 'sunyi'],
    description: 'Area hijau yang lebih teduh dan dapat membantu pemulihan emosi berbasis paparan alam.',
    recommendation: 'Cocok untuk pengguna yang membutuhkan suasana lebih tenang.'
  },
  {
    id: 'rth-008', name: 'Taman Winasutan Asri', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.767686, lng: 110.442079, kelurahan: 'Maguwoharjo', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area Maguwoharjo, Depok, Sleman',
    recoveryIndex: 72, stressScore: 33, accessibility: 64, privacyLevel: 'Medium', crowdLevel: 'Low',
    opening: '06.00–17.00', cost: 'Gratis', validation: 'normalized-from-slide-needs-check',
    tags: ['rth', 'taman', 'lingkungan'],
    description: 'Taman lingkungan dengan potensi sebagai safe point lokal, tetapi koordinat perlu dicek ulang.',
    recommendation: 'Gunakan sebagai data draft sampai validasi lapangan selesai.'
  },
  {
    id: 'rth-009', name: 'Sendang Mulyo Kali Grojokan', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.776039, lng: 110.428233, kelurahan: 'Maguwoharjo', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Area Kali Grojokan, Depok, Sleman',
    recoveryIndex: 69, stressScore: 36, accessibility: 60, privacyLevel: 'Medium', crowdLevel: 'Low',
    opening: '06.00–17.00', cost: 'Gratis', validation: 'normalized-from-slide-needs-check',
    tags: ['rth', 'sungai', 'tenang'],
    description: 'Ruang berbasis elemen air yang berpotensi mendukung pemulihan emosional berbasis alam.',
    recommendation: 'Perlu survei keamanan, pencahayaan, dan aksesibilitas.'
  },
  {
    id: 'rth-010', name: 'Bendung Glendongan', category: 'rth', type: 'Ruang Terbuka Hijau',
    lat: -7.777251, lng: 110.419563, kelurahan: 'Maguwoharjo', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Glendongan, Depok, Sleman',
    recoveryIndex: 71, stressScore: 35, accessibility: 63, privacyLevel: 'Medium', crowdLevel: 'Low',
    opening: '06.00–17.00', cost: 'Gratis', validation: 'normalized-from-slide-needs-check',
    tags: ['rth', 'bendung', 'air'],
    description: 'Titik ruang terbuka dekat elemen air yang dapat dinilai sebagai area pemulihan potensial.',
    recommendation: 'Prioritaskan validasi lapangan sebelum masuk rekomendasi final.'
  },
  {
    id: 'csl-001', name: 'Pusat Konseling Kampus Utara', category: 'counseling', type: 'Layanan Konseling',
    lat: -7.771900, lng: 110.377800, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype point near university cluster',
    recoveryIndex: 84, stressScore: 20, accessibility: 75, privacyLevel: 'High', crowdLevel: 'Low',
    opening: '08.00–16.00', cost: 'Perlu konfirmasi', validation: 'prototype-placeholder',
    tags: ['konseling', 'mahasiswa', 'ruang privat'],
    description: 'Contoh layer layanan konseling untuk menampilkan kebutuhan integrasi fasilitas kesehatan mental non-RS.',
    recommendation: 'Validasi nama, jam layanan, biaya, dan kontak resmi sebelum final.'
  },
  {
    id: 'csl-002', name: 'Ruang Cerita Komunitas', category: 'community', type: 'Komunitas Pendukung',
    lat: -7.758900, lng: 110.406800, kelurahan: 'Condongcatur', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype community support hub',
    recoveryIndex: 78, stressScore: 30, accessibility: 73, privacyLevel: 'Medium', crowdLevel: 'Medium',
    opening: 'Sesuai agenda', cost: 'Gratis/Donasi', validation: 'prototype-placeholder',
    tags: ['komunitas', 'support system', 'edukasi'],
    description: 'Contoh safe community layer untuk ruang berbagi, peer support, dan kampanye kesehatan mental.',
    recommendation: 'Tambahkan jadwal kegiatan dan nomor kontak jika sudah tersedia.'
  },
  {
    id: 'hlth-001', name: 'Fasilitas Kesehatan Depok Barat', category: 'health', type: 'Fasilitas Kesehatan',
    lat: -7.783200, lng: 110.392100, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype health facility point',
    recoveryIndex: 80, stressScore: 25, accessibility: 81, privacyLevel: 'High', crowdLevel: 'Medium',
    opening: '08.00–20.00', cost: 'BPJS/Umum - perlu konfirmasi', validation: 'prototype-placeholder',
    tags: ['faskes', 'rujukan', 'psikolog'],
    description: 'Contoh layer fasilitas kesehatan untuk rujukan lanjutan ketika kebutuhan pengguna melewati pemulihan ringan.',
    recommendation: 'Validasi apakah tersedia layanan psikolog/psikiatri.'
  },
  {
    id: 'safe-001', name: 'Quiet Pod Seturan', category: 'safe_space', type: 'Safe Space',
    lat: -7.764800, lng: 110.408600, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype quiet space near Seturan',
    recoveryIndex: 79, stressScore: 26, accessibility: 74, privacyLevel: 'Medium-High', crowdLevel: 'Low',
    opening: '10.00–21.00', cost: 'Perlu konfirmasi', validation: 'prototype-placeholder',
    tags: ['safe space', 'tenang', 'indoor'],
    description: 'Contoh titik ruang aman indoor untuk jeda emosi singkat ketika ruang terbuka tidak memungkinkan.',
    recommendation: 'Tambahkan indikator kebisingan, kapasitas, dan aturan penggunaan.'
  },
  {
    id: 'stress-001', name: 'Zona Padat Aktivitas Kampus', category: 'stress_zone', type: 'Zona Stres',
    lat: -7.771050, lng: 110.386600, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype high-activity zone',
    recoveryIndex: 35, stressScore: 82, accessibility: 90, privacyLevel: 'Low', crowdLevel: 'High',
    opening: 'Jam sibuk', cost: '-', validation: 'prototype-placeholder',
    tags: ['zona stres', 'padat', 'kampus'],
    description: 'Contoh zona stres berbasis kepadatan aktivitas, kebisingan, dan mobilitas pengguna.',
    recommendation: 'Butuh intervensi: signage rute tenang, pop-up recovery corner, dan sebaran informasi layanan.'
  },
  {
    id: 'stress-002', name: 'Koridor Mobilitas Seturan', category: 'stress_zone', type: 'Zona Stres',
    lat: -7.762400, lng: 110.410900, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype busy mobility corridor',
    recoveryIndex: 31, stressScore: 87, accessibility: 95, privacyLevel: 'Low', crowdLevel: 'Very High',
    opening: 'Jam sibuk', cost: '-', validation: 'prototype-placeholder',
    tags: ['zona stres', 'lalu lintas', 'kebisingan'],
    description: 'Contoh koridor stres akibat kepadatan lalu lintas, aktivitas komersial, dan kebisingan.',
    recommendation: 'Prioritas untuk analisis noise, crowding, dan rute alternatif menuju safe zone terdekat.'
  },
  {
    id: 'transit-001', name: 'Node Transit Ramah Mental', category: 'transit', type: 'Transit Point',
    lat: -7.768000, lng: 110.400900, kelurahan: 'Caturtunggal', kecamatan: 'Depok', kabupaten: 'Sleman',
    address: 'Prototype mobility node',
    recoveryIndex: 67, stressScore: 44, accessibility: 88, privacyLevel: 'Low', crowdLevel: 'Medium-High',
    opening: '05.00–22.00', cost: '-', validation: 'prototype-placeholder',
    tags: ['transit', 'akses', 'rute'],
    description: 'Node mobilitas untuk menghubungkan pengguna dari zona stres ke titik pemulihan terdekat.',
    recommendation: 'Tambahkan signage, QR peta, dan informasi layanan krisis.'
  }
];

window.MHSZ_CATEGORIES = {
  rth: { label: 'RTH / Recovery Nature', color: '#31d39f', icon: '🌿' },
  counseling: { label: 'Konseling', color: '#9b7bff', icon: '🫂' },
  health: { label: 'Fasilitas Kesehatan', color: '#3da5ff', icon: '🏥' },
  community: { label: 'Komunitas', color: '#ffb45c', icon: '🤝' },
  safe_space: { label: 'Safe Space', color: '#ff75b7', icon: '🧘' },
  stress_zone: { label: 'Zona Stres', color: '#ff4d67', icon: '⚠️' },
  transit: { label: 'Transit Ramah Mental', color: '#00d9ff', icon: '🚌' }
};
