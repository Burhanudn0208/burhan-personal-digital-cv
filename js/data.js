/* ==========================================================================
   DATA CV — Achmad Burhanudin Habibi
   Semua isi (teks ID/EN, pengalaman, proyek, sertifikat, tools) ada di sini.
   Ubah isi cukup di file ini; tampilan diatur oleh index.html + css + main.js.
   ========================================================================== */

window.CV_DATA = {
  /* Teks statis di index.html (atribut data-i18n="kunci") */
  i18n: {
    id: {
      skipLink: 'Langsung ke konten utama',
      navProfile: 'Profil',
      navAbout: 'Tentang',
      navSkills: 'Keahlian',
      navProjects: 'Proyek',
      navContact: 'Kontak',
      btnDownload: 'Unduh CV',
      heroLead: 'Mahasiswa Teknik Elektro dengan pengalaman magang Ops Support IPCore (Divisi NetDev) di PT. Weave. Berfokus pada konfigurasi perangkat MikroTik, Huawei, Nokia, sistem fiber optik FTTH, antena mikrostrip RF, serta pengembangan IoT.',
      btnViewProjects: 'Lihat Proyek',
      btnContact: 'Hubungi Saya',
      statGpa: 'IPK',
      statProjects: 'Proyek',

      labelAbout: '01 / Tentang Saya',
      aboutHeadline: 'Menghubungkan Jaringan, Membangun Keandalan',
      aboutBadge: 'D4 Teknik Telekomunikasi',
      aboutP1: 'Saya adalah mahasiswa aktif Program Studi D4 Teknik Telekomunikasi, Jurusan Teknik Elektro di Politeknik Negeri Semarang. Ketertarikan saya berpusat pada bagaimana infrastruktur jaringan dan sistem nirkabel bekerja secara presisi—mulai dari level fisik seperti desain antena mikrostrip dan penyambungan jalur fiber optik, hingga konfigurasi routing serta pemantauan perangkat IoT.',
      aboutP2: 'Selain proyek laboratorium menggunakan CST Studio Suite, Cisco Packet Tracer, EasyEDA, dan Arduino IDE, saya mendapatkan pengalaman industri secara langsung saat magang di PT. Weave (Divisi NetDev, Sub Divisi IPCore) sebagai Ops Support—menangani konfigurasi perangkat MikroTik, Huawei, dan Nokia serta maintenance di beberapa site. Pengalaman sebagai Floor Director dalam tim broadcasting talkshow edukatif juga melatih koordinasi tim dan komunikasi di bawah tekanan waktu.',
      aboutP3: 'Tujuan karier saya adalah berkontribusi sebagai Network Engineer, Fiber Optic/FTTH Engineer, atau IoT & RF Systems Engineer yang mampu merancang sistem telekomunikasi yang andal, terukur, dan berdampak langsung bagi kebutuhan operasional.',
      dsLocation: 'Domisili',
      dsEdu: 'Pendidikan',
      dsFocus: 'Fokus',
      dsStatus: 'Status',
      dsStatusValue: 'Mahasiswa & Magang',
      dsNim: 'NIM',

      labelEdu: '02 / Pendidikan',
      eduTitle: 'Pendidikan',
      present: 'Sekarang',
      eduPolinesRole: 'Jurusan Teknik Elektro · Program Studi D4 Teknik Telekomunikasi',
      eduPolinesDesc: 'Menempuh pendidikan vokasi terapan pada bidang jaringan komputer, sistem komunikasi serat optik, antena dan saluran transmisi, elektronika/PCB, Internet of Things, serta pemrograman web dan basis data.',
      eduSmaRole: 'Ilmu Pengetahuan Sosial (IPS)',
      eduSmaDesc: 'Menyelesaikan pendidikan menengah atas di Kabupaten Cilacap sembari mengembangkan kemampuan komunikasi, manajemen waktu, dan kerja sama tim.',
      labelSoft: 'Softskill',
      softTitle: 'Cara Saya Bekerja',
      soft1: 'Kerja Tim',
      soft2: 'Komunikasi',
      soft3: 'Kreativitas',
      soft4: 'Tanggung Jawab',
      soft5: 'Problem Solving',
      soft6: 'Manajemen Waktu',
      soft7: 'Adaptasi',
      langId: 'Bahasa Indonesia',
      langEn: 'Bahasa Inggris',

      labelSkills: '03 / Keahlian',
      skillsTitle: 'Hardskill & Software',
      skillsIntro: 'Kompetensi teknis, perangkat rekayasa, serta kemampuan nonteknis. Klik perangkat di bawah untuk menyorot proyek terkait.',
      skillFoName: 'Fiber Optic & FTTH',
      skillFoDesc: 'Perancangan jalur, splicing, konektorisasi, dan pengujian link optik.',
      skillRfName: 'Wireless & RF',
      skillRfDesc: 'Analisis propagasi dan perancangan antena mikrostrip menggunakan CST Studio Suite.',
      skillNetName: 'IPCore Multi-Vendor',
      skillNetDesc: 'Konfigurasi perangkat MikroTik, Huawei, Nokia, serta simulasi Router & Switch (VLAN, subnetting, routing) dan maintenance site.',
      skillIoTName: 'Embedded & IoT',
      skillIoTDesc: 'Skematik/PCB di EasyEDA serta pemrograman sensor & kontroler di Arduino IDE.',
      skillWebName: 'Web & Database',
      skillWebDesc: 'Pengembangan antarmuka kontrol berbasis web & basis data, serta Microsoft Office (Word, Excel).',
      toolsLabel: 'Software & Tools',
      toolReset: 'Reset sorotan',
      toolHint: 'Sorot proyek',

      labelExp: '04 / Pengalaman',
      expTitle: 'Pengalaman',
      expIntro: 'Pengalaman magang industri jaringan IPCore, produksi tim penyiaran, serta rekayasa praktikum laboratorium teknik telekomunikasi.',

      labelProj: '05 / Proyek',
      projTitle: 'Proyek Network & IoT',
      projIntro: 'Hasil perancangan akademik dan praktikum di bidang jaringan, serat optik, RF, IoT, web, dan broadcasting.',
      filterAll: 'Semua',
      filterNetwork: 'Jaringan',
      filterFiber: 'Fiber Optik',
      filterIot: 'IoT & Sensor',
      filterRf: 'RF & Antena',
      filterWeb: 'Web & Database',
      filterBroadcast: 'Broadcasting',
      btnCaseStudy: 'Lihat Studi Kasus',

      labelCert: '06 / Sertifikasi',
      certTitle: 'Pelatihan & Sertifikat',
      certIntro: 'Sertifikasi kompetensi jaringan resmi dari Cisco Networking Academy.',
      certScopeLabel: 'Cakupan kompetensi inti',
      certOpen: 'Perbesar sertifikat',

      labelContact: '07 / Kontak',
      contactIntro: 'Terbuka untuk diskusi proyek jaringan IPCore, peluang kerja/magang teknik telekomunikasi, maupun kolaborasi IoT.',
      contactBadge: 'Semarang, Indonesia',
      btnSendEmail: 'Kirim Email Langsung',
      btnCopy: 'Salin',
      formNameLabel: 'Nama Anda',
      formEmailLabel: 'Email Balasan',
      formSubjectLabel: 'Keperluan',
      formMessageLabel: 'Pesan',
      formSubmit: 'Buka Draf Email',
      formNote: 'Membuka aplikasi email Anda tanpa mengirim data ke server pihak ketiga.',

      footerTag: 'D4 Teknik Telekomunikasi — Politeknik Negeri Semarang',
      backToTop: 'Kembali ke atas',
      modalScopeHeading: 'Cakupan Perancangan',
      modalToolsHeading: 'Perangkat & Teknologi',

      /* Pesan dinamis (dipakai main.js) */
      msgCopied: 'Email berhasil disalin.',
      errName: 'Nama wajib diisi.',
      errEmail: 'Masukkan alamat email yang valid.',
      errSubject: 'Keperluan wajib diisi.',
      errMessage: 'Pesan minimal 8 karakter.',
      msgDraft: 'Draf email dibuka. Periksa aplikasi email Anda untuk mengirim.',
      langSwitch: 'Ganti bahasa ke English',
      menuOpen: 'Buka menu navigasi',
      close: 'Tutup'
    },
    en: {
      skipLink: 'Skip to main content',
      navProfile: 'Profile',
      navAbout: 'About',
      navSkills: 'Skills',
      navProjects: 'Projects',
      navContact: 'Contact',
      btnDownload: 'Download CV',
      heroLead: 'Electrical Engineering undergraduate with IPCore Ops Support internship experience (NetDev Division) at PT. Weave. Focused on MikroTik, Huawei, and Nokia configuration, FTTH fiber optics, RF microstrip antennas, and IoT systems.',
      btnViewProjects: 'View Projects',
      btnContact: 'Contact Me',
      statGpa: 'GPA',
      statProjects: 'Projects',

      labelAbout: '01 / About Me',
      aboutHeadline: 'Connecting Networks, Building Reliability',
      aboutBadge: 'D4 Telecommunications Engineering',
      aboutP1: 'I am an undergraduate student in the Applied Bachelor (D4) Telecommunications Engineering program at Politeknik Negeri Semarang. My interest centers on how network infrastructure and wireless links operate accurately—from physical layers such as microstrip patch antenna simulation and fiber-optic splicing to routing configuration and IoT telemetry.',
      aboutP2: 'Alongside lab projects using CST Studio Suite, Cisco Packet Tracer, EasyEDA, and Arduino IDE, I gained hands-on industry experience interning at PT. Weave (NetDev Division, IPCore Sub-Division) as Ops Support—configuring MikroTik, Huawei, and Nokia devices and performing multi-site maintenance. Serving as a Floor Director for an educational talkshow also sharpened my coordination and time-critical communication.',
      aboutP3: 'My career goal is to contribute as a Network Engineer, Fiber Optic/FTTH Engineer, or IoT & RF Systems Engineer building dependable, measurable communication systems.',
      dsLocation: 'Domicile',
      dsEdu: 'Education',
      dsFocus: 'Focus',
      dsStatus: 'Status',
      dsStatusValue: 'Student & Intern',
      dsNim: 'Student ID (NIM)',

      labelEdu: '02 / Education',
      eduTitle: 'Education',
      present: 'Present',
      eduPolinesRole: 'Department of Electrical Engineering · D4 Telecommunications Engineering',
      eduPolinesDesc: 'Applied vocational degree covering computer networking, optical fiber communication systems, antennas & transmission lines, PCB electronics, Internet of Things, and web/database programming.',
      eduSmaRole: 'Social Sciences Track (IPS)',
      eduSmaDesc: 'Completed senior secondary education in Cilacap while strengthening communication, time management, and teamwork.',
      labelSoft: 'Soft Skills',
      softTitle: 'How I Work',
      soft1: 'Teamwork',
      soft2: 'Communication',
      soft3: 'Creativity',
      soft4: 'Responsibility',
      soft5: 'Problem Solving',
      soft6: 'Time Management',
      soft7: 'Adaptability',
      langId: 'Indonesian',
      langEn: 'English',

      labelSkills: '03 / Skills',
      skillsTitle: 'Hard Skills & Software',
      skillsIntro: 'Technical competencies, engineering software, and interpersonal skills. Click any tool below to highlight matching projects.',
      skillFoName: 'Fiber Optic & FTTH',
      skillFoDesc: 'Route planning, fusion splicing, connectorization, and optical link testing.',
      skillRfName: 'Wireless & RF',
      skillRfDesc: 'Propagation analysis and microstrip patch antenna design in CST Studio Suite.',
      skillNetName: 'IPCore Multi-Vendor',
      skillNetDesc: 'Hands-on MikroTik, Huawei, and Nokia device configuration, site maintenance, plus Router & Switch simulation (VLAN, subnetting, routing).',
      skillIoTName: 'Embedded & IoT',
      skillIoTDesc: 'Schematics/PCB layout in EasyEDA and sensor/controller firmware in Arduino IDE.',
      skillWebName: 'Web & Database',
      skillWebDesc: 'Web-based control dashboards backed by databases, plus Microsoft Office (Word, Excel).',
      toolsLabel: 'Software & Tools',
      toolReset: 'Reset highlight',
      toolHint: 'Highlight projects',

      labelExp: '04 / Experience',
      expTitle: 'Experience',
      expIntro: 'Industry IPCore networking internship, broadcasting team production, and hands-on telecommunications laboratory engineering.',

      labelProj: '05 / Projects',
      projTitle: 'Network & IoT Projects',
      projIntro: 'Academic engineering projects across networking, fiber optics, RF antennas, IoT, web, and broadcasting.',
      filterAll: 'All',
      filterNetwork: 'Network',
      filterFiber: 'Fiber Optics',
      filterIot: 'IoT & Sensors',
      filterRf: 'RF & Antenna',
      filterWeb: 'Web & Database',
      filterBroadcast: 'Broadcasting',
      btnCaseStudy: 'View Case Study',

      labelCert: '06 / Certifications',
      certTitle: 'Training & Certificates',
      certIntro: 'Verified networking competencies from Cisco Networking Academy.',
      certScopeLabel: 'Core competencies',
      certOpen: 'Enlarge certificate',

      labelContact: '07 / Contact',
      contactIntro: 'Open to IPCore networking discussions, telecommunications internships/roles, and IoT collaborations.',
      contactBadge: 'Semarang, Indonesia',
      btnSendEmail: 'Send Email Directly',
      btnCopy: 'Copy',
      formNameLabel: 'Your Name',
      formEmailLabel: 'Reply Email',
      formSubjectLabel: 'Subject',
      formMessageLabel: 'Message',
      formSubmit: 'Compose Email Draft',
      formNote: 'Opens your default mail app without sending data to any third-party server.',

      footerTag: 'D4 Telecommunications Engineering — Politeknik Negeri Semarang',
      backToTop: 'Back to top',
      modalScopeHeading: 'Engineering Scope',
      modalToolsHeading: 'Tools & Technologies',

      msgCopied: 'Email copied to clipboard.',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errSubject: 'Please enter a subject.',
      errMessage: 'Please write at least 8 characters.',
      msgDraft: 'Draft ready. Check your email app to send.',
      langSwitch: 'Switch language to Bahasa Indonesia',
      menuOpen: 'Open navigation menu',
      close: 'Close'
    }
  },

  /* Foto. Taruh file asli di assets/images/ dengan nama yang sama.
     Selama file belum ada, situs menampilkan blok placeholder. */
  photos: {
    hero: 'assets/images/foto-hero.png',
    about: 'assets/images/foto-tentang.jpg'
  },

  /* 04 / Pengalaman — urutan = urutan tampil; featured: kartu besar */
  experience: [
    {
      featured: true,
      badge: { id: 'Magang', en: 'Internship' },
      period: { id: 'Feb 2026 – Jul 2026', en: 'Feb 2026 – Jul 2026' },
      title: { id: 'Ops Support IPCore', en: 'IPCore Ops Support' },
      org: {
        id: 'PT. Integrasi Jaringan Ekosistem (Weave) · Divisi NetDev',
        en: 'PT. Integrasi Jaringan Ekosistem (Weave) · NetDev Division'
      },
      desc: {
        id: 'Terlibat langsung dalam operasional dan dukungan teknis jaringan inti (IPCore), mencakup konfigurasi perangkat multi-vendor serta pemeliharaan berkala di lapangan.',
        en: 'Directly involved in core IP network (IPCore) operations and technical support, covering multi-vendor device configuration and scheduled field maintenance.'
      },
      points: {
        id: [
          'Konfigurasi perangkat jaringan MikroTik, Huawei, dan Nokia sesuai kebutuhan operasional IPCore.',
          'Maintenance dan pengecekan perangkat jaringan di beberapa site.',
          'Monitoring dan troubleshooting jaringan inti bersama tim NetDev.'
        ],
        en: [
          'Configured MikroTik, Huawei, and Nokia network devices for IPCore operations.',
          'Performed maintenance and hardware checks across multiple sites.',
          'Monitored and troubleshot the core network together with the NetDev team.'
        ]
      },
      chips: {
        id: ['Monitoring Jaringan', 'Konfigurasi Multi-Vendor', 'Troubleshooting', 'Dokumentasi'],
        en: ['Network Monitoring', 'Multi-Vendor Configuration', 'Troubleshooting', 'Documentation']
      }
    },
    {
      period: { id: 'Tim Broadcasting', en: 'Broadcasting Team' },
      title: { id: 'Floor Director', en: 'Floor Director' },
      org: { id: 'Acara Talkshow Edukatif', en: 'Educational Talkshow Event' },
      desc: {
        id: 'Bertanggung jawab mengarahkan alur teknis di lantai produksi selama acara talkshow edukatif berlangsung secara berkelompok. Mengatur ketepatan waktu (time-keeping), memberi isyarat (cue) kepada pembicara dan pengisi acara, serta memastikan koordinasi tim kamera dan audio berjalan sinkron.',
        en: 'Directed live floor flow during an educational talkshow production with a student crew. Managed segment timing, cued speakers and hosts, and kept camera and audio teams synchronized.'
      },
      points: {
        id: ['Koordinasi kru produksi dan narasumber secara real-time.', 'Pengendalian rundown dan durasi segmen siaran.'],
        en: ['Coordinated production crew and speakers in real time.', 'Controlled live rundown pacing and segment durations.']
      }
    },
    {
      period: { id: '2023 – Sekarang', en: '2023 – Present' },
      title: { id: 'Rekayasa Lab & Praktikum Telekomunikasi', en: 'Telecommunications Lab & Applied Engineering' },
      org: { id: 'Politeknik Negeri Semarang', en: 'Politeknik Negeri Semarang' },
      desc: {
        id: 'Menjalankan rangkaian perancangan sistem di laboratorium Jurusan Teknik Elektro mencakup desain topologi jaringan komputer, perencanaan jalur fiber optik, simulasi antena mikrostrip, sistem kendali IoT fogponic, serta aplikasi web pemantauan debit air.',
        en: 'Executed system design projects in the Electrical Engineering laboratories covering network topologies, fiber-optic paths, microstrip antennas, fogponic IoT control, and water-flow monitoring web apps.'
      },
      points: {
        id: [
          'Integrasi simulasi perangkat lunak (CST, Packet Tracer) dengan perangkat fisik (PCB EasyEDA, Arduino).',
          'Penyusunan laporan teknis, pengujian terminasi optik, dan validasi parameter sistem.'
        ],
        en: [
          'Bridged software simulations (CST, Packet Tracer) with physical prototypes (EasyEDA PCBs, Arduino).',
          'Produced technical documentation, optical termination tests, and system validation.'
        ]
      }
    }
  ],

  /* 05 / Proyek — category: network | fiber | iot | rf | web | broadcast
     diagram: kunci di js/diagrams.js; tools: dipakai Inspektor Perangkat */
  projects: [
    {
      key: 'fogponic', category: 'iot', diagram: 'fogponic',
      course: 'Internet of Things',
      tools: ['Arduino IDE', 'EasyEDA', 'Sensor & Aktuator'],
      id: {
        title: 'Sistem IoT Monitoring & Controlling Fogponic Selada',
        desc: 'Perancangan sistem pemantauan dan kontrol otomatis berbasis IoT untuk budidaya tanaman selada menggunakan metode kabut nutrisi fogponic.',
        summary: 'Merancang sistem monitoring parameter lingkungan dan kontrol otomatis pengkabutan nutrisi untuk budidaya tanaman selada metode fogponic.',
        points: [
          'Perancangan skematik dan layout rangkaian kontroler menggunakan EasyEDA.',
          'Pemrograman mikrokontroler pada Arduino IDE untuk pembacaan sensor dan aktivasi aktuator.',
          'Otomasi siklus kabut nutrisi agar pertumbuhan selada tetap stabil dan terukur.'
        ]
      },
      en: {
        title: 'IoT Fogponic Monitoring & Control for Lettuce',
        desc: 'Designed an IoT-based monitoring and automated mist control system for cultivating lettuce using the fogponic method.',
        summary: 'Designed an environmental monitoring and automated nutrient-mist control system for fogponic lettuce cultivation.',
        points: [
          'Created electronic schematics and PCB layout using EasyEDA.',
          'Programmed microcontroller sensor sampling and actuator control in Arduino IDE.',
          'Automated misting cycles for consistent nutrient delivery.'
        ]
      }
    },
    {
      key: 'antenna', category: 'rf', diagram: 'antenna',
      course: 'Antena & Saluran Transmisi',
      tools: ['CST Studio Suite', 'Radio Frequency', 'Microstrip'],
      id: {
        title: 'Perancangan Antena Mikrostrip',
        desc: 'Simulasi geometri patch, penyesuaian impedansi saluran pencatu, serta evaluasi return loss dan pola radiasi untuk komunikasi nirkabel.',
        summary: 'Melakukan pemodelan dan simulasi antena mikrostrip untuk memahami karakteristik frekuensi kerja, impedansi, dan pola radiasi.',
        points: [
          'Perhitungan dimensi patch dan substrat dielektrik sesuai target frekuensi.',
          'Simulasi parameter S11 (return loss), VSWR, dan gain menggunakan CST Studio Suite.',
          'Optimasi saluran pencatu agar transfer daya RF efisien.'
        ]
      },
      en: {
        title: 'Microstrip Patch Antenna Design',
        desc: 'Simulated patch geometry, feed-line impedance matching, return loss, and radiation patterns for wireless communication.',
        summary: 'Modeled and simulated a microstrip patch antenna to analyze operating frequency, impedance matching, and radiation behavior.',
        points: [
          'Calculated patch and dielectric substrate dimensions for the target band.',
          'Evaluated S11 return loss, VSWR, and radiation patterns in CST Studio Suite.',
          'Tuned feed-line geometry for efficient RF power transfer.'
        ]
      }
    },
    {
      key: 'fiber', category: 'fiber', diagram: 'fiber',
      course: 'Sistem Jaringan Fiber Optik',
      tools: ['FTTH', 'Splicing', 'Optical Testing'],
      id: {
        title: 'Perancangan Desain Jalur Fiber Optik',
        desc: 'Pemetaan rute jalur serat optik, pemilihan titik terminasi/distribusi FTTH, perhitungan redaman link, serta teknik splicing dan testing.',
        summary: 'Merancang jalur distribusi jaringan serat optik mulai dari pemetaan rute hingga prosedur penyambungan dan pengujian kualitas link.',
        points: [
          'Pemetaan topologi jalur optik dan penempatan titik terminasi FTTH.',
          'Praktik splicing, konektorisasi, dan pengecekan redaman jalur serat optik.',
          'Evaluasi kelayakan power link budget agar sesuai standar operasional.'
        ]
      },
      en: {
        title: 'Fiber Optic Network Route Design',
        desc: 'Planned optical cable routing, FTTH distribution/termination points, link loss budgets, and splicing/testing workflows.',
        summary: 'Planned an optical distribution path from physical route design through termination, splicing, and link quality testing.',
        points: [
          'Mapped fiber routing and FTTH distribution/termination points.',
          'Performed fiber splicing, connectorization, and attenuation testing.',
          'Validated optical link budget against operational thresholds.'
        ]
      }
    },
    {
      key: 'topology', category: 'network', diagram: 'topology',
      course: 'Jaringan Komputer',
      tools: ['Cisco Packet Tracer', 'Router & Switch', 'Subnetting'],
      id: {
        title: 'Perancangan Topologi Jaringan Komputer',
        desc: 'Desain topologi jaringan terstruktur lengkap dengan pengalamatan IP, segmentasi subnet, serta konfigurasi dasar router dan switch.',
        summary: 'Membangun rancangan topologi jaringan komputer end-to-end dengan segmentasi alamat IP dan konfigurasi perangkat Cisco.',
        points: [
          'Penyusunan skema pengalamatan IP dan subnetting sesuai kebutuhan host.',
          'Simulasi topologi dan konektivitas antar segmen di Cisco Packet Tracer.',
          'Konfigurasi dasar router dan switch serta verifikasi komunikasi paket.'
        ]
      },
      en: {
        title: 'Computer Network Topology Design',
        desc: 'Structured multi-segment network topology with IP addressing, subnetting, and router/switch configuration.',
        summary: 'Built an end-to-end computer network topology with structured IP addressing and Cisco device configuration.',
        points: [
          'Designed IP addressing plans and VLSM subnetting per department.',
          'Simulated topology and inter-segment connectivity in Cisco Packet Tracer.',
          'Configured routers and switches and verified end-to-end packet flow.'
        ]
      }
    },
    {
      key: 'waterweb', category: 'web', diagram: 'waterweb',
      course: 'Pemrograman Web dan Database',
      tools: ['Web & Database', 'HTML5 / CSS3 / JS', 'Monitoring'],
      id: {
        title: 'Web Controlling Penggunaan Debit Air',
        desc: 'Pembuatan antarmuka web yang terhubung dengan basis data untuk mencatat, memantau, dan mengendalikan penggunaan debit air secara terukur.',
        summary: 'Merancang aplikasi berbasis web dan basis data untuk memantau sekaligus mengendalikan pemakaian debit air.',
        points: [
          'Perancangan struktur basis data untuk pencatatan riwayat debit air.',
          'Pembuatan antarmuka web yang responsif untuk pemantauan dan kontrol.',
          'Integrasi logika kontrol guna membatasi atau mengatur aliran secara terukur.'
        ]
      },
      en: {
        title: 'Water Flow Control Web Application',
        desc: 'Built a database-backed web interface to log, monitor, and control water discharge usage.',
        summary: 'Developed a web and database system to record, monitor, and regulate water discharge usage.',
        points: [
          'Designed relational database tables for water flow logging.',
          'Built a responsive web interface for real-time status monitoring and control.',
          'Implemented control rules for measurable water usage management.'
        ]
      }
    },
    {
      key: 'broadcast', category: 'broadcast', diagram: 'broadcast',
      course: 'Produksi Tim Broadcasting',
      tools: ['Broadcasting', 'Crew Coordination', 'Time Management'],
      id: {
        title: 'Floor Director — Talkshow Edukatif',
        desc: 'Pengarahan teknis lapangan, sinkronisasi rundown acara, serta komunikasi lintas kru dalam produksi talkshow edukatif secara berkelompok.',
        summary: 'Bertugas sebagai Floor Director dalam tim produksi acara talkshow edukatif secara berkelompok.',
        points: [
          'Memberikan aba-aba (cue) kepada pembawa acara dan narasumber sesuai rundown.',
          'Menjaga koordinasi antara tim kamera, audio, dan pengarah acara.',
          'Mengelola ketepatan durasi tiap segmen agar acara berjalan lancar.'
        ]
      },
      en: {
        title: 'Floor Director — Educational Talkshow',
        desc: 'Technical floor direction, rundown synchronization, and crew communication during a collaborative talkshow broadcast.',
        summary: 'Served as Floor Director in a collaborative broadcasting team producing an educational talkshow.',
        points: [
          'Delivered live cues to presenters and guest speakers following the rundown.',
          'Coordinated camera, audio, and stage crew during live segments.',
          'Maintained strict segment timing throughout the broadcast.'
        ]
      }
    }
  ],

  /* 06 / Sertifikasi — image: taruh foto sertifikat asli di path ini */
  certificates: [
    {
      year: '2026',
      title: 'Enterprise Networking, Security, and Automation',
      image: 'assets/images/sertifikat-2026.jpg',
      scope: {
        id: 'Routing dinamis OSPFv2 single-area, Access Control Lists (ACL), Network Address Translation (NAT), konsep WAN & VPN, Quality of Service (QoS), keamanan jaringan enterprise, serta dasar otomatisasi dan programabilitas jaringan.',
        en: 'Single-area OSPFv2 dynamic routing, Access Control Lists (ACLs), Network Address Translation (NAT), WAN & VPN concepts, Quality of Service (QoS), enterprise network security, and network automation fundamentals.'
      }
    },
    {
      year: '2025',
      title: 'Switching, Routing, and Wireless Essentials',
      image: 'assets/images/sertifikat-2025.jpg',
      scope: {
        id: 'Konfigurasi VLAN dan inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel, DHCPv4/SLAAC, keamanan switch LAN, serta konsep dan konfigurasi dasar Wireless LAN (WLAN).',
        en: 'VLAN configuration and inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel, DHCPv4/SLAAC, LAN switch security, and Wireless LAN (WLAN) fundamentals.'
      }
    },
    {
      year: '2024',
      title: 'Introduction to Networks',
      image: 'assets/images/sertifikat-2024.jpg',
      scope: {
        id: 'Arsitektur model OSI & TCP/IP, pengalamatan IPv4/IPv6 dan subnetting (VLSM), dasar Ethernet switching, protokol lapisan transport & aplikasi, serta konfigurasi awal router dan switch Cisco IOS.',
        en: 'OSI & TCP/IP architectures, IPv4/IPv6 addressing and VLSM subnetting, Ethernet switching fundamentals, transport/application protocols, and initial Cisco IOS router/switch setup.'
      }
    }
  ],

  /* 03 / Software & Tools — tool: nama di projects[].tools (aktifkan sorotan proyek)
     Logo produk yang tidak tersedia memakai logo resmi vendornya (lihat README). */
  tools: [
    { name: 'CST Studio Suite', logo: 'assets/logos/dassaultsystemes.svg', bg: '#005386', tool: 'CST Studio Suite' },
    { name: 'Cisco Packet Tracer', logo: 'assets/logos/cisco.svg', bg: '#1BA0D7', tool: 'Cisco Packet Tracer' },
    { name: 'EasyEDA', logo: 'assets/logos/easyeda.svg', bg: '#1765F6', tool: 'EasyEDA' },
    { name: 'Arduino IDE', logo: 'assets/logos/arduino.svg', bg: '#00878F', tool: 'Arduino IDE' },
    { name: 'Wireshark', logo: 'assets/logos/wireshark.svg', bg: '#1679A7' },
    { name: 'MobaXterm', logo: 'assets/logos/mobaxterm.png', bg: '#1B2536', small: true },
    { name: 'GNS3', logo: 'assets/logos/gns3.png', bg: '#F5F7FA' },
    { name: 'MikroTik WinBox', logo: 'assets/logos/mikrotik.svg', bg: '#293239' }
  ],

  email: 'hahanburhan3@gmail.com'
};
