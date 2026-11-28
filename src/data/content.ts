export type Locale = 'en' | 'fa';

export interface ExperienceItem {
  role: string;
  organization: string;
  orgUrl?: string;
  period: string;
  location: string;
  badge: string;
  points: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export interface SkillGroup {
  domain: string;
  items: {
    tool: string;
    evidence: string;
  }[];
}

export interface LocalizedSiteContent {
  seo: {
    title: string;
    description: string;
    ogLocale: string;
    jobTitle: string;
  };
  nav: {
    brand: string;
    brandSub: string;
    projects: string;
    experience: string;
    repos: string;
    skills: string;
    about: string;
    contact: string;
    langSwitchLabel: string;
    themeToggleLabel: string;
    commandPaletteLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    intro: string;
    pills: string[];
    ctaProjects: string;
    ctaResume: string;
    ctaGithub: string;
    ctaContact: string;
    portraitAlt: string;
    statsLabels: {
      repos: string;
      stars: string;
      since: string;
      languages: string;
    };
  };
  sections: {
    caseStudiesTitle: string;
    caseStudiesSub: string;
    viewCaseStudy: string;
    viewRepo: string;
    experienceTitle: string;
    experienceSub: string;
    educationTitle: string;
    reposTitle: string;
    reposSub: string;
    reposSearchPlaceholder: string;
    reposAllLanguages: string;
    reposSortLabel: string;
    reposSortUpdated: string;
    reposSortStars: string;
    reposSortAlpha: string;
    reposSyncBtn: string;
    reposSyncing: string;
    reposSyncedPrefix: string;
    reposEmpty: string;
    skillsTitle: string;
    skillsSub: string;
    skillsColTool: string;
    skillsColEvidence: string;
    aboutTitle: string;
    aboutSub: string;
    contactTitle: string;
    contactSub: string;
    copyEmail: string;
    copiedToast: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  aboutParagraphs: string[];
  contact: {
    emailLabel: string;
    githubLabel: string;
    locationValue: string;
    locationLabel: string;
    availability: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    hint: string;
    shortcutsTitle: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
    };
  };
  footer: {
    builtWith: string;
    shortcutsHint: string;
  };
}

export const SITE_CONTENT: Record<Locale, LocalizedSiteContent> = {
  en: {
    seo: {
      title: 'Parsa Bishe — Electrical Engineering (AUT), AI & Systems Software',
      description:
        'Portfolio of Parsa Bishe (پارسا بیشه): B.Sc. Electrical Engineering at Amirkabir University of Technology, Software Specialist at Faraz Communications, PyTorch, VHDL, C++, and full-stack systems.',
      ogLocale: 'en_US',
      jobTitle: 'Software Specialist & Electrical Engineering Undergraduate',
    },
    nav: {
      brand: 'Parsa Bishe',
      brandSub: 'parsa84-pb',
      projects: 'Case Studies',
      experience: 'Experience',
      repos: 'GitHub Index',
      skills: 'Skills',
      about: 'About',
      contact: 'Contact',
      langSwitchLabel: 'فا',
      themeToggleLabel: 'Toggle color theme',
      commandPaletteLabel: 'Command palette',
    },
    hero: {
      kicker: 'Signal · Vision · Systems',
      headline: 'Measurement-driven engineering from VHDL & bare-metal C to PyTorch and full-stack software.',
      intro:
        'I am Parsa Bishe, an Electrical Engineering (Electronics) undergraduate at Amirkabir University of Technology and Software Specialist at Faraz Communications. I build and benchmark models, cross-platform visualization tools, and low-level hardware systems where numbers decide.',
      pills: [
        'AUT Electrical Engineering',
        'Software Specialist @ Faraz Comm',
        'Tehran / Karaj',
      ],
      ctaProjects: 'View Case Studies',
      ctaResume: 'Resume (FA PDF)',
      ctaGithub: 'GitHub @parsa84-pb',
      ctaContact: 'Contact',
      portraitAlt: 'Parsa Bishe at Naqsh-e Jahan Square, Isfahan',
      statsLabels: {
        repos: 'Public Repos',
        stars: 'GitHub Stars',
        since: 'On GitHub Since',
        languages: 'Top Languages',
      },
    },
    sections: {
      caseStudiesTitle: 'Featured Case Studies',
      caseStudiesSub:
        'Selected repositories with reproducible benchmarks, architectural trade-offs, and ablation results.',
      viewCaseStudy: 'Read Case Study',
      viewRepo: 'Source on GitHub',
      experienceTitle: 'Experience & Research',
      experienceSub:
        'Industry engineering work, university research, and academic foundation at Tehran Polytechnic.',
      educationTitle: 'Education',
      reposTitle: 'GitHub Engineering Index',
      reposSub:
        'Pre-rendered at build time from the GitHub API and updated daily via GitHub Actions. Filter or sort locally, or trigger a live refresh.',
      reposSearchPlaceholder: 'Search repositories, languages, or topics...',
      reposAllLanguages: 'All',
      reposSortLabel: 'Sort',
      reposSortUpdated: 'Recently Updated',
      reposSortStars: 'Most Stars',
      reposSortAlpha: 'A–Z',
      reposSyncBtn: 'Sync live',
      reposSyncing: 'Syncing...',
      reposSyncedPrefix: 'Snapshot:',
      reposEmpty: 'No repositories match the current filter.',
      skillsTitle: 'Practical Skills Matrix',
      skillsSub:
        'No arbitrary percentage bars—every tool listed here is tied to shipped repositories or production work.',
      skillsColTool: 'Technology / Domain',
      skillsColEvidence: 'Verified Usage',
      aboutTitle: 'Engineering Approach',
      aboutSub: 'How I debug, measure, and move across layers.',
      contactTitle: 'Contact',
      contactSub: 'Open to engineering collaborations, research discussions, and technical roles.',
      copyEmail: 'Copy email',
      copiedToast: 'Email copied to clipboard',
    },
    experience: [
      {
        role: 'Software Specialist (Co-op)',
        organization: 'Faraz Communications',
        orgUrl: 'https://farazcomm.com/',
        period: 'Aug 2026 – Present (Mordad 1405)',
        location: 'Tehran',
        badge: 'Industry',
        points: [
          'Cross-platform software testing and reliability validation across Windows and Linux environments.',
          'Latency and GPU benchmarking to isolate rendering and compute bottlenecks under real workloads.',
          'Static code analysis evaluation and engineering validation for offline mapping systems (MapLibre) and real-time spectrum/spectrogram visualization apps.',
        ],
        tags: ['Windows & Linux', 'GPU / Latency Benchmarking', 'MapLibre', 'Spectrum Visualization', 'Static Analysis'],
      },
      {
        role: 'Undergraduate Researcher',
        organization: 'Amirkabir University of Technology (under Dr. Sharifian)',
        orgUrl: 'https://ee.aut.ac.ir/',
        period: '2026 – Present',
        location: 'Tehran',
        badge: 'Research',
        points: [
          'Exploring multimodal fusion architectures, monocular/visual depth estimation, and federated learning protocols.',
          'Focusing on empirical ablation setups, reproducible training scripts, and out-of-distribution robustness.',
        ],
        tags: ['Multimodal Fusion', 'Depth Estimation', 'Federated Learning', 'PyTorch'],
      },
    ],
    education: [
      {
        degree: 'B.Sc. in Electrical Engineering — Electronics',
        institution: 'Amirkabir University of Technology (Tehran Polytechnic)',
        period: 'Oct 2023 – Present (Mehr 1402)',
        gpa: 'GPA: 17.85 / 20',
        highlights: [
          'Logic Circuits: 20/20 · Computer Architecture: 20/20 · Electronics II: 20/20',
          'Intro to Programming: 19.53/20 · Electronics I: 18.5/20',
          'Coursework spans VHDL digital design, ATmega32 bare-metal C/Assembly, 90nm CMOS HSPICE simulation, and Altium Designer.',
        ],
      },
      {
        degree: 'High School Diploma — Mathematics & Physics',
        institution: 'Shahid Soltani 3 High School (NODET / SAMPAD), Karaj',
        period: '2020 – 2023 (1399–1402)',
        gpa: 'GPA: 19.51 / 20',
        highlights: [
          'National Organization for Development of Exceptional Talents (SAMPAD).',
        ],
      },
    ],
    skills: [
      {
        domain: 'AI & Deep Learning',
        items: [
          {
            tool: 'PyTorch / Torchvision',
            evidence: 'Pre-Act ResNet + SE (95.20% Fashion-MNIST), ResNet50/EffNet-B0/MobileNet-V3 ensemble, LSTM/GRU NLP pipeline',
          },
          {
            tool: 'Computer Vision & Ablation',
            evidence: 'YOLOv8 real-time face detection, Pearson-correlation channel pruning, OOD & MAX_LEN stress testing',
          },
        ],
      },
      {
        domain: 'Systems & Benchmarking',
        items: [
          {
            tool: 'C / C++ & CMake',
            evidence: 'Systems programming, performance profiling, and cross-platform builds on Linux & Windows',
          },
          {
            tool: 'Profiling & Visualization',
            evidence: 'GPU/latency benchmarking, MapLibre offline mapping & real-time spectrum/spectrogram validation at Faraz Comm',
          },
        ],
      },
      {
        domain: 'Hardware & Embedded',
        items: [
          {
            tool: 'VHDL (Xilinx ISE / ISim)',
            evidence: 'Synthesizable IEEE-754 FPU (Adder, Multiplier, Divider) and Hamming error-correction hardware',
          },
          {
            tool: 'AVR (ATmega32) & Analog/PCB',
            evidence: 'Fixed-tick & event-driven sleep-mode LED controller in bare-metal C/Assembly (Proteus); 90nm CMOS Op-Amp in HSPICE; Altium',
          },
        ],
      },
      {
        domain: 'Full-Stack Web',
        items: [
          {
            tool: 'Django, DRF & Channels',
            evidence: 'REST API + video frame caching for multimodal-ai-classifier; WebSockets project & e-commerce backend',
          },
          {
            tool: 'React, TypeScript & Vite',
            evidence: 'Ant Design AI classification workspace, CME Lab full-stack app, and this static Astro + Tailwind portfolio',
          },
        ],
      },
      {
        domain: 'DevOps & Tooling',
        items: [
          {
            tool: 'Linux (Ubuntu), Docker & Git',
            evidence: 'Containerized PyTorch/DRF deployments, dual-OS workflows, and automated GitHub Actions CI/CD sync',
          },
          {
            tool: 'Python Automation & Bots',
            evidence: 'Data pipelines, Pillow image processing, and Telegram bots (aiogram)',
          },
        ],
      },
    ],
    aboutParagraphs: [
      'I prefer measuring things over assuming them. Whether I am checking why a GPU frame-render spikes on Linux versus Windows, testing how many channels a ResNet can lose before accuracy drops, or comparing fixed-tick polling against event-driven Idle sleep on an ATmega32, the numbers usually point straight to the real bottleneck.',
      'My work sits across three layers that rarely stay separate for long: digital hardware and embedded firmware (VHDL, AVR, HSPICE), empirical machine learning (PyTorch vision and sequence models), and full-stack engineering software (C++, Django REST, React, MapLibre). Moving between register-level timing and web APIs makes debugging much faster because you stop treating the layer below as a black box.',
      'Outside coursework at Amirkabir University of Technology and engineering work at Faraz Communications, I keep my public repositories reproducible—with single-flag evaluation scripts, testbenches, and documented failure modes.',
    ],
    contact: {
      emailLabel: 'Direct Email',
      githubLabel: 'GitHub Profile',
      locationValue: 'Tehran / Karaj, Iran',
      locationLabel: 'Location',
      availability: 'Available for engineering collaboration & research',
    },
    commandPalette: {
      placeholder: 'Type a command or search projects...',
      empty: 'No matching commands.',
      hint: 'Use ↑↓ to navigate, Enter to run, Esc to close',
      shortcutsTitle: 'Keyboard Shortcuts',
      groups: {
        navigation: 'Navigate',
        projects: 'Case Studies',
        actions: 'Actions',
      },
    },
    footer: {
      builtWith: 'Static Astro SSG · Auto-synced via GitHub Actions',
      shortcutsHint: 'Press ? for shortcuts · Ctrl+K for command palette',
    },
  },
  fa: {
    seo: {
      title: 'پارسا بیشه | مهندسی برق امیرکبیر، هوش مصنوعی و مهندسی نرم‌افزار',
      description:
        'وب‌سایت شخصی پارسا بیشه؛ دانشجوی مهندسی برق دانشگاه صنعتی امیرکبیر و کارشناس نرم‌افزار در فراز ارتباطات. پروژه‌های PyTorch، VHDL، سیستم‌های امبدد و توسعه تمام‌استک.',
      ogLocale: 'fa_IR',
      jobTitle: 'کارشناس نرم‌افزار و دانشجوی مهندسی برق',
    },
    nav: {
      brand: 'پارسا بیشه',
      brandSub: 'parsa84-pb',
      projects: 'مطالعات موردی',
      experience: 'تجربه و تحصیلات',
      repos: 'مخازن گیت‌هاب',
      skills: 'مهارت‌ها',
      about: 'درباره من',
      contact: 'تماس',
      langSwitchLabel: 'EN',
      themeToggleLabel: 'تغییر تم روشن/تیره',
      commandPaletteLabel: 'پالت دستورات',
    },
    hero: {
      kicker: 'سیگنال · بینایی ماشین · سیستم‌ها',
      headline: 'مهندسی مبتنی بر اندازه‌گیری؛ از VHDL و C سطح پایین تا PyTorch و نرم‌افزارهای تمام‌استک.',
      intro:
        'پارسا بیشه هستم؛ دانشجوی کارشناسی مهندسی برق (الکترونیک) در دانشگاه صنعتی امیرکبیر و کارشناس نرم‌افزار در فراز ارتباطات. تمرکز من روی طراحی، بنچمارک و پیاده‌سازی مدل‌های یادگیری عمیق، ابزارهای بصری‌سازی چندپلتفرمی و سیستم‌های سخت‌افزاری است.',
      pills: [
        'مهندسی برق امیرکبیر',
        'کارشناس نرم‌افزار در فراز ارتباطات',
        'تهران / کرج',
      ],
      ctaProjects: 'مشاهده مطالعات موردی',
      ctaResume: 'دریافت رزومه (PDF)',
      ctaGithub: 'گیت‌هاب parsa84-pb@',
      ctaContact: 'تماس',
      portraitAlt: 'پارسا بیشه در میدان نقش جهان اصفهان',
      statsLabels: {
        repos: 'مخزن عمومی',
        stars: 'ستاره گیت‌هاب',
        since: 'عضویت در گیت‌هاب',
        languages: 'زبان‌های اصلی',
      },
    },
    sections: {
      caseStudiesTitle: 'مطالعات موردی برگزیده',
      caseStudiesSub:
        'پروژه‌های منتخب همراه با بنچمارک‌های قابل بازتولید، تحلیل معماری و نتایج تجربی.',
      viewCaseStudy: 'بررسی مطالعه موردی',
      viewRepo: 'کد در گیت‌هاب',
      experienceTitle: 'سوابق کاری و پژوهشی',
      experienceSub: 'تجربه صنعتی، پژوهش دانشگاهی و مسیر تحصیلی در پلی‌تکنیک تهران.',
      educationTitle: 'تحصیلات',
      reposTitle: 'فهرست مخازن گیت‌هاب',
      reposSub:
        'در زمان بیلد از API گیت‌هاب همگام‌سازی و روزانه با GitHub Actions به‌روزرسانی می‌شود. امکان جست‌وجو، فیلتر و همگام‌سازی زنده وجود دارد.',
      reposSearchPlaceholder: 'جست‌وجو در نام مخزن، زبان یا موضوع...',
      reposAllLanguages: 'همه',
      reposSortLabel: 'مرتب‌سازی',
      reposSortUpdated: 'آخرین به‌روزرسانی',
      reposSortStars: 'بیشترین ستاره',
      reposSortAlpha: 'الفبایی',
      reposSyncBtn: 'همگام‌سازی زنده',
      reposSyncing: 'در حال دریافت...',
      reposSyncedPrefix: 'آخرین همگام‌سازی:',
      reposEmpty: 'مخزنی با این فیلتر پیدا نشد.',
      skillsTitle: 'ماتریس مهارت‌های عملی',
      skillsSub:
        'به‌جای نوارهای درصد نمایشی، هر مهارت مستقیماً به پروژه‌ها و تجربه واقعی متصل شده است.',
      skillsColTool: 'فناوری / حوزه',
      skillsColEvidence: 'کاربرد مستند',
      aboutTitle: 'رویکرد مهندسی',
      aboutSub: 'چگونه از سطح سخت‌افزار تا نرم‌افزار مسئله‌ها را می‌سنجم و حل می‌کنم.',
      contactTitle: 'ارتباط با من',
      contactSub: 'برای همکاری‌های مهندسی، گفت‌وگوی پژوهشی و پروژه‌های فنی در دسترس هستم.',
      copyEmail: 'کپی ایمیل',
      copiedToast: 'ایمیل در حافظه کپی شد',
    },
    experience: [
      {
        role: 'کارشناس نرم‌افزار (همکاری هم‌زمان با تحصیل)',
        organization: 'فراز ارتباطات (Faraz Communications)',
        orgUrl: 'https://farazcomm.com/',
        period: 'مرداد ۱۴۰۵ تا اکنون',
        location: 'تهران',
        badge: 'صنعت',
        points: [
          'تست نرم‌افزار و ارزیابی پایداری در محیط‌های چندپلتفرمی ویندوز و لینوکس.',
          'بنچمارک تاخیر (Latency) و کارایی GPU برای شناسایی گلوگاه‌های پردازشی و گرافیکی.',
          'ارزیابی تحلیل استاتیک کد و اعتبارسنجی فنی سامانه‌های نقشه آفلاین (MapLibre) و نرم‌افزارهای نمایش بلادرنگ طیف و اسپکتروگرام.',
        ],
        tags: ['ویندوز و لینوکس', 'بنچمارک GPU و تاخیر', 'MapLibre', 'نمایش طیف و اسپکتروگرام', 'تحلیل استاتیک'],
      },
      {
        role: 'پژوهشگر دوره کارشناسی',
        organization: 'دانشگاه صنعتی امیرکبیر (زیر نظر دکتر شریفیان)',
        orgUrl: 'https://ee.aut.ac.ir/',
        period: '۱۴۰۵ تا اکنون',
        location: 'تهران',
        badge: 'پژوهش',
        points: [
          'پژوهش در حوزه ترکیب داده‌های چندوجهی (Multimodal Fusion)، تخمین عمق (Depth Estimation) و یادگیری فدرال (Federated Learning).',
          'تمرکز بر طراحی آزمایش‌های حذف (Ablation)، اسکریپت‌های قابل بازتولید و سنجش پایداری خارج از توزیع.',
        ],
        tags: ['Multimodal Fusion', 'Depth Estimation', 'Federated Learning', 'PyTorch'],
      },
    ],
    education: [
      {
        degree: 'کارشناسی مهندسی برق — الکترونیک',
        institution: 'دانشگاه صنعتی امیرکبیر (پلی‌تکنیک تهران)',
        period: 'مهر ۱۴۰۲ تا اکنون',
        gpa: 'معدل: ۱۷٫۸۵ از ۲۰',
        highlights: [
          'مدارهای منطقی: ۲۰ · معماری کامپیوتر: ۲۰ · الکترونیک ۲: ۲۰',
          'برنامه‌نویسی مقدماتی: ۱۹٫۵۳ · الکترونیک ۱: ۱۸٫۵',
          'تجربه عملی در طراحی دیجیتال با VHDL، میکروکنترلر AVR با C و اسمبلی، شبیه‌سازی ۹۰ نانومتر در HSPICE و طراحی PCB در Altium.',
        ],
      },
      {
        degree: 'دیپلم ریاضی و فیزیک',
        institution: 'دبیرستان استعدادهای درخشان شهید سلطانی ۳، کرج',
        period: '۱۳۹۹ تا ۱۴۰۲',
        gpa: 'معدل: ۱۹٫۵۱ از ۲۰',
        highlights: [
          'سازمان ملی پرورش استعدادهای درخشان (سمپاد).',
        ],
      },
    ],
    skills: [
      {
        domain: 'هوش مصنوعی و یادگیری عمیق',
        items: [
          {
            tool: 'PyTorch / Torchvision',
            evidence: 'مدل Pre-Act ResNet + SE با دقت ۹۵٫۲۰٪ در Fashion-MNIST، Ensemble بینایی و مقایسه LSTM/GRU',
          },
          {
            tool: 'بینایی ماشین و مطالعات تجربی',
            evidence: 'تشخیص چهره بلادرنگ با YOLOv8، هرس کانال با ماتریس همبستگی پیرسون و تست استرس OOD',
          },
        ],
      },
      {
        domain: 'سیستم‌ها و بنچمارک',
        items: [
          {
            tool: 'C / C++ و CMake',
            evidence: 'برنامه‌نویسی سیستمی، پروفایلینگ کارایی و بیلد چندپلتفرمی در لینوکس و ویندوز',
          },
          {
            tool: 'پروفایلینگ و بصری‌سازی',
            evidence: 'بنچمارک GPU و تاخیر، اعتبارسنجی نقشه آفلاین MapLibre و نمایش بلادرنگ طیف در فراز ارتباطات',
          },
        ],
      },
      {
        domain: 'سخت‌افزار و سیستم‌های امبدد',
        items: [
          {
            tool: 'VHDL (Xilinx ISE / ISim)',
            evidence: 'واحد ممیز شناور IEEE-754 سنتزپذیر (جمع، ضرب، تقسیم) و پروژه کد همینگ',
          },
          {
            tool: 'AVR (ATmega32) و مدار',
            evidence: 'کنترلر موازی LED با زمان‌بندی پویا و حالت خواب کم‌مصرف در C/اسمبلی؛ اپ‌امپ ۹۰nm در HSPICE و Altium',
          },
        ],
      },
      {
        domain: 'توسعه وب تمام‌استک',
        items: [
          {
            tool: 'Django، DRF و Channels',
            evidence: 'ساخت API و کش فریم ویدیو برای multimodal-ai-classifier، پروژه WebSocket و فروشگاه جنگو',
          },
          {
            tool: 'React، TypeScript و Vite',
            evidence: 'رابط کاربری Ant Design برای طبقه‌بند چندوجهی، پروژه CME Lab و همین وب‌سایت استاتیک با Astro',
          },
        ],
      },
      {
        domain: 'دوآپس و ابزارهای توسعه',
        items: [
          {
            tool: 'Linux (Ubuntu)، Docker و Git',
            evidence: 'کانتینرسازی سرویس‌های PyTorch/DRF، محیط کاری دوگانه و همگام‌سازی خودکار با GitHub Actions',
          },
          {
            tool: 'اتوماسیون پایتون و ربات',
            evidence: 'خطوط پردازش داده، پردازش تصویر با Pillow و توسعه ربات تلگرام (aiogram)',
          },
        ],
      },
    ],
    aboutParagraphs: [
      'در مهندسی، به عدد و آزمایش بیشتر از حدس و کلی‌گویی اعتماد دارم. چه وقتی دنبال دلیل افت فریم و تاخیر GPU بین لینوکس و ویندوز هستم، چه وقتی بررسی می‌کنم یک شبکه ResNet تا چند درصد هرس بدون افت دقت دوام می‌آورد، و چه در مقایسه زمان‌بندی ثابت با حالت خواب رویدادمحور روی ATmega32، اندازه‌گیری دقیق سریع‌ترین راه رسیدن به گلوگاه واقعی است.',
      'کار من معمولاً بین سه لایه در رفت‌وآمد است: سخت‌افزار دیجیتال و فریمور امبدد (VHDL، AVR، HSPICE)، یادگیری ماشین تجربی (PyTorch در بینایی و متن) و مهندسی نرم‌افزار و وب (C++، Django REST، React و MapLibre). شناخت لایه پایینی باعث می‌شود در دیباگ لایه‌های بالایی چشم‌بسته عمل نکنم.',
      'در کنار تحصیل در دانشگاه صنعتی امیرکبیر و فعالیت در فراز ارتباطات، تلاش می‌کنم مخازن عمومی‌ام قابل بازتولید باشند؛ از اسکریپت‌های ارزیابی تک‌فلگی گرفته تا تست‌بنچ‌های VHDL و مستندسازی دقیق خطاها.',
    ],
    contact: {
      emailLabel: 'ایمیل مستقیم',
      githubLabel: 'پروفایل گیت‌هاب',
      locationValue: 'تهران / کرج، ایران',
      locationLabel: 'موقعیت',
      availability: 'آماده همکاری در پروژه‌های فنی و پژوهشی',
    },
    commandPalette: {
      placeholder: 'دستور یا نام پروژه را بنویسید...',
      empty: 'موردی پیدا نشد.',
      hint: 'حرکت با ↑↓ · انتخاب با Enter · بستن با Esc',
      shortcutsTitle: 'کلیدهای میان‌بر',
      groups: {
        navigation: 'ناوبری',
        projects: 'مطالعات موردی',
        actions: 'عملیات',
      },
    },
    footer: {
      builtWith: 'ساخته‌شده با Astro Static SSG · همگام‌سازی خودکار با GitHub Actions',
      shortcutsHint: 'کلید ? برای میان‌برها · Ctrl+K برای پالت دستورات',
    },
  },
};
