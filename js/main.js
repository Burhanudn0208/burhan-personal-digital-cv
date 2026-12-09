/* ==========================================================================
   Personal Digital CV — Achmad Burhanudin Habibi
   Interactive Signal Canvas, Bilingual Switcher, Filters, Modal & Form
   ========================================================================== */

(() => {
  'use strict';

  const state = {
    lang: localStorage.getItem('cv-lang') || 'id',
    theme: localStorage.getItem('cv-theme') || 'light',
    labMode: 'rf',
    canvasPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    activeTool: null,
    lastModalTrigger: null
  };

  const I18N = {
    id: {
      skipLink: 'Langsung ke konten utama',
      brandSub: 'Teknik Telekomunikasi',
      navProfile: 'Profil',
      navAbout: 'Tentang',
      navEducation: 'Pendidikan',
      navSkills: 'Keahlian',
      navExperience: 'Pengalaman',
      navProjects: 'Proyek',
      navCertificates: 'Sertifikat',
      navContact: 'Kontak',
      btnPrint: 'Cetak CV',
      heroStatus: 'D4 Teknik Telekomunikasi · Politeknik Negeri Semarang',
      heroLead: 'Mahasiswa Teknik Elektro dengan pengalaman magang Ops Support IPCore (Divisi NetDev) di PT. Weave. Berfokus pada konfigurasi perangkat MikroTik, Huawei, Nokia, sistem fiber optik FTTH, antena mikrostrip RF, serta pengembangan IoT.',
      specFocusLabel: 'Fokus Utama',
      specFocusValue: 'IPCore, Fiber Optik & RF',
      specToolsLabel: 'Perangkat & Vendor',
      specCertLabel: 'Pengalaman & Sertifikasi',
      specCertValue: 'Magang PT. Weave · CCNA Netacad',
      btnViewProjects: 'Lihat Proyek',
      btnContact: 'Hubungi Saya',
      btnPauseSignal: 'Jeda Animasi',
      btnPlaySignal: 'Putar Animasi',
      portraitLoc: 'Semarang & Cilacap, ID',
      aboutTitle: 'Tentang Saya',
      aboutIntro: 'Minat teknis, karakter kerja, serta arah pengembangan karier di bidang rekayasa telekomunikasi.',
      aboutP1: 'Saya adalah mahasiswa aktif Program Studi D4 Teknik Telekomunikasi, Jurusan Teknik Elektro di Politeknik Negeri Semarang. Ketertarikan saya berpusat pada bagaimana infrastruktur jaringan dan sistem nirkabel bekerja secara presisi—mulai dari level fisik seperti desain antena mikrostrip dan penyambungan jalur fiber optik, hingga konfigurasi routing serta pemantauan perangkat IoT.',
      aboutP2: 'Selain proyek laboratorium menggunakan CST Studio Suite, Cisco Packet Tracer, EasyEDA, dan Arduino IDE, saya mendapatkan pengalaman industri secara langsung saat magang di PT. Weave (Divisi NetDev, Sub Divisi IPCore) sebagai Ops Support—menangani konfigurasi perangkat MikroTik, Huawei, dan Nokia serta maintenance di beberapa site. Pengalaman sebagai Floor Director dalam tim broadcasting talkshow edukatif juga melatih koordinasi tim dan komunikasi di bawah tekanan waktu.',
      aboutP3: 'Tujuan karier saya adalah berkontribusi sebagai Network Engineer, Fiber Optic/FTTH Engineer, atau IoT & RF Systems Engineer yang mampu merancang sistem telekomunikasi yang andal, terukur, dan berdampak langsung bagi kebutuhan operasional.',
      datasheetTitle: 'Ringkasan Identitas',
      dsName: 'Nama Lengkap',
      dsNim: 'NIM',
      dsCampus: 'Institusi',
      dsMajor: 'Program Studi',
      dsMajorValue: 'D4 Teknik Telekomunikasi',
      dsLocation: 'Domisili',
      dsLang: 'Bahasa',
      dsLangValue: 'Indonesia (Native), Inggris (Intermediate)',
      eduTitle: 'Pendidikan',
      eduIntro: 'Riwayat pendidikan formal yang membentuk fondasi analitis dan rekayasa telekomunikasi.',
      present: 'Sekarang',
      eduPolinesRole: 'Jurusan Teknik Elektro · Program Studi D4 Teknik Telekomunikasi',
      eduPolinesDesc: 'Menempuh pendidikan vokasi terapan pada bidang jaringan komputer, sistem komunikasi serat optik, antena dan saluran transmisi, elektronika/PCB, Internet of Things, serta pemrograman web dan basis data.',
      eduSmaRole: 'Ilmu Pengetahuan Sosial (IPS)',
      eduSmaDesc: 'Menyelesaikan pendidikan menengah atas di Kabupaten Cilacap sembari mengembangkan kemampuan komunikasi, manajemen waktu, dan kerja sama tim.',
      skillsTitle: 'Keahlian & Perangkat',
      skillsIntro: 'Kompetensi teknis, perangkat rekayasa, serta kemampuan nonteknis. Klik perangkat di bawah untuk menyorot proyek terkait.',
      filterAll: 'Semua',
      filterHard: 'Hardskill & Tools',
      filterSoft: 'Softskill & Bahasa',
      skillHardTitle: 'Kompetensi Teknis (Hardskill)',
      skillFoDesc: 'Perancangan jalur, splicing, konektorisasi, dan pengujian link optik.',
      skillRfDesc: 'Analisis propagasi dan perancangan antena mikrostrip menggunakan CST Studio Suite.',
      skillNetName: 'IPCore & Multi-Vendor Network Configuration',
      skillNetDesc: 'Konfigurasi perangkat MikroTik, Huawei, Nokia, serta simulasi Router & Switch (VLAN, subnetting, routing) dan maintenance site.',
      skillIoTName: 'Embedded Systems, PCB & IoT',
      skillIoTDesc: 'Skematik/PCB di EasyEDA serta pemrograman sensor & kontroler di Arduino IDE.',
      skillWebName: 'Pemrograman Web, Database & Office',
      skillWebDesc: 'Pengembangan antarmuka kontrol berbasis web & basis data, serta Microsoft Office (Word, Excel).',
      skillSoftTitle: 'Kemampuan Nonteknis & Bahasa',
      langId: 'Bahasa Indonesia',
      langEn: 'Bahasa Inggris',
      toolLinkerLabel: 'Inspektor Perangkat — pilih tool untuk menyorot proyek yang menggunakannya:',
      toolReset: 'Reset sorotan',
      expTitle: 'Pengalaman',
      expIntro: 'Pengalaman magang industri jaringan IPCore, produksi tim penyiaran, serta rekayasa praktikum laboratorium teknik telekomunikasi.',
      expWeavePeriod: '2 Feb 2026 – 31 Jul 2026',
      expWeaveOrg: 'PT. Weave · Magang Industri (NetDev / IPCore)',
      expWeaveTitle: 'Ops Support — Divisi NetDev (Sub Divisi IPCore)',
      expWeaveDesc: 'Terlibat langsung dalam operasional dan dukungan teknis jaringan inti (IPCore) di bawah Divisi NetDev PT. Weave, mencakup konfigurasi perangkat multi-vendor serta pemeliharaan berkala di lapangan.',
      expW1: 'Melakukan konfigurasi perangkat jaringan MikroTik, Huawei, dan Nokia sesuai kebutuhan operasional IPCore.',
      expW2: 'Melaksanakan maintenance dan pengecekan perangkat jaringan di beberapa site yang ada.',
      expTypeBroadcast: 'Tim Broadcasting',
      expOrgTalkshow: 'Acara Talkshow Edukatif',
      expBroadcastDesc: 'Bertanggung jawab mengarahkan alur teknis di lantai produksi selama acara talkshow edukatif berlangsung secara berkelompok. Mengatur ketepatan waktu (time-keeping), memberi isyarat (cue) kepada pembicara dan pengisi acara, serta memastikan koordinasi tim kamera dan audio berjalan sinkron.',
      expB1: 'Koordinasi kru produksi dan narasumber secara real-time.',
      expB2: 'Pengendalian rundown dan durasi segmen siaran.',
      expLabTitle: 'Rekayasa Lab & Praktikum Telekomunikasi',
      expLabDesc: 'Menjalankan rangkaian perancangan sistem di laboratorium Jurusan Teknik Elektro mencakup desain topologi jaringan komputer, perencanaan jalur fiber optik, simulasi antena mikrostrip, sistem kendali IoT fogponic, serta aplikasi web pemantauan debit air.',
      expL1: 'Integrasi simulasi perangkat lunak (CST, Packet Tracer) dengan perangkat fisik (PCB EasyEDA, Arduino).',
      expL2: 'Penyusunan laporan teknis, pengujian terminasi optik, dan validasi parameter sistem.',
      projTitle: 'Proyek & Hasil Karya',
      projIntro: 'Hasil perancangan akademik dan praktikum di bidang jaringan, serat optik, RF, IoT, web, dan broadcasting.',
      filterNet: 'Jaringan & Fiber',
      filterRf: 'RF & Antena',
      filterIot: 'IoT & Web',
      p1Title: 'Sistem IoT Monitoring & Controlling Fogponic Selada',
      p1Desc: 'Perancangan sistem pemantauan dan kontrol otomatis berbasis IoT untuk budidaya tanaman selada menggunakan metode kabut nutrisi fogponic.',
      p2Title: 'Perancangan Antena Mikrostrip',
      p2Desc: 'Simulasi geometri patch, penyesuaian impedansi saluran pencatu, serta evaluasi return loss dan pola radiasi untuk komunikasi nirkabel.',
      p3Title: 'Perancangan Desain Jalur Fiber Optik',
      p3Desc: 'Pemetaan rute jalur serat optik, pemilihan titik terminasi/distribusi FTTH, perhitungan redaman link, serta teknik splicing dan testing.',
      p4Title: 'Perancangan Topologi Jaringan Komputer',
      p4Desc: 'Desain topologi jaringan terstruktur lengkap dengan pengalamatan IP, segmentasi subnet, serta konfigurasi dasar router dan switch.',
      p5Title: 'Web Controlling Penggunaan Debit Air',
      p5Desc: 'Pembuatan antarmuka web yang terhubung dengan basis data untuk mencatat, memantau, dan mengendalikan penggunaan debit air secara terukur.',
      p6Title: 'Floor Director — Talkshow Edukatif',
      p6Desc: 'Pengarahan teknis lapangan, sinkronisasi rundown acara, serta komunikasi lintas kru dalam produksi talkshow edukatif secara berkelompok.',
      btnDetail: 'Lihat Detail',
      certTitle: 'Pelatihan & Sertifikasi',
      certIntro: 'Sertifikasi kompetensi jaringan resmi dari Cisco Networking Academy.',
      certScopeLabel: 'Cakupan kompetensi inti',
      certEnsaScope: 'Routing dinamis OSPFv2 single-area, Access Control Lists (ACL), Network Address Translation (NAT), konsep WAN & VPN, Quality of Service (QoS), keamanan jaringan enterprise, serta dasar otomatisasi dan programabilitas jaringan.',
      certSrweScope: 'Konfigurasi VLAN dan inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel, DHCPv4/SLAAC, keamanan switch LAN, serta konsep dan konfigurasi dasar Wireless LAN (WLAN).',
      certItnScope: 'Arsitektur model OSI & TCP/IP, pengalamatan IPv4/IPv6 dan subnetting (VLSM), dasar Ethernet switching, protokol lapisan transport & aplikasi, serta konfigurasi awal router dan switch Cisco IOS.',
      certSlotNote: '[Opsional: tambahkan tautan verifikasi Credly / sertifikat Netacad]',
      contactTitle: 'Kontak Profesional',
      contactIntro: 'Terbuka untuk diskusi proyek jaringan IPCore, peluang kerja/magang teknik telekomunikasi, maupun kolaborasi IoT.',
      btnCopy: 'Salin',
      btnChatWa: 'Chat WA',
      contactLocLabel: 'Wilayah',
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
      modalSlotNote: '[Opsional: tambahkan tautan file Packet Tracer (.pkt), skematik EasyEDA, atau screenshot CST Studio Anda di data proyek.]'
    },
    en: {
      skipLink: 'Skip to main content',
      brandSub: 'Telecommunications Engineering',
      navProfile: 'Profile',
      navAbout: 'About',
      navEducation: 'Education',
      navSkills: 'Skills',
      navExperience: 'Experience',
      navProjects: 'Projects',
      navCertificates: 'Certificates',
      navContact: 'Contact',
      btnPrint: 'Print CV',
      heroStatus: 'B.A.Sc. Telecommunications Engineering · Politeknik Negeri Semarang',
      heroLead: 'Electrical Engineering undergraduate with IPCore Ops Support internship experience (NetDev Division) at PT. Weave. Focused on MikroTik, Huawei, and Nokia configuration, FTTH fiber optics, RF microstrip antennas, and IoT systems.',
      specFocusLabel: 'Core Focus',
      specFocusValue: 'IPCore, Fiber Optic & RF',
      specToolsLabel: 'Vendors & Tools',
      specCertLabel: 'Experience & Certs',
      specCertValue: 'PT. Weave Intern · CCNA Netacad',
      btnViewProjects: 'View Projects',
      btnContact: 'Contact Me',
      btnPauseSignal: 'Pause Signal',
      btnPlaySignal: 'Play Signal',
      portraitLoc: 'Semarang & Cilacap, ID',
      aboutTitle: 'About Me',
      aboutIntro: 'Technical interests, work ethic, and career direction in telecommunications engineering.',
      aboutP1: 'I am an undergraduate student in the Applied Bachelor (D4) Telecommunications Engineering program at Politeknik Negeri Semarang. My interest centers on how network infrastructure and wireless links operate accurately—from physical layers such as microstrip patch antenna simulation and fiber-optic splicing to routing configuration and IoT telemetry.',
      aboutP2: 'Alongside lab projects using CST Studio Suite, Cisco Packet Tracer, EasyEDA, and Arduino IDE, I gained hands-on industry experience interning at PT. Weave (NetDev Division, IPCore Sub-Division) as Ops Support—configuring MikroTik, Huawei, and Nokia devices and performing multi-site maintenance. Serving as a Floor Director for an educational talkshow also sharpened my coordination and time-critical communication.',
      aboutP3: 'My career goal is to contribute as a Network Engineer, Fiber Optic/FTTH Engineer, or IoT & RF Systems Engineer building dependable, measurable communication systems.',
      datasheetTitle: 'Profile Summary',
      dsName: 'Full Name',
      dsNim: 'Student ID (NIM)',
      dsCampus: 'Institution',
      dsMajor: 'Study Program',
      dsMajorValue: 'D4 Telecommunications Engineering',
      dsLocation: 'Region',
      dsLang: 'Languages',
      dsLangValue: 'Indonesian (Native), English (Intermediate)',
      eduTitle: 'Education',
      eduIntro: 'Academic background building analytical and practical telecommunications skills.',
      present: 'Present',
      eduPolinesRole: 'Department of Electrical Engineering · D4 Telecommunications Engineering',
      eduPolinesDesc: 'Applied vocational degree covering computer networking, optical fiber communication systems, antennas & transmission lines, PCB electronics, Internet of Things, and web/database programming.',
      eduSmaRole: 'Social Sciences Track (IPS)',
      eduSmaDesc: 'Completed senior secondary education in Cilacap while strengthening communication, time management, and teamwork.',
      skillsTitle: 'Skills & Toolchain',
      skillsIntro: 'Technical competencies, engineering software, and interpersonal skills. Click any tool below to highlight matching projects.',
      filterAll: 'All',
      filterHard: 'Technical & Tools',
      filterSoft: 'Soft Skills & Languages',
      skillHardTitle: 'Technical Competencies (Hard Skills)',
      skillFoDesc: 'Route planning, fusion splicing, connectorization, and optical link testing.',
      skillRfDesc: 'Propagation analysis and microstrip patch antenna design in CST Studio Suite.',
      skillNetName: 'IPCore & Multi-Vendor Network Configuration',
      skillNetDesc: 'Hands-on MikroTik, Huawei, and Nokia device configuration, site maintenance, plus Router & Switch simulation (VLAN, subnetting, routing).',
      skillIoTName: 'Embedded Systems, PCB & IoT',
      skillIoTDesc: 'Schematics/PCB layout in EasyEDA and sensor/controller firmware in Arduino IDE.',
      skillWebName: 'Web Programming, Database & Office',
      skillWebDesc: 'Web-based control dashboards backed by databases, plus Microsoft Office (Word, Excel).',
      skillSoftTitle: 'Soft Skills & Languages',
      langId: 'Indonesian',
      langEn: 'English',
      toolLinkerLabel: 'Toolchain Inspector — select a tool to highlight projects using it:',
      toolReset: 'Reset highlight',
      expTitle: 'Experience',
      expIntro: 'Industry IPCore networking internship, broadcasting team production, and hands-on telecommunications laboratory engineering.',
      expWeavePeriod: 'Feb 2, 2026 – Jul 31, 2026',
      expWeaveOrg: 'PT. Weave · Industry Internship (NetDev / IPCore)',
      expWeaveTitle: 'Ops Support — NetDev Division (IPCore Sub-Division)',
      expWeaveDesc: 'Supported core IP network operations under PT. Weave NetDev Division, handling multi-vendor network configuration and scheduled field maintenance.',
      expW1: 'Configured MikroTik, Huawei, and Nokia network devices for IPCore operations.',
      expW2: 'Performed routine site maintenance and hardware checks across multiple active sites.',
      expTypeBroadcast: 'Broadcasting Team',
      expOrgTalkshow: 'Educational Talkshow Event',
      expBroadcastDesc: 'Directed live floor flow during an educational talkshow production with a student crew. Managed segment timing, cued speakers and hosts, and kept camera and audio teams synchronized.',
      expB1: 'Coordinated production crew and speakers in real time.',
      expB2: 'Controlled live rundown pacing and segment durations.',
      expLabTitle: 'Telecommunications Lab & Applied Engineering',
      expLabDesc: 'Executed system design projects in the Electrical Engineering laboratories covering network topologies, fiber-optic paths, microstrip antennas, fogponic IoT control, and water-flow monitoring web apps.',
      expL1: 'Bridged software simulations (CST, Packet Tracer) with physical prototypes (EasyEDA PCBs, Arduino).',
      expL2: 'Produced technical documentation, optical termination tests, and system validation.',
      projTitle: 'Projects & Coursework',
      projIntro: 'Academic engineering projects across networking, fiber optics, RF antennas, IoT, web, and broadcasting.',
      filterNet: 'Network & Fiber',
      filterRf: 'RF & Antenna',
      filterIot: 'IoT & Web',
      p1Title: 'IoT Fogponic Monitoring & Control for Lettuce',
      p1Desc: 'Designed an IoT-based monitoring and automated mist control system for cultivating lettuce using the fogponic method.',
      p2Title: 'Microstrip Patch Antenna Design',
      p2Desc: 'Simulated patch geometry, feed-line impedance matching, return loss, and radiation patterns for wireless communication.',
      p3Title: 'Fiber Optic Network Route Design',
      p3Desc: 'Planned optical cable routing, FTTH distribution/termination points, link loss budgets, and splicing/testing workflows.',
      p4Title: 'Computer Network Topology Design',
      p4Desc: 'Structured multi-segment network topology with IP addressing, subnetting, and router/switch configuration.',
      p5Title: 'Water Flow Control Web Application',
      p5Desc: 'Built a database-backed web interface to log, monitor, and control water discharge usage.',
      p6Title: 'Floor Director — Educational Talkshow',
      p6Desc: 'Technical floor direction, rundown synchronization, and crew communication during a collaborative talkshow broadcast.',
      btnDetail: 'View Details',
      certTitle: 'Training & Certifications',
      certIntro: 'Verified networking competencies from Cisco Networking Academy.',
      certScopeLabel: 'Core competencies',
      certEnsaScope: 'Single-area OSPFv2 dynamic routing, Access Control Lists (ACLs), Network Address Translation (NAT), WAN & VPN concepts, Quality of Service (QoS), enterprise network security, and network automation fundamentals.',
      certSrweScope: 'VLAN configuration and inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel, DHCPv4/SLAAC, LAN switch security, and Wireless LAN (WLAN) fundamentals.',
      certItnScope: 'OSI & TCP/IP architectures, IPv4/IPv6 addressing and VLSM subnetting, Ethernet switching fundamentals, transport/application protocols, and initial Cisco IOS router/switch setup.',
      certSlotNote: '[Optional: add Credly / Cisco Netacad verification link]',
      contactTitle: 'Professional Contact',
      contactIntro: 'Open to IPCore networking discussions, telecommunications internships/roles, and IoT collaborations.',
      btnCopy: 'Copy',
      btnChatWa: 'WhatsApp',
      contactLocLabel: 'Region',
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
      modalSlotNote: '[Optional: attach Packet Tracer (.pkt) files, EasyEDA schematics, or CST Studio screenshots to this project entry.]'
    }
  };

  const PROJECT_DETAILS = {
    fogponic: {
      course: 'Internet of Things',
      tools: ['Arduino IDE', 'EasyEDA', 'Sensor & Aktuator'],
      id: {
        title: 'Sistem IoT Monitoring & Controlling Fogponic Selada',
        summary: 'Merancang sistem monitoring parameter lingkungan dan kontrol otomatis pengkabutan nutrisi untuk budidaya tanaman selada metode fogponic.',
        points: [
          'Perancangan skematik dan layout rangkaian kontroler menggunakan EasyEDA.',
          'Pemrograman mikrokontroler pada Arduino IDE untuk pembacaan sensor dan aktivasi aktuator.',
          'Otomasi siklus kabut nutrisi agar pertumbuhan selada tetap stabil dan terukur.'
        ]
      },
      en: {
        title: 'IoT Fogponic Monitoring & Control for Lettuce',
        summary: 'Designed an environmental monitoring and automated nutrient-mist control system for fogponic lettuce cultivation.',
        points: [
          'Created electronic schematics and PCB layout using EasyEDA.',
          'Programmed microcontroller sensor sampling and actuator control in Arduino IDE.',
          'Automated misting cycles for consistent nutrient delivery.'
        ]
      }
    },
    antenna: {
      course: 'Antena & Saluran Transmisi',
      tools: ['CST Studio Suite', 'Radio Frequency', 'Microstrip'],
      id: {
        title: 'Perancangan Antena Mikrostrip',
        summary: 'Melakukan pemodelan dan simulasi antena mikrostrip untuk memahami karakteristik frekuensi kerja, impedansi, dan pola radiasi.',
        points: [
          'Perhitungan dimensi patch dan substrat dielektrik sesuai target frekuensi.',
          'Simulasi parameter S11 (return loss), VSWR, dan gain menggunakan CST Studio Suite.',
          'Optimasi saluran pencatu agar transfer daya RF efisien.'
        ]
      },
      en: {
        title: 'Microstrip Patch Antenna Design',
        summary: 'Modeled and simulated a microstrip patch antenna to analyze operating frequency, impedance matching, and radiation behavior.',
        points: [
          'Calculated patch and dielectric substrate dimensions for the target band.',
          'Evaluated S11 return loss, VSWR, and radiation patterns in CST Studio Suite.',
          'Tuned feed-line geometry for efficient RF power transfer.'
        ]
      }
    },
    fiber: {
      course: 'Sistem Jaringan Fiber Optik',
      tools: ['FTTH', 'Splicing', 'Optical Testing'],
      id: {
        title: 'Perancangan Desain Jalur Fiber Optik',
        summary: 'Merancang jalur distribusi jaringan serat optik mulai dari pemetaan rute hingga prosedur penyambungan dan pengujian kualitas link.',
        points: [
          'Pemetaan topologi jalur optik dan penempatan titik terminasi FTTH.',
          'Praktik splicing, konektorisasi, dan pengecekan redaman jalur serat optik.',
          'Evaluasi kelayakan power link budget agar sesuai standar operasional.'
        ]
      },
      en: {
        title: 'Fiber Optic Network Route Design',
        summary: 'Planned an optical distribution path from physical route design through termination, splicing, and link quality testing.',
        points: [
          'Mapped fiber routing and FTTH distribution/termination points.',
          'Performed fiber splicing, connectorization, and attenuation testing.',
          'Validated optical link budget against operational thresholds.'
        ]
      }
    },
    topology: {
      course: 'Jaringan Komputer',
      tools: ['Cisco Packet Tracer', 'Router & Switch', 'Subnetting'],
      id: {
        title: 'Perancangan Topologi Jaringan Komputer',
        summary: 'Membangun rancangan topologi jaringan komputer end-to-end dengan segmentasi alamat IP dan konfigurasi perangkat Cisco.',
        points: [
          'Penyusunan skema pengalamatan IP dan subnetting sesuai kebutuhan host.',
          'Simulasi topologi dan konektivitas antar segmen di Cisco Packet Tracer.',
          'Konfigurasi dasar router dan switch serta verifikasi komunikasi paket.'
        ]
      },
      en: {
        title: 'Computer Network Topology Design',
        summary: 'Built an end-to-end computer network topology with structured IP addressing and Cisco device configuration.',
        points: [
          'Designed IP addressing plans and VLSM subnetting per department.',
          'Simulated topology and inter-segment connectivity in Cisco Packet Tracer.',
          'Configured routers and switches and verified end-to-end packet flow.'
        ]
      }
    },
    waterweb: {
      course: 'Pemrograman Web dan Database',
      tools: ['Web & Database', 'HTML5 / CSS3 / JS', 'Monitoring'],
      id: {
        title: 'Web Controlling Penggunaan Debit Air',
        summary: 'Merancang aplikasi berbasis web dan basis data untuk memantau sekaligus mengendalikan pemakaian debit air.',
        points: [
          'Perancangan struktur basis data untuk pencatatan riwayat debit air.',
          'Pembuatan antarmuka web yang responsif untuk pemantauan dan kontrol.',
          'Integrasi logika kontrol guna membatasi atau mengatur aliran secara terukur.'
        ]
      },
      en: {
        title: 'Water Flow Control Web Application',
        summary: 'Developed a web and database system to record, monitor, and regulate water discharge usage.',
        points: [
          'Designed relational database tables for water flow logging.',
          'Built a responsive web interface for real-time status monitoring and control.',
          'Implemented control rules for measurable water usage management.'
        ]
      }
    },
    broadcast: {
      course: 'Produksi Tim Broadcasting',
      tools: ['Broadcasting', 'Crew Coordination', 'Time Management'],
      id: {
        title: 'Floor Director — Talkshow Edukatif',
        summary: 'Bertugas sebagai Floor Director dalam tim produksi acara talkshow edukatif secara berkelompok.',
        points: [
          'Memberikan aba-aba (cue) kepada pembawa acara dan narasumber sesuai rundown.',
          'Menjaga koordinasi antara tim kamera, audio, dan pengarah acara.',
          'Mengelola ketepatan durasi tiap segmen agar acara berjalan lancar.'
        ]
      },
      en: {
        title: 'Floor Director — Educational Talkshow',
        summary: 'Served as Floor Director in a collaborative broadcasting team producing an educational talkshow.',
        points: [
          'Delivered live cues to presenters and guest speakers following the rundown.',
          'Coordinated camera, audio, and stage crew during live segments.',
          'Maintained strict segment timing throughout the broadcast.'
        ]
      }
    }
  };

  const LAB_TELEMETRY = {
    rf: { label: 'RF PATCH · CST STUDIO', value: '2.45 GHz · S11 -18.4 dB' },
    fiber: { label: 'IPCORE · MIKROTIK / HUAWEI / NOKIA', value: '1310/1490 nm · Multi-Site Active' },
    iot: { label: 'FOGPONIC NODE · ARDUINO + EASYEDA', value: 'RH 84% · Mist Cycle Active' }
  };

  // Theme handling
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cv-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  // Language handling
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem('cv-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    const dict = I18N[lang] || I18N.id;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = lang.toUpperCase();

    const canvasToggle = document.getElementById('canvas-toggle');
    if (canvasToggle) {
      canvasToggle.textContent = state.canvasPaused ? dict.btnPlaySignal : dict.btnPauseSignal;
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Mobile Drawer
  function setupMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      toggle.setAttribute('aria-expanded', String(willOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  // Active nav highlight on scroll
  function setupScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nav-list a'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Interactive Signal Lab Canvas
  function setupSignalLab() {
    const canvas = document.getElementById('signal-canvas');
    const stage = document.querySelector('.lab-stage');
    const tabs = document.querySelectorAll('.lab-tab');
    const pauseBtn = document.getElementById('canvas-toggle');
    const tLabel = document.getElementById('telemetry-label');
    const tValue = document.getElementById('telemetry-value');

    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let pointerX = 0.72;
    let pointerY = 0.45;
    let t = 0;
    let rafId = null;

    function resize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(260, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getPalette() {
      const styles = getComputedStyle(document.documentElement);
      return {
        accent: styles.getPropertyValue('--accent').trim() || '#0057D9',
        signal: styles.getPropertyValue('--signal').trim() || '#0C8A6B',
        border: styles.getPropertyValue('--border').trim() || '#D2DBE6',
        muted: styles.getPropertyValue('--muted').trim() || '#49596D'
      };
    }

    function drawRF(w, h, colors) {
      const cx = w * (0.68 + (pointerX - 0.5) * 0.08);
      const cy = h * (0.48 + (pointerY - 0.5) * 0.08);
      const maxR = Math.min(w, h) * 0.42;

      ctx.strokeStyle = colors.border;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i += 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Microstrip patch rectangle in center
      ctx.fillStyle = colors.accent;
      ctx.globalAlpha = 0.18;
      ctx.fillRect(cx - 24, cy - 16, 48, 32);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - 24, cy - 16, 48, 32);

      // Radiation lobe
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2; a += 0.08) {
        const gain = 0.45 + 0.55 * Math.abs(Math.cos(a * 2 + t * 0.02));
        const r = maxR * gain;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = colors.signal;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Traveling wavefront ring
      const pulseR = ((t * 1.1) % maxR);
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = Math.max(0, 1 - pulseR / maxR) * 0.45;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function drawFiber(w, h, colors) {
      const nodes = [
        { x: w * 0.34, y: h * 0.68, label: 'OLT' },
        { x: w * 0.58, y: h * 0.44, label: 'ODC' },
        { x: w * 0.82, y: h * 0.28, label: 'ONT-1' },
        { x: w * 0.84, y: h * 0.68, label: 'ONT-2' }
      ];

      const links = [
        [0, 1],
        [1, 2],
        [1, 3]
      ];

      ctx.lineWidth = 2;
      links.forEach(([a, b], idx) => {
        const p1 = nodes[a];
        const p2 = nodes[b];
        ctx.strokeStyle = colors.border;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Optical pulse packet
        const progress = ((t * 0.015 + idx * 0.33) % 1);
        const px = p1.x + (p2.x - p1.x) * progress;
        const py = p1.y + (p2.y - p1.y) * progress;
        ctx.fillStyle = colors.signal;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      nodes.forEach((n) => {
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = colors.muted;
        ctx.fillText(n.label, n.x + 11, n.y + 4);
      });
    }

    function drawIoT(w, h, colors) {
      const baseY = h * 0.56;
      const startX = w * 0.28;
      const endX = w * 0.92;
      const amplitude = 26 + (pointerY - 0.5) * 14;

      // Primary telemetry waveform (humidity / flow)
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 4) {
        const norm = (x - startX) / (endX - startX);
        const y = baseY + Math.sin(norm * Math.PI * 4 - t * 0.04) * amplitude * Math.sin(norm * Math.PI);
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = colors.signal;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Secondary control duty line
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 6) {
        const norm = (x - startX) / (endX - startX);
        const step = Math.sin(norm * Math.PI * 3 - t * 0.025) > 0 ? -16 : 16;
        const y = baseY + 52 + step;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    function render() {
      const rect = stage.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      const colors = getPalette();

      if (state.labMode === 'rf') drawRF(w, h, colors);
      else if (state.labMode === 'fiber') drawFiber(w, h, colors);
      else drawIoT(w, h, colors);

      if (!state.canvasPaused) {
        t += 1;
        rafId = requestAnimationFrame(render);
      }
    }

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
      if (state.canvasPaused) render();
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.getAttribute('data-mode');
        if (!mode) return;
        state.labMode = mode;
        tabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });
        const info = LAB_TELEMETRY[mode];
        if (info && tLabel && tValue) {
          tLabel.textContent = info.label;
          tValue.textContent = info.value;
        }
        if (state.canvasPaused) render();
      });
    });

    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', String(state.canvasPaused));
      pauseBtn.addEventListener('click', () => {
        state.canvasPaused = !state.canvasPaused;
        pauseBtn.setAttribute('aria-pressed', String(state.canvasPaused));
        const dict = I18N[state.lang] || I18N.id;
        pauseBtn.textContent = state.canvasPaused ? dict.btnPlaySignal : dict.btnPauseSignal;
        if (!state.canvasPaused) {
          cancelAnimationFrame(rafId);
          render();
        }
      });
    }

    window.addEventListener('resize', () => {
      resize();
      if (state.canvasPaused) render();
    });

    resize();
    render();
  }

  // Skills filter & Tool-to-Project linker
  function setupSkillsAndTools() {
    const filterBtns = document.querySelectorAll('[data-skill-filter]');
    const skillBlocks = document.querySelectorAll('[data-skill-category]');
    const toolBtns = document.querySelectorAll('[data-tool]');
    const resetBtn = document.getElementById('clear-tool-filter');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-skill-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        skillBlocks.forEach((block) => {
          const cat = block.getAttribute('data-skill-category');
          block.hidden = val !== 'all' && cat !== val;
        });
      });
    });

    function setToolHighlight(toolName) {
      state.activeTool = toolName;
      toolBtns.forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-tool') === toolName);
      });
      if (resetBtn) resetBtn.hidden = !toolName;

      projectCards.forEach((card) => {
        if (!toolName) {
          card.classList.remove('is-highlighted', 'is-dimmed');
          return;
        }
        const tools = (card.getAttribute('data-tools') || '').split(',');
        const matches = tools.includes(toolName);
        card.classList.toggle('is-highlighted', matches);
        card.classList.toggle('is-dimmed', !matches);
      });
    }

    toolBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.getAttribute('data-tool');
        if (state.activeTool === tool) {
          setToolHighlight(null);
        } else {
          // Reset project category filter to 'all' so highlighted projects are visible
          const allProjBtn = document.querySelector('[data-project-filter="all"]');
          if (allProjBtn) allProjBtn.click();
          setToolHighlight(tool);
          const projSection = document.getElementById('projects');
          if (projSection) {
            projSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => setToolHighlight(null));
    }
  }

  // Projects Filter & Modal
  function setupProjects() {
    const filterBtns = document.querySelectorAll('[data-project-filter]');
    const cards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const mCourse = document.getElementById('modal-course');
    const mTitle = document.getElementById('modal-title');
    const mSummary = document.getElementById('modal-summary');
    const mPoints = document.getElementById('modal-points');
    const mTools = document.getElementById('modal-tools');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-project-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        cards.forEach((card) => {
          const cardCat = card.getAttribute('data-category');
          card.hidden = cat !== 'all' && cardCat !== cat;
        });
      });
    });

    function closeModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (state.lastModalTrigger) {
        state.lastModalTrigger.focus();
      }
    }

    function openModal(projectId, trigger) {
      const data = PROJECT_DETAILS[projectId];
      if (!data || !modal) return;
      const localized = data[state.lang] || data.id;
      state.lastModalTrigger = trigger;

      mCourse.textContent = data.course;
      mTitle.textContent = localized.title;
      mSummary.textContent = localized.summary;

      mPoints.innerHTML = '';
      localized.points.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        mPoints.appendChild(li);
      });

      mTools.innerHTML = '';
      data.tools.forEach((tool) => {
        const span = document.createElement('span');
        span.textContent = tool;
        mTools.appendChild(span);
      });

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-open-project'), btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeModal();
      }
    });
  }

  // Contact Actions (Copy Email + Client-Side Mailto Form)
  function setupContact() {
    const copyBtn = document.getElementById('copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.getAttribute('data-email') || '';
        try {
          await navigator.clipboard.writeText(email);
          showToast(state.lang === 'en' ? 'Email copied to clipboard.' : 'Email berhasil disalin.');
        } catch {
          showToast(email);
        }
      });
    }

    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('sender-name');
      const emailInput = document.getElementById('sender-email');
      const subjectInput = document.getElementById('sender-subject');
      const msgInput = document.getElementById('sender-message');

      const errName = document.getElementById('err-name');
      const errEmail = document.getElementById('err-email');
      const errSubject = document.getElementById('err-subject');
      const errMsg = document.getElementById('err-message');

      [errName, errEmail, errSubject, errMsg].forEach((el) => {
        if (el) el.textContent = '';
      });
      if (feedback) feedback.textContent = '';

      let valid = true;
      const isEn = state.lang === 'en';

      if (!nameInput.value.trim()) {
        errName.textContent = isEn ? 'Please enter your name.' : 'Nama wajib diisi.';
        valid = false;
      }
      if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        errEmail.textContent = isEn ? 'Please enter a valid email address.' : 'Masukkan alamat email yang valid.';
        valid = false;
      }
      if (!subjectInput.value.trim()) {
        errSubject.textContent = isEn ? 'Please enter a subject.' : 'Keperluan wajib diisi.';
        valid = false;
      }
      if (msgInput.value.trim().length < 8) {
        errMsg.textContent = isEn ? 'Please write at least 8 characters.' : 'Pesan minimal 8 karakter.';
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent(`[Digital CV] ${subjectInput.value.trim()}`);
      const body = encodeURIComponent(
        `Halo Achmad Burhanudin,\n\nNama: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`
      );
      window.location.href = `mailto:hahanburhan3@gmail.com?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.textContent = isEn
          ? 'Draft ready. Check your email app to send.'
          : 'Draf email dibuka. Periksa aplikasi email Anda untuk mengirim.';
      }
    });
  }

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    applyLanguage(state.lang);

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(state.lang === 'id' ? 'en' : 'id');
      });
    }

    const printBtn = document.getElementById('print-cv');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    const mobilePrintBtn = document.getElementById('mobile-print-cv');
    if (mobilePrintBtn) {
      mobilePrintBtn.addEventListener('click', () => {
        const drawer = document.getElementById('mobile-drawer');
        const toggle = document.getElementById('nav-toggle');
        if (drawer) drawer.hidden = true;
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
        window.print();
      });
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    setupMobileNav();
    setupScrollSpy();
    setupSignalLab();
    setupSkillsAndTools();
    setupProjects();
    setupContact();
  });
})();
