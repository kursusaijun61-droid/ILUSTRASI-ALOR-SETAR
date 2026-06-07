/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LocationDetail, ItineraryPreset } from "./types";

// Absolute paths to generated images from our AI Studio run
export const MENARA_ALOR_SETAR_2056_IMG = "/src/assets/images/menara_alor_setar_2056_1780818306922.png";
export const RUMAH_MERDEKA_2056_IMG = "/src/assets/images/rumah_merdeka_2056_1780818323375.png";
export const MASJID_ZAHIR_2056_IMG = "/src/assets/images/masjid_zahir_2056_1780818338366.png";

export const AlorSetarLandmarks: LocationDetail[] = [
  {
    id: "menara_alor_setar",
    title: "Menara Alor Setar",
    area: "Bandar Alor Setar",
    description2026: "Menara telekomunikasi setinggi 165.5 meter yang menyajikan pemandangan indah seluruh Alor Setar hingga ke Selat Melaka dan Gunung Jerai. Landmark ikonik bandar.",
    description2056: "Menara Alor Setar didatangkan dengan Cincin Siber Pintar, Ladang Solar menegak, serta Transit Kapsul Drone Udara (eVTOL). Menjadi pusat pencerapan cuaca kuantum dan pelancongan langit Kedah.",
    historicalBackgroundContent: "Dibina pada tahun 1997 dan dibuka secara rasmi kepada awam oleh Tun Dr. Mahathir Mohamad, Menara Alor Setar merupakan menara telekomunikasi ke-2 tertinggi di Malaysia dan ke-19 tertinggi di dunia. Ia berfungsi sebagai titik pencerapan anak bulan untuk menentukan permulaan bulan Islam selaras dengan warisan astronomi tempatan.",
    imageUrl2026: "https://images.unsplash.com/photo-1621360841013-c7683c659ec6?auto=format&fit=crop&w=800&q=80",
    imageUrl2056: MENARA_ALOR_SETAR_2056_IMG,
    coordinates: { lat: "6.1211", lng: "100.3678" },
    facts2026: [
      "Menara telekomunikasi kedua tertinggi di Malaysia.",
      "Mempunyai ketinggian 165.5 meter.",
      "Digunakan sebagai tempat melihat anak bulan bagi menentukan permulaan Ramadan, Syawal, dan Zulhijjah."
    ],
    facts2056: [
      "Kini menggunakan 100% kuasa solar melalui panel nano pendarfluor lutsinar.",
      "Kapsul lawatan menggunakan anti-graviti magnetik tanpa tali kabel.",
      "Hab pendaratan utama bagi teksi terbang eVTOL Zon Utara."
    ],
    hotspots: [
      {
        id: "evtol_pad",
        label: "Hab Re-Caj eVTOL Sky-taxi",
        description: "Pelataran puncak menara dilengkapi pemancar kuasa tanpa wayar magnetik untuk mengecas pod pengangkutan udara dalam masa 4.5 minit.",
        x: 48,
        y: 28,
        category: "technology"
      },
      {
        id: "biophilic_shield",
        label: "Perisai Biofilik Hijau",
        description: "Tumbuhan lumut bio-kejuruteraan yang menyerap gas karbon dioksida di sekeliling bandar dan menjana oksigen murni untuk pelawat di dek luar.",
        x: 75,
        y: 42,
        category: "technology"
      },
      {
        id: "lunar_quantum",
        label: "Teleskop Kuantum Pencerapan Anak Bulan",
        description: "Menggantikan teleskop optikal tradisional dengan sensor spektrum kuantum yang mampu menembusi awan tebal untuk pencerapan anak bulan dengan ketepatan 100%.",
        x: 25,
        y: 35,
        category: "technology"
      },
      {
        id: "historical_meridian",
        label: "Garis Meridian Kedah Klasik",
        description: "Hologram memaparkan hub kaitan astronomi tradisi Kedah dengan tamadun dunia Melayu silam.",
        x: 50,
        y: 80,
        category: "history"
      }
    ]
  },
  {
    id: "rumah_merdeka",
    title: "Rumah Merdeka",
    area: "Jalan Putra, Alor Setar",
    description2026: "Kediaman bersejarah milik Perdana Menteri Malaysia yang pertama, Tunku Abdul Rahman Putra Al-Haj. Menyimpan banyak arkib, memorabilia, dan rahsia perjuangan kemerdekaan negara.",
    description2056: "Dipulihara di bawah Kubah Eko Kaca Pintar. Merupakan 'Muzium Hidup Holografik' di mana teknologi unjuran membolehkan pelawat bersua muka dengan simulasi AR Tunku Abdul Rahman.",
    historicalBackgroundContent: "Rumah Merdeka ini dibina oleh Tunku Abdul Rahman di atas tanah warisan keluarganya. Di sinilah beliau merancang pelbagai strategi politik untuk menuntut kemerdekaan Malaysia (Tanah Melayu) daripada pihak British, menetapkan teks Proklamasi Kemerdekaan, serta menyambut ketibaan pelbagai diplomat luar negara.",
    imageUrl2026: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    imageUrl2056: RUMAH_MERDEKA_2056_IMG,
    coordinates: { lat: "6.1264", lng: "100.3622" },
    facts2026: [
      "Tempat bersemayam kegemaran Bapa Kemerdekaan, Tunku Abdul Rahman.",
      "Menyimpan perabot asli, pakaian, meja penulisan ucapan merdeka, dan bot antik kegemaran beliau.",
      "Melambangkan kesederhanaan dan kepimpinan berjiwa rakyat."
    ],
    facts2056: [
      "Kawasan rumah dilindungi kubah mikro-atmosfera yang menyekat kelembapan melampau bagi memelihara kayu asli berusia lebih 120 tahun.",
      "Interaksi suara masa-nyata AI dengan simulasi virtual Tunku Abdul Rahman.",
      "Sistem pancaran hologram menceritakan kronologi peristiwa rundingan kemerdekaan dengan kesan visual 4D."
    ],
    hotspots: [
      {
        id: "eco_dome_control",
        label: "Konsol Kubah Mikro-Atmosfera",
        description: "Teknologi kawalan udara pintar yang melindung kayu keras asal dari reputan di samping mengekalkan aura udara kampung asli tahun 1957.",
        x: 65,
        y: 19,
        category: "technology"
      },
      {
        id: "tunku_hologram",
        label: "Unjuran Hologram Tunku Abdul Rahman",
        description: "Pancaran foton laser 3D yang membawakan avatar maya Tunku menyampaikan ucapan Merdeka 1957 ikonik beliau apabila didekati.",
        x: 35,
        y: 65,
        category: "history"
      },
      {
        id: "memoirs_digitalizer",
        label: "Pengimbas Memoir Kemerdekaan",
        description: "Sentuh meja unjuran untuk mengimbas dokumen rasmi, surat tulisan tangan, dan draf draf Perlembagaan Tanah Melayu secara maya.",
        x: 52,
        y: 48,
        category: "technology"
      }
    ]
  },
  {
    id: "masjid_zahir",
    title: "Masjid Zahir",
    area: "Pusat Bandaraya, Alor Setar",
    description2026: "Salah satu masjid tertua dan tercantik di Malaysia, dibina pada 1912 dengan reka bentuk kubah Moorish yang menakjubkan. Pusat keagamaan dan kebanggaan Diraja Kedah.",
    description2056: "Dihargai sebagai 'Karya Agung Pemeliharaan Rohani'. Menggabungkan geometri suci tradisional dengan teknologi akustik resonansi sonic murni dan pencahayaan bioluminesen malam.",
    historicalBackgroundContent: "Dibina di atas tapak perkuburan pahlawan-pahlawan Kedah yang gugur mempertahankan negeri daripada serangan Siam pada tahun 1821. Seni bina diinspirasikan daripada Masjid Azizi di Langkat, Sumatera Utara. Mempunyai 5 kubah hitam utama melambangkan Rukun Islam.",
    imageUrl2026: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=800&q=80",
    imageUrl2056: MASJID_ZAHIR_2056_IMG,
    coordinates: { lat: "6.1194", lng: "100.3664" },
    facts2026: [
      "Dibina secara rasmi pada tahun 1912 dengan kubah hitam yang diperbuat daripada kepingan zink hitam khas.",
      "Tersenarai dalam kelompok 10 masjid paling menakjubkan di dunia dari segi keunikan kubah.",
      "Menjadi mercu tanda perpaduan rohaniah masyarakat Kedah."
    ],
    facts2056: [
      "Setiap kubah kini dilapisi filem bio-nano yang membersihkan udara persekitaran menggunakan tenaga foto-mangkin.",
      "Kesan akustik 'Echo-Pure' membisikkan laungan azan ke segenap pelosok bandar tanpa pencemaran bunyi bising.",
      "Pencahayaan malam bioluminesen yang dijana daripada hiasan pokok herba sekitar halaman masjid."
    ],
    hotspots: [
      {
        id: "geometry_projection",
        label: "Pancar Estetik Geometri Seni Islam",
        description: "Sensor laser mikro mengunjurkan corak kaligrafi Khat Thuluth bersinar di atas tiang agung malam.",
        x: 49,
        y: 15,
        category: "technology"
      },
      {
        id: "echo_acoustic",
        label: "Pemancar Sonik Echo-Pure",
        description: "Sistem getaran canggih menyebarkan suara bacaan al-Quran secara seragam ke arah telinga jemaah dengan kejernihan audio studio.",
        x: 20,
        y: 55,
        category: "technology"
      },
      {
        id: "martyr_memorial",
        label: "Hologram Memorial Pahlawan 1821",
        description: "Unjuran sejarah Kedah-Siam mengisahkan perjuangan perwira terdahulu mempertahankan kedaulatan tanah air Kedah Darul Aman.",
        x: 82,
        y: 70,
        category: "history"
      }
    ]
  },
  {
    id: "muzium_padi",
    title: "Muzium Padi Kedah",
    area: "Gunung Keriang, Alor Setar",
    description2026: "Satu-satunya muzium padi di Malaysia yang menghimpunkan maklumat pusaka pesawah padi, seni mural gergasi 360 darjah yang menceritakan proses penanaman tradisi Kedah.",
    description2056: "Kini bertukar sebagai 'Muzium Agroteknologi Kuantum'. Pelawat boleh merasai simulasi pertanian pintar menegak (vertical indoor farming) dan menjejaki rantaian genetik padi rintang cuaca baharu.",
    historicalBackgroundContent: "Dirasmikan pada tahun 2004, ia merupakan muzium padi keempat seumpamanya yang didirikan di dunia (selepas Jepun, Jerman, dan Filipina). Mural lukisan 360 darjah setinggi 8 meter dan sekeliling 103 meter di tingkat atas memaparkan pemandangan panorama indah Gunung Keriang dan sawah padi Kedah.",
    imageUrl2026: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    imageUrl2056: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80", // beautiful golden rice paddy
    coordinates: { lat: "6.1906", lng: "100.3197" },
    facts2026: [
      "Muzium padi pertama seumpamanya di Malaysia dan keempat di peringkat global.",
      "Kapasiti pameran meliputi kawasan seluas 12,000 meter persegi di kaki Gunung Keriang.",
      "Memaparkan mural panorama berputar yang dilukis oleh 86 pelukis Korea Utara bertalenta tinggi."
    ],
    facts2056: [
      "Dilengkapi makmal genetik padi interaktif 'Sawah-Quantum' Kedah.",
      "Peta holografik memaparkan bekalan padi negara dipantau oleh satelit AI.",
      "Mural berputar digital 8K yang berubah dinamik mengikut empat musim global."
    ],
    hotspots: [
      {
        id: "paddy_genetic",
        label: "Konsol Genetik Padi Pintar",
        description: "Sesuaikan genom padi hibrid Kedah 2056 untuk daya tahan kemarau lampau dan tuaian luar musim dalam 20 hari.",
        x: 50,
        y: 35,
        category: "technology"
      },
      {
        id: "mural_digital",
        label: "Unjuran Mural Dinamik 360 Darjah",
        description: "Mural imej interaktif yang mengubah suasananya daripada musim menuai emas ke pemandangan empangan air futuristik Kedah.",
        x: 75,
        y: 55,
        category: "technology"
      }
    ]
  },
  {
    id: "pekan_rabu",
    title: "Pekan Rabu",
    area: "Bandar Alor Setar",
    description2026: "Kompleks membeli-belah bersejarah Kedah yang terkenal dengan jualan makanan tradisi Melayu seperti dodol, kuah rojak, songkok, kraftangan, dan busana tradisi Melayu Kedah.",
    description2056: "Menjelma sebagai 'Pasar Nelayan & Warisan Siber Pekan Rabu'. Menggabungkan unjuran transaksi e-Ringgit digital, gerai jualan robotik pintar, dan butik busana siber-songkok Kedah.",
    historicalBackgroundContent: "Bermula sebagai pasar mingguan luar bangunan pada tahun 1920-an untuk memberi peluang ekonomi kepada komuniti Melayu tempatan. Tokoh terkemuka negara, Bapa Pembangunan Malaysia Tun Dr. Mahathir Mohamad pernah menjadi peniaga kecil menjual pisang goreng di Pekan Rabu sewaktu zaman pendudukan Jepun.",
    imageUrl2026: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
    imageUrl2056: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80", // modern cyber-market style
    coordinates: { lat: "6.1172", lng: "100.3653" },
    facts2026: [
      "Bermula sebagai sebuah pasar tanah lapang mingguan pada era 1920-an di bawah idea penubuhan DYMM Sultan Abdul Hamid Halim Shah.",
      "Pernah menjadi tempat Tun Dr. Mahathir berniaga sewaktu remajanya bagi membantu sara hidup keluarga ketika Perang Dunia Kedua.",
      "Terkenal dengan kuih bahulu rangup Kedah dan produk herba herba asli tempatan."
    ],
    facts2056: [
      "Sistem gerai autonomi 'AI-Merchant' tanpa juruwang fizikal.",
      "Butik visual AR untuk mencuba busana songket Kedah & songkok secara 3D realtime tanpa bertukar pakaian fizikal.",
      "Sistem dron kurier terbina dalam bangunan Pekan Rabu menghantar kuih bahulu hangat ke hotel anda berjarak 10km dalam 3 minit."
    ],
    hotspots: [
      {
        id: "virtual_customs",
        label: "AR Virtual Fitting Box",
        description: "Butik cermin pintar bersensor LiDAR memproyeksikan persalinan Baju Melayu Kedah Klasik atau Sut Korporat 2056 di tubuh anda secara maya.",
        x: 45,
        y: 32,
        category: "technology"
      },
      {
        id: "bahulu_maker",
        label: "Ketuhar Bahulu Pintar Robotik",
        description: "Ketuhar mencetak kuih tradisional kegemaran Kedah menggunakan struktur molekul 3D reka bentuk tersuai bahan herba madu.",
        x: 68,
        y: 60,
        category: "technology"
      }
    ]
  }
];

export const PresetPlanitneraries: ItineraryPreset[] = [
  {
    id: "itinerary_heritage",
    name: "Jelajah Sejarah & Kedaulatan Alor Setar 2056",
    duration: "1 Hari (8 Jam)",
    transportMode: "Kapsul Drone Udara (eVTOL)",
    landmarks: ["rumah_merdeka", "masjid_zahir", "menara_alor_setar"],
    description: "Nikmati gabungan warisan kemerdekaan klasik dan kemegahan cyber-spiritual Alor Setar 2056. Sempurna untuk ulat buku sejarah dan peminat seni bina futuristik."
  },
  {
    id: "itinerary_ultimate",
    name: "Pengembaraan Kuantum Kedah (Seluruh Landmark)",
    duration: "2 Hari (Penuh)",
    transportMode: "Bas Autonomi Magnetik (Smart Shuttle)",
    landmarks: ["menara_alor_setar", "rumah_merdeka", "masjid_zahir", "muzium_padi", "pekan_rabu"],
    description: "Menerokai tradisi Kedah dari kemajuan agrikultur padi di Gunung Keriang, membeli belah siber di Pekan Rabu lama, hingga ke mercu langit Menara Alor Setar."
  }
];

export const TransportOptions = [
  {
    id: "autonomous_shuttle",
    name: "Bas Pintar Autonomi (Eco-Shuttle)",
    speed: "60 km/j",
    carbonEmission: "0% (Kuasa Hidrogen)",
    cost: "Percuma (Disokong Pelancongan Kedah)",
    icon: "shuttle",
    description: "Bas elektrik autonomi memandu sendiri mengelilingi bulatan bandar Alor Setar."
  },
  {
    id: "electric_sky_taxi",
    name: "Teksi Udara Kelas Pintar (eVTOL)",
    speed: "220 km/j",
    carbonEmission: "0% (Super-Kapasiotor Elektrik)",
    cost: "e-RM 12.00 / perjalanan",
    icon: "plane",
    description: "Kapsul penerbangan drone 4-kipas membawa anda merentasi bandar tanpa kesesakan jalan raya bawah."
  },
  {
    id: "maglev_hyperloop",
    name: "Laluan Hyperloop Utara (Maglev)",
    speed: "850 km/j",
    carbonEmission: "0% (Induksi Elektromag)",
    cost: "e-RM 30.00 / perjalanan",
    icon: "train",
    description: "Sistem pengangkutan terpantas menghubungkan Muzium Padi Keriang ke hub pusat bandar Menara Alor Setar."
  },
  {
    id: "eco_scooter",
    name: "Giro-Scooter Graviti Hijau",
    speed: "25 km/j",
    carbonEmission: "0% (Kinetik Cas)",
    cost: "e-RM 1.50 / jam",
    icon: "scooter",
    description: "Skuter kinetik mesra pejalan kaki untuk menyusuri tepian Sungai Kedah berdekatan Masjid Zahir."
  }
];
