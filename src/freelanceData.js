export const freelanceProjects = [
  {
    id: "ashrith-app-store",
    title: "Ashrith_Store — App Distribution & Release Platform",
    client: "Ashrith Labs (Live Platform)",
    period: "Dec 2026",
    statusBadge: "Live Storefront & Backend",
    category: "Platform & Services",
    tags: ["App Store", "Java 21", "Spring Boot 3.4", "React 19", "Webhooks", "Vercel"],
    description: "Full-stack personal application marketplace & release automation service built with Java 21, Spring Boot 3.4, Neon PostgreSQL, and React 19 — distributing Android APKs, desktop installers, and live web apps with automated GitHub & deployment webhooks.",
    problemSolved: {
      challenge: "Distributing mobile APKs, desktop binaries, and live web deployments across multiple repositories without a centralized storefront, automated release sync, or update detection.",
      solution: "Built an end-to-end software distribution platform combining HMAC-SHA256 GitHub/Vercel/Render webhook ingestion, SSRF-safe asset download streaming, SemVer version rollback, and a liquid-glass React 19 marketplace.",
      outcome: "Live production storefront at app-store-frontend-sigma.vercel.app powering automated release publishing, platform-aware downloads, and real-time Update Center tracking."
    },
    highlights: [
      "Distributes Android (APK/AAB), Windows/Desktop installers, and Vercel/Render web apps with privacy-safe download analytics",
      "Automated GitHub Releases + Vercel/Render/Netlify webhook sync via HMAC-SHA256 verification and Flyway PostgreSQL migrations",
      "Liquid-glass React 19 storefront with Featured Spotlight, Search/Categories, Library, Update Center & JWT Admin Console"
    ],
    tech: ["Java 21", "Spring Boot 3.4", "React 19", "TypeScript", "PostgreSQL", "Flyway", "GitHub Webhooks", "Vercel"],
    images: [
      "./assets/project-app-store.webp",
      "./assets/project-app-store-dev.webp"
    ],
    imageLabels: [
      "App Storefront UI",
      "💡 Problem Solved"
    ],
    github: "https://github.com/ashrithBalaji456/App_Store_Backend",
    live: "https://app-store-frontend-sigma.vercel.app/"
  },
  {
    id: "3d-knowledge-library",
    title: "3D Interactive Digital Knowledge Library",
    client: "Ashrith Balaji (Continuous Integration)",
    period: "2026 - Present",
    statusBadge: "Continuous Dev & CI/CD",
    category: "3D Web Application",
    tags: ["Freelance", "3D Web", "Three.js", "React 19", "TypeScript", "Tailwind CSS v4"],
    description: "Architected an interactive 3D digital virtual library in the browser built with React 19, Three.js, React Three Fiber, and Zustand, featuring client-side PDF document parsing and ZIP archive handling without a backend.",
    problemSolved: {
      challenge: "Providing an immersive spatial exploration experience for digital documents and learning resources while handling heavy PDF rendering and archive unpacking entirely client-side without costly server infrastructure.",
      solution: "Engineered a high-performance 3D scene with Three.js, React Three Fiber, and Drei, integrated PDF.js and JSZip for offline document reading and archive unpacking, and orchestrated state with Zustand on a Vite + TypeScript foundation with Oxlint code quality validation.",
      outcome: "Delivered a zero-latency, 100% client-driven 3D virtual knowledge repository capable of opening documents and archives directly in the browser."
    },
    highlights: [
      "Built a 3D interactive digital library using React, TypeScript, Three.js and React Three Fiber, letting users explore a virtual library in the browser",
      "Added in-browser PDF and archive handling with PDF.js and JSZip, so users can open and process documents without a backend",
      "Managed app state with Zustand and built a responsive UI with Tailwind CSS v4, on a Vite + TypeScript setup with Oxlint for code quality"
    ],
    tech: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "@react-three/drei", "Zustand", "Tailwind CSS v4", "PDF.js", "JSZip", "Lucide React", "Vite", "Oxlint"],
    image: "./assets/project-3d-library-1.webp",
    images: [
      "./assets/project-3d-library-1.webp",
      "./assets/project-3d-library-2.webp",
      "./assets/project-3d-library-3.webp"
    ],
    imageLabels: [
      "3D Virtual Library",
      "Interactive 3D Bookshelf",
      "PDF & JSZip Doc Reader"
    ],
    github: "https://github.com/ashrithBalaji456/Knowledge_Library",
    live: null
  },
  {
    id: "shashank-portfolio",
    title: "Shashank Kudha - Java Backend Developer Portfolio",
    client: "Shashank Kudha",
    period: "2026",
    category: "Freelance Portfolio",
    tags: ["Freelance", "Portfolio", "Java", "Spring Boot", "PostgreSQL"],
    description: "Designed and engineered a high-performance developer portfolio for Java Backend Engineer Shashank Kudha, showcasing RESTful APIs, Spring Data JPA, Hibernate, PostgreSQL databases, and layered architecture.",
    problemSolved: {
      challenge: "Creating a distinct, professional personal brand portfolio that highlights Java, Spring Boot, and PostgreSQL backend expertise with interactive UI components.",
      solution: "Built a customized glassmorphic web application featuring mission control telemetry, database & REST API status badges, project showcases, and responsive layout.",
      outcome: "Delivered an authoritative backend developer portfolio with instant resume access, high performance, and smooth responsiveness."
    },
    highlights: [
      "Cosmic glassmorphic layout featuring Java, Spring Boot & PostgreSQL telemetry badges",
      "Showcases layered MVC architecture, JPA/Hibernate mappings, and Postman API testing",
      "Optimized for high-speed page loads, smooth scroll animations, and cross-device responsiveness"
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "REST APIs", "Postman"],
    image: "./assets/project-shashank-portfolio.webp",
    github: "https://github.com/ashrithBalaji456/Shashank_Portfolio",
    live: "https://ashrithbalaji456.github.io/Shashank_Portfolio/"
  },
  {
    id: "kamal-portfolio",
    title: "Kamal Nath - Backend & AI Systems Portfolio",
    client: "Kamal Nath",
    period: "2026",
    category: "Freelance Portfolio",
    tags: ["Freelance", "Portfolio", "React", "Java", "Spring Boot", "Vercel"],
    description: "Designed and engineered a high-performance portfolio for Kamal Nath, Java & Spring Boot engineer specializing in REST APIs, resilient microservices, and LLM evaluation pipelines.",
    problemSolved: {
      challenge: "Presenting complex backend engineering depth, DSA problem achievements (400+ solved), and LLM evaluation workflows with high-impact visual design.",
      solution: "Built an interactive cosmic glassmorphic portfolio featuring custom portrait badges, audio intros, project showcases, and seamless Vercel cloud deployment.",
      outcome: "Delivered an authoritative developer portfolio with 100% lighthouse performance, responsive layout, and instant contact routing."
    },
    highlights: [
      "Cosmic glassmorphic layout featuring interactive coding proof telemetry (400+ DSA problems)",
      "Integrated audio self-introduction, Spring Boot backend skills matrix, and project showcases",
      "Deployed on Vercel edge deployment for high availability, fast response, and mobile optimization"
    ],
    tech: ["Java", "Spring Boot", "React.js", "JavaScript", "CSS3", "LLM Evaluation", "Vercel"],
    image: "./assets/project-kamal-portfolio.webp",
    github: "https://github.com/ashrithBalaji456/kamal_Portfolio",
    live: "https://kamal-portfolio-alpha.vercel.app/"
  },
  {
    id: "venkatesh-portfolio",
    title: "Venkatesh (Venkateswarlu) - Backend & Spring Boot Systems Portfolio",
    client: "Venkateswarlu",
    period: "2026",
    category: "Freelance Portfolio",
    tags: ["Freelance", "Portfolio", "Java", "Spring Boot", "PostgreSQL", "Vercel"],
    description: "Designed and developed a sleek, modern portfolio for Java Backend & Spring Boot Systems Developer Venkateswarlu, highlighting robust REST APIs, layered microservices architectures, and high-performance database solutions with PostgreSQL & Spring Data JPA.",
    problemSolved: {
      challenge: "Creating a focused, minimalist yet modern portfolio to highlight backend systems architecture, layered microservice design, and PostgreSQL database performance.",
      solution: "Engineered a responsive web application featuring custom hero audio integration, instant project navigation, resume downloads, and continuous deployment on Vercel.",
      outcome: "Delivered an elegant, high-converting portfolio with smooth transitions and sub-second load times."
    },
    highlights: [
      "Minimalist modern design with interactive audio self-introduction and clean typography",
      "Showcases Java, Spring Boot, layered microservices architectures, and PostgreSQL database solutions",
      "Deployed on Vercel with mobile-first responsiveness and instant resume access"
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "REST APIs", "React", "Vercel"],
    image: "./assets/project-venkatesh-portfolio.webp",
    github: "https://github.com/ashrithBalaji456/Venkatesh_portfolio",
    live: "https://venkateshportfolio-chi.vercel.app/"
  },
  {
    id: "sairam-portfolio",
    title: "Moogala Sairam - Creative Developer Portfolio",
    client: "Moogala Sairam",
    period: "2026",
    category: "Freelance Portfolio",
    tags: ["Freelance", "Portfolio", "3D Web", "React", "Creative Dev", "Vercel"],
    description: "Designed and built an immersive creative developer portfolio for Moogala Sairam, featuring custom 3D avatar hero visuals, interactive work showcases, certifications, and smooth modern dark aesthetics.",
    problemSolved: {
      challenge: "Creating a standout creative engineering portfolio with interactive 3D character visuals while maintaining high performance and mobile fluid layout.",
      solution: "Developed a React/Three.js-powered creative web portfolio with custom 3D avatar animations, quick-access navigation, resume viewer, and Vercel edge deployment.",
      outcome: "Delivered an eye-catching 3D developer experience that engages recruiters and clients with memorable visual identity."
    },
    highlights: [
      "Immersive 3D animated character avatar hero with dynamic lighting and purple ambient glow",
      "Interactive showcase for creative engineering work, education, certifications, and contact",
      "Deployed on Vercel with smooth framerates, fast initial load, and cross-browser responsiveness"
    ],
    tech: ["React.js", "Three.js", "JavaScript", "CSS3", "3D Graphics", "Vercel"],
    image: "./assets/project-sairam-portfolio.webp",
    github: "https://github.com/ashrithBalaji456/Sai_Ram_Portfolio",
    live: "https://sai-ram-portfolio.vercel.app/"
  }
];
