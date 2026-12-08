// Data awal. Dipakai sekali saat tabel masih kosong, dan sebagai cadangan kalau database belum tersambung.
export default {
  profil: { nama: 'Nadia Putri', peran: 'UI/UX Designer', ringkasan: 'Desainer produk dengan pengalaman lima tahun merancang aplikasi keuangan dan layanan kesehatan, dari riset pengguna sampai berkas serah terima untuk developer. Terbiasa bekerja dengan tim lintas fungsi dan menjaga konsistensi tampilan lewat design system. Mencari peran penuh waktu atau proyek jangka menengah di Bandung atau jarak jauh.', email: 'halo@nadiaputri.example', domisili: 'Bandung, Jawa Barat', portofolio: 'https://nadiaputri.example' },
  sosial: [
    { net: 'LinkedIn', handle: 'in/nadiaputri', url: 'https://linkedin.example/in/nadiaputri' },
    { net: 'Instagram', handle: '@nadia.desain', url: 'https://instagram.example/nadia.desain' },
    { net: 'Behance', handle: '/nadiaputri', url: 'https://behance.example/nadiaputri' },
    { net: 'GitHub', handle: '/nadiaputri', url: 'https://github.example/nadiaputri' }
  ],
  skill: [
    { n: 'Riset pengguna', lv: 90 }, { n: 'Wireframe dan prototipe', lv: 95 }, { n: 'Design system', lv: 88 },
    { n: 'Uji kegunaan', lv: 85 }, { n: 'Penulisan UX', lv: 70 }, { n: 'HTML dan CSS dasar', lv: 55 }
  ],
  exp: [
    { t: 'Senior Product Designer', when: '2023 – sekarang', org: 'Dompetku, aplikasi dompet digital · Bandung (hibrid)', pts: 'Merancang ulang alur isi saldo; waktu penyelesaian turun dari 90 ke 40 detik.\nMembangun design system berisi 60 komponen yang dipakai 4 tim produk.\nMembimbing 2 desainer junior lewat tinjauan desain mingguan.', tags: 'Fintech, Design system, Mentoring' },
    { t: 'Product Designer', when: '2021 – 2023', org: 'Sehatin, platform konsultasi dokter · Jakarta (jarak jauh)', pts: 'Mendesain fitur jadwal temu dokter untuk 120 ribu pengguna aktif.\nMenjalankan 30 sesi uji kegunaan dan menyusun prioritas produk dari temuannya.', tags: 'Kesehatan, Riset, Uji kegunaan' },
    { t: 'Junior UI Designer', when: '2019 – 2021', org: 'Studio Kaca, agensi digital · Bandung', pts: 'Mengerjakan 12 situs dan aplikasi untuk klien UMKM dan korporasi.\nMenyiapkan berkas serah terima desain bagi tim developer.', tags: 'Agensi, UI, Serah terima' }
  ],
  edu: [
    { t: 'S1 Desain Komunikasi Visual', when: '2015 – 2019', org: 'Universitas Cendana, Bandung · IPK 3,76 (cum laude)', d: 'Skripsi: perancangan antarmuka aplikasi keuangan untuk pengguna lanjut usia.' }
  ]
};
