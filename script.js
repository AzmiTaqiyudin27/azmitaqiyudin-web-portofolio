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
      hero_tagline: 'Turn raw data into structured understanding',
      hero_highlight: 'Magang Data Analyst — Bank Syariah Indonesia',
      hero_cta_contact: 'Hubungi Saya',
      hero_cta_github: 'Lihat GitHub',
      kicker_profile: '01 / PROFIL',
      title_profile: 'Tentang Saya',
      profile_bio:
        'Sebagai lulusan Informatika dari Universitas Jenderal Soedirman, saya memiliki antusiasme dan komitmen untuk mengembangkan pemahaman serta keterampilan di bidang teknologi, khususnya data. Saya memahami dasar-dasar persiapan data menggunakan Microsoft Excel, SQL, dan Python, analisis data eksploratif (EDA), serta visualisasi data menggunakan Tableau dan Power BI.',
      fact_role_label: 'Target Karier',
      fact_location_label: 'Domisili',
      fact_degree_label: 'Pendidikan',
      kicker_education: '02 / PENDIDIKAN',
      title_education: 'Riwayat Pendidikan',
      edu_degree: 'S.Kom. / Informatika',
      edu_gpa: 'IPK 3.81',
      kicker_experience: '03 / PENGALAMAN',
      title_experience: 'Pengalaman',
      exp_role: 'Magang Data Analyst',
      exp_badge: 'Pengalaman Magang',
      exp_note: 'Pengalaman magang sebagai Data Analyst di Bank Syariah Indonesia.',
      kicker_skills: '04 / KEAHLIAN & PROYEK',
      title_skills: 'Keahlian Inti',
      skill_cat_prep: 'Persiapan Data',
      skill_desc_prep: 'Dasar pengolahan, pembersihan, dan pengelolaan data terstruktur.',
      skill_cat_eda: 'Analisis Data',
      skill_desc_eda: 'Eksplorasi pola, struktur, dan pemahaman awal dari data mentah.',
      skill_cat_viz: 'Visualisasi Data',
      skill_desc_viz: 'Penyajian insight data secara visual dan mudah dipahami.',
      title_projects: 'Proyek',
      projects_title: 'Daftar Proyek Sedang Dikurasi',
      projects_desc:
        'Studi kasus proyek akan ditampilkan di sini segera setelah dipublikasikan. Untuk saat ini, repository dan eksplorasi kode dapat dilihat langsung melalui GitHub.',
      projects_link: 'Kunjungi GitHub AzmiTaqiyudin27 \u2192',
      kicker_awards: '05 / PENGHARGAAN & SERTIFIKASI',
      title_awards: 'Penghargaan & Sertifikasi',
      awards_empty_title: 'Belum Ada Data Ditambahkan',
      awards_empty_desc:
        'Bagian ini disiapkan untuk menampilkan penghargaan akademik maupun sertifikasi profesional yang terverifikasi.',
      kicker_contact: '06 / KONTAK',
      title_contact: 'Mari Terhubung',
      contact_lead:
        'Terbuka untuk peluang Junior Data Analyst, kolaborasi data, maupun diskusi profesional.',
      copy_email: 'Salin Email',
      copied_email: 'Email Tersalin',
      contact_linkedin_desc: 'Profil profesional & jaringan karier.',
      contact_github_desc: 'Repository kode & proyek data.',
      contact_ig_desc: 'Tautan media sosial.',
      footer_note: 'Banyumas \u00b7 Junior Data Analyst',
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
      hero_tagline: 'Turn raw data into structured understanding',
      hero_highlight: 'Data Analyst Intern — Bank Syariah Indonesia',
      hero_cta_contact: 'Contact Me',
      hero_cta_github: 'View GitHub',
      kicker_profile: '01 / PROFILE',
      title_profile: 'About Me',
      profile_bio:
        'As a graduate of Computer Science from Universitas Jenderal Soedirman, I am an individual who has the enthusiasm and commitment to develop both understanding and skills in the field of technology especially about data. I have an understanding of the fundamentals of data preparation using Microsoft Excel, SQL, and Python, exploratory data analysis (EDA), and data visualization using Tableau and Power BI.',
      fact_role_label: 'Career Focus',
      fact_location_label: 'Location',
      fact_degree_label: 'Education',
      kicker_education: '02 / EDUCATION',
      title_education: 'Education',
      edu_degree: 'B.Comp.Sc. (S.Kom.) / Computer Science',
      edu_gpa: 'GPA 3.81',
      kicker_experience: '03 / EXPERIENCE',
      title_experience: 'Experience',
      exp_role: 'Data Analyst Intern',
      exp_badge: 'Internship',
      exp_note: 'Internship experience as a Data Analyst at Bank Syariah Indonesia.',
      kicker_skills: '04 / SKILLS & PROJECTS',
      title_skills: 'Core Skills',
      skill_cat_prep: 'Data Preparation',
      skill_desc_prep: 'Fundamentals of cleaning, organizing, and preparing structured data.',
      skill_cat_eda: 'Data Analysis',
      skill_desc_eda: 'Exploring patterns, structure, and initial insights from raw data.',
      skill_cat_viz: 'Data Visualization',
      skill_desc_viz: 'Communicating data insights through clear visual dashboards.',
      title_projects: 'Projects',
      projects_title: 'Projects Currently Being Curated',
      projects_desc:
        'Selected project case studies will be published here soon. In the meantime, public repositories and code explorations are available on GitHub.',
      projects_link: 'Visit GitHub AzmiTaqiyudin27 \u2192',
      kicker_awards: '05 / AWARDS & CERTIFICATIONS',
      title_awards: 'Awards & Certifications',
      awards_empty_title: 'No Entries Added Yet',
      awards_empty_desc:
        'This section is reserved for verified academic awards and professional certifications.',
      kicker_contact: '06 / CONTACT',
      title_contact: 'Get in Touch',
      contact_lead:
        'Open to Junior Data Analyst opportunities, data collaborations, and professional discussions.',
      copy_email: 'Copy Email',
      copied_email: 'Email Copied',
      contact_linkedin_desc: 'Professional profile & career network.',
      contact_github_desc: 'Code repositories & data projects.',
      contact_ig_desc: 'Social media link.',
      footer_note: 'Banyumas \u00b7 Junior Data Analyst',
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

  // 6. Dynamic Copyright Year
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
})();
