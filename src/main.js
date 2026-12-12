import { initLaunchIntro } from "./launchIntro.js";
import { projects } from "./projectsData.js";
import { freelanceProjects } from "./freelanceData.js";
import { createProjectDetailOverlay } from "./projectDetailOverlay.js";

let projectDetailOverlay = null;

const skillCategories = [
  { title: "Languages", icon: "{ }", skills: ["Java"] },
  { title: "Backend and Frameworks", icon: "API", skills: ["Spring Boot", "Spring Cloud", "REST APIs"] },
  { title: "Databases", icon: "DB", skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Tools and Platforms", icon: "CLI", skills: ["Postman", "Swagger", "Docker", "Git", "Selenium"] },
  { title: "Testing", icon: "QA", skills: ["Selenium Automation Testing", "API Testing"] },
];


const experiences = [
  {
    title: "LLM Post Training Intern",
    company: "Ethara AI",
    period: "Jan 2026 - Apr 2026",
    location: "Remote",
    highlights: [
      "Worked on LLM post-training workflows including data annotation, evaluation, and response quality improvement",
      "Evaluated and improved model outputs based on correctness, coherence, and alignment with human expectations",
      "Contributed to AI data pipelines by curating high-quality training datasets for model fine-tuning",
      "Followed structured quality guidelines and collaborated with Quality Leads for consistent model performance",
      "Performed error analysis and feedback iteration to enhance LLM response accuracy and reliability",
    ],
    tech: ["LLM", "Data Annotation", "AI Training", "Model Evaluation", "NLP"],
  },
];

const education = [
  {
    institution: "Institute of Aeronautical Engineering, Hyderabad",
    degree: "B.Tech in CSE (AI and ML)",
    period: "Completed May 2026",
    grade: "GPA: 7.92/10",
  },
  {
    institution: "Sri Chaithanya Junior College, Hyderabad",
    degree: "Intermediate Education",
    period: "Completed Jun 2022",
    grade: "95.3%",
  },
  {
    institution: "CARMEL High School, Mancherial",
    degree: "Secondary Education",
    period: "Completed Mar 2020",
    grade: "GPA: 9.8/10",
  },
];

const certifications = [
  {
    name: "Agentforce Specialist",
    issuer: "Salesforce",
    date: "Mar 2025",
    link: "https://drive.google.com/file/d/1zLdRC66qIxJ0nUOEJC9bcNzshbc5KDS-/view?usp=drive_link",
  },
  {
    name: "AI Foundations Associate",
    issuer: "Oracle",
    date: "Apr 2025",
    link: "https://drive.google.com/file/d/1Kk0BxFn3vyK3En5e0xF2HnQwkjA4JDKx/view?usp=drive_link",
  },
  {
    name: "Java Full Stack",
    issuer: "Wipro",
    date: "Oct 2025",
    link: "https://drive.google.com/file/d/1v2aoC-pmMqFYStgDO7pFG6McmNRvBqrq/view?usp=drivesdk",
  },
];

const publications = [
  {
    title: "Detecting Fraudulent Transactions in FASTag Systems",
    authors: "Ashrith Balaji, Ms. B. Shirisha, Kudha Shashank, Akula Vamshi Krishna",
    institution: "Advanced Research Society for Science and Sociology",
    department: "Published research paper",
    abstract:
      "An advanced fraud identification framework powered by machine learning that uses payment history, outlier identification, and forecasting to identify illicit FASTag activity. The framework combines supervised classifiers such as Random Forest with unsupervised methods including Isolation Forest and autoencoders.",
    keywords: ["FASTag", "Machine Learning", "Random Forest", "Isolation Forest", "Autoencoder", "Real-time Analytics"],
    certificateLink: "https://drive.google.com/file/d/1D23bSGkGzw5KIxuA6fOyURo-Jl0XYyes/view?usp=drive_link",
  },
];

const profiles = [
  {
    name: "Code360",
    stats: "250+ problems solved",
    link: "https://www.naukri.com/code360/profile/ce88473c-abaf-45e3-95a7-1a109d90b17c",
  },
  {
    name: "LeetCode",
    stats: "250+ problems solved - 50-Day Badge",
    link: "https://leetcode.com/u/Balaji1428/",
  },
];

const achievements = [
  "Led a team of 3 members in developing a research-driven final-year project, resulting in a paper published by Advanced Research Society for Science and Sociology.",
  "Engineered multiple backend applications with scalable Spring Boot services and industry-standard architecture patterns.",
  "Selected for and completed a competitive paid internship at Ethara AI, contributing to LLM post-training and evaluation workflows.",
];

const contactInfo = [
  {
    icon: "icon-mail",
    label: "Email",
    value: "ashrithbalajigudla@gmail.com",
    href: "mailto:ashrithbalajigudla@gmail.com",
  },
  {
    iconText: "PH",
    label: "Phone",
    value: "+91 9110701428",
    href: "tel:+919110701428",
  },
  {
    icon: "icon-linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/ashrith-balaji-gudla-5768302a8",
    href: "https://www.linkedin.com/in/ashrith-balaji-gudla-5768302a8/",
  },
  {
    icon: "icon-github",
    label: "GitHub",
    value: "github.com/ashrithBalaji456",
    href: "https://github.com/ashrithBalaji456",
  },
];

const filters = ["All", "Backend", "Microservices", "Mobile", "AI", "Data", "Docker"];
const assistantPrompts = [
  "Tell me about the App Store",
  "Tell me about DSA Atlas",
  "Tell me about the railway tracker",
  "Tell me about LedgerFlow",
  "Tell me about the tour expense tracker",
  "Tell me about the smart sleep timer",
  "What roles is Ashrith looking for?",
  "Tell me about the hospital project",
  "Summarize the internship experience",
  "What is the startup idea?",
  "How can I contact Ashrith?",
];

function chipList(items) {
  return `<div class="chip-row">${items.map((item) => `<span class="chip">${item}</span>`).join("")}</div>`;
}

function externalAttrs(href) {
  return href && href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : "";
}

function iconSpan(iconClass, fallback = "") {
  return iconClass
    ? `<span class="icon ${iconClass}" aria-hidden="true"></span>`
    : `<span aria-hidden="true">${fallback}</span>`;
}

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  grid.innerHTML = skillCategories
    .map(
      (category, index) => `
        <article class="skill-card reveal-item" style="--delay:${index * 70}ms">
          <div class="skill-icon" aria-hidden="true">${category.icon}</div>
          <h3>${category.title}</h3>
          ${chipList(category.skills)}
        </article>
      `
    )
    .join("");
}

function renderFilters() {
  const bar = document.querySelector("#project-filters");
  bar.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-button magnetic ${filter === "All" ? "active" : ""}" type="button" data-filter="${filter}">
          ${filter}
        </button>
      `
    )
    .join("");
}

function renderProjects(activeFilter = "All") {
  const grid = document.querySelector("#projects-grid");
  grid.innerHTML = projects
    .map((project, index) => {
      const hidden = activeFilter !== "All" && !project.tags.includes(activeFilter);
      const liveLink = project.live
        ? `<a class="button button-primary magnetic" href="${project.live}" ${externalAttrs(project.live)}>
             <span class="icon icon-external" aria-hidden="true"></span> Live
           </a>`
        : "";

      const imageHtml = project.image && project.devImage
        ? `<div class="project-media" data-slide="0" title="Click image or dots to toggle preview">
             <div class="project-media-slide active">
               <img src="${project.image}" alt="${project.title} UI Preview" class="project-media-img" loading="${index < 6 ? "eager" : "lazy"}" decoding="async" ${index < 3 ? 'fetchpriority="high"' : ""} />
               <span class="media-slide-badge">UI Dashboard</span>
             </div>
             <div class="project-media-slide">
               <img src="${project.devImage}" alt="${project.title} Problem Solved" class="project-media-img" loading="eager" decoding="async" />
               <span class="media-slide-badge badge-dev">💡 Problem Solved</span>
             </div>
             <div class="media-slide-dots">
               <span class="slide-dot active" data-target="0" title="View UI Dashboard"></span>
               <span class="slide-dot" data-target="1" title="View Problem Solved"></span>
             </div>
           </div>`
        : project.image
        ? `<div class="project-media">
             <img src="${project.image}" alt="${project.title} Preview" class="project-media-img" loading="${index < 6 ? "eager" : "lazy"}" decoding="async" ${index < 3 ? 'fetchpriority="high"' : ""} />
           </div>`
        : "";

      return `
        <article class="project-card reveal-item ${hidden ? "hidden" : ""}" data-project-id="${project.id}" data-tags="${project.tags.join(",")}" style="--delay:${index * 55}ms" tabindex="0" role="link" aria-label="Open ${project.title} project details in new page">
          <div class="project-meta">
            <span>${project.period}</span>
            <div class="project-meta-badges">
              <small class="project-tag">${project.category}</small>
              <span class="project-open-pill" title="Open full project page">Details ↗</span>
            </div>
          </div>
          <h3 class="project-title-linkable">${project.title}</h3>
          ${imageHtml}
          <p>${project.description}</p>
          ${chipList(project.tech)}
          <ul>
            ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <div class="project-links">
            <a class="button button-ghost magnetic" href="${project.github}" ${externalAttrs(project.github)}>
              <span class="icon icon-github" aria-hidden="true"></span> Code
            </a>
            ${liveLink}
            <a class="button button-primary project-details-btn magnetic" href="./project.html?id=${project.id}" data-detail-id="${project.id}" title="View project details">
              <span class="btn-icon">📖</span> Details
            </a>
            <button class="button button-ghost project-audio-btn magnetic" data-index="${index}" aria-label="Listen to project details">
              <span class="audio-btn-icon" style="display:inline-flex; align-items:center; margin-right:4px;">
                <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </span>
              <span class="audio-btn-text">Listen</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  setupProjectMediaCarousel();
  setupProjectCardClick();
}

function renderFreelance() {
  const grid = document.querySelector("#freelance-grid");
  if (!grid) return;

  if (!freelanceProjects || freelanceProjects.length === 0) {
    grid.innerHTML = `
      <div class="freelance-empty-card glass-depth" data-reveal style="--delay:100ms">
        <div class="freelance-empty-badge-row">
          <span class="freelance-status-pill">
            <span class="freelance-status-dot"></span>
            AVAILABLE FOR FREELANCE &amp; CLIENT WORK
          </span>
        </div>
        <div class="freelance-empty-body">
          <div class="freelance-empty-icon-wrap">
            <span class="freelance-icon">💼</span>
          </div>
          <h3>Client Portfolios &amp; Custom Web Applications</h3>
          <p>
            I build tailored responsive websites, personal portfolios, landing pages, and web applications for clients with fast performance, clean architecture, and modern UX design.
          </p>
          <div class="freelance-features-chips">
            <span class="chip">🎨 Custom UI/UX</span>
            <span class="chip">⚡ High Performance</span>
            <span class="chip">📱 Mobile Responsive</span>
            <span class="chip">🚀 SEO &amp; Fast Load</span>
            <span class="chip">🔒 Full Stack Backend</span>
          </div>
          <div class="freelance-cta-row">
            <a class="button button-primary magnetic" href="#contact">
              <span class="icon icon-mail" aria-hidden="true"></span> Hire / Inquiry
            </a>
          </div>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = freelanceProjects
    .map((project, index) => {
      const liveLink = project.live
        ? `<a class="button button-primary magnetic" href="${project.live}" ${externalAttrs(project.live)}>
             <span class="icon icon-external" aria-hidden="true"></span> Live Site ↗
           </a>`
        : "";

      const githubLink = project.github
        ? `<a class="button button-ghost magnetic" href="${project.github}" ${externalAttrs(project.github)}>
             <span class="icon icon-github" aria-hidden="true"></span> Code
           </a>`
        : "";

      let imageHtml = "";
      if (Array.isArray(project.images) && project.images.length > 1) {
        imageHtml = `
          <div class="project-media" data-slide="0" title="Click dots or image to switch preview">
            ${project.images
              .map(
                (img, imgIdx) => `
                <div class="project-media-slide ${imgIdx === 0 ? "active" : ""}">
                  <img src="${img}" alt="${project.title} Preview ${imgIdx + 1}" class="project-media-img" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" />
                  <span class="media-slide-badge">${project.imageLabels?.[imgIdx] || `Preview ${imgIdx + 1}`}</span>
                </div>
              `
              )
              .join("")}
            <div class="media-slide-dots">
              ${project.images
                .map(
                  (_, imgIdx) => `
                <span class="slide-dot ${imgIdx === 0 ? "active" : ""}" data-target="${imgIdx}" title="View image ${imgIdx + 1}"></span>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      } else if (project.image) {
        imageHtml = `
          <div class="project-media">
            <img src="${project.image}" alt="${project.title} Preview" class="project-media-img" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" />
          </div>
        `;
      }

      const statusBadge = project.statusBadge
        ? `<span class="freelance-status-active">⚡ ${project.statusBadge}</span>`
        : "";

      const detailsLink = `<a class="button button-primary project-details-btn magnetic" href="./project.html?id=${project.id}" data-detail-id="${project.id}" title="View architecture &amp; details">
             <span class="btn-icon">📖</span> Details
           </a>`;

      return `
        <article class="project-card freelance-card reveal-item" data-project-id="${project.id}" style="--delay:${index * 60}ms" tabindex="0">
          <div class="project-meta">
            <span>${project.period || "Freelance"}</span>
            <div class="project-meta-badges">
              <small class="project-tag">${project.category || "Freelance Project"}</small>
              ${statusBadge}
              ${project.client ? `<span class="freelance-client-badge">👤 ${project.client}</span>` : ""}
            </div>
          </div>
          <h3 class="project-title-linkable">${project.title}</h3>
          ${imageHtml}
          <p>${project.description}</p>
          ${project.tech ? chipList(project.tech) : ""}
          ${project.highlights ? `<ul>${project.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
          <div class="project-links">
            ${githubLink}
            ${liveLink}
            ${detailsLink}
          </div>
        </article>
      `;
    })
    .join("");

  setupProjectMediaCarousel();
  setupProjectCardClick();
}

function openDetailInTab(projectId) {
  if (projectDetailOverlay) {
    projectDetailOverlay.openById(projectId, true);
  } else {
    window.location.href = `./project.html?id=${encodeURIComponent(projectId)}`;
  }
}

function setupProjectCardClick() {
  if (!window._hasDetailLinkDelegate) {
    window._hasDetailLinkDelegate = true;
    document.addEventListener("click", (e) => {
      const detailLink = e.target.closest(".project-details-btn");
      if (!detailLink || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const detailId = detailLink.dataset.detailId || detailLink.closest(".project-card[data-project-id]")?.dataset.projectId;
      if (detailId) {
        e.preventDefault();
        openDetailInTab(detailId);
      }
    });
  }

  const cards = document.querySelectorAll(".project-card[data-project-id]");
  cards.forEach((card) => {
    if (card._hasCardClickListener) return;
    card._hasCardClickListener = true;

    const projectId = card.dataset.projectId;
    if (!projectId) return;

    card.addEventListener("click", (e) => {
      // If click was on child action button, link, media or dot, let its own handler execute
      if (
        e.target.closest("a") ||
        e.target.closest("button") ||
        e.target.closest(".project-media") ||
        e.target.closest(".slide-dot")
      ) {
        return;
      }
      openDetailInTab(projectId);
    });

    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a") && !e.target.closest("button")) {
        e.preventDefault();
        openDetailInTab(projectId);
      }
    });
  });
}

function setupProjectMediaCarousel() {
  if (window.projectMediaInterval) {
    clearInterval(window.projectMediaInterval);
  }

  const mediaContainers = document.querySelectorAll(".project-media[data-slide]");
  if (!mediaContainers.length) return;

  // Click on media container or dots to immediately toggle between the pictures
  mediaContainers.forEach((media) => {
    if (media._hasClickListener) return;
    media._hasClickListener = true;

    media.addEventListener("click", (e) => {
      e.stopPropagation(); // Don't trigger card navigation when flipping preview pictures

      const dot = e.target.closest(".slide-dot");
      if (dot) {
        const target = parseInt(dot.dataset.target || "0", 10);
        switchProjectMediaSlide(media, target);
        return;
      }

      const current = parseInt(media.dataset.slide || "0", 10);
      const totalSlides = media.querySelectorAll(".project-media-slide").length || 2;
      const next = (current + 1) % totalSlides;
      switchProjectMediaSlide(media, next);
    });
  });

  // Staggered automatic smooth cross-fade transition every ~4.5s
  window.projectMediaInterval = setInterval(() => {
    mediaContainers.forEach((media, idx) => {
      // Don't auto-switch if user is currently hovering on the card
      if (media.closest(".project-card:hover")) return;

      // Small staggered delay across cards so they transition in an organic wave
      setTimeout(() => {
        const current = parseInt(media.dataset.slide || "0", 10);
        const totalSlides = media.querySelectorAll(".project-media-slide").length || 2;
        const next = (current + 1) % totalSlides;
        switchProjectMediaSlide(media, next);
      }, (idx % 3) * 350);
    });
  }, 4500);
}

function switchProjectMediaSlide(media, targetIndex) {
  const slides = media.querySelectorAll(".project-media-slide");
  const dots = media.querySelectorAll(".slide-dot");
  const targetSlide = slides[targetIndex];
  if (!targetSlide) return;

  const targetImg = targetSlide.querySelector("img");
  const applySwitch = () => {
    media.dataset.slide = targetIndex.toString();
    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === targetIndex);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === targetIndex);
    });
  };

  // If image is still downloading, don't show a blank box; switch once loaded
  if (targetImg && !targetImg.complete) {
    targetImg.onload = applySwitch;
    return;
  }

  applySwitch();
}

function setupProjectAudio() {
  const container = document.querySelector("#projects-grid");
  
  window.resetProjectAudioButtons = function() {
    // Reset projects buttons
    document.querySelectorAll(".project-audio-btn").forEach(btn => {
      btn.classList.remove("playing");
      const textSpan = btn.querySelector(".audio-btn-text");
      if (textSpan) textSpan.textContent = "Listen";
      const iconSpan = btn.querySelector(".audio-btn-icon");
      if (iconSpan) {
        iconSpan.innerHTML = `
          <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        `;
      }
    });

    // Reset startup thought button
    const startupBtn = document.querySelector(".startup-audio-btn");
    if (startupBtn) {
      startupBtn.classList.remove("playing");
      const sText = startupBtn.querySelector(".audio-btn-text");
      if (sText) sText.textContent = "Listen";
      const sIcon = startupBtn.querySelector(".audio-btn-icon");
      if (sIcon) {
        sIcon.innerHTML = `
          <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        `;
      }
    }
  };

  window.stopAllSpeech = function() {
    if (typeof window !== "undefined") {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (window.portraitAudio) {
        window.portraitAudio.pause();
      }
      const video = document.querySelector("#portrait-video");
      if (video) {
        video.pause();
      }
      window.resetProjectAudioButtons();
      
      const portraitBtn = document.querySelector("#portrait-control-btn");
      if (portraitBtn) {
        portraitBtn.classList.remove("playing");
        const playIcon = portraitBtn.querySelector(".play-icon");
        const pauseIcon = portraitBtn.querySelector(".pause-icon");
        if (playIcon) playIcon.style.display = "inline";
        if (pauseIcon) pauseIcon.style.display = "none";
      }
    }
  };

  const getActiveIndianVoice = (voices) => {
    const enInVoices = voices.filter(v => v.lang.toLowerCase().replace("_", "-").startsWith("en-in") || v.name.toLowerCase().includes("india"));
    let selectedVoice = enInVoices.find(v => v.name.toLowerCase().includes("ravi") || v.name.toLowerCase().includes("prabhat") || v.name.toLowerCase().includes("male")) || enInVoices[0];
    
    if (!selectedVoice) {
      const maleKeywords = ["male", "david", "mark", "george", "google us english", "microsoft"];
      for (const kw of maleKeywords) {
        const found = voices.find(v => 
          v.lang.startsWith("en") && 
          v.name.toLowerCase().includes(kw) &&
          (kw === "microsoft" ? (v.name.toLowerCase().includes("david") || v.name.toLowerCase().includes("mark")) : true)
        );
        if (found) {
          selectedVoice = found;
          break;
        }
      }
    }
    return selectedVoice || voices.find(v => v.lang.startsWith("en")) || voices[0] || null;
  };

  if (container) {
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".project-audio-btn");
      if (!btn) return;

      const index = parseInt(btn.dataset.index);
      const project = projects[index];
      if (!project) return;

      if (btn.classList.contains("playing")) {
        window.stopAllSpeech();
        return;
      }

      window.stopAllSpeech();

      btn.classList.add("playing");
      const textSpan = btn.querySelector(".audio-btn-text");
      if (textSpan) textSpan.textContent = "Stop";
      
      const iconSpan = btn.querySelector(".audio-btn-icon");
      if (iconSpan) {
        iconSpan.innerHTML = `
          <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
          </svg>
        `;
      }

      const speechText = `Project ${project.title}. ${project.description} Key points: ${project.highlights.join(". ")}.`;

      if (typeof window !== "undefined" && window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(speechText);
        
        if (typeof window.speechSynthesis.getVoices === "function") {
          const voices = window.speechSynthesis.getVoices();
          const voice = getActiveIndianVoice(voices);
          if (voice) {
            utterance.voice = voice;
            utterance.rate = 1.03;
            utterance.pitch = 1.02;
          }
        }

        utterance.onend = () => {
          btn.classList.remove("playing");
          if (textSpan) textSpan.textContent = "Listen";
          if (iconSpan) {
            iconSpan.innerHTML = `
              <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            `;
          }
        };

        utterance.onerror = () => {
          btn.classList.remove("playing");
          if (textSpan) textSpan.textContent = "Listen";
          if (iconSpan) {
            iconSpan.innerHTML = `
              <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            `;
          }
        };

        window.speechSynthesis.speak(utterance);
      }
    });
  }

  // Startup thought audio click handler
  const startupBtn = document.querySelector(".startup-audio-btn");
  if (startupBtn) {
    startupBtn.addEventListener("click", () => {
      if (startupBtn.classList.contains("playing")) {
        window.stopAllSpeech();
        return;
      }

      window.stopAllSpeech();

      startupBtn.classList.add("playing");
      const textSpan = startupBtn.querySelector(".audio-btn-text");
      if (textSpan) textSpan.textContent = "Stop";
      
      const iconSpan = startupBtn.querySelector(".audio-btn-icon");
      if (iconSpan) {
        iconSpan.innerHTML = `
          <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
          </svg>
        `;
      }

      const speechText = "Startup thought: What if delivery apps could create jobs? Impact Bite Link. Placing the right resume in front of the right person. A social-impact delivery platform idea that uses everyday food orders to improve access and visibility for unemployed, skilled youth. The platform asks users for their occupation during login, then intelligently matches one to two relevant and verified candidate resumes to an order through QR codes or in-app cards. The goal is not to replace job portals, but to bypass noise with targeted visibility.";

      if (typeof window !== "undefined" && window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(speechText);
        
        if (typeof window.speechSynthesis.getVoices === "function") {
          const voices = window.speechSynthesis.getVoices();
          const voice = getActiveIndianVoice(voices);
          if (voice) {
            utterance.voice = voice;
            utterance.rate = 1.03;
            utterance.pitch = 1.02;
          }
        }

        utterance.onend = () => {
          startupBtn.classList.remove("playing");
          if (textSpan) textSpan.textContent = "Listen";
          if (iconSpan) {
            iconSpan.innerHTML = `
              <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            `;
          }
        };

        utterance.onerror = () => {
          startupBtn.classList.remove("playing");
          if (textSpan) textSpan.textContent = "Listen";
          if (iconSpan) {
            iconSpan.innerHTML = `
              <svg class="speaker-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            `;
          }
        };

        window.speechSynthesis.speak(utterance);
      }
    });
  }
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  list.innerHTML = experiences
    .map(
      (exp, index) => `
        <article class="timeline-card reveal-item" style="--delay:${index * 90}ms">
          <div class="timeline-head">
            <div class="timeline-badge" aria-hidden="true">AI</div>
            <div>
              <h3>${exp.title}</h3>
              <h4>${exp.company}</h4>
              <div class="subline">
                <span>${exp.period}</span>
                <span>${exp.location}</span>
              </div>
            </div>
          </div>
          <ul>
            ${exp.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          ${chipList(exp.tech)}
        </article>
      `
    )
    .join("");
}

function renderEducation() {
  const educationList = document.querySelector("#education-list");
  const certificationList = document.querySelector("#certification-list");

  educationList.innerHTML = education
    .map(
      (item, index) => `
        <article class="education-timeline-item reveal-item" style="--delay:${index * 95}ms">
          <div class="education-marker" aria-hidden="true">${education.length - index}</div>
          <div class="education-card">
            <span>${item.period}</span>
            <h3>${item.institution}</h3>
            <p>${item.degree}</p>
            <strong>${item.grade}</strong>
          </div>
        </article>
      `
    )
    .join("");

  certificationList.innerHTML = certifications
    .map(
      (item, index) => `
        <article class="stack-card reveal-item" style="--delay:${index * 70}ms">
          <span>${item.date}</span>
          <h3>${item.name}</h3>
          <p>${item.issuer}</p>
          <a class="cert-link" href="${item.link}" ${externalAttrs(item.link)}>
            View certificate <span class="icon icon-external" aria-hidden="true"></span>
          </a>
        </article>
      `
    )
    .join("");
}

function renderPublications() {
  const list = document.querySelector("#publication-list");
  list.innerHTML = publications
    .map(
      (pub, index) => `
        <article class="publication-card reveal-item" style="--delay:${index * 90}ms">
          <h3>${pub.title}</h3>
          <div class="publication-meta">
            <span>${pub.authors}</span>
            <span>${pub.institution}</span>
            <span>${pub.department}</span>
          </div>
          <p>${pub.abstract}</p>
          ${chipList(pub.keywords)}
          <a class="publication-link" href="${pub.certificateLink}" ${externalAttrs(pub.certificateLink)}>
            View certificate <span class="icon icon-external" aria-hidden="true"></span>
          </a>
        </article>
      `
    )
    .join("");
}

function renderProof() {
  const profileList = document.querySelector("#profile-list");
  const achievementList = document.querySelector("#achievement-list");

  profileList.innerHTML = profiles
    .map(
      (profile, index) => `
        <a class="profile-card reveal-item magnetic" href="${profile.link}" ${externalAttrs(profile.link)} style="--delay:${index * 80}ms">
          <span>Profile</span>
          <h3>${profile.name}</h3>
          <p>${profile.stats}</p>
          <span class="cert-link">Open <span class="icon icon-external" aria-hidden="true"></span></span>
        </a>
      `
    )
    .join("");

  achievementList.innerHTML = achievements
    .map(
      (achievement, index) => `
        <article class="stack-card reveal-item" style="--delay:${index * 80}ms">
          <span>Achievement ${index + 1}</span>
          <p>${achievement}</p>
        </article>
      `
    )
    .join("");
}

function renderContacts() {
  const grid = document.querySelector("#contact-grid");
  grid.innerHTML = contactInfo
    .map((contact, index) => {
      const isExternal = contact.href.startsWith("http");

      return `
        <a class="contact-card reveal-item" href="${contact.href}" ${externalAttrs(contact.href)} style="--delay:${index * 70}ms" aria-label="Open ${contact.label}">
          <div class="contact-icon">${iconSpan(contact.icon, contact.iconText)}</div>
          <span>${contact.label}</span>
          <strong>${contact.value}</strong>
          ${isExternal ? '<span class="contact-arrow icon icon-external" aria-hidden="true"></span>' : ""}
        </a>
      `
    })
    .join("");
}

function setupRevealObserver() {
  const revealTargets = document.querySelectorAll("[data-reveal], .reveal-item");

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const isMobile = window.innerWidth <= 768 || "ontouchstart" in window;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: isMobile ? "80px 0px 80px 0px" : "60px 0px 60px 0px",
      threshold: isMobile ? 0.01 : 0.04,
    }
  );

  revealTargets.forEach((target) => {
    if (target.classList.contains("is-visible")) return;

    const rect = target.getBoundingClientRect();
    if (rect.top <= (window.innerHeight || document.documentElement.clientHeight) + 50 && rect.bottom >= -50) {
      target.classList.add("is-visible");
    } else {
      observer.observe(target);
    }
  });
}

function setupProjectFilters() {
  const filterBar = document.querySelector("#project-filters");
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    const activeFilter = button.dataset.filter;
    filterBar.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
    renderProjects(activeFilter);
    setupRevealObserver();
    setupMagnetic();
    setupTiltCards();
  });
}

function setupNav() {
  const topbar = document.querySelector(".topbar");
  const toggle = document.querySelector(".nav-toggle");
  const allNavLinks = [...document.querySelectorAll(".nav-links a")];
  const sectionLinks = allNavLinks.filter((link) => {
    const href = link.getAttribute("href");
    return href && href.startsWith("#") && href.length > 1;
  });
  const sections = sectionLinks
    .map((link) => {
      try {
        return document.querySelector(link.getAttribute("href"));
      } catch (e) {
        return null;
      }
    })
    .filter(Boolean);

  if (toggle && topbar) {
    toggle.addEventListener("click", () => {
      const open = !topbar.classList.contains("nav-open");
      topbar.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  allNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (topbar) topbar.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        sectionLinks.forEach((link) => link.classList.toggle("active", link === activeLink));
      });
    },
    { rootMargin: "-35% 0px -58% 0px", threshold: 0.01 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupScrollProgress() {
  const progress = document.querySelector(".scroll-progress");
  if (!progress) return;
  let ticking = false;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const value = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progress.style.width = `${value}%`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function setupMagnetic() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".magnetic").forEach((element) => {
    if (element.dataset.magneticReady) return;
    element.dataset.magneticReady = "true";

    let rect = null;

    element.addEventListener("pointerenter", () => {
      rect = element.getBoundingClientRect();
    }, { passive: true });

    element.addEventListener("pointermove", (event) => {
      if (!rect) rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }, { passive: true });

    element.addEventListener("pointerleave", () => {
      rect = null;
      element.style.transform = "";
    }, { passive: true });
  });
}

function setupCursorAura() {
  const aura = document.querySelector(".cursor-aura");
  if (!aura || !window.matchMedia("(pointer: fine)").matches) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener(
    "pointermove",
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    },
    { passive: true }
  );

  const tick = () => {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    aura.style.transform = `translate3d(${currentX - 140}px, ${currentY - 140}px, 0)`;
    requestAnimationFrame(tick);
  };

  tick();
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const animateCounter = (counter) => {
    if (counter.dataset.counted) return;
    counter.dataset.counted = "true";

    const target = Number(counter.dataset.counter);
    const decimals = Number(counter.dataset.decimals || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      counter.textContent = `${value.toFixed(decimals)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupTiltCards() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const cards = document.querySelectorAll(
    ".skill-card, .project-card, .startup-card, .startup-step, .impact-card, .timeline-card, .education-card, .stack-card, .publication-card, .profile-card, .contact-card"
  );

  cards.forEach((card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "true";

    let rect = null;

    card.addEventListener("pointerenter", () => {
      rect = card.getBoundingClientRect();
    }, { passive: true });

    card.addEventListener("pointermove", (event) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = ((y / rect.height) - 0.5) * -8;

      card.style.setProperty("--shine-x", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--shine-y", `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      rect = null;
      card.style.transform = "";
      card.style.removeProperty("--shine-x");
      card.style.removeProperty("--shine-y");
    }, { passive: true });
  });
}

function setupAssistant() {
  const toggle = document.querySelector(".assistant-toggle");
  const panel = document.querySelector("#portfolio-assistant");
  const closeButton = document.querySelector(".assistant-close");
  const messageList = document.querySelector("#assistant-messages");
  const suggestionList = document.querySelector("#assistant-suggestions");
  const form = document.querySelector("#assistant-form");
  const input = document.querySelector("#assistant-input");

  if (!toggle || !panel || !messageList || !suggestionList || !form || !input) return;

  const renderMessage = (role, text) => {
    const wrapper = document.createElement("article");
    wrapper.className = `assistant-message assistant-${role}`;

    const title = document.createElement("strong");
    title.textContent = role === "bot" ? "Portfolio AI" : "You";

    const body = document.createElement("div");
    text
      .split("\n")
      .filter(Boolean)
      .forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        body.appendChild(paragraph);
      });

    wrapper.append(title, body);
    messageList.appendChild(wrapper);
    messageList.scrollTop = messageList.scrollHeight;
  };

  const renderTyping = () => {
    const typing = document.createElement("article");
    typing.className = "assistant-message assistant-bot";
    typing.dataset.typing = "true";
    typing.innerHTML = `
      <strong>Portfolio AI</strong>
      <div class="assistant-typing" aria-label="Assistant is thinking">
        <span></span><span></span><span></span>
      </div>
    `;
    messageList.appendChild(typing);
    messageList.scrollTop = messageList.scrollHeight;
    return typing;
  };

  const setOpen = (open) => {
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      window.setTimeout(() => input.focus(), 120);
    }
  };

  const keywords = (value) => value.toLowerCase();
  const assistantSummary =
    "Ashrith is a backend-focused Java and Spring Boot developer with projects in microservices, AI-enabled APIs, data services, and system design.";

  function buildAssistantReply(message) {
    const text = keywords(message);
    const projectMatch = projects.find((project) => {
      const titleWords = keywords(project.title).replace(/[^a-z0-9 ]/g, "").split(" ");
      return titleWords.some((word) => word.length > 3 && text.includes(word));
    });

    if (/(hello|hi|hey|good morning|good evening)/.test(text)) {
      return `Hi, I can help with Ashrith's projects, skills, internship, publication, startup idea, or contact details.\n${assistantSummary}`;
    }

    if (/(role|looking|hire|open to|job)/.test(text)) {
      return "Ashrith is looking for Backend Developer, Java Developer, and Software Developer roles.\nHe is especially aligned with API development, Spring Boot services, microservices, and backend system design.";
    }

    if (/(skill|stack|java|spring|database|tool|tech)/.test(text)) {
      return "Core stack: Java, Spring Boot, Spring Cloud, REST APIs, MySQL, PostgreSQL, MongoDB, Redis, Docker, Git, Swagger, Postman, and Selenium.\nThe strongest positioning is backend engineering with Java and Spring Boot.";
    }

    if (/(app store|appstore|marketplace|distribution|ashrith_store)/.test(text)) {
      return "Ashrith Labs — Personal App Store (Ashrith_Store) is a full-stack software distribution platform live at https://app-store-frontend-sigma.vercel.app/.\nBackend: Java 21 & Spring Boot 3.4 modular monolith (10 modules, 13 Flyway PostgreSQL tables on Neon, JJWT + rotating refresh token family revocation, HMAC-SHA256 GitHub & Vercel/Render webhooks, SSRF-safe 5-hop download proxy, and SemVer rollback).\nFrontend: React 19, TypeScript, Tailwind CSS 4, and TanStack React Query.";
    }

    if (/(dsa|atlas|visualizer|algorithm|java tracer|leetcode|aptitude|sql)/.test(text)) {
      return "DSA Atlas — Interactive Algorithm Visualizer & Java Tracer (Nov 2026) is live at https://dsa-card-visualizer.vercel.app/.\nIt unifies 4,716 curated problems across 20 DSA categories, company prep banks, SQL Zero-to-Hero labs, and Aptitude dashboards, backed by interactive Flow/Recursion/Memory visualizers and a Dockerized JavaTracer sandbox API on Render.";
    }

    if (projectMatch) {
      return `${projectMatch.title} (${projectMatch.period})\n${projectMatch.description}\nKey points: ${projectMatch.highlights.slice(0, 3).join("; ")}.\nTech: ${projectMatch.tech.join(", ")}.`;
    }

    if (/(project|portfolio|work)/.test(text)) {
      return "Highlighted engineering projects include Ashrith Labs Personal App Store, DSA Atlas Algorithm Visualizer & Java Tracer, Indian Railway Live Tracker & RailAI Assistant, Smart Sleep Timer Android Engine, LedgerFlow Multi-Tenant Loan & Debt Management System, Tour Expense Tracker Platform, Nexus Subscription Center, Referral Hub Automated Job Outreach, Tasker AHT Productivity Tracking System, Hospital Management System, Service Manager, Fitness Tracker Microservices, Quiz Microservices, and MoodFlix recommendation backend.\nAsk me about a specific one like app store, dsa atlas, railway, sleep timer, ledgerflow, tour, expense tracker, nexus, referral hub, tasker, hospital, service manager, fitness, quiz, or startup.";
    }

    if (/(experience|intern|ethara|llm)/.test(text)) {
      return "Ashrith worked as an LLM Post Training Intern at Ethara AI from Jan 2026 to Apr 2026.\nThe work included data annotation, model evaluation, response quality improvement, dataset curation, and error analysis for better model reliability.";
    }

    if (/(education|college|school|gpa|certification|certification|oracle|wipro|salesforce)/.test(text)) {
      return "Education: B.Tech in CSE (AI and ML) at Institute of Aeronautical Engineering, completed May 2026, GPA 7.92/10.\nCertifications include Agentforce Specialist, AI Foundations Associate, and Java Full Stack.";
    }

    if (/(paper|publication|research|fastag|society)/.test(text)) {
      return "Ashrith published research on fraudulent FASTag transaction detection.\nThe paper is listed under Advanced Research Society for Science and Sociology and focuses on machine learning-based fraud identification using methods like Random Forest, Isolation Forest, and autoencoders.";
    }

    if (/(startup|impact|delivery|food|qr|job visibility)/.test(text)) {
      return "The startup thought is Impact Bite Link.\nIt is a delivery-platform idea where customer occupation helps match 1-2 relevant verified resumes of unemployed youth to a food order using QR codes or in-app cards.\nThe goal is to create access and visibility rather than compete only on discounts or speed.";
    }

    if (/(contact|email|phone|linkedin|github|resume)/.test(text)) {
      return "You can reach Ashrith at ashrithbalajigudla@gmail.com.\nLinkedIn: linkedin.com/in/ashrith-balaji-gudla-5768302a8\nGitHub: github.com/ashrithBalaji456\nPhone: +91 9110701428.";
    }

    return `${assistantSummary}\nTry asking about the hospital project, internship, startup idea, publication, or contact details.`;
  }

  assistantPrompts.forEach((prompt) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "assistant-suggestion";
    button.textContent = prompt;
    button.addEventListener("click", () => {
      input.value = prompt;
      form.requestSubmit();
    });
    suggestionList.appendChild(button);
  });

  renderMessage(
    "bot",
    "Hi, I am Ashrith's portfolio assistant.\nAsk me about projects, backend skills, internship experience, the publication, the startup idea, or contact details."
  );

  toggle.addEventListener("click", () => setOpen(!panel.classList.contains("is-open")));
  closeButton.addEventListener("click", () => setOpen(false));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) return;

    renderMessage("user", message);
    input.value = "";

    const typing = renderTyping();
    window.setTimeout(() => {
      typing.remove();
      renderMessage("bot", buildAssistantReply(message));
    }, 520);
  });
}

function setupCanvas() {
  const canvas = document.querySelector("#hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const nodes = [
    { label: "API Gateway", x: 0.18, y: 0.28, color: "#59ead2", lightColor: "#0284c7" },
    { label: "Auth", x: 0.42, y: 0.2, color: "#ffd36b", lightColor: "#d97706" },
    { label: "Spring Boot", x: 0.62, y: 0.34, color: "#9cf6a5", lightColor: "#059669" },
    { label: "Kafka", x: 0.82, y: 0.22, color: "#ff7897", lightColor: "#e11d48" },
    { label: "PostgreSQL", x: 0.72, y: 0.68, color: "#8ab4ff", lightColor: "#4f46e5" },
    { label: "LLM Eval", x: 0.34, y: 0.68, color: "#ffd36b", lightColor: "#d97706" },
    { label: "API Client", x: 0.13, y: 0.63, color: "#ff7897", lightColor: "#e11d48" },
  ];
  const links = [
    [0, 1],
    [1, 2],
    [2, 3],
    [2, 4],
    [2, 5],
    [0, 6],
    [6, 5],
    [5, 4],
  ];
  const codeRows = [
    "GET /api/projects 200",
    "service.registry.sync()",
    "jwt.verify(request)",
    "kafka.publish(event)",
    "repository.findById()",
    "model.evaluate(answer)",
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointerX = 0.5;
  let pointerY = 0.5;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function nodePoint(node) {
    return {
      x: node.x * width + (pointerX - 0.5) * 18,
      y: node.y * height + (pointerY - 0.5) * 18,
    };
  }

  function drawNode(node, time, index, isLight) {
    const point = nodePoint(node);
    const pulse = Math.sin(time * 0.0024 + index) * 0.5 + 0.5;
    const w = node.label.length * 7 + 36;
    const h = 38;
    const nodeColor = isLight ? node.lightColor : node.color;

    ctx.save();
    ctx.translate(point.x, point.y + Math.sin(time * 0.0016 + index) * 8);

    if (isLight) {
      ctx.shadowColor = "rgba(79, 70, 229, 0.2)";
      ctx.shadowBlur = 10 + pulse * 14;
      ctx.strokeStyle = `${nodeColor}cc`;
      ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
      ctx.lineWidth = 1.5;
      roundRect(ctx, -w / 2, -h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#0f172a";
      ctx.font = "760 12px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.label, 0, 1);
    } else {
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 12 + pulse * 22;
      ctx.strokeStyle = `${node.color}88`;
      ctx.fillStyle = "rgba(255,255,255,0.075)";
      ctx.lineWidth = 1;
      roundRect(ctx, -w / 2, -h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = node.color;
      ctx.font = "700 12px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.label, 0, 1);
    }

    ctx.restore();
  }

  function drawLinks(time, isLight) {
    ctx.save();
    links.forEach(([fromIndex, toIndex], index) => {
      const from = nodePoint(nodes[fromIndex]);
      const to = nodePoint(nodes[toIndex]);
      const progress = (time * 0.00024 + index * 0.17) % 1;
      const packetX = from.x + (to.x - from.x) * progress;
      const packetY = from.y + (to.y - from.y) * progress;
      const targetColor = isLight ? nodes[toIndex].lightColor : nodes[toIndex].color;

      ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.12)" : "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = isLight ? 1.2 : 1;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      ctx.fillStyle = targetColor;
      ctx.shadowColor = targetColor;
      ctx.shadowBlur = isLight ? 10 : 16;
      ctx.beginPath();
      ctx.arc(packetX, packetY, isLight ? 3.5 : 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    ctx.restore();
  }

  function drawCodeRain(time, isLight) {
    ctx.save();
    ctx.globalAlpha = isLight ? 0.32 : 0.42;
    ctx.font = "600 12px SFMono-Regular, Consolas, monospace";
    ctx.textBaseline = "top";
    for (let column = 0; column < 9; column += 1) {
      const x = 28 + column * 168 + Math.sin(time * 0.0008 + column) * 18;
      const offset = (time * (0.018 + column * 0.002) + column * 80) % (height + 160);
      for (let row = 0; row < 5; row += 1) {
        const y = (offset + row * 96) % (height + 130) - 100;
        const text = codeRows[(column + row) % codeRows.length];
        if (isLight) {
          ctx.fillStyle = row % 2 ? "rgba(79, 70, 229, 0.4)" : "rgba(2, 132, 199, 0.35)";
        } else {
          ctx.fillStyle = row % 2 ? "rgba(89,234,210,0.34)" : "rgba(255,255,255,0.18)";
        }
        ctx.fillText(text, x, y);
      }
    }
    ctx.restore();
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    if (isLight) {
      gradient.addColorStop(0, "rgba(2, 132, 199, 0.06)");
      gradient.addColorStop(0.38, "rgba(79, 70, 229, 0.04)");
      gradient.addColorStop(0.66, "rgba(225, 29, 72, 0.04)");
      gradient.addColorStop(1, "rgba(217, 119, 6, 0.03)");
    } else {
      gradient.addColorStop(0, "rgba(89,234,210,0.08)");
      gradient.addColorStop(0.38, "rgba(138,180,255,0.04)");
      gradient.addColorStop(0.66, "rgba(255,120,151,0.06)");
      gradient.addColorStop(1, "rgba(255,211,107,0.045)");
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    drawCodeRain(time, isLight);
    drawLinks(time, isLight);
    nodes.forEach((node, index) => drawNode(node, time, index, isLight));

    if (isCanvasVisible) {
      rafId = requestAnimationFrame(draw);
    } else {
      rafId = null;
    }
  }

  let isCanvasVisible = true;
  let rafId = null;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isCanvasVisible = entry.isIntersecting;
          if (isCanvasVisible && !rafId) {
            rafId = requestAnimationFrame(draw);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
  }

  function roundRect(context, x, y, w, h, r) {
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + w - r, y);
    context.quadraticCurveTo(x + w, y, x + w, y + r);
    context.lineTo(x + w, y + h - r);
    context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    context.lineTo(x + r, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = event.clientX / Math.max(window.innerWidth, 1);
      pointerY = event.clientY / Math.max(window.innerHeight, 1);
    },
    { passive: true }
  );
  window.addEventListener("resize", resize);

  resize();
  requestAnimationFrame(draw);
}

function setupTalkingPortrait() {
  const container = document.querySelector(".portrait-container");
  const img = document.querySelector("#portrait-img");
  const video = document.querySelector("#portrait-video");
  const controlBtn = document.querySelector("#portrait-control-btn");
  const playIcon = controlBtn?.querySelector(".play-icon");
  const pauseIcon = controlBtn?.querySelector(".pause-icon");
  const badge = document.querySelector("#portrait-badge");
  const visualizer = document.querySelector("#portrait-visualizer");
  const subContainer = document.querySelector("#portrait-subtitles-container");
  const subText = document.querySelector("#portrait-subtitles");

  if (!controlBtn || !img) return;

  const selfIntroText = "Hi, I'm Ashrith Balaji, a Java Developer from Hyderabad, India. I recently graduated with a B Tech in Computer Science and Engineering from the Institute of Aeronautical Engineering. I work with Java and Spring Boot to build backend systems and REST APIs. I'm now looking for a full-time Java developer role where I can work on real systems and keep growing. Thank you.";

  const audio = new Audio("./assets/self-intro.mp3");
  window.portraitAudio = audio;
  let subtitles = [];
  let useVideo = false;
  let useAudio = true;
  let audioCtx = null;
  let analyser = null;
  let sourceNode = null;
  let animationId = null;

  // Web Speech API variables
  let voices = [];
  let isSpeakingSpeech = false;
  let speechWords = [];
  let activeWordIndex = -1;

  // Load voices for Web Speech API
  const loadVoices = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    voices = window.speechSynthesis.getVoices();
  };
  if (typeof window !== "undefined" && window.speechSynthesis) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    loadVoices();
  }

  // Get English male voice
  const getMaleVoice = () => {
    loadVoices();
    const maleKeywords = ["male", "david", "mark", "george", "ravi", "google us english", "microsoft"];
    for (const kw of maleKeywords) {
      const found = voices.find(v => 
        v.lang.startsWith("en") && 
        v.name.toLowerCase().includes(kw) &&
        (kw === "microsoft" ? (v.name.toLowerCase().includes("david") || v.name.toLowerCase().includes("mark")) : true)
      );
      if (found) return found;
    }
    const enVoice = voices.find(v => v.lang.startsWith("en"));
    return enVoice || voices[0] || null;
  };

  // Load subtitles from JSON
  fetch("./assets/self-intro.json")
    .then((r) => r.json())
    .then((data) => {
      subtitles = data;
    })
    .catch((err) => {
      console.warn("Could not load subtitles from JSON, using estimated timing fallback", err);
      const words = selfIntroText.split(/\s+/);
      const duration = 25.5; // Estimated duration for the text
      const timePerWord = duration / words.length;
      subtitles = words.map((word, index) => ({
        word,
        start: Math.round(index * timePerWord * 100) / 100,
        end: Math.round((index + 1) * timePerWord * 100) / 100,
      }));
    });

  // Check if video file actually exists and is playable
  video.addEventListener("error", () => {
    console.log("Video not found or failed to load. Trying audio fallback.");
    useVideo = false;
    video.style.display = "none";
    img.style.display = "block";
  });

  video.addEventListener("canplaythrough", () => {
    useVideo = true;
  });

  // Check if audio file fails to load
  audio.addEventListener("error", () => {
    console.log("Audio file failed to load. Falling back to browser SpeechSynthesis.");
    useAudio = false;
  });

  // Force video load to trigger the error or canplaythrough event
  video.load();

  const isPlaying = () => controlBtn.classList.contains("playing");

  // Toggle playback
  controlBtn.addEventListener("click", () => {
    if (isPlaying()) {
      pauseAllPlayback();
      return;
    }

    if (useVideo && useAudio) {
      startSyncPlayback();
    } else if (useVideo) {
      startVideoOnlyPlayback();
    } else if (useAudio) {
      startAudioOnlyPlayback();
    } else {
      speakWithTTS(selfIntroText);
    }
  });

  // Also allow any .trigger-video-intro buttons to play the video intro
  document.querySelectorAll(".trigger-video-intro").forEach((btn) => {
    btn.addEventListener("click", () => {
      const portraitEl = document.querySelector("#hero-portrait");
      if (portraitEl) {
        portraitEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (!isPlaying()) {
        controlBtn.click();
      }
    });
  });

  function startSyncPlayback() {
    cancelAllOtherAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    video.muted = true;
    video.loop = true;
    video.currentTime = 0;
    audio.currentTime = 0;

    const playVideoPromise = video.play();
    const playAudioPromise = audio.play();

    Promise.all([playVideoPromise, playAudioPromise])
      .then(() => {
        setPlayingUI(true);
        img.style.opacity = "0";
        video.style.display = "block";
        video.style.opacity = "1";

        initAudioAnalysis(audio);
        if (visualizer) {
          visualizer.classList.add("active");
          renderVisualizer();
        }
        updateSubtitles(audio);
      })
      .catch((err) => {
        console.warn("Sync playback failed, attempting audio-only playback", err);
        startAudioOnlyPlayback();
      });
  }

  function startVideoOnlyPlayback() {
    cancelAllOtherAudio();
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;

    video.play()
      .then(() => {
        setPlayingUI(true);
        img.style.opacity = "0";
        video.style.display = "block";
        video.style.opacity = "1";

        initAudioAnalysis(video);
        if (visualizer) {
          visualizer.classList.add("active");
          renderVisualizer();
        }
        updateSubtitles(video);
      })
      .catch((err) => {
        console.warn("Video-only playback failed", err);
        if (useAudio) startAudioOnlyPlayback();
      });
  }

  function startAudioOnlyPlayback() {
    cancelAllOtherAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    audio.currentTime = 0;

    audio.play()
      .then(() => {
        setPlayingUI(true);
        initAudioAnalysis(audio);
        if (visualizer) {
          visualizer.classList.add("active");
          renderVisualizer();
        }
        updateSubtitles(audio);
      })
      .catch((err) => {
        console.warn("Audio playback failed, falling back to browser SpeechSynthesis", err);
        useAudio = false;
        speakWithTTS(selfIntroText);
      });
  }

  function pauseAllPlayback() {
    if (video) video.pause();
    if (audio) audio.pause();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setPlayingUI(false);
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
  }

  function setPlayingUI(playing) {
    if (playing) {
      controlBtn.classList.add("playing");
      if (playIcon) playIcon.style.display = "none";
      if (pauseIcon) pauseIcon.style.display = "inline";
      if (badge) badge.style.display = "none";
      if (subContainer) subContainer.style.display = "block";
    } else {
      controlBtn.classList.remove("playing");
      if (playIcon) playIcon.style.display = "inline";
      if (pauseIcon) pauseIcon.style.display = "none";
      if (badge) badge.style.display = "flex";
      if (subContainer) subContainer.style.display = "none";
      if (visualizer) visualizer.classList.remove("active");
    }
  }

  function cancelAllOtherAudio() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    isSpeakingSpeech = false;
    if (window.resetProjectAudioButtons) {
      window.resetProjectAudioButtons();
    }
  }

  const onEnded = () => {
    pauseAllPlayback();

    if (useVideo) {
      video.style.opacity = "0";
      img.style.opacity = "1";
      setTimeout(() => {
        if (video.style.opacity === "0") {
          video.style.display = "none";
        }
      }, 400);
    }
  };

  audio.addEventListener("ended", onEnded);
  video.addEventListener("ended", onEnded);
  audio.addEventListener("pause", () => {
    if (audio.ended) return;
    pauseAllPlayback();
  });
  video.addEventListener("pause", () => {
    if (video.ended) return;
    pauseAllPlayback();
  });

  function speakWithTTS(text) {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (window.resetProjectAudioButtons) {
      window.resetProjectAudioButtons();
    }

    // Pause all media elements
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    window.speechSynthesis.cancel();
    
    const voice = getMaleVoice();
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      // Adjust pitch/rate slightly for a younger 21-year-old male sounding voice if possible
      utterance.rate = 1.03;
      utterance.pitch = 1.02;
    }
    
    speechWords = text.split(/\s+/);
    activeWordIndex = -1;
    renderTTSSubtitles();
    
    utterance.onboundary = (event) => {
      if (event.name === "word") {
        let charCount = 0;
        for (let i = 0; i < speechWords.length; i++) {
          const word = speechWords[i];
          if (event.charIndex >= charCount && event.charIndex < charCount + word.length + 5) {
            activeWordIndex = i;
            highlightTTSWord(i);
            break;
          }
          charCount += word.length + 1;
        }
      }
    };

    utterance.onstart = () => {
      isSpeakingSpeech = true;
      controlBtn.classList.add("playing");
      if (playIcon) playIcon.style.display = "none";
      if (pauseIcon) pauseIcon.style.display = "inline";
      if (badge) badge.style.display = "none";
      if (subContainer) subContainer.style.display = "block";
      if (visualizer) {
        visualizer.classList.add("active");
        renderVisualizer();
      }
      updateTTSSubtitlesLoop();
    };

    utterance.onend = () => {
      resetTTSState();
    };

    utterance.onerror = (err) => {
      console.error("SpeechSynthesis error:", err);
      resetTTSState();
    };

    window.speechSynthesis.speak(utterance);
  }

  function renderTTSSubtitles() {
    if (!subText) return;
    subText.innerHTML = "";
    speechWords.forEach((word) => {
      const span = document.createElement("span");
      span.textContent = word;
      subText.appendChild(span);
    });
  }

  function highlightTTSWord(index) {
    if (!subText) return;
    const spans = subText.querySelectorAll("span");
    spans.forEach((span, i) => {
      if (i === index) {
        span.classList.add("active");
        span.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center"
        });
      } else {
        span.classList.remove("active");
      }
    });
  }

  function updateTTSSubtitlesLoop() {
    if (!isSpeakingSpeech || window.speechSynthesis.paused) return;
    highlightTTSWord(activeWordIndex);
    requestAnimationFrame(updateTTSSubtitlesLoop);
  }

  function resetTTSState() {
    isSpeakingSpeech = false;
    controlBtn.classList.remove("playing");
    if (playIcon) playIcon.style.display = "inline";
    if (pauseIcon) pauseIcon.style.display = "none";
    if (badge) badge.style.display = "flex";
    if (subContainer) subContainer.style.display = "none";
    if (visualizer) visualizer.classList.remove("active");
    window.speechSynthesis.cancel();
  }

  // Setup Web Audio API for real audio analysis
  function initAudioAnalysis(mediaElement) {
    if (audioCtx) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;

      sourceNode = audioCtx.createMediaElementSource(mediaElement);
      sourceNode.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (err) {
      console.warn("Web Audio API not fully supported or routing failed", err);
    }
  }

  // Render visualizer canvas
  if (visualizer) {
    const canvasCtx = visualizer.getContext("2d");
    let dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = visualizer.getBoundingClientRect();
      visualizer.width = rect.width * dpr;
      visualizer.height = rect.height * dpr;
      canvasCtx.scale(dpr, dpr);
    };

    window.addEventListener("resize", resizeCanvas);
    setTimeout(resizeCanvas, 200);

    const renderVisualizer = () => {
      if (!visualizer.classList.contains("active")) return;

      animationId = requestAnimationFrame(renderVisualizer);

      const width = visualizer.width / dpr;
      const height = visualizer.height / dpr;
      canvasCtx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) / 2 - 20;

      let bufferLength = 128;
      let dataArray = new Uint8Array(bufferLength);

      if (analyser) {
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Procedural speech visualizer animation for browser TTS fallback
        if (isSpeakingSpeech && !window.speechSynthesis.paused) {
          const time = Date.now() * 0.005;
          for (let i = 0; i < bufferLength; i++) {
            const base = Math.sin(time + i * 0.1) * 60 + 80;
            const noise = Math.random() * 25;
            const formant = Math.sin(time * 0.3 + i * 0.05) * 35;
            const rollOff = Math.max(0, 1 - i / bufferLength);
            dataArray[i] = Math.max(0, (base + noise + formant) * rollOff);
          }
        } else {
          dataArray.fill(0);
        }
      }

      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        sum += dataArray[i];
      }
      const average = sum / bufferLength;
      const pulseFactor = average / 255;

      // Draw ambient pulse glow behind the portrait
      canvasCtx.save();
      canvasCtx.beginPath();
      canvasCtx.arc(centerX, centerY, baseRadius + pulseFactor * 32, 0, Math.PI * 2);
      const pulseGrad = canvasCtx.createRadialGradient(
        centerX, centerY, baseRadius,
        centerX, centerY, baseRadius + 10 + pulseFactor * 40
      );
      pulseGrad.addColorStop(0, "rgba(89, 234, 210, 0.45)");
      pulseGrad.addColorStop(0.3, "rgba(138, 180, 255, 0.22)");
      pulseGrad.addColorStop(1, "rgba(255, 120, 151, 0)");
      canvasCtx.fillStyle = pulseGrad;
      canvasCtx.fill();
      canvasCtx.restore();

      // Draw frequency bar lines
      const numBars = 72;
      canvasCtx.save();
      canvasCtx.lineWidth = 2.5;
      
      for (let i = 0; i < numBars; i++) {
        const dataIndex = Math.floor((i / numBars) * bufferLength);
        const frequencyVal = dataArray[dataIndex];
        const barHeight = (frequencyVal / 255) * 36;

        const angle = (i / numBars) * Math.PI * 2;
        const xStart = centerX + Math.cos(angle) * baseRadius;
        const yStart = centerY + Math.sin(angle) * baseRadius;
        const xEnd = centerX + Math.cos(angle) * (baseRadius + barHeight);
        const yEnd = centerY + Math.sin(angle) * (baseRadius + barHeight);

        const grad = canvasCtx.createLinearGradient(xStart, yStart, xEnd, yEnd);
        grad.addColorStop(0, "#59ead2");
        grad.addColorStop(0.5, "#8ab4ff");
        grad.addColorStop(1, "rgba(255, 120, 151, 0.1)");

        canvasCtx.strokeStyle = grad;
        canvasCtx.beginPath();
        canvasCtx.moveTo(xStart, yStart);
        canvasCtx.lineTo(xEnd, yEnd);
        canvasCtx.stroke();
      }
      canvasCtx.restore();
    };
  }

  // Update subtitles for audio/video file
  function updateSubtitles(mediaElement) {
    if (!subText || !subContainer) return;
    if (mediaElement.paused || mediaElement.ended) return;

    const currentTime = mediaElement.currentTime;

    if (subText.children.length === 0 && subtitles.length > 0) {
      subText.innerHTML = "";
      subtitles.forEach((item) => {
        const span = document.createElement("span");
        span.textContent = item.word;
        span.dataset.start = item.start;
        span.dataset.end = item.end;
        subText.appendChild(span);
      });
    }

    const spans = subText.querySelectorAll("span");
    spans.forEach((span) => {
      const start = parseFloat(span.dataset.start);
      const end = parseFloat(span.dataset.end);

      if (currentTime >= start && currentTime <= end) {
        span.classList.add("active");
        span.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center"
        });
      } else {
        span.classList.remove("active");
      }
    });

    if (!mediaElement.paused && !mediaElement.ended) {
      requestAnimationFrame(() => updateSubtitles(mediaElement));
    }
  }
}

function setupThemeToggle() {
  const toggleBtn = document.querySelector("#theme-toggle");
  if (!toggleBtn) return;

  // Synthesized audio feedback (crystalline celestial chime for light, deep space tone for dark)
  function playThemeChime(theme) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      if (theme === "light") {
        const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 crystalline shimmer
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;

          gain.gain.setValueAtTime(0, now + idx * 0.05);
          gain.gain.linearRampToValueAtTime(0.09, now + idx * 0.05 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.35);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.05);
          osc.stop(now + idx * 0.05 + 0.38);
        });
      } else {
        const freqs = [440, 329.63, 220]; // A4, E4, A3 warm space resonance
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = freq;

          gain.gain.setValueAtTime(0, now + idx * 0.07);
          gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.07 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.45);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.48);
        });
      }
    } catch {
      // Audio playback fails silently if restricted
    }
  }

  // Toast notification
  function showThemeToast(message, icon) {
    let toast = document.querySelector("#theme-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "theme-toast";
      toast.className = "theme-toast";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="theme-toast-icon">${icon}</span><span>${message}</span>`;
    toast.classList.add("show");
    if (toast.hideTimer) clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function syncAriaState(theme) {
    const isLight = theme === "light";
    toggleBtn.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
    toggleBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
    toggleBtn.setAttribute("title", isLight ? "Switch to Deep Cosmos Theme" : "Switch to Luminous Light Theme");
  }

  function applyTheme(newTheme) {
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    syncAriaState(newTheme);
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: newTheme } }));
  }

  // Initial aria sync
  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  syncAriaState(currentTheme);

  toggleBtn.addEventListener("click", (event) => {
    const active = document.documentElement.getAttribute("data-theme") || "dark";
    const next = active === "light" ? "dark" : "light";

    playThemeChime(next);
    showThemeToast(
      next === "light" ? "Luminous Light Theme Activated" : "Deep Cosmos Theme Activated",
      next === "light" ? "☀️" : "🌙"
    );

    // Circular Expand Wave Transition if supported
    if (document.startViewTransition) {
      const rect = toggleBtn.getBoundingClientRect();
      const x = event.clientX || (rect.left + rect.width / 2);
      const y = event.clientY || (rect.top + rect.height / 2);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        applyTheme(next);
      });

      transition.ready.then(() => {
        const clipPath = [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ];
        document.documentElement.animate(
          {
            clipPath: clipPath
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      });
    } else {
      applyTheme(next);
    }
  });
}

function boot() {
  setupThemeToggle();
  renderSkills();
  renderFilters();
  renderProjects();
  renderFreelance();
  renderExperience();
  renderEducation();
  renderPublications();
  renderProof();
  renderContacts();
  setupRevealObserver();
  setupProjectFilters();
  setupNav();
  setupScrollProgress();
  setupMagnetic();
  setupCursorAura();
  setupCounters();
  setupTiltCards();
  setupAssistant();
  setupCanvas();
  setupTalkingPortrait();
  setupProjectAudio();
  initLaunchIntro();
  const fsApi = setupFullscreenToggle();
  projectDetailOverlay = createProjectDetailOverlay({
    onThemeToggle: () => document.querySelector("#theme-toggle")?.click(),
    getIsFullscreen: fsApi.isFullscreen,
    onFullscreenToggle: fsApi.toggleFullscreen,
  });

  if (window.location.hash.startsWith("#details=")) {
    const initialId = decodeURIComponent(window.location.hash.slice("#details=".length));
    if (initialId) {
      projectDetailOverlay.openById(initialId, false);
    }
  }

  setupSmoothAnchorScroll();
  setupButtonRipples();
}

function setupFullscreenToggle() {
  const buttons = [
    document.querySelector("#launch-fullscreen-toggle"),
    document.querySelector("#portfolio-fullscreen-toggle"),
  ].filter(Boolean);

  const isFullscreen = () =>
    Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    );

  const syncButtons = () => {
    const active = isFullscreen();
    buttons.forEach((btn) => {
      btn.classList.toggle("is-fullscreen", active);
      btn.setAttribute("aria-pressed", String(active));
      const label = btn.querySelector(".fullscreen-label");
      const icon = btn.querySelector(".fullscreen-icon");
      if (label) {
        label.textContent = active ? "Exit Full Screen" : "Full Screen";
      }
      if (icon) {
        icon.textContent = active ? "✕" : "⛶";
      }
      btn.title = active ? "Exit Full Screen" : "Enter Full Screen";
    });
  };

  const toggleFullscreen = async (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    try {
      if (isFullscreen()) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } else {
        const el = document.documentElement;
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          el.webkitRequestFullscreen();
        }
      }
    } catch (err) {
      console.warn("Fullscreen request failed:", err);
    }
  };

  buttons.forEach((btn) => btn.addEventListener("click", toggleFullscreen));
  document.addEventListener("fullscreenchange", syncButtons);
  document.addEventListener("webkitfullscreenchange", syncButtons);
  syncButtons();

  return { isFullscreen, toggleFullscreen };
}

function setupSmoothAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const topNav = document.querySelector(".topbar");
        const navHeight = topNav ? topNav.offsetHeight : 74;
        const targetTop = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth",
        });
        window.history.pushState(null, "", href);
      }
    });
  });
}

function setupButtonRipples() {
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(
      "button, .button, a.button, .contact-card, .pager-btn, .project-nav-back, .slider-tab-dot, .slider-nav-btn, .dropdown-trigger-btn, .filter-button, .detail-action-btn, .project-open-pill, .trigger-rocket-launch, .theme-toggle, .nav-toggle, .skip-link"
    );
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "cosmic-btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  });
}

document.addEventListener("DOMContentLoaded", boot);
