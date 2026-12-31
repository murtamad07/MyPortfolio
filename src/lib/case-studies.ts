import type { Project } from "@/lib/content";

export type CaseStudyLanguage = "en" | "id";

export type CaseStudy = {
  title: string;
  category?: string;
  status: string;
  overview: string;
  problem: string;
  role: string;
  responsibilities: string[];
  approach: string[];
  access: string[];
  workflow: string[];
  decisions: string[];
  challenges: string[];
  visualNote?: string;
  screenshot?: Project["screenshot"];
  results?: string[];
  technologies: string[];
  liveUrl?: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  caritahub: {
    title: "CaritaHub",
    category: "Healthcare Management Platform",
    status: "Ongoing · ECON Phase 2",
    overview:
      "CaritaHub supports daily healthcare and residential care operations, client management, clinical documentation, and operational reporting. Since September 2025, I have contributed to development, enhancements, and maintenance for ECON Phase 2 as an OutSystems Developer.",
    problem:
      "Staff need to see relevant care data quickly without repeatedly navigating to its main pages. Center Board and Ward Board dashboards bring these summaries into one view while supporting accurate reports and efficient data retrieval.",
    role: "OutSystems Developer",
    responsibilities: [
      "Developed configurable Center Board and Ward Board dashboards with personalised layouts, widget visibility, and drag-and-drop reordering.",
      "Optimised PostgreSQL queries and enhanced healthcare reports to improve performance, data accuracy, and operational efficiency.",
      "Investigated defects and collaborated with QA testers and stakeholders to reproduce issues, validate fixes, and prepare application releases.",
    ],
    approach: [
      "OutSystems Developer Cloud (ODC) with reusable components, JavaScript, and CSS for dynamic interfaces and drag-and-drop interactions.",
      "PostgreSQL and Advanced SQL for reporting, including CTEs, joins, filtering, aggregation, and JSON/JSONB processing.",
      "Client-side state management, persistent dashboard preferences, and configuration caching.",
    ],
    access: [
      "Implemented role-based widget access controls and default dashboard configurations based on Staff Types.",
    ],
    workflow: [
      "Staff can reorder widgets, control their visibility, and save personalised Center Board and Ward Board layouts.",
      "Operational reports cover Nursing Care Plans, medication monitoring, intake and output records, vital measurements, and overdue forms.",
      "Care operations and referral reporting includes data from the BRIGHT integration, with date calculations, timezone adjustments, JSON processing, and status tracking.",
    ],
    decisions: [
      "Retrieve dashboard data based on visible widgets to reduce unnecessary data requests.",
      "Cache dashboard configuration on the client to minimise repeated server requests, and track configuration changes through audit logs.",
    ],
    challenges: [
      "Investigated issues involving bed occupancy, episode management, medication scheduling, and dashboard configuration.",
      "Identified data consistency issues and supported improvements to business logic and validation with QA testers and stakeholders.",
    ],
    technologies: [
      "OutSystems Developer Cloud (ODC)",
      "PostgreSQL",
      "Advanced SQL",
      "JavaScript",
      "CSS",
      "JSON",
    ],
  },
  "congklak-kita": {
    title: "Congklak Kita",
    category: "Interactive Web Game",
    status: "Completed",
    overview:
      "A traditional Indonesian game brought to life through an interactive digital experience. I built Congklak Kita because I missed playing congklak and wanted to play anywhere without buying or storing a physical board. It supports two local players on one device, with animated seeds, sound effects, a board that follows each player's turn, and multi-round matches.",
    problem:
      "I missed playing congklak, but buying and storing a physical board made it less convenient. I wanted a portable way to play with someone on one device, while keeping the traditional rules and shared experience.",
    role: "Frontend Developer",
    responsibilities: [
      "Built the game engine, match flow, responsive interface, and browser-based audio and result export.",
      "Implemented local progress storage, checkpoint validation, and unit and browser test coverage.",
    ],
    approach: [
      "A pure TypeScript game engine stays independent of React and the interface.",
      "Animations replay engine events so sowing and captures remain consistent with the rules.",
      "Match logic, progress storage, and presentation are separate concerns; all gameplay runs in the browser.",
    ],
    access: [],
    workflow: [
      "A name roller selects the first player with a 50:50 chance. Players sow clockwise, pick up seeds again, capture opposite seeds, and earn another turn when the last seed lands in their own store.",
      "Later rounds are funded from the previous stores. Unfunded pits become kelong and are skipped when sowing, with paper, stone, or seed markers.",
      "Players choose board and seed styles, with sowing and capture animations and material-specific sound effects.",
      "Replay the match, reset to the starting menu, or surrender, each with confirmation.",
      "Match results show rounds played, capture statistics, and each player's highest kelong count. Export a 1080×1920 Instagram Story PNG or print the results.",
    ],
    decisions: [
      "The 60-second decision timer pauses during animations and while the rules are open.",
      "localStorage preserves completed round results and the active round's opening. Reloading restarts an unfinished round from that opening rather than restoring individual moves.",
      "Validate saved checkpoints and preserve the total of 98 game seeds.",
    ],
    challenges: [
      "Coordinate sowing, captures, board rotation, and the decision timer without letting presentation diverge from engine state.",
      "Keep the interface usable on desktop and portrait or landscape phones, with keyboard navigation and reduced-motion support.",
    ],
    results: [
      "At implementation completion, 91 unit tests and 37 browser tests passed, and the production build succeeded.",
    ],
    screenshot: {
      src: "/assets/congklak-kita.png",
      alt: "Congklak Kita in round two, showing the wooden board, seeds, kelong markers, and decision timer.",
      width: 1280,
      height: 1063,
    },
    technologies: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "CSS",
      "Web Audio API",
      "HTML Canvas",
      "localStorage",
      "Vitest",
      "Playwright",
    ],
    liveUrl: "https://congklak-kita.murtamadpratama.my.id/",
  },
  "protected-digital-product-platform": {
    title: "Protected Digital Product Platform",
    status: "Private project",
    overview:
      "A web platform that converts digital product materials into protected, review-ready content.",
    problem:
      "Product materials needed to be delivered through authenticated web access instead of exposed as unprotected files.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Converted source materials into web-based product content.",
      "Implemented authentication, sessions, authorization, RBAC, and protected access.",
      "Set up a review-ready Vercel deployment environment.",
    ],
    approach: [
      "Next.js and TypeScript for the application layer.",
      "Supabase Auth for identity and sessions.",
      "Prisma and PostgreSQL for relational application data.",
    ],
    access: [
      "Authentication establishes the user session.",
      "Authorization and RBAC restrict protected product access.",
    ],
    workflow: [
      "Sign in, validate access, then serve protected product content.",
      "Purchasing, marketing, and customer content management were outside the reviewed scope.",
    ],
    decisions: [
      "Kept content conversion and access control as the reviewed delivery boundary.",
      "Used a review environment before broader release decisions.",
    ],
    challenges: [
      "Turning product materials into web content while preserving clear access boundaries.",
    ],
    visualNote:
      "Screenshots and architecture diagrams are intentionally omitted until sanitized assets are approved.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase Auth",
      "Prisma",
      "PostgreSQL",
      "Vercel",
    ],
  },
  "inspire-robotics-challenge-platform": {
    title: "Inspire Robotics Challenge Platform",
    status: "Private project",
    overview:
      "A challenge platform for registration, team formation, theme selection, approvals, and role-based administration.",
    problem:
      "Competition workflows needed one relational system for participants, teams, challenge choices, approvals, and administrators.",
    role: "Full-Stack Engineer",
    responsibilities: [
      "Built user registration, team invitations, challenge and theme selection, and approval workflows.",
      "Implemented authentication, business rules, relational data modeling, and role-based administration.",
      "Structured reusable frontend modules for participant and admin workflows.",
    ],
    approach: [
      "Next.js and TypeScript for modular participant and admin interfaces.",
      "Supabase and PostgreSQL for authentication and relational workflow data.",
    ],
    access: [
      "Authentication identifies participants and administrators.",
      "Role-based rules protect administrative actions and workflow decisions.",
    ],
    workflow: [
      "Register, form or join a team, select challenge details, then enter approval workflows.",
      "Administrative roles review and manage workflow state.",
    ],
    decisions: [
      "Modeled teams, selections, roles, and approvals as related workflow data.",
      "Separated participant and administration concerns in the frontend structure.",
    ],
    challenges: [
      "Translating incomplete business ideas into enforceable multi-role workflows.",
    ],
    visualNote:
      "Screenshots and data diagrams are withheld because the project is private; only sanitized workflow details are shown.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  "personal-finance-application": {
    title: "Personal Finance Application",
    status: "Completed · Personal use",
    overview:
      "I built this private web and mobile finance app to give my wife and me a clear view of income, expenses, accounts, and categories. Recorded balances are available in one place so we can check the app instead of repeatedly asking each other how much money is left.",
    problem:
      "Our household finances needed clearer, shared records of income, spending, and how money is grouped. We wanted to understand our current position without relying on repeated conversations about the remaining balance.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Built authentication, accounts, categories, transactions, API routes, and dashboard reporting.",
      "Designed the relational data structure for financial records.",
      "Built a React Native mobile application alongside the web experience.",
    ],
    approach: [
      "Next.js and TypeScript for the interface and API routes.",
      "React Native for the mobile application.",
      "Prisma with PostgreSQL for relational data access.",
      "Supabase for authentication and platform services.",
    ],
    access: [
      "Authentication protects each user's finance workspace.",
      "Application routes operate on authenticated financial data.",
    ],
    workflow: [
      "Set up accounts and categories, record transactions, then review dashboard reporting.",
    ],
    decisions: [
      "Kept accounts, categories, and transactions as related domain records.",
      "Delivered both web and React Native experiences for personal use.",
      "Kept commercial features and public onboarding outside the current scope.",
    ],
    challenges: [
      "Designing a consistent personal finance workflow across web and mobile interfaces.",
    ],
    screenshot: {
      src: "/assets/finance-dashboard.png",
      alt: "YourFinance dashboard preview with fictional balances, income, expenses, a family wallet, and category allocations.",
      width: 1440,
      height: 1100,
      caption: "Static dashboard preview using fictional data.",
    },
    technologies: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Prisma",
      "Supabase",
      "PostgreSQL",
    ],
    liveUrl: "https://finance.murtamadpratama.my.id",
  },
};

const indonesianCaseStudies: Record<string, CaseStudy> = {
  "personal-finance-application": {
    ...caseStudies["personal-finance-application"],
    status: "Selesai · Digunakan Pribadi",
    overview:
      "Saya membangun aplikasi keuangan pribadi berbasis web dan mobile agar saya dan istri memiliki gambaran yang jelas tentang pemasukan, pengeluaran, akun, serta kategori uang. Saldo tercatat tersedia dalam satu tempat, sehingga kami cukup membuka aplikasi tanpa harus terus bertanya berapa uang yang masih tersisa.",
    problem:
      "Keuangan rumah tangga kami membutuhkan pencatatan pemasukan, pengeluaran, serta pengelompokan uang yang lebih jelas dan bisa dilihat bersama. Kami ingin mengetahui kondisi keuangan tanpa harus berulang kali menanyakan saldo yang tersisa.",
    responsibilities: [
      "Membangun autentikasi, pengelolaan akun, kategori, transaksi, API, dan laporan dashboard.",
      "Merancang struktur data relasional untuk pencatatan keuangan.",
      "Membangun aplikasi mobile React Native bersama aplikasi web.",
    ],
    approach: [
      "Next.js dan TypeScript untuk antarmuka serta API.",
      "React Native untuk aplikasi mobile.",
      "Prisma dan PostgreSQL untuk akses data relasional.",
      "Supabase untuk autentikasi dan layanan platform.",
    ],
    access: [
      "Autentikasi melindungi ruang kerja keuangan setiap pengguna.",
      "Rute aplikasi mengakses data keuangan berdasarkan pengguna yang terautentikasi.",
    ],
    workflow: [
      "Menyiapkan akun dan kategori, mencatat pemasukan serta pengeluaran, lalu melihat saldo tercatat dan laporan dashboard.",
    ],
    decisions: [
      "Memodelkan akun, kategori, serta transaksi sebagai data yang saling berelasi.",
      "Menyediakan aplikasi web dan React Native untuk penggunaan pribadi.",
      "Mempertahankan fokus pada penggunaan pribadi; fitur komersial dan onboarding publik berada di luar scope saat ini.",
    ],
    challenges: [
      "Menjaga alur pencatatan keuangan yang konsisten pada antarmuka web dan mobile.",
    ],
    screenshot: {
      src: "/assets/finance-dashboard.png",
      alt: "Preview dashboard YourFinance dengan saldo, pemasukan, pengeluaran, dompet keluarga, dan alokasi kategori fiktif.",
      width: 1440,
      height: 1100,
      caption: "Preview statis dashboard menggunakan data dummy.",
    },
  },
  caritahub: {
    ...caseStudies.caritahub,
    category: "Platform Manajemen Layanan Kesehatan",
    status: "Berjalan · ECON Phase 2",
    overview:
      "CaritaHub mendukung operasional layanan kesehatan dan perawatan residensial harian, pengelolaan klien, dokumentasi klinis, serta pelaporan operasional. Sejak September 2025, saya berkontribusi pada pengembangan, peningkatan, dan pemeliharaan ECON Phase 2 sebagai OutSystems Developer.",
    problem:
      "Staf perlu melihat data perawatan yang relevan dengan cepat tanpa berulang kali membuka halaman utama data tersebut. Dashboard Center Board dan Ward Board menyajikan ringkasan dalam satu tampilan sambil mendukung laporan yang akurat serta pengambilan data yang efisien.",
    responsibilities: [
      "Membangun dashboard Center Board dan Ward Board dengan tata letak personal, pengaturan visibilitas widget, dan pengurutan melalui drag-and-drop.",
      "Mengoptimalkan query PostgreSQL dan menyempurnakan laporan layanan kesehatan untuk meningkatkan performa, akurasi data, serta efisiensi operasional.",
      "Menyelidiki bug dan berkolaborasi dengan QA serta stakeholder untuk mereproduksi masalah, memvalidasi perbaikan, dan mempersiapkan rilis aplikasi.",
    ],
    approach: [
      "OutSystems Developer Cloud (ODC) dengan komponen reusable, JavaScript, dan CSS untuk antarmuka dinamis serta interaksi drag-and-drop.",
      "PostgreSQL dan Advanced SQL untuk pelaporan, termasuk CTE, join, filter, agregasi, serta pemrosesan JSON/JSONB.",
      "Pengelolaan state di sisi klien, preferensi dashboard tersimpan, serta cache konfigurasi.",
    ],
    access: [
      "Mengimplementasikan kontrol akses widget berbasis peran serta konfigurasi dashboard default berdasarkan Staff Type.",
    ],
    workflow: [
      "Staf dapat mengurutkan widget, mengatur visibilitasnya, serta menyimpan tata letak personal pada Center Board dan Ward Board.",
      "Laporan operasional mencakup Nursing Care Plan, pemantauan obat, catatan asupan dan keluaran, pengukuran tanda vital, serta formulir yang melewati tenggat.",
      "Pelaporan operasional perawatan dan rujukan mencakup data dari integrasi BRIGHT, dengan perhitungan tanggal, penyesuaian zona waktu, pemrosesan JSON, serta pelacakan status.",
    ],
    decisions: [
      "Mengambil data dashboard berdasarkan widget yang ditampilkan untuk mengurangi permintaan data yang tidak diperlukan.",
      "Menyimpan cache konfigurasi dashboard di sisi klien untuk mengurangi permintaan server berulang, serta melacak perubahan konfigurasi melalui audit log.",
    ],
    challenges: [
      "Menyelidiki masalah okupansi tempat tidur, manajemen episode perawatan, penjadwalan obat, dan konfigurasi dashboard.",
      "Mengidentifikasi masalah konsistensi data serta mendukung perbaikan logika bisnis dan validasi bersama QA dan stakeholder.",
    ],
  },
  "congklak-kita": {
    ...caseStudies["congklak-kita"],
    status: "Selesai",
    overview:
      "Permainan tradisional Indonesia dalam pengalaman digital interaktif. Saya membangun Congklak Kita karena kangen bermain congklak dan ingin bisa memainkannya di mana saja tanpa membeli atau menyimpan papan fisik. Permainan ini mendukung dua pemain lokal pada satu perangkat melalui browser, dengan animasi biji, efek suara, papan yang mengikuti giliran, serta pertandingan beberapa ronde.",
    problem:
      "Saya kangen bermain congklak, tetapi membeli dan menyimpan papan fisiknya terasa kurang praktis. Saya ingin bisa bermain bersama orang lain pada satu perangkat di mana saja, dengan tetap mempertahankan aturan dan pengalaman bermain tradisionalnya.",
    role: "Pengembang Frontend",
    responsibilities: [
      "Membangun engine permainan, alur pertandingan, antarmuka responsif, serta audio dan ekspor hasil di browser.",
      "Mengimplementasikan penyimpanan progres lokal, validasi checkpoint, serta pengujian unit dan browser.",
    ],
    approach: [
      "Engine permainan TypeScript murni terpisah dari React dan antarmuka.",
      "Animasi mengikuti event dari engine agar gerakan tabur dan tembak tetap konsisten dengan aturan permainan.",
      "Logika pertandingan, penyimpanan progres, dan tampilan dipisahkan; seluruh proses gameplay berjalan di browser.",
    ],
    workflow: [
      "Roller nama memilih pemain pertama dengan peluang 50:50. Pemain menabur searah jarum jam, mengambil ulang biji, menembak biji lawan, dan mendapat bonus giliran saat biji terakhir masuk lumbung sendiri.",
      "Ronde berikutnya menggunakan modal dari lumbung sebelumnya. Lubang yang tidak mendapat modal menjadi kelong dan dilewati saat menabur, dengan pilihan penanda kertas, batu, atau biji-bijian.",
      "Pemain dapat memilih tampilan papan dan biji, dengan animasi tabur serta tembak dan efek suara sesuai material.",
      "Ulang pertandingan, reset ke menu awal, dan menyerah masing-masing dilengkapi konfirmasi.",
      "Hasil pertandingan menampilkan jumlah ronde, statistik tembakan, dan kelong terbanyak setiap pemain. Hasil dapat diunduh sebagai PNG Instagram Story 1080×1920 atau dicetak.",
    ],
    decisions: [
      "Timer berpikir 60 detik dijeda selama animasi dan saat membaca aturan.",
      "localStorage mempertahankan hasil ronde yang selesai dan kondisi pembukaan ronde aktif. Saat halaman dimuat ulang, ronde yang belum selesai diulang dari pembukaannya, tanpa memulihkan setiap langkah.",
      "Checkpoint divalidasi dan total 98 biji permainan tetap dijaga.",
    ],
    challenges: [
      "Menyelaraskan animasi tabur, tembak, rotasi papan, dan timer berpikir agar tampilan selalu mengikuti kondisi engine.",
      "Menjaga antarmuka tetap nyaman di desktop dan HP portrait maupun landscape, dengan navigasi keyboard dan dukungan reduced motion.",
    ],
    results: [
      "Saat implementasi selesai, 91 tes unit dan 37 tes browser lulus, serta build produksi berhasil.",
    ],
    screenshot: {
      src: "/assets/congklak-kita.png",
      alt: "Congklak Kita pada ronde kedua, menampilkan papan kayu, biji, penanda kelong, dan timer berpikir.",
      width: 1280,
      height: 1063,
    },
  },
};

export function getCaseStudy(slug: string, language: CaseStudyLanguage = "en") {
  return (language === "id" ? indonesianCaseStudies[slug] : undefined) ?? caseStudies[slug];
}

export const caseStudyCopy = {
  en: {
    title: "Case study",
    close: "Close case study",
    openPage: "Open permanent case study page",
    back: "Back to selected work",
    sections: {
      overview: "Overview",
      problem: "The problem",
      role: "My role",
      responsibilities: "Responsibilities",
      approach: "Architecture / technical approach",
      access: "Authentication and authorization",
      workflow: "Data model / workflow",
      decisions: "Key technical decisions",
      challenges: "Challenges",
      results: "Results / validation",
      status: "Current status",
      visuals: "Screenshots or diagrams",
      technologies: "Technologies used",
    },
  },
  id: {
    title: "Studi kasus",
    close: "Tutup studi kasus",
    openPage: "Buka halaman detail studi kasus",
    back: "Kembali ke karya pilihan",
    sections: {
      overview: "Ringkasan",
      problem: "Tujuan dan permasalahan",
      role: "Peran saya",
      responsibilities: "Tanggung jawab",
      approach: "Arsitektur / pendekatan teknis",
      access: "Autentikasi dan otorisasi",
      workflow: "Model data / alur kerja",
      decisions: "Keputusan teknis utama",
      challenges: "Tantangan",
      results: "Hasil / validasi",
      status: "Status saat ini",
      visuals: "Screenshot atau diagram",
      technologies: "Teknologi yang digunakan",
    },
  },
};

export function caseStudySections(study: CaseStudy, language: CaseStudyLanguage = "en") {
  const labels = caseStudyCopy[language].sections;
  const sections = [
    [labels.overview, [study.overview]],
    [labels.problem, [study.problem]],
    [labels.role, [study.role]],
    [labels.responsibilities, study.responsibilities],
    [labels.approach, study.approach],
    [labels.access, study.access],
    [labels.workflow, study.workflow],
    [labels.decisions, study.decisions],
    [labels.challenges, study.challenges],
    [labels.results, study.results ?? []],
    [labels.status, [study.status]],
    [labels.visuals, study.visualNote ? [study.visualNote] : []],
    [labels.technologies, study.technologies],
  ] as const;

  return sections.filter(([, items]) => items.length > 0);
}
