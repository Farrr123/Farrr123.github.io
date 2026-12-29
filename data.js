/**
 * Single Source of Truth for Saad Hany's Portfolio
 * ------------------------------------------------
 * Edit this file to update copy, links, or case studies without touching HTML.
 * Every visible string is organized under `en` and `ar`.
 */

window.PORTFOLIO_DATA = {
  shared: {
    email: "saad.hany.official@gmail.com",
    mailto:
      "mailto:saad.hany.official@gmail.com?subject=Workflow%20Automation%20%2F%20Data%20Project",
    cvUrl: "./assets/Saad-Hany-CV.pdf",
    links: {
      github: "https://github.com/Farrr123",
      linkedin: "https://www.linkedin.com/in/saad-hany-offic1al",
    },
  },

  en: {
    meta: {
      title: "Saad Hany — AI Automation & Data Systems Engineer",
      description:
        "AI Automation & Data Systems Engineer building private, production-grade Python & local AI workflows that eliminate manual invoice/order entry and turn messy business data into clean, auditable reports.",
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
      { id: "work", label: "Case Studies" },
      { id: "capabilities", label: "Capabilities" },
      { id: "roadmap", label: "Roadmap" },
      { id: "contact", label: "Contact" },
    ],

    hero: {
      status: "Available for B2B Automation & Data Projects",
      name: "Saad Hany",
      role: "AI Automation & Data Systems Engineer",
      subtitle:
        "I build private, production-grade Python & AI workflows that eliminate manual invoice/order entry and turn messy business data into clean, auditable reports — cutting manual work by up to 80% without leaking sensitive data.",
      primaryCta: "Book a 15-Min Demo",
      secondaryCta: "View Case Studies",
    },

    academicStages: {
      year2: {
        academicDetail:
          "Second-year undergraduate planning to specialize in Biotechnology & Bioinformatics in Year 3 — applying biochemistry, molecular biology, and structured lab protocols as domain grounding for healthcare and agri-biotech data workflows.",
      },
      year3: {
        academicDetail:
          "Third-year undergraduate specializing in Biotechnology & Bioinformatics — bridging molecular biology coursework with reproducible Python data systems and lab informatics.",
      },
      year4: {
        academicDetail:
          "Final-year undergraduate in Biotechnology & Bioinformatics — focusing on applied molecular biology, analytical lab protocols, and auditable scientific data pipelines.",
      },
      graduate: {
        academicDetail:
          "B.Sc. in Agricultural Sciences — Biotechnology & Bioinformatics — combining wet-lab foundations with production Python automation and biological data engineering.",
      },
    },

    sections: {
      work: {
        index: "01",
        eyebrow: "Flagship Case Studies",
        title: "Private AI & data systems shipped for real operations",
        lead: "Self-hosted local AI workflows and offline Python desktop tools designed for zero data leakage, deterministic validation, and auditable outputs. Select any system to inspect its architecture and benchmarks.",
        viewCaseStudy: "Inspect Case Study",
      },
      capabilities: {
        index: "02",
        eyebrow: "Core Capabilities",
        title: "Production automation stack & scientific domain edge",
        lead: "Combining local LLM orchestration, tested Python software, and hands-on clinical laboratory operations.",
      },
      roadmap: {
        index: "03",
        eyebrow: "Current Focus & Roadmap",
        title: "Execution focus & 2027–2028 engineering path",
        lead: "Delivering practical B2B workflow automation today while expanding into production data backends and biological data pipelines.",
      },
    },

    modalLabels: {
      metrics: "Verified Facts & Internal Benchmarks",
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
        id: "local-ai-automation-suite",
        layout: "featured",
        interactive: true,
        kicker: "PRIVATE AI & WORKFLOW AUTOMATION",
        version: "Offline-First",
        title: "Local AI Automation Suite",
        subtitle:
          "Self-hosted Private Company RAG Assistant & Arabic AI Order Extractor built with Docker, n8n, Ollama, and Qdrant.",
        summary:
          "100% offline enterprise AI suite ($0 cloud API cost) uniting a Private Company RAG Assistant with an automated Arabic Order/Invoice Extractor — powered by n8n, Ollama (qwen3.5-local), Qdrant, Docker, and deterministic validation guardrails.",
        tags: [
          "n8n",
          "Ollama",
          "Qdrant (RAG)",
          "Docker",
          "Anti-Hallucination Guardrails",
        ],
        pipeline: {
          headerLabel: "LOCAL DOCKER STACK · $0 CLOUD API",
          statusBadge: "100% Offline",
          steps: [
            {
              step: "01",
              icon: "file-text",
              title: "Unstructured PDF / Orders",
              meta: "Internal policy docs & messy Arabic messages",
            },
            {
              step: "02",
              icon: "cpu",
              title: "Local Ollama + Qdrant",
              meta: "qwen3.5-local · qwen3-embed (1024d Cosine)",
            },
            {
              step: "03",
              icon: "shield-check",
              title: "Deterministic Validation & Review",
              meta: "Score ≥ 0.30 guardrail · JSON & +20 phone checks",
            },
            {
              step: "04",
              icon: "file-spreadsheet",
              title: "Clean Excel / ERP Export",
              meta: "Grounded Q&A & dispatch-ready clean_orders.xlsx",
            },
          ],
        },
        repoUrl: "https://github.com/Farrr123/local-ai-automation-suite",
        caseStudy: {
          metrics: [
            { value: "~1.28s", label: "RAG Latency (6 GB VRAM Benchmark)" },
            { value: "$0 / mo", label: "Cloud API Cost (100% Offline)" },
            { value: "Up to 80%", label: "Less Manual Entry (Internal Benchmark)" },
            { value: "≥ 0.30", label: "Cosine Out-of-Scope Guardrail" },
          ],
          overview:
            "Bundles two production-ready local n8n workflows inside an isolated Docker Compose stack: (1) a Private Company RAG Assistant that indexes internal HR, pricing, and shipping documents into Qdrant for instant grounded Q&A, and (2) an AI Order Extractor that converts messy Arabic WhatsApp/Facebook order messages into validated Excel workbooks.",
          problem:
            "Operations teams lose hours copying typo-heavy customer orders into spreadsheets and repeatedly answering internal policy questions — yet cannot upload confidential pricing sheets or customer phone numbers to third-party cloud LLM APIs.",
          stack: [
            "Docker Compose",
            "n8n Orchestration",
            "Ollama (qwen3.5-local & qwen3-embed)",
            "Qdrant (1024d Cosine)",
            "Deterministic JS / Python Validation",
          ],
          highlights: [
            "Private Company RAG Assistant chunks internal docs (chunkSize 400, overlap 80), retrieves via Qdrant 1024-dim cosine search, and enforces a similarity threshold (score >= 0.30) plus temperature 0.1 prompts so out-of-scope queries trigger an exact escalation phrase instead of hallucinated figures.",
            "AI Order Extractor parses mixed Arabic-Indic numerals, product quantities, prices, and cities into a strict JSON array, applies regex guards and +20 Egyptian phone normalization, and exports dispatch-ready clean_orders.xlsx.",
            "Benchmarked on a 6 GB VRAM workstation achieving ~1.28s end-to-end RAG latency (~0.85s LLM generation) with zero per-token API fees.",
            "Strict data sovereignty: Docker enforces N8N_RESTRICT_FILE_ACCESS_TO=/files with zero external telemetry or cloud transmission.",
          ],
        },
      },
      {
        id: "business-data-analyzer",
        layout: "half",
        interactive: true,
        kicker: "DESKTOP ANALYTICS & QA SUITE",
        version: "v1.0.0",
        title: "Business Data Analyzer",
        subtitle:
          "Offline desktop financial analytics suite built with Python and PySide6.",
        summary:
          "Turns local sales CSVs into revenue, Known-Cost, and profit-margin KPIs, Pareto ABC rankings, interactive charts, and exportable reports — backed by a 152-test automated QA suite on Linux & Windows.",
        tags: ["Python", "PySide6", "152 QA Tests", "Pareto ABC", "Offline"],
        image: "./assets/bda-preview-web.webp",
        modalImage: "./assets/bda-preview-pro.webp",
        imageAlt:
          "Business Data Analyzer v1.0.0 desktop interface displaying revenue, known cost, profit margin KPIs, Pareto ABC product table, and interactive charts.",
        repoUrl: "https://github.com/Farrr123/Business-Data-Analyzer",
        caseStudy: {
          metrics: [
            { value: "152", label: "Automated QA Tests" },
            { value: "100%", label: "Offline · Zero Cloud Telemetry" },
            { value: "4 Stages", label: "Import · Clean · Analyze · Export" },
            { value: "Win / Linux", label: "Cross-Platform Desktop" },
          ],
          overview:
            "Runs entirely locally through four clear stages — Import & Column Mapping, Quality & Clean, Insights, and Export — giving finance and operations teams private financial clarity without fragile spreadsheets or cloud BI subscriptions.",
          problem:
            "Manual spreadsheet reconciliation across inconsistent CSV exports silently skews cost coverage and profit margins, while cloud BI dashboards add setup friction and privacy exposure for sensitive local sales records.",
          stack: [
            "Python 3",
            "PySide6 (Qt)",
            "152-Test Automated QA Suite",
            "Known-Cost & Pareto ABC Engine",
            "Linux & Windows Packaging",
          ],
          highlights: [
            "Backed by a 152-test automated QA suite and technical documentation verifying schema mapping, ingestion edge cases, and deterministic calculation integrity.",
            "Known-Cost & cost-coverage integrity checks explicitly separate complete cost records from missing rows, preventing distorted profit margins when cost data is incomplete.",
            "Pareto ABC product rankings paired with interactive charts (Products, Regions, Trend, Payments) and exportable summary reports.",
            "100% offline execution on Linux and Windows with zero external data transmission.",
          ],
        },
      },
      {
        id: "csv-data-cleaner-pro",
        layout: "half",
        interactive: true,
        kicker: "AUDITABLE DATA HYGIENE ENGINE",
        version: "v3.0",
        title: "CSV Data Cleaner Pro",
        subtitle:
          "Zero-dependency, non-destructive CSV hygiene engine built with Python and Tkinter.",
        summary:
          "Auditable desktop cleaning engine for deduplication, whitespace trimming, and email/salary validation — generating clean timestamped CSV outputs alongside detailed .txt audit trails.",
        tags: ["Python", "Tkinter", "Zero Dependencies", ".txt Audit Trail"],
        image: "./assets/csv-cleaner-preview-web.webp",
        modalImage: "./assets/csv-cleaner-preview-pro.webp",
        imageAlt:
          "CSV Data Cleaner Pro v3.0 desktop interface showing cleaning toggles, progress indicator, and detailed run summary with cleaned CSV and report outputs.",
        repoUrl: "https://github.com/Farrr123/CSV-Data-Cleaner-Pro",
        caseStudy: {
          metrics: [
            { value: "0 Deps", label: "Python Standard Library Only" },
            { value: "100%", label: "Non-Destructive Source Safety" },
            { value: ".txt Log", label: "Deterministic Audit Trail" },
            { value: "4 Rules", label: "Dedup · Trim · Email · Salary" },
          ],
          overview:
            "Processes messy administrative and operational CSV exports in a single non-destructive run, writing a clean timestamped CSV alongside a human-readable plain-text (.txt) audit trail documenting every check and modification.",
          problem:
            "Raw operational CSV exports routinely contain duplicate rows, stray whitespace, invalid emails, and malformed salary fields. Fixing them manually in spreadsheets is slow, error-prone, and leaves no verifiable audit log.",
          stack: [
            "Python Standard Library",
            "Tkinter Desktop GUI",
            "Deduplication & Field Validation",
            "Timestamped .txt Audit Reports",
          ],
          highlights: [
            "Zero third-party runtime dependencies — portable and ready to run on standard Python installations across restricted office machines.",
            "Non-destructive workflow leaves the source CSV completely untouched and writes timestamped outputs to a user-selected folder.",
            "Automatically produces a deterministic .txt audit trail summarizing original rows, removed duplicates, modified records, and flagged anomalies.",
            "Configurable rule toggles for deduplication, whitespace trimming, email syntax checks, and salary/numeric validation.",
          ],
        },
      },
    ],

    capabilities: [
      {
        id: "engineering",
        icon: "terminal",
        title: "AI Automation & Data Systems",
        subtitle:
          "Private local LLM workflows, tested Python desktop tools, and auditable data pipelines.",
        mode: "chips",
        items: [
          "Python",
          "Local LLMs (Ollama)",
          "n8n Automation",
          "Qdrant (RAG)",
          "Docker",
          "PySide6",
          "NumPy",
          "SQL / SQLite",
          "Automated QA Testing",
          "Linux & Windows",
        ],
      },
      {
        id: "lifesciences",
        icon: "microscope",
        title: "Domain Edge: Life Sciences & Lab Ops",
        subtitle:
          "Real wet-lab and clinical operations context for healthcare and agri-biotech data workflows.",
        mode: "rows",
        items: [
          {
            dynamicAcademic: true,
            title: "Faculty of Agriculture, Aswan University",
            detail:
              "Second-year undergraduate planning to specialize in Biotechnology & Bioinformatics in Year 3 — applying biochemistry, molecular biology, and structured lab protocols as domain grounding for healthcare and agri-biotech data workflows.",
          },
          {
            title: "Practical Clinical Lab Operations",
            detail:
              "Hands-on clinical lab training in venipuncture (blood sample collection), routine urinalysis, and stool analysis workflows, with ongoing advanced training on semi-automated and automated clinical chemistry analyzers.",
          },
        ],
      },
    ],

    roadmap: [
      {
        phase: "01 · NOW",
        current: true,
        title: "B2B Workflow Automation & Private AI Systems",
        description:
          "Delivering self-hosted document/order extraction workflows, offline data integrity tools, and reliable cross-platform deployments on Windows and Linux.",
        footnote: "Document/Order Extraction · Windows & Linux Deployment",
      },
      {
        phase: "02 · 2027",
        current: false,
        title: "Production Data Engineering & AI Evaluation",
        description:
          "Expanding into FastAPI service backends, PostgreSQL data stores, and automated field-level accuracy benchmarking for local LLM extraction pipelines.",
        footnote: "FastAPI · PostgreSQL · Field-Level Evaluation",
      },
      {
        phase: "03 · 2027–2028",
        current: false,
        title: "Biotechnology, Bioinformatics & Lab Systems",
        description:
          "Advancing through Year 3–4 Biotechnology & Bioinformatics specialization to build reproducible biological and clinical laboratory data pipelines.",
        footnote: "Year 3–4 Specialization · Reproducible Lab Pipelines",
      },
    ],

    contact: {
      eyebrow: "04 / Contact",
      heading: "Book a 15-minute workflow demo.",
      description:
        "Share your manual spreadsheet, invoice/order entry, or private document workflow — I’ll show you a working local prototype or automation plan.",
      sendEmailBtn: "Send Email",
      copyBtn: "Copy Email",
      copiedToast: "Copied",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      cvLabel: "Download CV",
    },

    footer: {
      copyright: "© {year} Saad Hany. Aswan, Egypt.",
      colophon: "Pure HTML · CSS · Vanilla JS",
    },
  },

  ar: {
    meta: {
      title: "سعد هاني — مهندس أتمتة بالذكاء الاصطناعي وأنظمة البيانات",
      description:
        "مهندس أتمتة بالذكاء الاصطناعي وأنظمة البيانات — أبني أنظمة بايثون وذكاء اصطناعي محلية موثوقة تلغي الإدخال اليدوي للفواتير والطلبات وتحوّل بيانات الشركات إلى تقارير نظيفة قابلة للتدقيق.",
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
      { id: "work", label: "دراسات الحالة" },
      { id: "capabilities", label: "القدرات" },
      { id: "roadmap", label: "خارطة الطريق" },
      { id: "contact", label: "التواصل" },
    ],

    hero: {
      status: "متاح لمشاريع الأتمتة وهندسة البيانات للشركات",
      name: "سعد هاني",
      role: "مهندس أتمتة بالذكاء الاصطناعي وأنظمة البيانات",
      subtitle:
        "أبني أنظمة بايثون وذكاء اصطناعي محلية موثوقة تلغي الإدخال اليدوي للفواتير والطلبات، وتحوّل بيانات الشركات غير المنظمة إلى تقارير نظيفة قابلة للتدقيق — مما يقلل العمل اليدوي حتى 80% دون تسريب أي بيانات حساسة.",
      primaryCta: "احجز عرضاً مجانياً (15 دقيقة)",
      secondaryCta: "استكشف دراسات الحالة",
    },

    academicStages: {
      year2: {
        academicDetail:
          "طالب بالفرقة الثانية يخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة — مما يمنحني خلفية علمية عملية لخدمة أنظمة بيانات الرعاية الصحية والتكنولوجيا الحيوية الزراعية.",
      },
      year3: {
        academicDetail:
          "طالب بالفرقة الثالثة متخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية — أربط بين البيولوجيا الجزيئية وبناء أنظمة البيانات القابلة للتكرار ومعلوماتية المعامل.",
      },
      year4: {
        academicDetail:
          "طالب بالفرقة الرابعة في التكنولوجيا الحيوية والمعلوماتية الحيوية — أركّز على البيولوجيا الجزيئية التطبيقية وخطوط معالجة البيانات المعملية القابلة للتدقيق.",
      },
      graduate: {
        academicDetail:
          "بكالوريوس العلوم الزراعية — تخصص التكنولوجيا الحيوية والمعلوماتية الحيوية — يجمع بين الخلفية المعملية وهندسة أتمتة بايثون وأنظمة البيانات الحيوية.",
      },
    },

    sections: {
      work: {
        index: "01",
        eyebrow: "دراسات الحالة الرئيسية",
        title: "أنظمة ذكاء اصطناعي محلي وبيانات جاهزة للتشغيل الفعلي",
        lead: "سير عمل ذكاء اصطناعي مستضاف محليًا وأدوات سطح مكتب ببايثون مصممة لخصوصية كاملة، وتحقق حتمي من البيانات، ومخرجات قابلة للتدقيق. اختر أي نظام لاستعراض بنيته ومؤشراته.",
        viewCaseStudy: "عرض دراسة الحالة",
      },
      capabilities: {
        index: "02",
        eyebrow: "القدرات الأساسية",
        title: "منظومة الأتمتة الإنتاجية والميزة التخصصية",
        lead: "الجمع بين تشغيل النماذج اللغوية المحلية، وبرمجيات بايثون المختبرة، والخبرة المباشرة في العمليات المعملية.",
      },
      roadmap: {
        index: "03",
        eyebrow: "التركيز الحالي وخارطة الطريق",
        title: "مسار التنفيذ والتطوير الهندسي 2027–2028",
        lead: "تسليم أنظمة أتمتة عملية للشركات اليوم، بالتوازي مع التوسع نحو هندسة البيانات الإنتاجية وأنظمة المعامل والمعلوماتية الحيوية.",
      },
    },

    modalLabels: {
      metrics: "حقائق موثقة ومؤشرات قياس داخلية",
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
        id: "local-ai-automation-suite",
        layout: "featured",
        interactive: true,
        kicker: "أتمتة الشركات والذكاء الاصطناعي المحلي",
        version: "Offline-First",
        title: "Local AI Automation Suite",
        subtitle:
          "مساعد RAG خاص بملفات الشركات ومستخرج طلبات عربي بالذكاء الاصطناعي مبنيان بـ Docker وn8n وOllama وQdrant.",
        summary:
          "منظومة ذكاء اصطناعي محلية بالكامل (بتكلفة API سحابية 0$) تجمع بين مساعد معرفة خاص بالشركات (Private RAG) ومستخرج تلقائي للطلبات والفواتير العربية — باستخدام n8n وOllama وQdrant وDocker وضوابط تحقق حتمية.",
        tags: [
          "n8n",
          "Ollama",
          "Qdrant (RAG)",
          "Docker",
          "ضوابط منع الهلوسة",
        ],
        pipeline: {
          headerLabel: "بيئة DOCKER محلية · تكلفة سحابية 0$",
          statusBadge: "100% محلي",
          steps: [
            {
              step: "01",
              icon: "file-text",
              title: "ملفات PDF وطلبات غير منظمة",
              meta: "وثائق السياسات ورسائل الطلبات العربية",
            },
            {
              step: "02",
              icon: "cpu",
              title: "Ollama المحلي + Qdrant",
              meta: "qwen3.5-local · تضمين 1024 بُعد (Cosine)",
            },
            {
              step: "03",
              icon: "shield-check",
              title: "تحقق حتمي وضوابط مراجعة",
              meta: "عتبة تشابه ≥ 0.30 · فحص JSON وتوحيد +20",
            },
            {
              step: "04",
              icon: "file-spreadsheet",
              title: "تصدير Excel / ERP نظيف",
              meta: "إجابات موثقة وملف clean_orders.xlsx جاهز",
            },
          ],
        },
        repoUrl: "https://github.com/Farrr123/local-ai-automation-suite",
        caseStudy: {
          metrics: [
            { value: "~1.28s", label: "زمن استجابة RAG (قياس داخلي 6GB VRAM)" },
            { value: "$0 / mo", label: "تكلفة API سحابية (محلي 100%)" },
            { value: "حتى 80%", label: "تقليل الإدخال اليدوي (قياس داخلي)" },
            { value: "≥ 0.30", label: "عتبة منع الهلوسة خارج النطاق" },
          ],
          overview:
            "يضم سيرَيْ عمل جاهزين للتشغيل المحلي داخل بيئة Docker Compose معزولة: (1) مساعد RAG خاص بالشركات يفهرس سياسات الأسعار والموارد البشرية والشحن في Qdrant للإجابة الفورية الموثقة، و(2) مستخرج طلبات بالذكاء الاصطناعي يحوّل رسائل واتساب وفيسبوك العربية غير المنظمة إلى ملفات Excel جاهزة للشحن.",
          problem:
            "تهدر فرق التشغيل ساعات يوميًا في نسخ الطلبات المليئة بالأخطاء الإملائية إلى الجداول والرد المتكرر على استفسارات السياسات الداخلية — دون إمكانية رفع قوائم الأسعار أو أرقام العملاء إلى خدمات الذكاء الاصطناعي السحابية.",
          stack: [
            "Docker Compose",
            "n8n للأتمتة",
            "Ollama (qwen3.5-local & qwen3-embed)",
            "Qdrant (1024d Cosine)",
            "ضوابط تحقق حتمية بـ JS وPython",
          ],
          highlights: [
            "يقسم مساعد RAG مستندات الشركة (chunkSize 400، تداخل 80) ويسترجعها عبر Qdrant مع فلتر تشابه (score >= 0.30) وحرارة 0.1 بحيث تفعّل الأسئلة خارج النطاق عبارة تصعيد رسمية بدل اختلاق الأسعار.",
            "يستخرج AI Order Extractor الأرقام العربية والكميات والأسعار والمدن إلى مصفوفة JSON صارمة، ويطبّق فحص Regex وتوحيد أرقام الهواتف المصرية بصيغة +20 ثم يصدّر clean_orders.xlsx.",
            "تم قياسه على جهاز بذاكرة رسومية 6 GB VRAM بزمن استجابة ~1.28 ثانية شاملة (~0.85 ثانية لتوليد النموذج) دون أي رسوم شهرية.",
            "عزل صارم للبيانات: تفرض إعدادات Docker تقييد الوصول للملفات على مجلد /files فقط دون أي إرسال خارجي.",
          ],
        },
      },
      {
        id: "business-data-analyzer",
        layout: "half",
        interactive: true,
        kicker: "تحليل مالي وحزمة اختبارات QA",
        version: "v1.0.0",
        title: "Business Data Analyzer",
        subtitle: "تطبيق سطح مكتب محلي لتحليل المبيعات مبني ببايثون وPySide6.",
        summary:
          "يحوّل ملفات مبيعات CSV المحلية إلى مؤشرات الإيرادات والتكلفة المعلومة وهامش الربح، وتصنيف باريتو ABC، ورسوم بيانية تفاعلية — مدعومًا بـ 152 اختبار QA تلقائي على Linux وWindows.",
        tags: ["Python", "PySide6", "152 اختبار QA", "تحليل باريتو ABC", "محلي"],
        image: "./assets/bda-preview-web.webp",
        modalImage: "./assets/bda-preview-pro.webp",
        imageAlt:
          "واجهة تطبيق Business Data Analyzer v1.0.0 وتعرض مؤشرات الإيرادات والتكلفة المعلومة وهامش الربح وتصنيف باريتو ABC والرسوم البيانية التفاعلية.",
        repoUrl: "https://github.com/Farrr123/Business-Data-Analyzer",
        caseStudy: {
          metrics: [
            { value: "152", label: "اختبار QA تلقائي" },
            { value: "100%", label: "محلي دون إرسال بيانات" },
            { value: "4 مراحل", label: "استيراد · فحص · تحليل · تصدير" },
            { value: "Win / Linux", label: "تطبيق سطح مكتب متعدد المنصات" },
          ],
          overview:
            "يعمل محليًا بالكامل عبر أربع مراحل واضحة: استيراد الملفات وربط الأعمدة، فحص الجودة والتنظيف، التحليل التفاعلي، وتصدير التقارير — ليمنح فرق التشغيل والمالية رؤية دقيقة دون جداول هشة أو اشتراكات سحابية.",
          problem:
            "تؤدي مراجعة جداول CSV غير المتسقة يدويًا إلى تشويه تغطية التكاليف وهوامش الربح، بينما تفرض منصات BI السحابية تعقيدًا ومخاطر خصوصية على السجلات المالية الحساسة.",
          stack: [
            "Python 3",
            "PySide6 (Qt)",
            "حزمة 152 اختبار QA تلقائي",
            "محرك التكلفة المعلومة وباريتو ABC",
            "دعم Linux وWindows",
          ],
          highlights: [
            "مدعوم بـ 152 اختبار QA تلقائي وتوثيق تقني يغطي ربط الأعمدة والحالات الحدية ودقة الحسابات المالية.",
            "فحص التكلفة المعلومة ونسبة التغطية يفصل السجلات المكتملة عن الصفوف الناقصة، مما يمنع تضليل هامش الربح.",
            "تصنيف باريتو ABC للمنتجات مع رسوم بيانية تفاعلية (المنتجات، المناطق، الاتجاه الزمني، وسائل الدفع) وتقارير قابلة للتصدير.",
            "تشغيل محلي 100% على Linux وWindows دون أي اتصال خارجي.",
          ],
        },
      },
      {
        id: "csv-data-cleaner-pro",
        layout: "half",
        interactive: true,
        kicker: "محرك تنقية وتدقيق البيانات",
        version: "v3.0",
        title: "CSV Data Cleaner Pro",
        subtitle:
          "محرك تنقية CSV غير إتلافي ودون تبعيات خارجية مبني ببايثون وTkinter.",
        summary:
          "أداة سطح مكتب قابلة للتدقيق لإزالة التكرارات وتنظيف المسافات والتحقق من البريد الإلكتروني والرواتب — تُنتج ملفات CSV نظيفة ومؤرخة إلى جانب تقارير تدقيق مفصلة بصيغة .txt.",
        tags: ["Python", "Tkinter", "دون تبعيات", "سجل تدقيق .txt"],
        image: "./assets/csv-cleaner-preview-web.webp",
        modalImage: "./assets/csv-cleaner-preview-pro.webp",
        imageAlt:
          "واجهة CSV Data Cleaner Pro v3.0 وتعرض خيارات التنظيف وشريط التقدم وملخص النتائج المفصل ومخرجات ملف CSV المنظف والتقرير.",
        repoUrl: "https://github.com/Farrr123/CSV-Data-Cleaner-Pro",
        caseStudy: {
          metrics: [
            { value: "0 تبعيات", label: "المكتبة القياسية لبايثون فقط" },
            { value: "100%", label: "سير عمل غير إتلافي للأصل" },
            { value: "سجل .txt", label: "تقرير تدقيق حتمي لكل تشغيل" },
            { value: "4 قواعد", label: "تكرار · مسافات · بريد · رواتب" },
          ],
          overview:
            "يعالج ملفات CSV الإدارية والتشغيلية في تشغيل واحد غير إتلافي، ويُخرج ملف CSV نظيفًا ومؤرخًا إلى جانب تقرير تدقيق نصي (.txt) يوثق كل فحص وتعديل تم إجراؤه.",
          problem:
            "تحتوي ملفات التصدير التشغيلية باستمرار على صفوف مكررة ومسافات زائدة وعناوين بريد غير صالحة وقيم رواتب مشوهة، وتنظيفها يدويًا يستهلك الوقت دون أثر تدقيق قابل للمراجعة.",
          stack: [
            "المكتبة القياسية لبايثون",
            "واجهة Tkinter",
            "إزالة التكرار والتحقق من الحقول",
            "تقارير تدقيق .txt مؤرخة",
          ],
          highlights: [
            "دون أي تبعيات خارجية وقت التشغيل — خفيف وقابل للعمل فورًا على أجهزة الشركات المقيدة.",
            "آلية غير إتلافية تحافظ على ملف CSV الأصلي دون تعديل وتكتب المخرجات المؤرخة في المجلد المختار.",
            "توليد تلقائي لسجل تدقيق (.txt) يلخص الصفوف الأصلية والتكرارات المحذوفة والسجلات المعدلة والقيم غير الصالحة.",
            "قواعد قابلة للتفعيل والتعطيل لإزالة التكرارات وتنظيف المسافات وفحص صيغ البريد الإلكتروني والتحقق من الرواتب.",
          ],
        },
      },
    ],

    capabilities: [
      {
        id: "engineering",
        icon: "terminal",
        title: "أتمتة الذكاء الاصطناعي وأنظمة البيانات",
        subtitle:
          "سير عمل نماذج لغوية محلية، وأدوات بايثون مختبرة، وخطوط بيانات قابلة للتدقيق.",
        mode: "chips",
        items: [
          "Python",
          "Local LLMs (Ollama)",
          "n8n Automation",
          "Qdrant (RAG)",
          "Docker",
          "PySide6",
          "NumPy",
          "SQL / SQLite",
          "اختبارات QA تلقائية",
          "Linux & Windows",
        ],
      },
      {
        id: "lifesciences",
        icon: "microscope",
        title: "الميزة التخصصية: علوم الحياة والعمليات المعملية",
        subtitle:
          "فهم مباشر لسير العمل المعملي والإكلينيكي لخدمة بيانات الرعاية الصحية والتكنولوجيا الحيوية.",
        mode: "rows",
        items: [
          {
            dynamicAcademic: true,
            title: "كلية الزراعة — جامعة أسوان",
            detail:
              "طالب بالفرقة الثانية يخطط للتخصص في التكنولوجيا الحيوية والمعلوماتية الحيوية في الفرقة الثالثة — مما يمنحني خلفية علمية عملية لخدمة أنظمة بيانات الرعاية الصحية والتكنولوجيا الحيوية الزراعية.",
          },
          {
            title: "العمليات والتدريب المعملي الإكلينيكي",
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
        title: "أتمتة سير عمل الشركات وأنظمة الذكاء الاصطناعي المحلي",
        description:
          "تنفيذ أنظمة استخراج الطلبات والمستندات، وأدوات سلامة البيانات المحلية، ونشر موثوق على أنظمة Windows وLinux.",
        footnote: "استخراج الطلبات والمستندات · نشر Windows وLinux",
      },
      {
        phase: "02 · 2027",
        current: false,
        title: "هندسة البيانات الإنتاجية وتقييم الذكاء الاصطناعي",
        description:
          "التوسع نحو خدمات FastAPI وقواعد بيانات PostgreSQL وبناء اختبارات قياس آلية لدقة الاستخراج على مستوى الحقول.",
        footnote: "FastAPI · PostgreSQL · قياس دقة الحقول",
      },
      {
        phase: "03 · 2027–2028",
        current: false,
        title: "التكنولوجيا الحيوية والمعلوماتية الحيوية وأنظمة المعامل",
        description:
          "التعمق خلال الفرقتين الثالثة والرابعة في التكنولوجيا الحيوية والمعلوماتية الحيوية لبناء خطوط بيانات حيوية ومعملية قابلة للتكرار.",
        footnote: "تخصص الفرقة 3–4 · خطوط بيانات معملية قابلة للتكرار",
      },
    ],

    contact: {
      eyebrow: "04 / التواصل",
      heading: "احجز عرضاً عملياً خلال 15 دقيقة.",
      description:
        "شاركني سير العمل اليدوي في جداولك أو إدخال الطلبات والفواتير أو مستندات شركتك — وسأعرض لك نموذجاً محلياً عملياً أو خطة أتمتة واضحة.",
      sendEmailBtn: "أرسل بريداً إلكترونياً",
      copyBtn: "نسخ البريد الإلكتروني",
      copiedToast: "تم النسخ",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      cvLabel: "السيرة الذاتية",
    },

    footer: {
      copyright: "© {year} سعد هاني. أسوان، مصر.",
      colophon: "HTML · CSS · Vanilla JS",
    },
  },
};
