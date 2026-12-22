/* ==========================================================================
   Azmi Taqiyudin — Portfolio Interactivity (Vanilla JS, 0 Dependencies)
   Features: Light/Dark Theme Toggle, Bilingual ID/EN Toggle, Mobile Menu,
             Active Nav Link Observer, Copy Email Button
   ========================================================================== */

(function () {
  'use strict';

  const translations = {
    id: {
      skip: 'Lewati ke konten utama',
      nav_profile: 'Profil',
      nav_education: 'Pendidikan',
      nav_experience: 'Pengalaman',
      nav_skills: 'Keahlian & Proyek',
      nav_awards: 'Sertifikasi',
      nav_contact: 'Kontak',
      hero_role: 'Junior Data Analyst \u00b7 Banyumas, Indonesia',
      hero_tagline: 'Mengubah data mentah menjadi pemahaman yang terstruktur.',
      hero_proof:
        'Lulusan S-1 Informatika UNSOED (IPK 3,81) dengan pengalaman magang Data Analyst di Bank Syariah Indonesia (Predikat: Sangat Baik), memangkas waktu pengolahan data ~30% dan pelaporan ~50% menggunakan Excel, SQL, Python, Tableau, & Power BI.',
      hero_cta_cv: 'Unduh CV (PDF)',
      hero_cta_ppt: 'Unduh Deck (PPTX)',
      hero_cta_contact: 'Hubungi Saya',
      hero_cta_github: 'GitHub \u2192',
      title_profile: 'Tentang Saya',
      profile_bio:
        'Sebagai lulusan S-1 Informatika dari Universitas Jenderal Soedirman, saya berfokus pada pengembangan karier di bidang Data Analytics dan Business Intelligence. Saya menguasai dasar persiapan data menggunakan Microsoft Excel, SQL, dan Python untuk analisis data, analisis data eksploratif (EDA), serta visualisasi dashboard interaktif dengan Tableau dan Power BI. Pengalaman magang sebagai Data Analyst di Bank Syariah Indonesia membantu saya terbiasa mengubah data mentah menjadi insight yang mudah dipahami serta memangkas waktu pengolahan data dan pelaporan sekitar 30\u201350%.',
      fact_role_label: 'Fokus Karier',
      fact_location_label: 'Domisili',
      fact_degree_label: 'Pendidikan',
      fact_degree_val: 'S.Kom. Informatika \u2014 UNSOED (IPK 3,81)',
      fact_lang_label: 'Bahasa',
      fact_lang_val: 'Bahasa Indonesia, Bahasa Inggris',
      title_education: 'Pendidikan',
      edu_gpa: 'IPK 3,81 / 4,00',
      edu_degree: 'S-1 Informatika (S.Kom.) \u00b7 Data Analytics & Business Intelligence',
      edu_thesis:
        'Topik Skripsi: Sistem Pelaporan Keamanan dan Audit Sistem Informasi Berbasis Website di Universitas Jenderal Soedirman.',
      edu_courses:
        'Mata kuliah relevan: Probabilitas dan Statistika, Basis Data, Data Mining, Data Warehouse, dan Text Mining.',
      title_experience: 'Pengalaman & Organisasi',
      exp_bsi_period: 'Des 2025 \u2013 Jun 2026',
      exp_bsi_type: 'Magang \u00b7 Onsite',
      exp_bsi_role: 'Data Analyst Intern',
      exp_bsi_1:
        'Melakukan data preparation (data collection, data validation, data cleaning) menggunakan Microsoft Excel untuk tim Performance & Business Strategy, memangkas waktu pengolahan data sekitar 30%.',
      exp_bsi_2:
        'Membuat dashboard Dana Pihak Ketiga (DPK) menggunakan Tableau dan Power BI untuk Regional Office IX Kalimantan, memangkas waktu reporting sekitar 50%.',
      exp_bsi_3:
        'Menyusun broadcast monitoring untuk tim sales, marketing, dan customer service di bidang funding.',
      exp_asprak_type: 'Akademik',
      exp_asprak_role: 'Staf Asisten Praktikum Kecerdasan Buatan',
      exp_asprak_org: 'Jurusan Informatika \u00b7 Universitas Jenderal Soedirman',
      exp_asprak_1: 'Mendampingi 60 praktikan yang terbagi menjadi 3 kelas.',
      exp_asprak_2:
        'Menyampaikan 7 modul praktikum kecerdasan buatan (Logika Fuzzy Mamdani, Sistem Pakar, Jaringan Syaraf Tiruan Perceptron & Backpropagation, serta Algoritma Genetika untuk TSP) menggunakan MATLAB dan Prolog, serta mengadakan sesi bimbingan tambahan di luar jadwal praktikum.',
      exp_org_type: 'Organisasi',
      exp_ukm_role: 'Staf Departemen Personalia',
      exp_ukm_org: 'Unit Kegiatan Mahasiswa (UKM) Kewirausahaan',
      exp_ukm_1: 'Mengelola data keanggotaan menggunakan Microsoft Excel.',
      exp_ukm_2:
        'Menjadi ketua program kerja internship selama 1 bulan bagi mahasiswa yang ingin mencoba menjadi anggota UKM Kewirausahaan.',
      exp_ukm_3:
        'Melakukan pendekatan personal kepada anggota yang mengalami kendala keanggotaan.',
      exp_sm_role: 'Staf Divisi Humas',
      exp_sm_1:
        'Mengakomodasi kunjungan ke panti asuhan untuk kegiatan literasi membaca dan penyerahan buku pengetahuan.',
      exp_sm_2:
        'Mengelola media sosial Instagram dan TikTok untuk menyampaikan konten informasi kepada publik.',
      exp_sm_3:
        'Mengadakan webinar online literasi membaca yang dihadiri 80 peserta dari kalangan umum.',
      title_skills: 'Keahlian & Alat',
      skill_cat_prep: 'Database & Persiapan Data',
      skill_desc_prep: 'Pengambilan, validasi, dan pembersihan data terstruktur sebelum tahap analisis.',
      skill_cat_eda: 'Analisis & Monitoring Bisnis',
      skill_desc_eda: 'Eksplorasi pola data serta pemantauan kinerja operasional dan funding.',
      skill_cat_viz: 'Visualisasi & Spreadsheet',
      skill_desc_viz: 'Penyajian insight bisnis ke dalam dashboard interaktif dan laporan siap presentasi.',
      title_projects: 'Proyek Pilihan',
      projects_lead:
        'Studi kasus analisis dan visualisasi data yang dikerjakan secara terstruktur untuk mendukung pengambilan keputusan.',
      proj_covid_type: 'Datalks Summit \u00b7 Tableau & SQL',
      proj_covid_title: 'Pola Utama Penyebaran COVID-19 di Korea Selatan',
      proj_covid_desc:
        'Analisis demografi, geografi, dan tren harian pasien COVID-19 di Korea Selatan. Puncak kasus teridentifikasi pada 5 Maret 2020 (hotspot Bonghwa & Gyeongsan, Gyeongsangbuk-do); kelompok usia tertinggi 50-an (2.113 kasus), perempuan 64,66%, dan 56,72% pasien dinyatakan pulih (released).',
      proj_covid_link_viz: 'Lihat Dashboard Tableau \u2192',
      proj_link_docs: 'Dokumentasi & SQL',
      proj_hm_type: 'Studi Kasus Excel \u00b7 HaloCamp',
      proj_hm_period: 'Okt \u2013 Nov 2026',
      proj_hm_title: 'Analisis Data Penjualan HaloMart',
      proj_hm_desc:
        'Membersihkan 121 data transaksi mentah (TRIM, PROPER, LOWER, RIGHT), menggabungkan tabel referensi (VLOOKUP, HLOOKUP, INDEX-MATCH), serta mendeteksi 3 ID duplikat dan 13 transaksi Pending (FILTER). Total penjualan bersih Rp 59.020.600 (rata-rata Rp 487.774, median Rp 270.750, rentang Rp 28.000\u2013Rp 3.200.000) dengan kontribusi tertinggi cabang Makassar (26,8%), kategori Elektronik (38,3%), dan puncak kuartal Q3 (39,4%).',
      proj_aun_type: 'Analisis Excel \u00b7 Dashboard',
      proj_aun_title: 'Pengelompokan Data Donatur \u2014 PT Air Untuk Negeri',
      proj_aun_desc:
        'Segmentasi 100 donatur dari 1.000 transaksi (total donasi Rp 4.024.300.000) periode Jan\u2013Okt 2025 berdasarkan nominal (85 Diamond, 9 Gold, 5 Silver, 1 Bronze) dan status keterlibatan (84 Aktif / 84%, 13 Loyal / 13%, 3 Pasif / 3%), dengan kontribusi Top 5 donatur sebesar 12,9% (Rp 86 jt\u2013Rp 135,6 jt), lengkap dengan Slicer dan Timeline interaktif.',
      proj_aun_link: 'Lihat File & Laporan (Drive) \u2192',
      proj_dpk_badge: 'Private \u00b7 Ringkasan Non-NDA',
      proj_dpk_stat: '~30% Data Prep \u00b7 ~50% Reporting',
      proj_dpk_sub: 'Data mentah & tangkapan layar asli tidak dipublikasikan',
      proj_dpk_type: 'Studi Kasus Magang \u00b7 BSI',
      proj_dpk_title: 'Dashboard Monitoring Dana Pihak Ketiga (DPK)',
      proj_dpk_desc:
        'Merancang alur persiapan data di Microsoft Excel serta dashboard interaktif di Tableau & Power BI untuk pemantauan kinerja funding Regional Office IX Kalimantan. Membantu memangkas waktu pengerjaan data sekitar 30% dan waktu reporting sekitar 50% (tanpa menampilkan data internal perusahaan demi kepatuhan NDA).',
      title_awards: 'Sertifikasi, Pelatihan & Predikat',
      cert_1_title: 'Sertifikat Pemagangan Data Analyst (Predikat: Sangat Baik)',
      cert_1_issuer:
        'Kementerian Ketenagakerjaan RI (Kemnaker) & Bank Syariah Indonesia \u00b7 Regional Office IX Kalimantan',
      cert_1_note:
        'Nomor Sertifikat: MN.063.008539.03.2025 \u00b7 Program Pemagangan Lulusan Perguruan Tinggi (16 Des 2025 \u2013 15 Jun 2026).',
      cert_2_note: 'Pengenalan dan pendalaman Microsoft Excel serta PostgreSQL untuk analisis data.',
      cert_3_note:
        'Pengenalan dan implementasi MySQL serta Tableau untuk visualisasi data (diterbitkan 17 Sep 2025).',
      cert_3_verify: 'Verifikasi Badge (Accredify) \u2192',
      title_contact: 'Kontak',
      contact_lead:
        'Terbuka untuk posisi Junior Data Analyst, kolaborasi pengolahan data, maupun diskusi profesional.',
      copy_email: 'Salin Email',
      copied_email: 'Email Tersalin!',
      filter_all: 'Semua',
      filter_excel: 'Excel & Dashboard',
      filter_sql: 'SQL & Tableau',
      filter_bi: 'BI & Reporting',
      zoom_hint: 'Perbesar',
      view_case_study: 'Detail Analisis \u2192',
      footer_note: 'Banyumas, Indonesia',
      back_to_top: 'Kembali ke atas \u2191'
    },
    en: {
      skip: 'Skip to main content',
      nav_profile: 'Profile',
      nav_education: 'Education',
      nav_experience: 'Experience',
      nav_skills: 'Skills & Projects',
      nav_awards: 'Certifications',
      nav_contact: 'Contact',
      hero_role: 'Junior Data Analyst \u00b7 Banyumas, Indonesia',
      hero_tagline: 'Turn raw data into structured understanding.',
      hero_proof:
        'Informatics graduate from UNSOED (GPA 3.81) with Data Analyst internship experience at Bank Syariah Indonesia (Predicate: Very Good), cutting data prep time by ~30% and reporting time by ~50% using Excel, SQL, Python, Tableau, & Power BI.',
      hero_cta_cv: 'Download CV (PDF)',
      hero_cta_ppt: 'Download Deck (PPTX)',
      hero_cta_contact: 'Contact Me',
      hero_cta_github: 'GitHub \u2192',
      title_profile: 'About Me',
      profile_bio:
        'As an Informatics graduate from Universitas Jenderal Soedirman, I focus on building my career in Data Analytics and Business Intelligence. I am proficient in data preparation fundamentals using Microsoft Excel, SQL, and Python for data analysis, exploratory data analysis (EDA), and interactive dashboard visualization with Tableau and Power BI. My Data Analyst internship at Bank Syariah Indonesia strengthened my ability to turn raw data into clear insights while cutting data processing and reporting time by roughly 30\u201350%.',
      fact_role_label: 'Career Focus',
      fact_location_label: 'Location',
      fact_degree_label: 'Education',
      fact_degree_val: 'Bachelor of Informatics (S.Kom.) \u2014 UNSOED (GPA 3.81)',
      fact_lang_label: 'Languages',
      fact_lang_val: 'Indonesian, English',
      title_education: 'Education',
      edu_gpa: 'GPA 3.81 / 4.00',
      edu_degree: 'Bachelor of Informatics (S.Kom.) \u00b7 Data Analytics & Business Intelligence',
      edu_thesis:
        'Thesis: Web-Based Security Reporting and Information System Audit at Universitas Jenderal Soedirman.',
      edu_courses:
        'Relevant coursework: Probability & Statistics, Databases, Data Mining, Data Warehouse, and Text Mining.',
      title_experience: 'Experience & Organizations',
      exp_bsi_period: 'Dec 2025 \u2013 Jun 2026',
      exp_bsi_type: 'Internship \u00b7 Onsite',
      exp_bsi_role: 'Data Analyst Intern',
      exp_bsi_1:
        'Performed data preparation (data collection, data validation, data cleaning) using Microsoft Excel for the Performance & Business Strategy team, cutting data processing time by ~30%.',
      exp_bsi_2:
        'Built Third-Party Funds (DPK) monitoring dashboards in Tableau and Power BI for Regional Office IX Kalimantan, reducing reporting time by ~50%.',
      exp_bsi_3:
        'Prepared broadcast monitoring reports for sales, marketing, and customer service funding teams.',
      exp_asprak_type: 'Academic',
      exp_asprak_role: 'Artificial Intelligence Lab Assistant',
      exp_asprak_org: 'Department of Informatics \u00b7 Universitas Jenderal Soedirman',
      exp_asprak_1: 'Guided 60 students across 3 laboratory classes.',
      exp_asprak_2:
        'Delivered 7 AI lab modules (Mamdani Fuzzy Logic, Expert Systems, Perceptron & Backpropagation Neural Networks, and Genetic Algorithms for TSP) using MATLAB and Prolog, and held additional mentoring sessions outside scheduled lab hours.',
      exp_org_type: 'Organization',
      exp_ukm_role: 'Human Resources Department Staff',
      exp_ukm_org: 'Entrepreneurship Student Activity Unit (UKM Kewirausahaan)',
      exp_ukm_1: 'Managed membership records using Microsoft Excel.',
      exp_ukm_2:
        'Led a 1-month internship program introducing prospective student members to UKM Kewirausahaan.',
      exp_ukm_3:
        'Conducted one-on-one outreach to support members facing participation challenges.',
      exp_sm_role: 'Public Relations Division Staff',
      exp_sm_1:
        'Coordinated orphanage visits focused on reading literacy activities and book donations.',
      exp_sm_2:
        'Managed Instagram and TikTok accounts to share public informational content.',
      exp_sm_3:
        'Organized an online reading literacy webinar attended by 80 public participants.',
      title_skills: 'Skills & Tools',
      skill_cat_prep: 'Databases & Data Prep',
      skill_desc_prep: 'Extracting, validating, and cleaning structured datasets prior to analysis.',
      skill_cat_eda: 'Analysis & Business Monitoring',
      skill_desc_eda: 'Exploring data patterns alongside operational and funding performance tracking.',
      skill_cat_viz: 'Visualization & Spreadsheets',
      skill_desc_viz: 'Turning business insights into interactive dashboards and presentation-ready reports.',
      title_projects: 'Selected Projects',
      projects_lead:
        'Structured data analysis and visualization case studies built to support practical decision-making.',
      proj_covid_type: 'Datalks Summit \u00b7 Tableau & SQL',
      proj_covid_title: 'Pola Utama Penyebaran COVID-19 di Korea Selatan',
      proj_covid_desc:
        'Demographic, geographic, and daily trend analysis of COVID-19 patient data in South Korea. Peak cases occurred on 5 March 2020 (Bonghwa & Gyeongsan hotspots, Gyeongsangbuk-do); highest infections were in the 50s age group (2,113 cases), female patients made up 64.66%, and 56.72% recovered (released).',
      proj_covid_link_viz: 'View Tableau Dashboard \u2192',
      proj_link_docs: 'Docs & SQL',
      proj_hm_type: 'Excel Case Study \u00b7 HaloCamp',
      proj_hm_period: 'Oct \u2013 Nov 2026',
      proj_hm_title: 'HaloMart Sales Data Analysis',
      proj_hm_desc:
        'Cleaned 121 raw transaction records (TRIM, PROPER, LOWER, RIGHT), joined reference tables (VLOOKUP, HLOOKUP, INDEX-MATCH), and flagged 3 duplicate IDs plus 13 Pending transactions (FILTER). Total net sales reached IDR 59,020,600 (mean IDR 487,774, median IDR 270,750, range IDR 28,000\u20133,200,000), led by Makassar branch (26.8%), Electronics (38.3%), and Q3 peak (39.4%).',
      proj_aun_type: 'Excel Analysis \u00b7 Dashboard',
      proj_aun_title: 'Donor Segmentation Analysis \u2014 PT Air Untuk Negeri',
      proj_aun_desc:
        'Segmented 100 donors across 1,000 transactions (total donations IDR 4,024,300,000) for Jan\u2013Oct 2025 by contribution tier (85 Diamond, 9 Gold, 5 Silver, 1 Bronze) and engagement status (84 Active / 84%, 13 Loyal / 13%, 3 Passive / 3%), with Top 5 donors contributing 12.9% (IDR 86M\u2013135.6M), complete with interactive Slicers and Timeline.',
      proj_aun_link: 'View Files & Report (Drive) \u2192',
      proj_dpk_badge: 'Private \u00b7 Non-NDA Summary',
      proj_dpk_stat: '~30% Data Prep \u00b7 ~50% Reporting',
      proj_dpk_sub: 'Raw company data & original screenshots omitted',
      proj_dpk_type: 'Internship Case Study \u00b7 BSI',
      proj_dpk_title: 'Third-Party Funds (DPK) Monitoring Dashboard',
      proj_dpk_desc:
        'Built the Excel data preparation pipeline and interactive Tableau & Power BI dashboards to monitor funding performance for Regional Office IX Kalimantan, cutting data processing time by ~30% and reporting time by ~50% (internal data omitted for NDA compliance).',
      title_awards: 'Certifications, Training & Distinction',
      cert_1_title: 'Data Analyst Internship Certificate (Predicate: Very Good)',
      cert_1_issuer:
        'Ministry of Manpower (Kemnaker) & Bank Syariah Indonesia \u00b7 Regional Office IX Kalimantan',
      cert_1_note:
        'Certificate No: MN.063.008539.03.2025 \u00b7 University Graduate Internship Program (16 Dec 2025 \u2013 15 Jun 2026).',
      cert_2_note: 'Introduction and practical training in Microsoft Excel and PostgreSQL for data analysis.',
      cert_3_note:
        'Introduction and implementation of MySQL and Tableau for data visualization (issued 17 Sep 2025).',
      cert_3_verify: 'Verify Badge (Accredify) \u2192',
      title_contact: 'Contact',
      contact_lead:
        'Open to Junior Data Analyst roles, data collaborations, and professional discussions.',
      copy_email: 'Copy Email',
      copied_email: 'Email Copied!',
      filter_all: 'All',
      filter_excel: 'Excel & Dashboards',
      filter_sql: 'SQL & Tableau',
      filter_bi: 'BI & Reporting',
      zoom_hint: 'Zoom',
      view_case_study: 'View Case Study \u2192',
      footer_note: 'Banyumas, Indonesia',
      back_to_top: 'Back to top \u2191'
    }
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const currentYearEl = document.getElementById('current-year');

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage restrictions in private browsing
    }
  }

  // 1. Theme Management (Light / Dark)
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    safeSetStorage('portfolio-theme', theme);
  }

  const savedTheme = safeGetStorage('portfolio-theme');
  const prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // 2. Bilingual Management (ID / EN)
  let currentLang = safeGetStorage('portfolio-lang') || 'id';

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'id';
    root.setAttribute('lang', currentLang);
    if (langLabel) {
      langLabel.textContent = currentLang.toUpperCase();
    }
    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    safeSetStorage('portfolio-lang', currentLang);
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  }

  // 3. Responsive Mobile Navigation Drawer
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Active Section Highlighting on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // 5. Copy Email to Clipboard
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      const onCopied = function () {
        copyEmailBtn.textContent = translations[currentLang].copied_email;
        window.setTimeout(function () {
          copyEmailBtn.textContent = translations[currentLang].copy_email;
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(onCopied).catch(function () {});
      }
    });
  }

  // 6. Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-categories]');

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        projectCards.forEach(function (card) {
          const cats = (card.getAttribute('data-categories') || '').split(' ');
          const show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  // 7. Image Lightbox Modal
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-thumb-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!lightboxModal || !lightboxImg) return;
      lightboxImg.src = btn.getAttribute('data-zoom-src') || '';
      lightboxImg.alt = btn.getAttribute('data-zoom-alt') || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = btn.getAttribute('data-zoom-alt') || '';
      }
      lightboxModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // 8. Structured Case Study Modal
  const CASE_STUDIES = {
    covid: {
      id: {
        type: 'Datalks Summit · Tableau & SQL',
        title: 'Pola Utama Penyebaran COVID-19 di Korea Selatan',
        sections: [
          {
            heading: 'Konteks & Masalah',
            text: 'Memetakan pola penyebaran pasien COVID-19 di Korea Selatan berdasarkan waktu, wilayah, dan profil demografi untuk mengidentifikasi hotspot dan kelompok berisiko.'
          },
          {
            heading: 'Pendekatan & Tools',
            bullets: [
              'Eksplorasi & agregasi data pasien menggunakan SQL (MySQL) untuk tren harian, distribusi usia, gender, dan status pemulihan.',
              'Visualisasi geospasial dan dashboard interaktif di Tableau Public.'
            ]
          },
          {
            heading: 'Temuan Utama (Key Insights)',
            bullets: [
              'Puncak penambahan kasus terjadi pada 5 Maret 2020 dengan hotspot utama di Bonghwa & Gyeongsan (Gyeongsangbuk-do).',
              'Kelompok usia 50-an mencatat kasus tertinggi (2.113 kasus); pasien perempuan 64,66%; dan 56,72% pasien dinyatakan pulih (released).'
            ]
          }
        ]
      },
      en: {
        type: 'Datalks Summit · Tableau & SQL',
        title: 'Key Patterns of COVID-19 Spread in South Korea',
        sections: [
          {
            heading: 'Context & Problem',
            text: 'Mapped COVID-19 patient spread across South Korea by timeline, geography, and demographics to identify regional hotspots and high-risk groups.'
          },
          {
            heading: 'Approach & Tools',
            bullets: [
              'Queried and aggregated patient records in SQL (MySQL) for daily trends, age groups, gender, and recovery status.',
              'Built an interactive geospatial dashboard in Tableau Public.'
            ]
          },
          {
            heading: 'Key Insights',
            bullets: [
              'Case surge peaked on March 5, 2020, concentrated in Bonghwa and Gyeongsan (Gyeongsangbuk-do).',
              'Individuals in their 50s recorded the highest volume (2,113 cases); female patients accounted for 64.66%; and 56.72% were released.'
            ]
          }
        ]
      }
    },
    halomart: {
      id: {
        type: 'Studi Kasus Excel · HaloCamp',
        title: 'Analisis Data Penjualan HaloMart',
        sections: [
          {
            heading: 'Konteks & Masalah',
            text: 'Data transaksi mentah memiliki ketidakkonsistenan penulisan teks, referensi cabang/produk terpisah, potensi ID duplikat, dan transaksi berstatus Pending.'
          },
          {
            heading: 'Pendekatan & Tools',
            bullets: [
              'Standardisasi data 121 transaksi menggunakan TRIM, PROPER, LOWER, RIGHT dan penggabungan tabel referensi via VLOOKUP, HLOOKUP, serta INDEX-MATCH.',
              'Audit kualitas data dengan Conditional Formatting (Duplicate Values) dan Dynamic Arrays (UNIQUE, FILTER, SORT) serta Pivot Table per cabang, kategori, dan kuartal.'
            ]
          },
          {
            heading: 'Temuan Utama & Dampak',
            bullets: [
              'Terdeteksi 3 ID duplikat (6 sel tersorot) dan 13 transaksi Pending yang dipisahkan dari analisis bersih.',
              'Total penjualan bersih Rp 59.020.600 (rata-rata Rp 487.774, median Rp 270.750, rentang Rp 28.000–Rp 3.200.000).',
              'Kontribusi tertinggi berasal dari cabang Makassar (26,8%), kategori Elektronik (38,3%), dan puncak kuartal Q3 (39,4%).'
            ]
          }
        ]
      },
      en: {
        type: 'Excel Case Study · HaloCamp',
        title: 'HaloMart Sales Data Analysis',
        sections: [
          {
            heading: 'Context & Problem',
            text: 'Raw transaction logs contained inconsistent text casing, separated lookup tables, duplicate IDs, and Pending transactions requiring validation.'
          },
          {
            heading: 'Approach & Tools',
            bullets: [
              'Standardized 121 records with TRIM, PROPER, LOWER, RIGHT and joined lookup tables via VLOOKUP, HLOOKUP, and INDEX-MATCH.',
              'Flagged data quality issues using Conditional Formatting and Dynamic Arrays (UNIQUE, FILTER, SORT), followed by Pivot Table breakdowns.'
            ]
          },
          {
            heading: 'Key Insights & Impact',
            bullets: [
              'Identified 3 duplicate transaction IDs (6 highlighted cells) and isolated 13 Pending transactions.',
              'Net sales totaled IDR 59,020,600 (mean IDR 487,774, median IDR 270,750, range IDR 28,000–3,200,000).',
              'Top contributors: Makassar branch (26.8%), Electronics category (38.3%), and Q3 peak quarter (39.4%).'
            ]
          }
        ]
      }
    },
    aun: {
      id: {
        type: 'Analisis Excel · Dashboard',
        title: 'Pengelompokan Data Donatur — PT Air Untuk Negeri',
        sections: [
          {
            heading: 'Konteks & Masalah',
            text: 'Manajemen membutuhkan pemetaan segmen 100 donatur dari 1.000 transaksi (Jan–Okt 2025) untuk menyusun strategi retensi dan reaktivasi berbasis data.'
          },
          {
            heading: 'Pendekatan & Tools',
            bullets: [
              'Agregasi per donatur (frekuensi, tanggal awal/akhir, total nominal) dan klasifikasi otomatis: Tier Nominal (Diamond, Gold, Silver, Bronze) serta Status Keterlibatan (Loyal >= 2x/bln, Aktif <= 3 bln terakhir, Pasif > 3 bln) menggunakan EDATE(MAX(...),-3).',
              'Dashboard PivotChart monokrom biru yang terhubung penuh lewat Slicer (Kelompok, Status) & Timeline (Tanggal Donasi).'
            ]
          },
          {
            heading: 'Temuan Utama & Rekomendasi',
            bullets: [
              'Total donasi terkumpul Rp 4.024.300.000 dari 100 donatur (85 Diamond, 9 Gold, 5 Silver, 1 Bronze).',
              'Status donatur: 84 Aktif (84%), 13 Loyal (13%), dan 3 Pasif (3%). Fokus utama: konversi donatur Aktif menjadi Loyal lewat impact report rutin dan reaktivasi 3 donatur Pasif.',
              'Top 5 donatur (Rp 86 jt–Rp 135,6 jt) hanya menyumbang 12,9% dari total donasi, menandakan basis pendanaan yang sehat dan merata.'
            ]
          }
        ]
      },
      en: {
        type: 'Excel Analysis · Dashboard',
        title: 'Donor Segmentation Analysis — PT Air Untuk Negeri',
        sections: [
          {
            heading: 'Context & Problem',
            text: 'Needed a clear segmentation of 100 donors across 1,000 transactions (Jan–Oct 2025) to guide retention and reactivation strategies.'
          },
          {
            heading: 'Approach & Tools',
            bullets: [
              'Aggregated donor metrics (frequency, first/last date, total amount) and automated tiering (Diamond, Gold, Silver, Bronze) plus engagement status (Loyal >= 2x/mo, Active within 3 months of latest dataset date, Passive > 3 months) via EDATE(MAX(...),-3).',
              'Built a monochromatic blue PivotChart dashboard connected via Slicers (Tier, Status) and Timeline (Donation Date).'
            ]
          },
          {
            heading: 'Key Insights & Recommendations',
            bullets: [
              'Total donations reached IDR 4,024,300,000 across 100 donors (85 Diamond, 9 Gold, 5 Silver, 1 Bronze).',
              'Engagement split: 84 Active (84%), 13 Loyal (13%), 3 Passive (3%) — prioritizing Active-to-Loyal conversion and targeted outreach to Passive donors.',
              'Top 5 donors (IDR 86M–135.6M) represent 12.9% of total donations, indicating a broad, resilient donor base.'
            ]
          }
        ]
      }
    },
    dpk: {
      id: {
        type: 'Studi Kasus Magang · Bank Syariah Indonesia',
        title: 'Dashboard Monitoring Dana Pihak Ketiga (DPK)',
        sections: [
          {
            heading: 'Konteks & Kepatuhan NDA',
            text: 'Pemantauan kinerja funding Regional Office IX Kalimantan membutuhkan alur pengolahan data harian/berkala yang cepat dan konsisten. Sesuai NDA, data internal dan tangkapan layar asli tidak dipublikasikan.'
          },
          {
            heading: 'Pendekatan & Tools',
            bullets: [
              'Menyusun alur persiapan dan pembersihan data terstruktur di Microsoft Excel.',
              'Membangun dashboard monitoring interaktif di Tableau dan Power BI untuk pemantauan tim.'
            ]
          },
          {
            heading: 'Dampak Terukur',
            bullets: [
              'Memangkas waktu pengerjaan dan persiapan data sekitar 30%.',
              'Mempercepat proses penyusunan laporan (reporting) sekitar 50%.'
            ]
          }
        ]
      },
      en: {
        type: 'Internship Case Study · Bank Syariah Indonesia',
        title: 'Third-Party Funds (DPK) Monitoring Dashboard',
        sections: [
          {
            heading: 'Context & NDA Compliance',
            text: 'Funding performance monitoring at Regional Office IX Kalimantan required faster, repeatable data workflows. Internal datasets and screenshots are omitted in compliance with NDA.'
          },
          {
            heading: 'Approach & Tools',
            bullets: [
              'Standardized data preparation and cleaning workflows in Microsoft Excel.',
              'Built interactive monitoring dashboards in Tableau and Power BI.'
            ]
          },
          {
            heading: 'Measurable Impact',
            bullets: [
              'Reduced data preparation time by approximately 30%.',
              'Accelerated reporting turnaround time by approximately 50%.'
            ]
          }
        ]
      }
    }
  };

  const csModal = document.getElementById('case-study-modal');
  const csType = document.getElementById('cs-type');
  const csTitle = document.getElementById('cs-title');
  const csBody = document.getElementById('cs-body');
  const csClose = document.getElementById('cs-close');

  function closeCaseStudy() {
    if (!csModal) return;
    csModal.hidden = true;
    document.body.style.overflow = '';
  }

  function openCaseStudy(key) {
    const item = CASE_STUDIES[key] && CASE_STUDIES[key][currentLang];
    if (!item || !csModal || !csBody) return;
    if (csType) csType.textContent = item.type;
    if (csTitle) csTitle.textContent = item.title;

    csBody.innerHTML = '';
    item.sections.forEach(function (sec) {
      const wrap = document.createElement('div');
      wrap.className = 'cs-block';
      const h4 = document.createElement('h4');
      h4.textContent = sec.heading;
      wrap.appendChild(h4);

      if (sec.text) {
        const p = document.createElement('p');
        p.textContent = sec.text;
        wrap.appendChild(p);
      }
      if (sec.bullets) {
        const ul = document.createElement('ul');
        sec.bullets.forEach(function (b) {
          const li = document.createElement('li');
          li.textContent = b;
          ul.appendChild(li);
        });
        wrap.appendChild(ul);
      }
      csBody.appendChild(wrap);
    });

    csModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-case-study]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openCaseStudy(btn.getAttribute('data-case-study'));
    });
  });

  if (csClose) {
    csClose.addEventListener('click', closeCaseStudy);
  }
  if (csModal) {
    csModal.addEventListener('click', function (e) {
      if (e.target === csModal) closeCaseStudy();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeCaseStudy();
    }
  });

  // 9. Dynamic Copyright Year
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
