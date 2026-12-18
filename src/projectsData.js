export const projects = [
  {
    id: "ashrith-app-store",
    title: "Ashrith Labs — Personal App Store & Release Platform",
    tagline: "Backend Software Distribution Engine with GitHub Webhooks, Deployment Sync & Multi-Platform Versioning",
    period: "Dec 2026",
    category: "Backend & DevOps",
    tags: ["Backend", "Data", "Docker"],
    description: "Production backend application distribution engine (Java 21 + Spring Boot 3.4 modular monolith on Render with Neon PostgreSQL + Flyway) powering automated GitHub & deployment webhooks, asset streaming, and multi-platform release versioning.",
    problemSolved: {
      challenge: "Distributing Android APKs, desktop installers, and live web apps across scattered repositories makes version tracking, update detection, and deployment visibility error-prone and manual.",
      solution: "Architected a 10-module Spring Boot 3.4 modular monolith with Flyway-managed 13-table PostgreSQL schemas, HMAC-SHA256 webhook verification for GitHub Releases and Vercel/Render/Netlify deployments, SSRF-protected 5-hop asset streaming proxy, and SemVer version rollback APIs.",
      outcome: "Automated end-to-end release ingestion, SemVer rollback, privacy-safe download analytics, and unified Update Center version checks across mobile, desktop, and production applications."
    },
    systemSpecs: {
      architecture: "10-Module Spring Boot 3.4 Modular Monolith (Render Backend)",
      persistence: "Neon PostgreSQL with 13 Flyway-Migrated Tables, JPA Specifications & Audit Trail",
      security: "JJWT Access Tokens + SHA-256 Rotating Refresh Token Family Reuse Revocation, SSRF Validation & Rate Limiting",
      features: "X-Hub-Signature-256 GitHub & Vercel/Render Webhooks, 5-Hop Asset Proxy Stream, SemVer Rollback, Update Center APIs"
    },
    highlights: [
      "10-Module Java 21 / Spring Boot 3.4 Architecture: Organized clean domain boundaries across auth, application, version, asset, github, deployment, update, download, webhook, and common modules backed by 13 Flyway-migrated Neon PostgreSQL tables",
      "Automated GitHub & Deployment Webhooks: Verified raw request bodies via HMAC-SHA256 (X-Hub-Signature-256 for GitHub Releases/Pushes plus Vercel, Render, Netlify, and Custom deployment parsers) with immutable published-version guards",
      "Token Family Reuse Revocation & SSRF Protection: Implemented BCrypt auth, short-lived JJWT access tokens, SHA-256 rotating refresh tokens revoking compromised token families, sliding-window RateLimitFilter, and DNS-resolving SSRF URL checks",
      "5-Hop Safe Streaming & Update Detection: Built AssetProxyStreamService (32 KiB buffered manual redirect checks) plus SemVer comparison endpoints pairing client installedVersion telemetry with live deployment status",
      "OpenAPI & Containerized Delivery: Documented grouped REST endpoints with Swagger/OpenAPI, containerized builds with Docker, and validated PostgreSQL persistence with Testcontainers"
    ],
    tech: [
      "Java 21",
      "Spring Boot 3.4",
      "PostgreSQL (Neon)",
      "Flyway",
      "Spring Security 6",
      "JJWT",
      "GitHub Webhooks",
      "Deployment Webhooks",
      "Docker",
      "Swagger / OpenAPI",
      "Testcontainers"
    ],
    image: "./assets/project-app-store.webp",
    devImage: "./assets/project-app-store-dev.webp",
    github: "https://github.com/ashrithBalaji456/App_Store_Backend",
    live: "https://app-store-frontend-sigma.vercel.app/",
  },
  {
    id: "dsa-atlas",
    title: "DSA Atlas — Java Execution Tracer & Algorithm Bank",
    tagline: "Sandboxed Live JVM Execution Tracer & 4,700+ Unified DSA, Company OA, SQL & Aptitude Problem Catalog",
    period: "Nov 2026",
    category: "Backend & Algorithms",
    tags: ["Backend", "Data", "Docker"],
    description: "Backend Java execution tracer service and curated technical prep engine (Dockerized JavaTracer sandbox API on Render) supporting dynamic javac compilation, JVM step-by-step execution tracing, and 4,716 curated DSA, company OA, SQL, and aptitude problems.",
    problemSolved: {
      challenge: "Developers preparing for technical interviews need safe, rate-limited remote Java compilation and execution tracing alongside structured DSA, SQL, and company-specific OA problem banks.",
      solution: "Engineered a Dockerized Node.js + JavaTracer backend sandbox on Render with concurrency caps (MAX_CONCURRENT_TRACES=3) and per-IP rate limiting (30 req/min) to compile and trace live Java execution safely.",
      outcome: "Consolidated 4,716 curated problems across 20 DSA categories, company-specific OA code banks, SQL practice sets, and aptitude modules with reliable sandboxed JVM execution tracing."
    },
    systemSpecs: {
      architecture: "Dockerized Node.js / JavaTracer Execution Sandbox Microservice on Render",
      persistence: "Structured Unified Problem & Company Catalog (4,716 Curated Items)",
      security: "Allowlisted CORS Origins, 30 req/min Per-IP Rate Limiter & Max-3 Concurrent JVM Trace Isolation",
      features: "Live Java Execution Tracer, 20 DSA Categories, Company OA Banks, SQL & Aptitude Labs"
    },
    highlights: [
      "Dockerized Live Java Execution Tracer (dsa-atlas-java-tracer): Engineered a Node.js + JavaTracer.java backend sandbox deployed in Docker on Render supporting dynamic javac compilation, JVM trace streaming, concurrent trace capping (MAX_CONCURRENT_TRACES=3), and per-IP rate limiting",
      "Unified 4,716-Item Technical Prep Catalog: Organized 20 core DSA categories, company-specific prep banks (Infosys, TCS, Microsoft, Qualcomm, Deloitte, etc.), OA code banks, SQL query labs, and aptitude modules",
      "Execution Snapshot & Complexity Engine: Captured deterministic step-by-step variable, heap, and recursion trace snapshots with time/space complexity breakdowns",
      "Production Sandbox Isolation: Enforced allowlisted CORS origins, execution timeouts, and resource bounds for safe multi-user Java code tracing"
    ],
    tech: [
      "Java (JavaTracer)",
      "Node.js",
      "Data Structures",
      "Algorithms",
      "SQL",
      "Docker",
      "Render",
      "Rate Limiting",
      "CORS"
    ],
    image: "./assets/project-dsa-atlas.webp",
    devImage: "./assets/project-dsa-atlas-dev.webp",
    github: "https://github.com/ashrithBalaji456/DSA_CARD_VISUALIZER",
    live: "https://dsa-card-visualizer.vercel.app/",
  },
  {
    id: "railway-live-tracker",
    title: "Indian Railway Live Tracker — Backend Platform",
    tagline: "Real-Time Railway Telemetry REST API with Redis Caching, PostgreSQL & JWT Security",
    period: "Oct 2026",
    category: "Backend API",
    tags: ["Backend", "Data", "Docker"],
    description: "Production Spring Boot REST API backend deployed on Render, delivering real-time Indian Railways train tracking via RailRadar telemetry, Redis 7 caching, PostgreSQL persistence, and stateless JWT security.",
    problemSolved: {
      challenge: "Indian Railway live running status queries suffer from sluggish third-party response times and heavy load during peak travel windows.",
      solution: "Architected a Java 17 / Spring Boot 3.3.2 REST backend integrating RailRadar live train telemetry via reactive Spring WebClient, accelerated by Redis 7 caching and containerized PostgreSQL with automated Docker health checks.",
      outcome: "Sub-second live train tracking responses, resilient third-party telemetry caching, and production-ready containerized deployment."
    },
    systemSpecs: {
      architecture: "Layered Spring Boot 3.3.2 REST API (Java 17 on Render)",
      persistence: "PostgreSQL 16 Relational Storage & Redis 7 In-Memory Cache",
      security: "Stateless Spring Security, JJWT Token Auth & Environment Variable Isolation",
      features: "RailRadar Live Telemetry, Redis 7 Caching, Actuator Health Endpoints, Swagger UI"
    },
    highlights: [
      "Production Spring Boot REST API: Built and deployed a Java 17 / Spring Boot 3.3.2 REST API on Render with clean layered architecture and Bean Validation",
      "Secure backend with Spring Security and JWT: Implemented stateless token authentication, Bean Validation, and environment-based CORS, with secrets securely isolated in environment variables",
      "Third-party telemetry integration: Integrated RailRadar API for real-time Indian Railways train status and route schedules using reactive Spring WebClient",
      "Production-minded infrastructure: Configured Docker Compose running Spring Boot, PostgreSQL 16, and Redis 7 with health checks, alongside Swagger/OpenAPI documentation and Spring Boot Actuator monitoring endpoints"
    ],
    tech: [
      "Java 17",
      "Spring Boot 3.3.2",
      "Spring Security",
      "JWT",
      "PostgreSQL 16",
      "Redis 7",
      "Spring WebClient",
      "RailRadar API",
      "Docker Compose",
      "Swagger UI",
      "Actuator"
    ],
    image: "./assets/project-railway-tracker.webp",
    devImage: "./assets/project-railway-tracker-dev.webp",
    github: "https://github.com/ashrithBalaji456/Railway_Tracking_Backend",
    live: "https://railway-tracking-frontend.vercel.app/",
  },
  {
    id: "smart-sleep-timer",
    title: "Smart Sleep Timer - Android Media & Sleep Engine",
    tagline: "Resilient Android Background Countdown Engine & Universal Media Session Controller",
    period: "Sep 2026",
    category: "Android & Systems",
    tags: ["Mobile", "Backend"],
    description: "Architected a lifecycle-aware Android sleep timer app with millisecond-accurate background countdowns, custom Canvas CircularTimerView, and non-intrusive universal media playback control across Spotify, YouTube Music, and streaming players.",
    problemSolved: {
      challenge: "Android Doze mode, app standby buckets, and background execution limits frequently kill or desynchronize timer services, while third-party media apps ignore pause signals or trigger false-positive confirmations under DRM constraints.",
      solution: "Engineered a Foreground Service with AlarmManager.setExactAndAllowWhileIdle() for zero-drift countdowns, and a session arbitrator using MediaSessionManager and asynchronous MediaController.Callback observers to verify playback state transitions truthful to DRM policies.",
      outcome: "Guaranteed millisecond-accurate sleep countdowns surviving process death, paired with 100% reliable pause dispatch across major audio and video streaming platforms without root or accessibility hacks."
    },
    systemSpecs: {
      architecture: "Clean MVVM with Unidirectional Data Flow (UDF) & Separation of Concerns",
      persistence: "SharedPreferences for Atomic Session State Persistence Across Process Death",
      security: "Non-Intrusive MediaSession API (No Accessibility Abuse / No Root Permissions)",
      features: "Custom 2D Canvas CircularTimerView, AlarmManager Exact Alarms, Universal Media Controls"
    },
    highlights: [
      "Engineered Resilient Background Countdown & Sleep Engine: Architected a lifecycle-aware Android Foreground Service coupled with AlarmManager.setExactAndAllowWhileIdle() to guarantee millisecond-accurate timer countdowns across Doze mode and process recreation",
      "Implemented Universal Third-Party Media Playback Control: Built intelligent media detection and pause dispatch using Android's MediaSessionManager and MediaController.TransportControls, enabling non-intrusive control across Spotify, YouTube Music, SoundCloud, and streaming video players",
      "Session Capability Inspection & Truthful Playback Verification: Designed a session arbitrator inspecting playback action bitmasks (ACTION_PAUSE, ACTION_PLAY_PAUSE, ACTION_STOP) with asynchronous MediaController.Callback observers to prevent false-positives on DRM-restricted apps",
      "Reactive Architecture & Unidirectional Data Flow (UDF): Structured the codebase following clean MVVM architecture using Jetpack ViewModel, LiveData, and StateFlow primitives to decouple the timer state machine, media controller listeners, and real-time custom UI components",
      "Custom Canvas UI & Strict Test-Driven Reliability: Developed an interactive custom CircularTimerView using low-overhead 2D Canvas drawing and smooth property animations, backed by comprehensive JUnit unit tests covering candidate selection and state transitions"
    ],
    tech: [
      "Java 17",
      "Android SDK (API 26-34)",
      "MVVM",
      "MediaSessionManager",
      "MediaController",
      "Foreground Service",
      "AlarmManager",
      "Custom Canvas 2D",
      "ViewModel",
      "LiveData",
      "NotificationCompat",
      "SharedPreferences",
      "JUnit 4",
      "Gradle"
    ],
    image: "./assets/project-sleep-timer.webp",
    devImage: "./assets/project-sleep-timer-dev.webp",
    github: "https://github.com/ashrithBalaji456/Smart_Sleep-_Timer",
    live: null,
  },
  {
    id: "ledgerflow-loan-management",
    title: "LedgerFlow: Multi-Tenant Loan & Debt Management Backend",
    tagline: "Enterprise Loan Lifecycle, High-Precision Amortization Engine & Multi-Tenant Financial Ledger API",
    period: "Aug 2026",
    category: "Backend & FinTech",
    tags: ["Backend", "Data", "Docker"],
    description: "Multi-tenant loan and debt management backend engineered with Java 17 and Spring Boot 3.3, featuring high-precision BigDecimal amortization engines, isolated tenant data schemas, optimized JPQL ORM access, and Swagger/OpenAPI documentation.",
    problemSolved: {
      challenge: "Small lenders and peer-to-peer debt administrators face critical accounting discrepancies from floating-point rounding errors, sluggish reporting due to Hibernate N+1 query bottlenecks, and high risk of cross-tenant data leakage in shared databases.",
      solution: "Engineered a high-precision computation engine using Java's BigDecimal with penny-rounding reconciliation, eliminated N+1 query overhead by over 60% via JPQL JOIN FETCH across four relational tiers, and enforced strict tenant isolation via stateless Spring Security 6 with JWT.",
      outcome: "Guaranteed zero-discrepancy monthly repayment amortization schedules, sub-100ms multi-table financial query times, and 100% data privacy between independent lenders."
    },
    systemSpecs: {
      architecture: "Layered REST Architecture (Controller → Service → Repository → Entity on Render)",
      persistence: "PostgreSQL with Spring Data JPA, Hibernate, JPQL JOIN FETCH & HikariCP",
      security: "Stateless Spring Security 6, JJWT (HMAC SHA-256) & BCrypt Hashing",
      features: "BigDecimal Amortization Engine, N+1 Query Elimination, Swagger/OpenAPI Docs, Docker"
    },
    highlights: [
      "Engineered High-Precision Financial Computation Engine: Architected financial calculation algorithms supporting Simple Interest, Fixed Interest, and Interest-Only loans using Java's BigDecimal and automated penny-rounding reconciliation, generating zero-discrepancy monthly repayment amortization schedules",
      "Secured Multi-Tenant Architecture & Data Isolation: Implemented stateless Spring Security 6 with JWT (HMAC SHA-256) authentication and BCrypt password encryption; designed tenant-scoped relational database schemas ensuring 100% data privacy between independent lenders",
      "Optimized High-Performance Database Access (ORM): Eliminated the Hibernate N+1 query performance bottleneck across multi-table relationships (Users → Borrowers → Loans → Installments) utilizing custom JPQL JOIN FETCH queries, decreasing database query overhead by over 60%",
      "Containerized & Self-Documented REST API: Packaged the backend with Docker and integrated Swagger/OpenAPI (springdoc-openapi) with DTO validation and clean exception handling"
    ],
    tech: [
      "Java 17",
      "Spring Boot 3.3",
      "Spring Security 6",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "JPQL",
      "HikariCP",
      "JWT",
      "Docker",
      "Swagger / OpenAPI 3.0",
      "Render",
      "Maven"
    ],
    image: "./assets/project-ledgerflow.webp",
    devImage: "./assets/project-ledgerflow-dev.webp",
    github: "https://github.com/ashrithBalaji456/Money_Ledging_Backend",
    live: "https://money-ledging-frontend.vercel.app/",
  },
  {
    id: "tour-expense-tracker",
    title: "Tour Expense Tracker & Debt Settlement Backend",
    tagline: "Multi-Tenant Travel Finance REST API with Greedy Debt Minimization & Dual-Phase Tracking",
    period: "Aug 2026",
    category: "Backend API",
    tags: ["Backend", "Data", "Docker"],
    description: "Multi-tenant travel expense tracking backend built with Java 17 and Spring Boot 3, featuring greedy debt minimization algorithms, dual-phase pre-trip & live expense tracking, and PostgreSQL financial aggregation APIs.",
    problemSolved: {
      challenge: "Group travel finances frequently devolve into messy circular debts, untracked advance pre-trip bookings (flights/hotels), data leakage across separate traveling groups, and container crash loops during cold starts.",
      solution: "Architected an O(N log N) Greedy Bilateral Debt Settlement algorithm to minimize circular transfers, enforced group tenancy via custom X-Trip-Group-Id request headers with JWT RBAC, and engineered a zero-dependency /health controller eliminating container restart loops.",
      outcome: "Instant mathematically minimal debt settlements, complete multi-tenant trip isolation with creator privileges, and sub-second containerized zero-downtime health monitoring on Render."
    },
    systemSpecs: {
      architecture: "Multi-Tenant Layered MVC Architecture with Custom Header Scoping (X-Trip-Group-Id)",
      persistence: "PostgreSQL via Spring Data JPA with @Transactional Cascade Workflows & HikariCP",
      security: "Stateless JWT Authentication (HMAC-SHA256), BCrypt Password Hashing & Strict RBAC",
      features: "O(N log N) Greedy Debt Minimizer, Dual-Phase Budget Tracking, Zero-Dependency /health Endpoint"
    },
    highlights: [
      "Multi-Tenant Backend Architecture & Secure Role-Based Access Control: Architected a multi-tenant travel expense REST API using Spring Boot 3 (Java 17); implemented stateless JWT authentication (HMAC-SHA256) and automated group isolation via custom HTTP headers (X-Trip-Group-Id), enforcing strict RBAC for trip creators and members",
      "Greedy Bilateral Debt Settlement Algorithm & Real-Time Financial Aggregation: Designed and implemented an optimal O(N log N) Greedy Bilateral Debt Minimization Algorithm to eliminate circular peer-to-peer debts into minimal monetary transfers; consolidated dual-phase finances by unifying advance pre-trip bookings with live on-trip outflows while filtering non-expense settlement transactions",
      "High-Performance Data Layer & Zero-Downtime Resilience: Built a resilient persistence layer using Spring Data JPA & PostgreSQL, utilizing @Transactional cascade operations for clean deletion workflows across foreign-key dependencies; engineered a sub-millisecond, zero-dependency /health controller to decouple container orchestrator health checks from DB connections, eliminating cold-start container restart loops"
    ],
    tech: [
      "Java 17",
      "Spring Boot 3.2.5",
      "Spring Security 6",
      "JWT",
      "PostgreSQL",
      "Spring Data JPA",
      "Hibernate",
      "Docker",
      "Render",
      "Maven"
    ],
    image: "./assets/project-tour-tracker.webp",
    devImage: "./assets/project-tour-tracker-dev.webp",
    github: "https://github.com/ashrithBalaji456/Tour_Expence_Tracker_Backend",
    live: "https://tour-expence-tracker-frontend.vercel.app/",
  },
  {
    id: "nexus-subscription-center",
    title: "Nexus Subscription Center",
    tagline: "Enterprise Subscription Lifecycle & Recurring Revenue Management Platform",
    period: "July 2026",
    category: "Backend API",
    tags: ["Backend", "Data"],
    description: "Built a Subscription Management Platform to track recurring subscriptions, renewal dates, pricing, billing cycles, and subscription status.",
    problemSolved: {
      challenge: "Managing recurring subscriptions across numerous enterprise clients frequently leads to unmonitored billing cycles, silent payment failures, unexpected renewal lapses, and risky data leakage between clients.",
      solution: "Engineered a Spring Boot backend featuring strict client-specific data isolation via anonymous context injection, automated renewal calendar tracking, and financial spending aggregations to eliminate revenue leakage.",
      outcome: "Zero client data overlap, 100% automated lifecycle tracking, and instant monthly/yearly spending analytics."
    },
    systemSpecs: {
      architecture: "Layered Controller–Service–Repository MVC Pattern",
      persistence: "PostgreSQL with Spring Data JPA & Hibernate with Soft Deletion",
      security: "Request-Level Client Context Isolation & Anonymous Identification",
      features: "Dynamic Search, Multi-Filter Aggregations, Paginated Records"
    },
    highlights: [
      "Developed RESTful APIs using Spring Boot with a layered Controller–Service–Repository architecture",
      "Implemented complete subscription lifecycle management, including creation, updates, renewals, cancellation, soft deletion, and permanent deletion",
      "Added dashboard analytics to track active subscriptions, upcoming renewals, expired subscriptions, and monthly and yearly spending",
      "Implemented client-specific data isolation using anonymous client identification and request-level context handling",
      "Added searching, filtering, sorting, and pagination to efficiently manage and explore subscription records"
    ],
    tech: ["Java 17", "Spring Boot", "Spring Data JPA", "Hibernate", "PostgreSQL", "Maven"],
    image: "./assets/project-nexus.webp",
    devImage: "./assets/project-nexus-dev.webp",
    github: "https://github.com/ashrithBalaji456/Nexus_Subscription_Center_Backend",
    live: null,
  },
  {
    id: "referral-hub",
    title: "Referral Hub - Automated Job Outreach",
    tagline: "Intelligent Job Outreach & Referral Platform Automating Personalized Email Campaigns",
    period: "July 2026",
    category: "Backend API",
    tags: ["Backend", "Data", "Docker"],
    description: "Backend job outreach and referral automation engine managing HR contacts, templates, scheduled campaigns, and resume delivery.",
    problemSolved: {
      challenge: "Job seekers waste hundreds of hours manually drafting emails, risking spam blacklisting, duplicate submissions, and inconsistent follow-ups without tracking delivery health.",
      solution: "Developed an automated outreach engine leveraging Spring Mail, Gmail SMTP, and Spring Scheduler with timezone-aware cron triggers, cooldown rules, and duplicate-send prevention.",
      outcome: "Eliminated repetitive manual outreach, guaranteed zero duplicate sends, and automated personalized MIME attachments at scale."
    },
    systemSpecs: {
      architecture: "Asynchronous Scheduled Campaign Architecture with Centralized SLF4J Logging",
      persistence: "PostgreSQL with Spring Data JPA, Audit Trails & Cooldown Relations",
      security: "Eligibility Verification, Anti-Spam Cooldown & Attachment Validation",
      features: "Dynamic Template Engine, Timezone-Aware Cron Scheduling, Batch Processing"
    },
    highlights: [
      "Designed RESTful APIs for contacts, templates, resume uploads, campaign config, and email history tracking",
      "Integrated Spring Mail and Gmail SMTP to generate personalized MIME emails with resume attachments",
      "Implemented automated campaign execution with Spring Scheduler cron expressions and timezone-aware scheduling",
      "Designed a PostgreSQL data model with Spring Data JPA and Hibernate to manage relationships and history",
      "Implemented recipient eligibility checks, duplicate-send prevention, cooldown rules, and batch processing",
      "Structured with layered architecture (Controller, Service, Repository, DTO) and centralized logging (SLF4J)"
    ],
    tech: ["Java", "Spring Boot", "JPA", "Hibernate", "PostgreSQL", "Maven", "SLF4J", "SMTP", "Postman", "Git"],
    image: "./assets/project-referral-hub.webp",
    devImage: "./assets/project-referral-hub-dev.webp",
    github: "https://github.com/ashrithBalaji456/Referal_Hub_Backend",
    live: "https://referal-hub-frontend.vercel.app/",
  },
  {
    id: "tasker-aht",
    title: "Tasker - AHT Productivity Tracking System",
    tagline: "High-Precision Productivity & Average Handle Time (AHT) Analytics Platform",
    period: "May 2026",
    category: "Backend API",
    tags: ["Backend", "Data", "Docker"],
    description: "Backend productivity tracking service for AHT analytics, attendance, tasker workflows, and admin reporting.",
    problemSolved: {
      challenge: "In distributed operations teams, inaccurate work duration logs, forgotten punch-outs, and unmonitored task overrun distort SLA metrics and cause payroll discrepancies.",
      solution: "Engineered JWT-secured attendance and handle-time validation that auto-flags tasks exceeding target handle time by 50%, enforces 7 PM auto punch-out, and delivers daily productivity audits.",
      outcome: "Compressed AHT variances by 35%, automated shift closure, and gave managers real-time productivity scorecards."
    },
    systemSpecs: {
      architecture: "Spring Security Layered Micro-service with Role-Based Access Control",
      persistence: "PostgreSQL on Docker with Optimized Indexing on Timestamp Intervals",
      security: "Stateless JWT Authentication, BCrypt Hashing & Fine-Grained Role Policies",
      features: "Auto-Punchout Rules, 50% AHT Overrun Detection, Admin Executive Reporting"
    },
    highlights: [
      "Engineered JWT authentication with role-based access control and BCrypt password encryption",
      "Built punch-in and punch-out attendance flows with automatic 7 PM punch-out and smart day classification",
      "Designed AHT validation that auto-flags tasks exceeding target handle time by 50%",
      "Developed admin project catalog management, tasker history tracking, feedback, and daily productivity reports",
      "Implemented leave requests, re-punch recovery, and missing project request workflows",
      "Deployed Spring Boot on Render and PostgreSQL with Docker"
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Docker", "Render"],
    image: "./assets/project-tasker.webp",
    devImage: "./assets/project-tasker-dev.webp",
    github: "https://lnkd.in/gwNQh9f8",
    live: "https://lnkd.in/g4QSzmCK",
  },
  {
    id: "hospital-management",
    title: "Hospital Management System - Backend",
    tagline: "Scalable Healthcare Operations Backend for Patients, Appointments & Clinical Billing",
    period: "Apr 2026",
    category: "Backend API",
    tags: ["Backend", "Data", "Docker"],
    description: "Scalable Spring Boot backend for hospital operations, covering patients, doctors, appointments, and billing workflows.",
    problemSolved: {
      challenge: "Disjointed hospital records lead to scheduling overlaps, delayed emergency triage, double-booked doctors, and fragmented patient billing histories.",
      solution: "Developed an enterprise Spring Boot REST core unifying patient admissions, doctor availability matrices, appointment queues, and itemized billing into a secure transactional model.",
      outcome: "Eliminated scheduling conflicts, synchronized departmental records in real time, and containerized for instant hospital deployment."
    },
    systemSpecs: {
      architecture: "Modular Spring MVC REST Architecture with Global Exception Handling",
      persistence: "PostgreSQL with Hibernate ORM & Referential Integrity Cascades",
      security: "Granular CORS Security Policies & Containerized Environment Isolation",
      features: "Appointment Conflict Prevention, Patient Billing Portals, Dockerized Infrastructure"
    },
    highlights: [
      "Developed backend services for managing patients, doctors, appointments, and billing",
      "Designed RESTful APIs with MVC architecture for CRUD operations and business logic",
      "Integrated JPA and Hibernate for efficient database interaction and entity management",
      "Enabled CORS configuration for secure client-server communication",
      "Containerized the application with Docker for consistent deployment across environments"
    ],
    tech: ["Spring Boot", "REST APIs", "JPA", "Hibernate", "Docker", "MVC", "CORS"],
    image: "./assets/project-hospital.webp",
    devImage: "./assets/project-hospital-dev.webp",
    github: "https://github.com/ashrithBalaji456/Hospital-Backend",
    live: "https://hospital-frontend-aj7d0jqh4-srinus-projects-85b0e5b9.vercel.app/",
  },
  {
    id: "service-manager",
    title: "Service Manager - Vehicle Maintenance Platform",
    tagline: "Intelligent Fleet Vehicle Maintenance & Automated Service Classification System",
    period: "Mar 2026",
    category: "Backend API",
    tags: ["Backend", "Data"],
    description: "Vehicle Service Management System to manage vehicles, service records, mileage, and maintenance schedules.",
    problemSolved: {
      challenge: "Fleet operators frequently miss critical oil changes and inspections because maintenance is dependent on both calendar dates AND dynamic mileage thresholds.",
      solution: "Engineered dual-axis maintenance classification that continuously computes vehicle status into Overdue, Due by Mileage, Due This Week, or OK with rapid one-click service completion.",
      outcome: "Prevented engine breakdowns, automated proactive fleet warnings, and ensured complete historical audit trails."
    },
    systemSpecs: {
      architecture: "Spring Boot Microservice with Automated Status Evaluator Engine",
      persistence: "Dual-mode PostgreSQL with In-Memory H2 fallback for CI/CD Testing",
      security: "Strict Input DTO Validation & Idempotent Service Status Updates",
      features: "Date & Mileage Dual Matrix, Rapid Log Completion, Fleet Analytics Dashboard"
    },
    highlights: [
      "Developed RESTful APIs using Spring Boot with a layered Controller–Service–Repository architecture",
      "Implemented automatic service-status classification (Overdue, Due by Mileage, Due This Week, OK)",
      "Added date-based and mileage-based maintenance tracking to identify vehicles requiring service",
      "Implemented service history management, mileage updates, quick service completion, and dashboard analytics",
      "Integrated PostgreSQL for persistent storage with optional H2 database support for local testing"
    ],
    tech: ["Java 17", "Spring Boot", "JPA", "Hibernate", "PostgreSQL", "H2", "Maven"],
    image: "./assets/project-service-manager.webp",
    devImage: "./assets/project-service-manager-dev.webp",
    github: "https://github.com/ashrithBalaji456/Service_Manage_Backend",
    live: null,
  },
  {
    id: "pulsefit-fitness",
    title: "PulseFit - Microservices Fitness Platform",
    tagline: "Enterprise Event-Driven Microservices Platform with Kafka, Keycloak & Polyglot Storage",
    period: "Jan 2026",
    category: "Microservices",
    tags: ["Backend", "Microservices", "Data"],
    description: "Built a microservices-based fitness tracking platform designed to manage user activity, workout progress, and analytics through independent services.",
    problemSolved: {
      challenge: "Monolithic fitness apps fail under peak activity hours (e.g. morning workout bursts) and cannot ingest high-frequency workout telemetry without database locks.",
      solution: "Architected a decoupled microservices ecosystem using Spring Cloud Gateway, Eureka service discovery, Apache Kafka event streaming, and polyglot persistence (PostgreSQL for user profiles + MongoDB for unstructured activity logs).",
      outcome: "Sub-millisecond event ingestion, zero downtime across services, and secure centralized OAuth2 authentication with Keycloak."
    },
    systemSpecs: {
      architecture: "Decoupled Event-Driven Microservices with Eureka Registry & API Gateway",
      persistence: "Polyglot Persistence: PostgreSQL (Relational) & MongoDB (Activity Streams)",
      security: "Keycloak Identity Provider with OAuth2, PKCE & Cryptographic JWTs",
      features: "Apache Kafka Event Bus, Monorepo Architecture, Containerized Docker Compose"
    },
    highlights: [
      "Implemented a secure authentication and authorization flow using Keycloak, OAuth2, PKCE, and JWT for protected access across the system",
      "Designed an API Gateway + Eureka service discovery architecture to route requests cleanly and support independently deployable services",
      "Developed event-driven communication using Apache Kafka so activity events could be published asynchronously and processed by downstream consumers",
      "Used polyglot persistence with PostgreSQL for relational data and MongoDB for flexible activity documents based on service needs",
      "Followed a monorepo microservices structure to keep all services in one repository while maintaining clear domain separation",
      "Added Docker-based deployment support and designed the system for scalability, loose coupling, and independent service evolution"
    ],
    tech: ["Java 17", "Spring Boot", "Spring Cloud Gateway", "Eureka", "Keycloak", "OAuth2", "PKCE", "JWT", "Kafka", "PostgreSQL", "MongoDB", "Docker"],
    image: "./assets/project-pulsefit.webp",
    devImage: "./assets/project-pulsefit-dev.webp",
    github: "https://github.com/ashrithBalaji456/FitNess_Tracker_Microservices",
    live: null,
  },
  {
    id: "quiz-microservices",
    title: "Quiz Application - Microservices",
    tagline: "Resilient Distributed Microservices Platform for High-Concurrency Quiz Execution",
    period: "Dec 2025",
    category: "Microservices",
    tags: ["Backend", "Microservices"],
    description: "Scalable quiz platform designed with independent Spring Boot services and clear API boundaries.",
    problemSolved: {
      challenge: "Online exam portals often crash when thousands of candidates submit answers simultaneously, causing database transaction deadlocks and grading timeouts.",
      solution: "Separated quiz catalog management and live question submission into independent microservices registered with Netflix Eureka, routed through a resilient Spring Cloud API Gateway.",
      outcome: "Isolated failure domains, horizontal scalability during high-traffic exam windows, and zero disruption to active test sessions."
    },
    systemSpecs: {
      architecture: "Distributed Microservices with Netflix Eureka Registry & Cloud Gateway",
      persistence: "Isolated Per-Service Schemas with Non-Blocking REST Inter-Service Calls",
      security: "Gateway-Level Routing, CORS Filtering & Stateless Microservice Tokens",
      features: "Independent Service Scaling, Dynamic Load Balancing, Clear Boundary Isolation"
    },
    highlights: [
      "Implemented independent Quiz and Question microservices with loose coupling",
      "Integrated Eureka Service Discovery for dynamic service registration",
      "Built an API Gateway for centralized routing and abstraction",
      "Developed RESTful APIs with clear separation of concerns"
    ],
    tech: ["Java", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "REST APIs"],
    image: "./assets/project-quiz.webp",
    devImage: "./assets/project-quiz-dev.webp",
    github: "https://github.com/ashrithBalaji456/Quiz-MicroServices",
    live: null,
  },
];
