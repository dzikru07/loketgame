export type Game = {
  id: string;
  name: string;
  short: string;
  category: "Mobile" | "PC" | "Voucher";
  genre: string;
  platform: string;
  currency: string;
  description: string;
  badge?: string;
  accent: string;
  image: string;
  logo?: string;
  packages: {
    id: string;
    name: string;
    detail: string;
    price: number;
    oldPrice?: number;
    popular?: boolean;
  }[];
};

export const games: Game[] = [
  {
    id: "mobile-legends",
    name: "Mobile Legends: Bang Bang",
    short: "Mobile Legends",
    category: "Mobile",
    genre: "MOBA · 5v5",
    platform: "Android / iOS",
    currency: "Diamonds",
    badge: "MOBA",
    accent: "#29aaff",
    image:
      "https://akmweb.youngjoygame.com/web/gms/image/07a7a1fb8656168b8b269379d0f98a31.jpg",
    description:
      "Kumpulkan Diamonds untuk skin dan item favorit di Land of Dawn. Bandingkan pilihan paket sebelum membuat pesanan demo.",
    packages: [
      {
        id: "ml-86",
        name: "86 Diamonds",
        detail: "78 + 8 Bonus",
        price: 20500,
      },
      {
        id: "ml-172",
        name: "172 Diamonds",
        detail: "156 + 16 Bonus",
        price: 40500,
        popular: true,
      },
      {
        id: "ml-257",
        name: "257 Diamonds",
        detail: "234 + 23 Bonus",
        price: 60500,
      },
      {
        id: "ml-344",
        name: "344 Diamonds",
        detail: "312 + 32 Bonus",
        price: 80500,
      },
      {
        id: "ml-514",
        name: "514 Diamonds",
        detail: "468 + 46 Bonus",
        price: 120000,
      },
      {
        id: "ml-706",
        name: "706 Diamonds",
        detail: "625 + 81 Bonus",
        price: 160000,
      },
    ],
  },
  {
    id: "free-fire",
    name: "Garena Free Fire",
    short: "Free Fire",
    category: "Mobile",
    genre: "Battle Royale",
    platform: "Android / iOS",
    currency: "Diamonds",
    badge: "BATTLE ROYALE",
    accent: "#ffc34a",
    image: "https://cdn.wildflamestudio.com/common/web_event/hash/54f31449f5f91cf0cc223cc635cd5952jpg",
    description:
      "Isi Diamonds Free Fire untuk bundle, karakter, dan item eksklusif. Lihat pilihan nominal dan rincian paket sebelum membuat pesanan demo.",
    packages: [
      {
        id: "ff-70",
        name: "70 Diamonds",
        detail: "Top up reguler",
        price: 10500,
      },
      {
        id: "ff-140",
        name: "140 Diamonds",
        detail: "Top up reguler",
        price: 20500,
        popular: true,
      },
      {
        id: "ff-355",
        name: "355 Diamonds",
        detail: "Bonus pilihan",
        price: 50500,
      },
      {
        id: "ff-720",
        name: "720 Diamonds",
        detail: "Paket hemat",
        price: 99000,
      },
      {
        id: "ff-1450",
        name: "1.450 Diamonds",
        detail: "Paket hemat",
        price: 195000,
      },
    ],
  },
  {
    id: "pubg-mobile",
    name: "PUBG Mobile",
    short: "PUBG Mobile",
    category: "Mobile",
    genre: "Battle Royale",
    platform: "Android / iOS",
    currency: "UC",
    badge: "BATTLE ROYALE",
    accent: "#e6b64b",
    image:
      "https://cdn.neowin.com/news/images/uploaded/2020/08/1598292310_pubgmoile.jpg",
    description:
      "Dapatkan Unknown Cash untuk Royale Pass, crate, dan item kosmetik. Pilih jumlah UC yang sesuai kebutuhan.",
    packages: [
      { id: "pubg-60", name: "60 UC", detail: "Paket contoh", price: 15000 },
      {
        id: "pubg-325",
        name: "325 UC",
        detail: "300 + 25 Bonus",
        price: 74000,
        popular: true,
      },
      {
        id: "pubg-660",
        name: "660 UC",
        detail: "600 + 60 Bonus",
        price: 145000,
      },
      {
        id: "pubg-1800",
        name: "1.800 UC",
        detail: "1.500 + 300 Bonus",
        price: 365000,
      },
    ],
  },
  {
    id: "genshin-impact",
    name: "Genshin Impact",
    short: "Genshin Impact",
    category: "Mobile",
    genre: "Open-world RPG",
    platform: "PC / Android / iOS / PS",
    currency: "Genesis Crystals",
    accent: "#72b8ff",
    image:
      "https://i0.wp.com/gazetebilkent.com/wp-content/uploads/2020/10/genshin-impact-key-art-characters-uhdpaper.com-4K-3.2647-scaled.jpg?fit=2560%2C1440&ssl=1",
    description:
      "Persiapkan Primogems untuk karakter dan weapon banner berikutnya. Genesis Crystals tersedia dalam berbagai paket.",
    packages: [
      {
        id: "gi-60",
        name: "60 Genesis Crystals",
        detail: "60 Crystals",
        price: 16000,
      },
      {
        id: "gi-300",
        name: "Blessing of the Welkin Moon",
        detail: "300 + 90 per hari",
        price: 79000,
        popular: true,
      },
      {
        id: "gi-980",
        name: "980 Genesis Crystals",
        detail: "980 Crystals",
        price: 249000,
      },
      {
        id: "gi-1980",
        name: "1.980 Genesis Crystals",
        detail: "1.980 Crystals",
        price: 479000,
      },
    ],
  },
  {
    id: "valorant",
    name: "VALORANT",
    short: "VALORANT",
    category: "PC",
    genre: "Tactical FPS",
    platform: "PC",
    currency: "VP",
    badge: "TACTICAL FPS",
    accent: "#ff617e",
    image:
      "https://www.washingtonpost.com/resizer/L-FezVuIJTTa89o_Wqt5HbWWnUs%3D/arc-anglerfish-washpost-prod-washpost/public/5RSLEPTG25GRZKEN6ITNF6R4MM.jpg",
    description:
      "Tambah Valorant Points untuk skin, bundle, dan Battle Pass. Pastikan region akun sesuai sebelum melakukan transaksi.",
    packages: [
      { id: "val-125", name: "125 VP", detail: "Starter pack", price: 15000 },
      { id: "val-420", name: "420 VP", detail: "Paket reguler", price: 49000 },
      {
        id: "val-700",
        name: "700 VP",
        detail: "Paket favorit",
        price: 79000,
        popular: true,
      },
      {
        id: "val-1375",
        name: "1.375 VP",
        detail: "Paket hemat",
        price: 149000,
      },
      {
        id: "val-2400",
        name: "2.400 VP",
        detail: "Paket besar",
        price: 249000,
      },
    ],
  },
  {
    id: "honkai-star-rail",
    name: "Honkai: Star Rail",
    short: "Honkai: Star Rail",
    category: "Mobile",
    genre: "Turn-based RPG",
    platform: "PC / Android / iOS / PS",
    currency: "Oneiric Shards",
    accent: "#b29bff",
    image:
      "https://fastcdn.hoyoverse.com/content-v2/hkrpg/127373/49c48419e93934e116d67a60bee4f26b_842314317669613905.jpg",
    description:
      "Isi Oneiric Shards dan siapkan tiket Warp untuk karakter favoritmu. Pilih server dan UID dengan benar.",
    packages: [
      {
        id: "hsr-60",
        name: "60 Oneiric Shards",
        detail: "60 Shards",
        price: 16000,
      },
      {
        id: "hsr-300",
        name: "Express Supply Pass",
        detail: "300 Shards + daily jade",
        price: 79000,
        popular: true,
      },
      {
        id: "hsr-980",
        name: "980 Oneiric Shards",
        detail: "980 Shards",
        price: 249000,
      },
      {
        id: "hsr-1980",
        name: "1.980 Oneiric Shards",
        detail: "1.980 Shards",
        price: 479000,
      },
    ],
  },
  {
    id: "roblox",
    name: "Roblox",
    short: "Roblox",
    category: "Voucher",
    genre: "Game Platform",
    platform: "PC / Android / iOS / Xbox",
    currency: "Robux / Gift Card",
    accent: "#e5e8f2",
    image:
      "https://prod.assets.earlygamecdn.com/images/RobloxActiveCodes_2023-04-03-130932_hzxi.jpg?transform=Article+Webp",
    description:
      "Isi Robux untuk avatar, game pass, dan item dalam pengalaman Roblox favoritmu.",
    packages: [
      {
        id: "rbx-80",
        name: "80 Robux",
        detail: "Digital credit",
        price: 19000,
      },
      {
        id: "rbx-400",
        name: "400 Robux",
        detail: "Digital credit",
        price: 89000,
        popular: true,
      },
      {
        id: "rbx-800",
        name: "800 Robux",
        detail: "Digital credit",
        price: 169000,
      },
      {
        id: "rbx-1700",
        name: "1.700 Robux",
        detail: "Digital credit",
        price: 339000,
      },
    ],
  },
  {
    id: "call-of-duty-mobile",
    name: "Call of Duty: Mobile",
    short: "Call of Duty Mobile",
    category: "Mobile",
    genre: "FPS · Multiplayer",
    platform: "Android / iOS",
    currency: "CP",
    accent: "#d5c5a2",
    image:
      "https://cdn.prod.website-files.com/65956e2711516206d2d1258f/66630688a7a0bd1ba1427538_CODM%20article%20-%20June%20-%20large.webp",
    description:
      "Lengkapi loadout dengan COD Points. Dapatkan akses ke draw, Battle Pass, dan item eksklusif.",
    packages: [
      { id: "codm-31", name: "31 CP", detail: "Starter pack", price: 5000 },
      {
        id: "codm-63",
        name: "63 CP",
        detail: "Paket reguler",
        price: 10000,
        popular: true,
      },
      { id: "codm-320", name: "320 CP", detail: "Paket favorit", price: 49000 },
      { id: "codm-800", name: "800 CP", detail: "Paket hemat", price: 119000 },
    ],
  },
  {
    id: "zenless-zone-zero",
    name: "Zenless Zone Zero",
    short: "Zenless Zone Zero",
    category: "Mobile",
    genre: "Action RPG",
    platform: "PC / Android / iOS / PS",
    currency: "Monochrome",
    accent: "#f6d35a",
    image:
      "https://images.rpgsite.net/image/da49c9a1/139385/original/Zenless-Zone-Zero_Launch_KeyArt.jpg",
    description:
      "Top up Monochrome untuk kebutuhan Proxy di New Eridu. Pilih paket dan server yang sesuai.",
    packages: [
      {
        id: "zzz-60",
        name: "60 Monochrome",
        detail: "60 Monochrome",
        price: 16000,
      },
      {
        id: "zzz-300",
        name: "Inter-Knot Membership",
        detail: "300 Monochrome + daily",
        price: 79000,
        popular: true,
      },
      {
        id: "zzz-980",
        name: "980 Monochrome",
        detail: "980 Monochrome",
        price: 249000,
      },
      {
        id: "zzz-1980",
        name: "1.980 Monochrome",
        detail: "1.980 Monochrome",
        price: 479000,
      },
    ],
  },
  {
    id: "wuthering-waves",
    name: "Wuthering Waves",
    short: "Wuthering Waves",
    category: "Mobile",
    genre: "Open-world Action RPG",
    platform: "PC / Android / iOS / PS",
    currency: "Lunite",
    accent: "#9fe5f3",
    image:
      "https://i.ytimg.com/vi/op22gIZneCk/maxresdefault.jpg",
    description:
      "Siapkan Lunite untuk perjalanan Rover. Lihat pilihan paket dan detail mata uang sebelum membuat pesanan demo.",
    packages: [
      { id: "ww-60", name: "60 Lunite", detail: "60 Lunite", price: 16000 },
      {
        id: "ww-300",
        name: "Lunite Subscription",
        detail: "300 Lunite + daily astrite",
        price: 79000,
        popular: true,
      },
      { id: "ww-980", name: "980 Lunite", detail: "980 Lunite", price: 249000 },
      {
        id: "ww-1980",
        name: "1.980 Lunite",
        detail: "1.980 Lunite",
        price: 479000,
      },
    ],
  },
  {
    id: "efootball",
    name: "eFootball",
    short: "eFootball",
    category: "Mobile",
    genre: "Football Simulation",
    platform: "PC / Android / iOS / Console",
    currency: "eFootball Coins",
    accent: "#48d7fa",
    image: "https://img.youtube.com/vi/Ijen5UPuG6U/maxresdefault.jpg",
    description:
      "Perkuat Dream Team dengan eFootball Coins. Siapkan skuad dan raih kemenangan berikutnya.",
    packages: [
      { id: "ef-130", name: "130 Coins", detail: "130 Coins", price: 16000 },
      {
        id: "ef-550",
        name: "550 Coins",
        detail: "550 Coins",
        price: 65000,
        popular: true,
      },
      {
        id: "ef-1040",
        name: "1.040 Coins",
        detail: "1.040 Coins",
        price: 119000,
      },
      {
        id: "ef-2130",
        name: "2.130 Coins",
        detail: "2.130 Coins",
        price: 229000,
      },
    ],
  },
  {
    id: "apex-legends",
    name: "Apex Legends",
    short: "Apex Legends",
    category: "PC",
    genre: "Hero Battle Royale",
    platform: "PC / PlayStation / Xbox",
    currency: "Apex Coins",
    badge: "HERO FPS",
    accent: "#ff765e",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
    description:
      "Siapkan Apex Coins untuk membuka kosmetik dan item pilihan di Outlands. Pastikan platform dan region akun sesuai.",
    packages: [
      {
        id: "apex-1000",
        name: "1.000 Apex Coins",
        detail: "Paket digital",
        price: 155000,
        popular: true,
      },
      {
        id: "apex-2150",
        name: "2.150 Apex Coins",
        detail: "Paket digital",
        price: 305000,
      },
      {
        id: "apex-4350",
        name: "4.350 Apex Coins",
        detail: "Paket digital",
        price: 610000,
      },
    ],
  },
  {
    id: "wild-rift",
    name: "League of Legends: Wild Rift",
    short: "Wild Rift",
    category: "Mobile",
    genre: "Mobile MOBA",
    platform: "Android / iOS",
    currency: "Wild Cores",
    badge: "MOBA",
    accent: "#50d9d2",
    image:
      "https://t.ctcdn.com.br/kKYvjClouQsTgtizYPAQ_qEcraU%3D/1400x788/smart/i435780.png",
    description:
      "Tambahkan Wild Cores untuk skin dan konten premium di Rift. Paket pada demo ini hanya ilustrasi.",
    packages: [
      {
        id: "wr-425",
        name: "425 Wild Cores",
        detail: "Paket reguler",
        price: 69000,
      },
      {
        id: "wr-1000",
        name: "1.000 Wild Cores",
        detail: "Paket pilihan",
        price: 149000,
        popular: true,
      },
      {
        id: "wr-1850",
        name: "1.850 Wild Cores",
        detail: "Paket besar",
        price: 279000,
      },
    ],
  },
  {
    id: "cod-warzone",
    name: "Call of Duty: Warzone",
    short: "COD Warzone",
    category: "PC",
    genre: "Battle Royale FPS",
    platform: "PC / PlayStation / Xbox",
    currency: "COD Points",
    badge: "FPS",
    accent: "#c8b68f",
    image:
      "https://xboxwire.thesourcemediaassets.com/sites/2/2023/11/CODWZ_S1-X1_-1920x1080-enUS_JPG-7bfcc41943e5c8cfdb37.jpg",
    description:
      "Pilih paket COD Points untuk konten dalam game. Ketersediaan region dan platform perlu diperiksa sebelum transaksi nyata.",
    packages: [
      {
        id: "wz-1100",
        name: "1.100 CP",
        detail: "Paket reguler",
        price: 165000,
        popular: true,
      },
      {
        id: "wz-2400",
        name: "2.400 CP",
        detail: "Paket menengah",
        price: 335000,
      },
      { id: "wz-5000", name: "5.000 CP", detail: "Paket besar", price: 675000 },
    ],
  },
  {
    id: "fortnite",
    name: "Fortnite",
    short: "Fortnite",
    category: "PC",
    genre: "Battle Royale · Creative",
    platform: "PC / PlayStation / Xbox / Switch",
    currency: "V-Bucks",
    badge: "POPULAR",
    accent: "#62b6ff",
    image:
      "https://cdn1.epicgames.com/offer/fn/FNBR_34-00_C6S2_EGS_Launcher_KeyArt_FNlogo_Blade_2560x1440_2560x1440-616cc879dcc03a6afc2f9edfff55eab9",
    description:
      "Isi V-Bucks untuk outfit, Battle Pass, dan item di Fortnite. Pastikan akun dan platform sesuai.",
    packages: [
      {
        id: "fn-1000",
        name: "1.000 V-Bucks",
        detail: "Digital currency",
        price: 125000,
        popular: true,
      },
      {
        id: "fn-2800",
        name: "2.800 V-Bucks",
        detail: "Digital currency",
        price: 315000,
      },
      {
        id: "fn-5000",
        name: "5.000 V-Bucks",
        detail: "Digital currency",
        price: 515000,
      },
    ],
  },
  {
    id: "fc-mobile",
    name: "EA SPORTS FC Mobile",
    short: "FC Mobile",
    category: "Mobile",
    genre: "Football Simulation",
    platform: "Android / iOS",
    currency: "FC Points",
    badge: "SPORTS",
    accent: "#60e2a0",
    image:
      "https://help.ea.com/_images/seegk6e7ypwi/3NhHcImjblRlsJpzdfANH0/2b81eb161c0cc0acbc8088677431b955/fc-mobile-key-art.webp",
    description:
      "Tambahkan FC Points untuk kebutuhan Ultimate Team dan konten pilihan. Data paket merupakan harga contoh.",
    packages: [
      {
        id: "fcm-100",
        name: "100 FC Points",
        detail: "Paket starter",
        price: 16000,
      },
      {
        id: "fcm-520",
        name: "520 FC Points",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "fcm-1070",
        name: "1.070 FC Points",
        detail: "Paket besar",
        price: 149000,
      },
    ],
  },
  {
    id: "identity-v",
    name: "Identity V",
    short: "Identity V",
    category: "Mobile",
    genre: "Asymmetric Survival",
    platform: "Android / iOS / PC",
    currency: "Echoes",
    badge: "HORROR",
    accent: "#b6c2d8",
    image: "https://www.famitsu.com/images/000/262/573/z_628db1f99df6e.jpg",
    description:
      "Echoes dapat digunakan untuk konten pilihan di manor. Periksa UID dan server akun sebelum transaksi nyata.",
    packages: [
      {
        id: "idv-60",
        name: "60 Echoes",
        detail: "Paket reguler",
        price: 16000,
      },
      {
        id: "idv-185",
        name: "185 Echoes",
        detail: "Paket pilihan",
        price: 49000,
        popular: true,
      },
      {
        id: "idv-305",
        name: "305 Echoes",
        detail: "Paket besar",
        price: 79000,
      },
    ],
  },
  {
    id: "ragnarok-origin",
    name: "Ragnarok Origin",
    short: "Ragnarok Origin",
    category: "Mobile",
    genre: "Fantasy MMORPG",
    platform: "Android / iOS / PC",
    currency: "Nyan Berry",
    badge: "MMORPG",
    accent: "#ffc58b",
    image:
      "https://r.res.easebar.com/pic/20230407/9a99d9a5-17a6-4ae4-83e8-15c9c4773f3a.jpg",
    description:
      "Persiapkan petualangan di Midgard dengan paket mata uang digital. Pastikan versi game dan server akun cocok.",
    packages: [
      {
        id: "ro-60",
        name: "60 Nyan Berry",
        detail: "Paket starter",
        price: 15000,
      },
      {
        id: "ro-300",
        name: "300 Nyan Berry",
        detail: "Paket pilihan",
        price: 69000,
        popular: true,
      },
      {
        id: "ro-980",
        name: "980 Nyan Berry",
        detail: "Paket besar",
        price: 199000,
      },
    ],
  },
  {
    id: "clash-royale",
    name: "Clash Royale",
    short: "Clash Royale",
    category: "Mobile",
    genre: "Real-time Strategy",
    platform: "Android / iOS",
    currency: "Gems",
    badge: "STRATEGY",
    accent: "#f5c456",
    image:
      "https://images.fonearena.com/blog/wp-content/uploads/2017/10/Clash-Royale.jpg",
    description:
      "Tambahkan Gems untuk kebutuhan arena dan konten pilihan. Harga pada halaman ini merupakan data ilustrasi.",
    packages: [
      { id: "cr-80", name: "80 Gems", detail: "Paket starter", price: 16000 },
      {
        id: "cr-500",
        name: "500 Gems",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "cr-1200",
        name: "1.200 Gems",
        detail: "Paket besar",
        price: 169000,
      },
    ],
  },
  {
    id: "clash-of-clans",
    name: "Clash of Clans",
    short: "Clash of Clans",
    category: "Mobile",
    genre: "Strategy · Base Building",
    platform: "Android / iOS",
    currency: "Gems",
    badge: "STRATEGY",
    accent: "#e7c17d",
    image:
      "https://r.res.easebar.com/pic/20220608/4ce42948-e53f-4e9e-b044-d32db9615dd8.png",
    description:
      "Kembangkan desa dan percepat progres dengan Gems. Pastikan tag pemain cocok saat melakukan top up sungguhan.",
    packages: [
      { id: "coc-80", name: "80 Gems", detail: "Paket starter", price: 16000 },
      {
        id: "coc-500",
        name: "500 Gems",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "coc-1200",
        name: "1.200 Gems",
        detail: "Paket besar",
        price: 169000,
      },
    ],
  },
  {
    id: "aether-gazer",
    name: "Aether Gazer",
    short: "Aether Gazer",
    category: "Mobile",
    genre: "Action RPG",
    platform: "Android / iOS",
    currency: "Shifted Stars",
    badge: "ACTION RPG",
    accent: "#a4baff",
    image:
      "https://cdn-www.bluestacks.com/bs-images/AetherGazer_Articulo_Lanzamiento_ES_2.jpg",
    description:
      "Pilih paket mata uang digital Aether Gazer untuk kebutuhan akun demo. Cek region dan nama mata uang pada server yang digunakan.",
    packages: [
      {
        id: "ag-60",
        name: "60 Shifted Stars",
        detail: "Paket starter",
        price: 16000,
      },
      {
        id: "ag-300",
        name: "300 Shifted Stars",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "ag-980",
        name: "980 Shifted Stars",
        detail: "Paket besar",
        price: 249000,
      },
    ],
  },
  {
    id: "marvel-rivals",
    name: "Marvel Rivals",
    short: "Marvel Rivals",
    category: "PC",
    genre: "Team-based Hero Shooter",
    platform: "PC / PlayStation / Xbox",
    currency: "Lattice",
    badge: "HERO SHOOTER",
    accent: "#ff626e",
    image:
      "https://cdn.wccftech.com/wp-content/uploads/2025/12/Marvel-Rivals-Key-Art.png",
    description:
      "Lihat paket Lattice untuk konten kosmetik Marvel Rivals. Paket hanya contoh dan bukan penawaran resmi.",
    packages: [
      {
        id: "mr-100",
        name: "100 Lattice",
        detail: "Paket digital",
        price: 16000,
      },
      {
        id: "mr-500",
        name: "500 Lattice",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "mr-1000",
        name: "1.000 Lattice",
        detail: "Paket besar",
        price: 149000,
      },
    ],
  },
  {
    id: "black-clover-m",
    name: "Black Clover M",
    short: "Black Clover M",
    category: "Mobile",
    genre: "Anime RPG",
    platform: "Android / iOS",
    currency: "Black Crystals",
    badge: "ANIME RPG",
    accent: "#f2df8a",
    image:
      "https://imgsrv2.voi.id/Neu8CM4yx2lgi0mIJe97qFE51T1rKPcxnY19TOYHN08/auto/970/544/sm/1/bG9jYWw6Ly8vcHVibGlzaGVycy8zMjkxMDcvMjAyMzExMTMxNjE3LW1haW4uanBn.jpg",
    description:
      "Kumpulkan Black Crystals untuk kebutuhan petualangan para Magic Knights. Pastikan versi dan server game sesuai.",
    packages: [
      {
        id: "bcm-60",
        name: "60 Black Crystals",
        detail: "Paket starter",
        price: 16000,
      },
      {
        id: "bcm-300",
        name: "300 Black Crystals",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "bcm-980",
        name: "980 Black Crystals",
        detail: "Paket besar",
        price: 249000,
      },
    ],
  },
  {
    id: "honkai-impact-3",
    name: "Honkai Impact 3rd",
    short: "Honkai Impact 3rd",
    category: "Mobile",
    genre: "Action RPG",
    platform: "Android / iOS / PC",
    currency: "Crystals",
    badge: "ACTION RPG",
    accent: "#f07da8",
    image:
      "https://webstatic.hoyoverse.com/upload/op-public/2022/02/10/3cdffcca62e1b6d90b9d0fa87214254a_26707934059394756.png",
    description:
      "Siapkan Crystals untuk kebutuhan Valkyrie dan konten pilihan. Pilih server dan paket dengan teliti.",
    packages: [
      {
        id: "hi3-65",
        name: "65 Crystals",
        detail: "Paket starter",
        price: 16000,
      },
      {
        id: "hi3-330",
        name: "330 Crystals",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "hi3-1320",
        name: "1.320 Crystals",
        detail: "Paket besar",
        price: 249000,
      },
    ],
  },
  {
    id: "tower-of-fantasy",
    name: "Tower of Fantasy",
    short: "Tower of Fantasy",
    category: "Mobile",
    genre: "Open-world MMORPG",
    platform: "PC / Android / iOS / PS",
    currency: "Tanium",
    badge: "OPEN WORLD",
    accent: "#76c9ff",
    image:
      "https://image.api.playstation.com/vulcan/ap/rnd/202310/1013/369001a989963b82383749639e2432a835254743eae5f4f6.png",
    description:
      "Tanium untuk kebutuhan Wanderer di Aida. Perhatikan region akun dan paket yang dipilih.",
    packages: [
      {
        id: "tof-60",
        name: "60 Tanium",
        detail: "Paket starter",
        price: 16000,
      },
      {
        id: "tof-300",
        name: "300 Tanium",
        detail: "Paket pilihan",
        price: 79000,
        popular: true,
      },
      {
        id: "tof-980",
        name: "980 Tanium",
        detail: "Paket besar",
        price: 249000,
      },
    ],
  },
  {
    id: "pubg-new-state",
    name: "PUBG: New State",
    short: "PUBG New State",
    category: "Mobile",
    genre: "Futuristic Battle Royale",
    platform: "Android / iOS",
    currency: "NC",
    badge: "BATTLE ROYALE",
    accent: "#7ee0d6",
    image:
      "https://cdn.mos.cms.futurecdn.net/v2/t%3A1%2Cl%3A0%2Ccw%3A1845%2Cch%3A1037%2Cq%3A80%2Cw%3A1845/qyUT2YkDJ2ZzBC3w8UcpDR.jpg",
    description:
      "Paket NC untuk pengalaman New State. Ini contoh katalog; cek dukungan game dan server sebelum produksi.",
    packages: [
      { id: "ns-300", name: "300 NC", detail: "Paket starter", price: 49000 },
      {
        id: "ns-1500",
        name: "1.500 NC",
        detail: "Paket pilihan",
        price: 229000,
        popular: true,
      },
      { id: "ns-4000", name: "4.000 NC", detail: "Paket besar", price: 569000 },
    ],
  },
  {
    id: "brawl-stars",
    name: "Brawl Stars",
    short: "Brawl Stars",
    category: "Mobile",
    genre: "Action · Multiplayer",
    platform: "Android / iOS",
    currency: "Gems",
    badge: "PARTY BATTLE",
    accent: "#ff8d56",
    image:
      "https://papik.pro/grafic/uploads/posts/2023-03/1680281830_papik-pro-p-brawl-stars-poster-12.jpg",
    description:
      "Tambahkan Gems untuk Brawl Pass dan item pilihan. Harga dan paket adalah data demo yang dapat diedit.",
    packages: [
      { id: "bs-30", name: "30 Gems", detail: "Paket starter", price: 16000 },
      {
        id: "bs-80",
        name: "80 Gems",
        detail: "Paket pilihan",
        price: 39000,
        popular: true,
      },
      { id: "bs-170", name: "170 Gems", detail: "Paket besar", price: 79000 },
    ],
  },
  {
    id: "steam-wallet",
    name: "Steam Wallet",
    short: "Steam Wallet",
    category: "Voucher",
    genre: "PC Gaming Credit",
    platform: "Steam",
    currency: "Steam Wallet Code",
    badge: "DIGITAL VOUCHER",
    accent: "#a8c9e9",
    image:
      "https://media.suara.com/pictures/653x366/2024/10/30/83616-logo-steam.webp",
    description:
      "Pilih nominal Steam Wallet untuk mengisi saldo Steam. Pastikan mata uang dan region voucher cocok dengan akun.",
    packages: [
      {
        id: "steam-12",
        name: "Rp12.000",
        detail: "Wallet code · ilustrasi",
        price: 15000,
      },
      {
        id: "steam-45",
        name: "Rp45.000",
        detail: "Wallet code · ilustrasi",
        price: 50000,
        popular: true,
      },
      {
        id: "steam-90",
        name: "Rp90.000",
        detail: "Wallet code · ilustrasi",
        price: 99000,
      },
      {
        id: "steam-250",
        name: "Rp250.000",
        detail: "Wallet code · ilustrasi",
        price: 265000,
      },
    ],
  },
  {
    id: "playstation-store",
    name: "PlayStation Store",
    short: "PS Store",
    category: "Voucher",
    genre: "Console Wallet Credit",
    platform: "PlayStation 4 / 5",
    currency: "PSN Wallet Code",
    badge: "CONSOLE",
    accent: "#4ca9ff",
    image:
      "https://computermania.co.za/cdn/shop/files/SM_1080X1080PX_ec5aa504-8ce1-4ed2-9867-14808f01f7b4.png?v=1729685043",
    description:
      "Voucher PlayStation Store untuk saldo dan konten digital. Periksa region akun PSN sebelum memilih nominal.",
    packages: [
      {
        id: "ps-100",
        name: "Rp100.000",
        detail: "Wallet code · ilustrasi",
        price: 112000,
      },
      {
        id: "ps-200",
        name: "Rp200.000",
        detail: "Wallet code · ilustrasi",
        price: 218000,
        popular: true,
      },
      {
        id: "ps-500",
        name: "Rp500.000",
        detail: "Wallet code · ilustrasi",
        price: 535000,
      },
    ],
  },
];

export const promos = [
  {
    id: "GAMER10",
    title: "Level Up Weekend",
    subtitle: "Diskon 10% untuk top up pilihan",
    code: "GAMER10",
    discount: 10,
    image: games[0].image,
    tone: "blue",
    expiry: "KODE DEMO · SIMULASI",
  },
  {
    id: "NEWPLAYER5",
    title: "First Spawn Bonus",
    subtitle: "Diskon spesial untuk transaksi pertamamu",
    code: "NEWPLAYER5",
    discount: 5,
    image: games[3].image,
    tone: "purple",
    expiry: "CONTOH KODE PROMO",
  },
  {
    id: "SQUAD25",
    title: "Squad Refill",
    subtitle: "Potongan Rp2.500 untuk belanja minimal Rp75.000",
    code: "SQUAD25",
    discount: 2500,
    image: games[1].image,
    tone: "gold",
    expiry: "TIDAK ADA PEMBAYARAN NYATA",
  },
];

export const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
