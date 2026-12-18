/**
 * Single Source of Truth for Saad Hany's Portfolio
 * ------------------------------------------------
 * Edit this file to update copy, links, or append new projects without touching HTML.
 * Every visible string is organized under `en` and `ar`.
 */

window.PORTFOLIO_DATA = {
  shared: {
    email: "saad.hany.official@gmail.com",
    cvUrl: "./assets/Saad-Hany-CV.pdf",
    links: {
      github: "https://github.com/Farrr123",
      linkedin: "https://www.linkedin.com/in/saad-hany-offic1al",
    },
  },

  en: {
    meta: {
      title: "Saad Hany — Life Sciences & Python Data Tools",
      description:
        "Life Sciences undergraduate and Python data tool builder planning to specialize in Biotechnology & Bioinformatics.",
      skipToContent: "Skip to content",
      brand: "Saad Hany",
      brandAria: "Saad Hany — Back to top",
      navAria: "Primary navigation",
      langToggleLabel: "AR",
      langToggleAria: "Switch language to Arabic",
      themeToDarkAria: "Switch to dark mode",
      themeToLightAria: "Switch to light mode",
      menuToggleAria: "Toggle navigation menu",
      closeModalAria: "Close case study",
    },

    nav: [
      { id: "work", label: "Work" },
      { id: "capabilities", label: "Capabilities" },
      { id: "roadmap", label: "Roadmap" },
      { id: "contact", label: "Contact" },
    ],

    hero: {
      status: "Open to Data Projects & Research Collaborations",
      headline:
        "Building practical data tools at the intersection of Life Sciences and Python.",
      subtitle:
        "Second-year undergraduate at the Faculty of Agriculture, Aswan University planning to specialize in Biotechnology & Bioinformatics in Year 3—building and testing Python desktop applications and data processing tools.",
      primaryCta: "Explore Work",
      secondaryCta: "Download CV",
    },

    academicStages: {
      year2: {
        heroSubtitle:
          "Second-year undergraduate at the Faculty of Agriculture, Aswan University planning to specialize in Biotechnology & Bioinformatics in Year 3—building and testing Python desktop applications and data processing tools.",
        academicDetail:
          "Second-year undergraduate planning to specialize in Biotechnology & Bioinformatics in Year 3, building a foundation in biochemistry, molecular biology, and lab analysis.",
      },
      year3: {
        heroSubtitle:
          "Third-year undergraduate at the Faculty of Agriculture, Aswan University specializing in Biotechnology & Bioinformatics—building and testing Python desktop applications and data processing tools.",
        academicDetail:
          "Third-year undergraduate specializing in Biotechnology & Bioinformatics, combining molecular biology coursework with Python data analysis and practical lab work.",
      },
      year4: {
        heroSubtitle:
          "Final-year undergraduate at the Faculty of Agriculture, Aswan University in Biotechnology & Bioinformatics—building and testing Python desktop applications and scientific data processing tools.",
        academicDetail:
          "Final-year undergraduate in Biotechnology & Bioinformatics, focusing on applied molecular biology, lab analysis, and reproducible Python data workflows.",
      },
      graduate: {
        heroSubtitle:
          "B.Sc. in Agricultural Sciences — Biotechnology & Bioinformatics (Aswan University), building and testing Python desktop applications and scientific data processing tools.",
        academicDetail:
          "B.Sc. in Agricultural Sciences — Biotechnology & Bioinformatics, combining wet-lab foundations with Python development and analytical data workflows.",
      },
    },

    sections: {
      work: {
        index: "01",
        eyebrow: "Selected Work",
        title: "Desktop tools & data workflows",
        lead: "Python tools for offline data cleaning, clear reporting, and file automation. Open any project to review its technical case study.",
        viewCaseStudy: "Inspect Case Study",
      },
      capabilities: {
        index: "02",
        eyebrow: "Core Capabilities",
        title: "Technical stack & scientific foundation",
        lead: "Combining practical Python development with life sciences coursework and hands-on clinical lab training.",
      },
      roadmap: {
        index: "03",
        eyebrow: "Current Focus & Roadmap",
        title: "Current technical focus & academic path",
        lead: "Connecting practical Python development today with molecular biology and biological data workflows ahead.",
      },
    },

    modalLabels: {
      overview: "Overview",
      problem: "The Problem Solved",
      architecture: "Architecture & Stack",
      highlights: "Key Engineering Highlights",
      repoCta: "View Repository on GitHub",
      closeCta: "Close",
      fallbackNote: "Local Preview",
    },

    projects: [
      {
        id: "business-data-analyzer",
        layout: "featured",
        interactive: true,
        kicker: "DESKTOP ANALYTICS APP",
        version: "v1.0.0",
        title: "Business Data Analyzer",
        subtitle: "Offline desktop analytics app built with Python and PySide6.",
        summary:
          "Turns local sales CSVs into revenue, known-cost, and profit-margin metrics, Pareto ABC rankings, interactive charts, and exportable reports—backed by an automated test suite.",
        tags: ["Python", "PySide6", "Pareto ABC", "QA Test Suite", "Offline"],
        image: "./assets/bda-preview-web.webp",
        modalImage: "./assets/bda-preview-pro.webp",
        imageAlt:
          "Business Data Analyzer v1.0.0 desktop interface displaying revenue, known cost, profit margin KPIs, Pareto ABC product table, and interactive charts.",
        repoUrl: "https://github.com/Farrr123/Business-Data-Analyzer",
        caseStudy: {
          overview:
            "Runs entirely locally through four clear stages: import & column mapping, quality checks, interactive analysis, and report export—giving small businesses private financial clarity without cloud dashboards.",
          problem:
            "Manual spreadsheet reconciliation across inconsistent CSV exports silently skews cost coverage and profit margins, while cloud BI dashboards add unnecessary setup and privacy trade-offs for local business records.",
          stack: [
            "Python 3",
            "PySide6 (Qt)",
            "KPI & Margin Engine",
            "Pareto ABC & Charts",
            "Automated QA Test Suite",
          ],
          highlights: [
            "Known Cost & cost-coverage checks explicitly separate complete cost records from missing rows, preventing distorted profit margins when cost data is incomplete.",
            "Pareto ABC product rankings paired with interactive charts (Products, Regions, Trend, Payments) and exportable reports.",
            "Backed by an automated QA test suite and clear technical documentation covering column mapping, edge cases, and calculation accuracy.",
            "Fully offline execution on Linux and Windows with no external data transmission.",
          ],
        },
      },
      {
        id: "csv-data-cleaner-pro",
        layout: "wide",
        interactive: true,
        kicker: "CSV CLEANING TOOL",
        version: "v3.0",
        title: "CSV Data Cleaner Pro",
        subtitle: "Desktop CSV cleaning tool built with Python and Tkinter.",
        summary:
          "Automates deduplication, whitespace trimming, and email/salary validation—generating clean timestamped CSVs alongside detailed text audit reports.",
        tags: ["Python", "Tkinter", "Validation", ".txt Audit Reports"],
        image: "./assets/csv-cleaner-preview-web.webp",
        modalImage: "./assets/csv-cleaner-preview-pro.webp",
        imageAlt:
          "CSV Data Cleaner Pro v3.0 desktop interface showing cleaning toggles, progress indicator, and detailed run summary with cleaned CSV and report outputs.",
        repoUrl: "https://github.com/Farrr123/CSV-Data-Cleaner-Pro",
        caseStudy: {
          overview:
            "Processes messy CSV exports in a single non-destructive run, writing a clean timestamped CSV alongside a plain-text (.txt) audit report that logs every check and modification.",
          problem:
            "Raw operational and administrative CSV files routinely contain duplicate rows, stray whitespace, invalid email formats, and malformed salary values. Fixing them manually in spreadsheets is slow, error-prone, and leaves no audit trail.",
          stack: [
            "Python Standard Library",
            "Tkinter Desktop GUI",
            "Deduplication & Validation",
            "Timestamped .txt Audit Reports",
          ],
          highlights: [
            "Toggleable rules for removing duplicate records, trimming whitespace, checking email syntax, and validating salary and numeric fields.",
            "Generates both a clean timestamped CSV and a detailed .txt audit report summarizing original rows, removed duplicates, modified rows, and flagged issues.",
            "Non-destructive workflow leaves the source CSV unchanged and writes outputs to the user-selected folder.",
            "No third-party runtime dependencies—lightweight, portable, and ready to run on standard Python installations.",
          ],
        },
      },
      {
        id: "downloads-organizer",
        layout: "narrow",
        interactive: true,
        kicker: "FILE SYSTEM AUTOMATION",
        version: "CLI Utility",
        title: "Downloads Organizer",
        subtitle: "Lightweight Python utility for automatic file organization.",
        summary:
          "Sorts cluttered directories by file extension into predefined folders with collision-safe file moves.",
        tags: ["Python", "pathlib", "Automation", "CLI"],
        utilities: [
          {
            file: "downloads_organizer.py",
            role: "Extension-based routing",
          },
          {
            file: "safe_move_engine",
            role: "Collision-safe sorting",
          },
        ],
        repoUrl: "https://github.com/Farrr123/Downloads-Organizer",
        caseStudy: {
          overview:
            "Automatically routes PDFs, datasets, archives, and media from working directories into clearly named folders—dependency-free and safe on repeated runs.",
          problem:
            "Research PDFs, CSV datasets, archives, installers, and images pile up rapidly in download directories. Manual sorting interrupts focused work and makes reference files harder to find later.",
          stack: [
            "Python 3",
            "pathlib & shutil",
            "Extension Routing Rules",
            "Cross-Platform CLI",
          ],
          highlights: [
            "Maps files by extension into clear destination folders with minimal configuration.",
            "Collision-safe sorting handles duplicate filenames cleanly so existing files are never overwritten on repeated runs.",
            "Small, readable codebase with no external dependencies for instant execution on Linux and Windows.",
          ],
        },
      },
      {
        id: "elzero-python-archive",
        layout: "half",
        interactive: true,
        kicker: "PYTHON FOUNDATIONS",
        version: "132 Lessons",
        title: "Python Engineering Archive (Elzero Track)",
        subtitle:
          "Organized archive of 132 Python lessons and problem-solving assignments.",
        summary:
          "Documented programming foundation covering 132 Python lessons—checked with Ruff and Pylint (9+/10) before scaling into desktop applications.",
        tags: ["Python", "132 Lessons", "Problem Solving", "Pylint 9+/10"],
        utilities: [
          {
            file: "lessons_001_132/",
            role: "132-lesson curriculum",
          },
          {
            file: "code_quality_checks",
            role: "Ruff & Pylint (9+/10)",
          },
        ],
        repoUrl: "https://github.com/Farrr123/Elzero-Python-Assignments",
        caseStudy: {
          overview:
            "Collects all 132 lessons and hands-on assignments from the Elzero Python track by topic, focusing on readable syntax, core data structures, and practical file workflows.",
          problem:
            "Ad-hoc scripting without consistent practice leads to fragile code. Working through the complete track under static-analysis checks built reliable coding habits before moving into multi-module desktop apps.",
          stack: [
            "Python 3",
            "Data Structures & OOP",
            "File & Data Workflows",
            "Ruff & Pylint (9+/10)",
          ],
          highlights: [
            "Covers 132 progressive Python lessons spanning data structures, functions, file I/O, OOP, error handling, and SQLite basics.",
            "Checked with Ruff and Pylint (9+/10 across assignments) to maintain consistent readability.",
            "Organized by topic and lesson range on GitHub as a verifiable programming foundation.",
          ],
        },
      },
      {
        id: "next-in-pipeline",
        layout: "pipeline",
        interactive: false,
        kicker: "IN THE LAB",
        version: "2027 Roadmap",
        title: "Next in Pipeline",
        summary:
          "Planned 2027 projects exploring biological data processing and local-AI-assisted text preparation for offline research workflows.",
        tags: [
          "Biological Data",
          "Local AI Text Prep",
          "Offline Research",
        ],
      },
    ],

    capabilities: [
      {
        id: "engineering",
        icon: "terminal",
        title: "Data & Python Engineering",
        subtitle:
          "Tested desktop applications, practical data pipelines, and consistent code-quality practices.",
        mode: "chips",
        items: [
          "Python",
          "NumPy",
          "PySide6",
          "Tkinter",
          "SQLite",
          "CSV / Excel Automation",
          "QA Testing",
          "Git / GitHub",
          "Linux",
        ],
      },
      {
        id: "lifesciences",
        icon: "microscope",
        title: "Life Sciences & Clinical Lab Foundation",
        subtitle:
          "Undergraduate science coursework paired with hands-on clinical lab training.",
        mode: "rows",
        items: [
          {
            dynamicAcademic: true,
            title: "Faculty of Agriculture, Aswan University",
            detail:
              "Second-year undergraduate planning to specialize in Biotechnology & Bioinformatics in Year 3, building a foundation in biochemistry, molecular biology, and lab analysis.",
          },
          {
            title: "Practical Clinical Lab Training",
            detail:
              "Hands-on training in venipuncture (blood sample collection), routine urinalysis, and stool analysis workflows, with ongoing advanced training on semi-automated and automated clinical chemistry analyzers.",
          },
        ],
      },
    ],

    roadmap: [
      {
        phase: "01 · NOW",
        current: true,
        title: "Current Technical Focus",
        description:
          "Building depth in Python—NumPy, SQLite, PySide6, and automated QA testing—while shipping reliable desktop tools for cleaning and analyzing real-world datasets.",
        footnote: "Python Data Stack & Desktop Tools",
      },
      {
        phase: "02 · YEAR 3",
        current: false,
        title: "Academic Path",
        description:
          "Entering the Biotechnology & Bioinformatics specialization at the Faculty of Agriculture, Aswan University, aligning molecular biology coursework with computational analysis.",
        footnote: "Biotechnology & Bioinformatics Track",
      },
      {
        phase: "03 · UPCOMING",
        current: false,
        title: "Planned Projects",
        description:
          "Exploring offline 2027 biological data workflows and local-AI-assisted text preparation tools for literature organization and lab records.",
        footnote: "Local AI + Scientific Data Workflows",
      },
    ],

    contact: {
      eyebrow: "04 / Contact",
      heading: "Let’s build something useful.",
      description:
        "Available for Python data automation projects, desktop application development, and life sciences research collaborations.",
      copyBtn: "Copy Email",
      copiedToast: "Copied",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },

    footer: {
      copyright: "© {year} Saad Hany. Aswan, Egypt.",
      colophon: "Pure HTML · CSS · Vanilla JS",
    },
  },

  ar: {
    meta: {
      title: "سعد هاني — علوم الحياة وأدوات البيانات ببايثون",
      description:
        "طالب في علوم الحياة ومطور أدوات بيانات بلغة بايثون يخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية.",
      skipToContent: "انتقل إلى المحتوى",
      brand: "سعد هاني",
      brandAria: "سعد هاني — العودة إلى الأعلى",
      navAria: "التنقل الرئيسي",
      langToggleLabel: "EN",
      langToggleAria: "التبديل إلى اللغة الإنجليزية",
      themeToDarkAria: "التبديل إلى الوضع الداكن",
      themeToLightAria: "التبديل إلى الوضع الفاتح",
      menuToggleAria: "فتح أو إغلاق القائمة",
      closeModalAria: "إغلاق دراسة الحالة",
    },

    nav: [
      { id: "work", label: "الأعمال" },
      { id: "capabilities", label: "القدرات" },
      { id: "roadmap", label: "خارطة الطريق" },
      { id: "contact", label: "التواصل" },
    ],

    hero: {
      status: "متاح لمشاريع البيانات والتعاون البحثي",
      headline: "بناء أدوات بيانات عملية عند تقاطع علوم الحياة ولغة بايثون.",
      subtitle:
        "طالب بالفرقة الثانية بكلية الزراعة في جامعة أسوان، أخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة، وأعمل على بناء واختبار تطبيقات سطح مكتب وأدوات معالجة بيانات بلغة بايثون.",
      primaryCta: "استكشف الأعمال",
      secondaryCta: "تحميل السيرة الذاتية",
    },

    academicStages: {
      year2: {
        heroSubtitle:
          "طالب بالفرقة الثانية بكلية الزراعة في جامعة أسوان، أخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة، وأعمل على بناء واختبار تطبيقات سطح مكتب وأدوات معالجة بيانات بلغة بايثون.",
        academicDetail:
          "طالب بالفرقة الثانية يخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة، مع بناء أساس علمي في الكيمياء الحيوية والبيولوجيا الجزيئية والتحليل المعملي.",
      },
      year3: {
        heroSubtitle:
          "طالب بالفرقة الثالثة بكلية الزراعة في جامعة أسوان، متخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية، أعمل على بناء واختبار تطبيقات سطح مكتب وأدوات معالجة بيانات بلغة بايثون.",
        academicDetail:
          "طالب بالفرقة الثالثة متخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية، يجمع بين مقررات البيولوجيا الجزيئية وتحليل البيانات ببايثون والتطبيق المعملي.",
      },
      year4: {
        heroSubtitle:
          "طالب بالفرقة الرابعة بكلية الزراعة في جامعة أسوان في تخصص التكنولوجيا الحيوية والمعلوماتية الحيوية، أعمل على بناء واختبار تطبيقات سطح مكتب وأدوات معالجة بيانات علمية بلغة بايثون.",
        academicDetail:
          "طالب بالفرقة الرابعة في التكنولوجيا الحيوية والمعلوماتية الحيوية، يركّز على البيولوجيا الجزيئية التطبيقية والتحليل المعملي وسير عمل البيانات ببايثون.",
      },
      graduate: {
        heroSubtitle:
          "بكالوريوس العلوم الزراعية — تخصص التكنولوجيا الحيوية والمعلوماتية الحيوية (جامعة أسوان)، مطوّر تطبيقات سطح مكتب وأدوات معالجة بيانات علمية بلغة بايثون.",
        academicDetail:
          "بكالوريوس العلوم الزراعية — تخصص التكنولوجيا الحيوية والمعلوماتية الحيوية، يجمع بين الأساس المعملي وتطوير أدوات البيانات وتحليلها بلغة بايثون.",
      },
    },

    sections: {
      work: {
        index: "01",
        eyebrow: "الأعمال المختارة",
        title: "تطبيقات سطح المكتب وأدوات البيانات",
        lead: "أدوات بايثون لتنظيف البيانات محليًا، وإعداد تقارير واضحة، وأتمتة الملفات. افتح أي مشروع للاطلاع على دراسة الحالة التقنية.",
        viewCaseStudy: "عرض دراسة الحالة",
      },
      capabilities: {
        index: "02",
        eyebrow: "القدرات الأساسية",
        title: "المهارات التقنية والأساس العلمي",
        lead: "الجمع بين تطوير أدوات بايثون العملية ودراسة علوم الحياة والتدريب المباشر في المعامل الإكلينيكية.",
      },
      roadmap: {
        index: "03",
        eyebrow: "التركيز الحالي وخارطة الطريق",
        title: "التركيز التقني الحالي والمسار الأكاديمي",
        lead: "ربط تطوير أدوات بايثون اليوم بدراسة البيولوجيا الجزيئية ومعالجة البيانات البيولوجية مستقبلًا.",
      },
    },

    modalLabels: {
      overview: "نظرة عامة",
      problem: "المشكلة التي يعالجها",
      architecture: "البنية والتقنيات",
      highlights: "أبرز النقاط الهندسية",
      repoCta: "عرض المستودع على GitHub",
      closeCta: "إغلاق",
      fallbackNote: "معاينة محلية",
    },

    projects: [
      {
        id: "business-data-analyzer",
        layout: "featured",
        interactive: true,
        kicker: "تطبيق تحليل بيانات سطح المكتب",
        version: "v1.0.0",
        title: "Business Data Analyzer",
        subtitle: "تطبيق سطح مكتب محلي لتحليل البيانات مبني ببايثون وPySide6.",
        summary:
          "يحوّل ملفات مبيعات CSV المحلية إلى مؤشرات للإيرادات والتكلفة المعلومة وهامش الربح، وتصنيف باريتو ABC، ورسوم بيانية تفاعلية وتقارير قابلة للتصدير — مدعومًا بحزمة اختبارات تلقائية.",
        tags: ["Python", "PySide6", "تحليل باريتو ABC", "اختبارات QA", "يعمل محليًا"],
        image: "./assets/bda-preview-web.webp",
        modalImage: "./assets/bda-preview-pro.webp",
        imageAlt:
          "واجهة تطبيق Business Data Analyzer v1.0.0 وتعرض مؤشرات الإيرادات والتكلفة المعلومة وهامش الربح وتصنيف باريتو ABC والرسوم البيانية التفاعلية.",
        repoUrl: "https://github.com/Farrr123/Business-Data-Analyzer",
        caseStudy: {
          overview:
            "يعمل محليًا بالكامل عبر أربع مراحل واضحة: استيراد الملفات وربط الأعمدة، فحص الجودة، التحليل التفاعلي، وتصدير التقارير — ليمنح الأنشطة التجارية رؤية مالية دقيقة بخصوصية تامة دون منصات سحابية.",
          problem:
            "تؤدي مراجعة جداول CSV غير المتسقة يدويًا إلى تشويه تغطية التكاليف وهوامش الربح، بينما تفرض المنصات السحابية إعدادًا معقدًا ومخاوف خصوصية على السجلات المالية المحلية.",
          stack: [
            "Python 3",
            "PySide6 (Qt)",
            "حساب مؤشرات الأداء والهامش",
            "تصنيف باريتو ABC والرسوم",
            "حزمة اختبارات QA تلقائية",
          ],
          highlights: [
            "فحص التكلفة المعلومة ونسبة تغطية التكاليف يفصل السجلات المكتملة عن الصفوف الناقصة، مما يمنع تشويه هامش الربح عند نقص بيانات التكلفة.",
            "تصنيف باريتو ABC للمنتجات مع رسوم بيانية تفاعلية (المنتجات، المناطق، الاتجاه الزمني، وسائل الدفع) وتقارير جاهزة للتصدير.",
            "مدعوم بحزمة اختبارات QA تلقائية وتوثيق واضح يغطي ربط الأعمدة والحالات الحدية ودقة الحسابات.",
            "تشغيل محلي كامل على Linux وWindows دون أي إرسال خارجي للبيانات.",
          ],
        },
      },
      {
        id: "csv-data-cleaner-pro",
        layout: "wide",
        interactive: true,
        kicker: "أداة تنظيف CSV",
        version: "v3.0",
        title: "CSV Data Cleaner Pro",
        subtitle: "أداة سطح مكتب لتنظيف ملفات CSV مبنية ببايثون وTkinter.",
        summary:
          "تؤتمت إزالة التكرارات وتنظيف المسافات والتحقق من البريد الإلكتروني والرواتب، مع إخراج ملفات CSV نظيفة ومؤرخة وتقارير تدقيق نصية مفصلة.",
        tags: ["Python", "Tkinter", "التحقق من البيانات", "تقارير .txt"],
        image: "./assets/csv-cleaner-preview-web.webp",
        modalImage: "./assets/csv-cleaner-preview-pro.webp",
        imageAlt:
          "واجهة CSV Data Cleaner Pro v3.0 وتعرض خيارات التنظيف وشريط التقدم وملخص النتائج المفصل ومخرجات ملف CSV المنظف والتقرير.",
        repoUrl: "https://github.com/Farrr123/CSV-Data-Cleaner-Pro",
        caseStudy: {
          overview:
            "تعالج ملفات CSV غير المنتظمة في تشغيل واحد غير إتلافي، وتنتج ملف CSV نظيفًا ومؤرخًا إلى جانب تقرير تدقيق نصي (.txt) يوثّق كل فحص وتعديل تم إجراؤه.",
          problem:
            "تحتوي الملفات الإدارية والتشغيلية الخام عادةً على صفوف مكررة ومسافات زائدة وعناوين بريد غير صالحة وقيم رواتب غير متسقة، ويستغرق إصلاحها يدويًا وقتًا طويلًا دون سجل تدقيق واضح.",
          stack: [
            "المكتبة القياسية لبايثون",
            "واجهة Tkinter",
            "إزالة التكرار والتحقق",
            "تقارير تدقيق .txt مؤرخة",
          ],
          highlights: [
            "قواعد قابلة للتفعيل لإزالة السجلات المكررة وتنظيف المسافات وفحص صيغ البريد الإلكتروني والتحقق من قيم الرواتب والأرقام.",
            "إنتاج ملف CSV نظيف ومؤرخ مع تقرير تدقيق (.txt) يلخص الصفوف الأصلية والتكرارات المحذوفة والصفوف المعدلة والقيم غير الصالحة.",
            "آلية عمل غير إتلافية تترك ملف CSV الأصلي دون تغيير وتحفظ المخرجات في المجلد الذي يختاره المستخدم.",
            "دون أي تبعيات خارجية وقت التشغيل — خفيفة وتعمل مباشرة على تثبيت بايثون القياسي.",
          ],
        },
      },
      {
        id: "downloads-organizer",
        layout: "narrow",
        interactive: true,
        kicker: "أتمتة نظام الملفات",
        version: "CLI",
        title: "Downloads Organizer",
        subtitle: "أداة بايثون خفيفة لتنظيم الملفات تلقائيًا.",
        summary:
          "تفرز المجلدات المزدحمة حسب امتداد الملف داخل مجلدات محددة مسبقًا، مع نقل آمن يمنع تعارض الأسماء.",
        tags: ["Python", "pathlib", "الأتمتة", "CLI"],
        utilities: [
          {
            file: "downloads_organizer.py",
            role: "توجيه حسب الامتداد",
          },
          {
            file: "safe_move_engine",
            role: "فرز آمن دون استبدال",
          },
        ],
        repoUrl: "https://github.com/Farrr123/Downloads-Organizer",
        caseStudy: {
          overview:
            "توزّع ملفات PDF والبيانات والأرشيفات والوسائط من مجلدات العمل إلى مجلدات واضحة التسمية تلقائيًا، دون تبعيات خارجية وبأمان تام عند التكرار.",
          problem:
            "تتراكم الأوراق البحثية وملفات CSV والأرشيفات والصور بسرعة في مجلدات التنزيل، مما يعطّل التركيز ويصعّب الوصول إلى المراجع لاحقًا.",
          stack: [
            "Python 3",
            "pathlib & shutil",
            "قواعد فرز حسب الامتداد",
            "تشغيل عبر الطرفية",
          ],
          highlights: [
            "توزيع تلقائي للملفات حسب الامتداد داخل مجلدات واضحة بأقل قدر من الإعداد.",
            "فرز آمن يعالج تشابه الأسماء تلقائيًا حتى لا يُستبدل أي ملف موجود عند تكرار التشغيل.",
            "كود موجز وواضح دون تبعيات خارجية يعمل فورًا على Linux وWindows.",
          ],
        },
      },
      {
        id: "elzero-python-archive",
        layout: "half",
        interactive: true,
        kicker: "أساسيات بايثون",
        version: "001–132",
        title: "أرشيف هندسة بايثون (مسار الزيرو)",
        subtitle: "أرشيف مرتب يضم 132 درسًا وتطبيقًا عمليًا في بايثون.",
        summary:
          "تأسيس برمجي موثّق يغطي 132 درسًا في بايثون — مدقق بـ Ruff وPylint (9+/10) قبل الانتقال لبناء تطبيقات سطح المكتب.",
        tags: ["Python", "132 درسًا", "حل المشكلات", "Pylint 9+/10"],
        utilities: [
          {
            file: "lessons_001_132/",
            role: "منهج من 132 درسًا",
          },
          {
            file: "code_quality_checks",
            role: "Ruff وPylint (9+/10)",
          },
        ],
        repoUrl: "https://github.com/Farrr123/Elzero-Python-Assignments",
        caseStudy: {
          overview:
            "يجمع الدروس والتطبيقات العملية الـ 132 من مسار الزيرو مصنّفة حسب الموضوع، مع التركيز على وضوح الكود وهياكل البيانات والتعامل العملي مع الملفات.",
          problem:
            "الاعتماد على سكربتات متفرقة دون تدريب منهجي ينتج كودًا صعب الصيانة؛ لذا ساعد استكمال المسار مع أدوات الفحص الساكن على ترسيخ عادات برمجية مستقرة قبل بناء تطبيقات سطح المكتب.",
          stack: [
            "Python 3",
            "هياكل البيانات والبرمجة الكائنية",
            "معالجة الملفات والبيانات",
            "Ruff & Pylint (9+/10)",
          ],
          highlights: [
            "يغطي 132 درسًا متدرجًا تشمل هياكل البيانات، الدوال، الملفات، البرمجة الكائنية، معالجة الأخطاء، وأساسيات SQLite.",
            "مفحوص باستخدام Ruff وPylint بدرجة 9/10 فأعلى عبر التكليفات للحفاظ على وضوح الكود.",
            "مرتب حسب الموضوع ونطاق الدروس على GitHub كمرجع موثّق للأساس البرمجي.",
          ],
        },
      },
      {
        id: "next-in-pipeline",
        layout: "pipeline",
        interactive: false,
        kicker: "قيد البحث والتطوير",
        version: "2027",
        title: "القادم في خط التطوير",
        summary:
          "مشاريع مخططة لعام 2027 تستكشف معالجة البيانات البيولوجية وتحضير النصوص بمساعدة الذكاء الاصطناعي المحلي لدعم سير العمل البحثي دون اتصال.",
        tags: [
          "البيانات البيولوجية",
          "الذكاء الاصطناعي المحلي",
          "البحث دون اتصال",
        ],
      },
    ],

    capabilities: [
      {
        id: "engineering",
        icon: "terminal",
        title: "هندسة البيانات وبايثون",
        subtitle:
          "تطبيقات سطح مكتب مختبرة، ومعالجة عملية للبيانات، وممارسات ثابتة لجودة الكود.",
        mode: "chips",
        items: [
          "Python",
          "NumPy",
          "PySide6",
          "Tkinter",
          "SQLite",
          "أتمتة CSV وExcel",
          "اختبارات الجودة QA",
          "Git / GitHub",
          "Linux",
        ],
      },
      {
        id: "lifesciences",
        icon: "microscope",
        title: "علوم الحياة والتدريب المعملي الإكلينيكي",
        subtitle:
          "دراسة أكاديمية في علوم الحياة مقترنة بتدريب عملي مباشر في المعامل الإكلينيكية.",
        mode: "rows",
        items: [
          {
            dynamicAcademic: true,
            title: "كلية الزراعة — جامعة أسوان",
            detail:
              "طالب بالفرقة الثانية يخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة، مع بناء أساس علمي في الكيمياء الحيوية والبيولوجيا الجزيئية والتحليل المعملي.",
          },
          {
            title: "التدريب العملي في المعامل الإكلينيكية",
            detail:
              "تدريب عملي على سحب عينات الدم الوريدي، وسير عمل تحاليل البول والبراز الروتينية، مع تدريب متقدم مستمر على أجهزة الكيمياء الإكلينيكية نصف الأوتوماتيكية والأوتوماتيكية.",
          },
        ],
      },
    ],

    roadmap: [
      {
        phase: "01 · الآن",
        current: true,
        title: "التركيز التقني الحالي",
        description:
          "تعميق الخبرة في بايثون — NumPy وSQLite وPySide6 واختبارات الجودة التلقائية — مع تطوير أدوات سطح مكتب موثوقة لتنظيف البيانات الواقعية وتحليلها.",
        footnote: "أدوات بايثون وتطبيقات سطح المكتب",
      },
      {
        phase: "02 · السنة الثالثة",
        current: false,
        title: "المسار الأكاديمي",
        description:
          "الالتحاق بتخصص التكنولوجيا الحيوية والمعلوماتية الحيوية في كلية الزراعة بجامعة أسوان، وربط مقررات البيولوجيا الجزيئية بالتحليل البرمجي.",
        footnote: "مسار التكنولوجيا الحيوية والمعلوماتية الحيوية",
      },
      {
        phase: "03 · القادم",
        current: false,
        title: "مشاريع مخططة",
        description:
          "استكشاف مسارات عمل لمعالجة البيانات البيولوجية في 2027 وأدوات محلية مساعدة بالذكاء الاصطناعي لتنظيم النصوص البحثية وسجلات المعمل.",
        footnote: "الذكاء الاصطناعي المحلي + البيانات العلمية",
      },
    ],

    contact: {
      eyebrow: "04 / التواصل",
      heading: "لنعمل على أداة مفيدة.",
      description:
        "متاح لمشاريع أتمتة البيانات بلغة بايثون، وتطوير تطبيقات سطح المكتب، والتعاون البحثي في علوم الحياة.",
      copyBtn: "نسخ البريد الإلكتروني",
      copiedToast: "تم النسخ",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },

    footer: {
      copyright: "© {year} سعد هاني. أسوان، مصر.",
      colophon: "HTML · CSS · Vanilla JS",
    },
  },
};
