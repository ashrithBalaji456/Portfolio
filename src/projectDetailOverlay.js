import { projects } from "./projectsData.js";
import { freelanceProjects } from "./freelanceData.js";

const allDetailItems = [
  ...projects,
  ...freelanceProjects.filter((f) => !projects.some((p) => p.id === f.id)),
];

export function getDetailItems() {
  return allDetailItems;
}

export function createProjectDetailOverlay({ onThemeToggle, getIsFullscreen, onFullscreenToggle } = {}) {
  let currentIndex = 0;
  let currentSlideIndex = 0;
  let totalSlides = 2;
  let slideInterval = null;
  let isSpeaking = false;
  let isOpen = false;
  let previousFocus = null;

  const overlay = document.getElementById("project-detail-overlay");
  if (!overlay) {
    return {
      openById: () => {},
      close: () => {},
      isOpen: () => false,
    };
  }

  const backBtn = document.getElementById("pd-back-btn");
  const breadcrumbCategory = document.getElementById("pd-breadcrumb-category");
  const breadcrumbTitle = document.getElementById("pd-breadcrumb-title");
  const dropdownContainer = document.getElementById("pd-dropdown");
  const dropdownBtn = document.getElementById("pd-dropdown-btn");
  const dropdownLabel = document.getElementById("pd-dropdown-label");
  const dropdownList = document.getElementById("pd-dropdown-list");
  const dropdownScroller = document.getElementById("pd-dropdown-scroller");
  const fullscreenBtn = document.getElementById("pd-fullscreen-btn");
  const themeBtn = document.getElementById("pd-theme-btn");

  const leftCol = document.getElementById("pd-left-col");
  const rightCol = document.getElementById("pd-slider-showcase");
  const categoryBadge = document.getElementById("pd-category-badge");
  const periodBadge = document.getElementById("pd-period-badge");
  const statusBadge = document.getElementById("pd-status-badge");
  const titleEl = document.getElementById("pd-title");
  const taglineEl = document.getElementById("pd-tagline");
  const actionsEl = document.getElementById("pd-actions");
  const descEl = document.getElementById("pd-desc");
  const highlightsEl = document.getElementById("pd-highlights");
  const specsGridEl = document.getElementById("pd-specs-grid");
  const techEl = document.getElementById("pd-tech");
  const prevBtn = document.getElementById("pd-prev-btn");
  const nextBtn = document.getElementById("pd-next-btn");

  const sliderBadgeIcon = document.getElementById("pd-slider-badge-icon");
  const sliderBadgeText = document.getElementById("pd-slider-badge-text");
  const sliderPrevBtn = document.getElementById("pd-slider-prev");
  const sliderNextBtn = document.getElementById("pd-slider-next");
  const scrollContainer = document.getElementById("pd-scroll-container");
  const scrollTrack = document.getElementById("pd-scroll-track");
  const dotsTabs = document.getElementById("pd-dots-tabs");

  const lightboxModal = document.getElementById("pd-lightbox-modal");
  const lightboxImg = document.getElementById("pd-lightbox-img");
  const lightboxCaption = document.getElementById("pd-lightbox-caption");
  const lightboxCloseBtn = document.getElementById("pd-lightbox-close");
  const lightboxBackdrop = document.getElementById("pd-lightbox-backdrop");
  const toastEl = document.getElementById("pd-toast");

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    setTimeout(() => toastEl.classList.remove("visible"), 2800);
  }

  function stopSpeech() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    updateAudioBtnUI(false);
  }

  function updateAudioBtnUI(playing) {
    const btn = document.getElementById("pd-audio-toggle");
    if (!btn) return;
    const icon = btn.querySelector(".audio-btn-icon");
    const text = btn.querySelector(".audio-btn-text");
    if (playing) {
      btn.classList.add("playing");
      if (icon) icon.textContent = "⏹️";
      if (text) text.textContent = "Stop Audio";
    } else {
      btn.classList.remove("playing");
      if (icon) icon.textContent = "🔊";
      if (text) text.textContent = "Listen Overview";
    }
  }

  function speakProject() {
    if (!window.speechSynthesis) {
      showToast("Speech synthesis not supported in this browser.");
      return;
    }
    if (typeof window.stopAllSpeech === "function") {
      window.stopAllSpeech();
    } else {
      window.speechSynthesis.cancel();
    }
    const item = allDetailItems[currentIndex];
    if (!item) return;
    const highlights = (item.highlights || []).slice(0, 3).join(". ");
    const tech = (item.tech || []).slice(0, 4).join(", ");
    const speechText = `${item.title}. ${item.description}. Highlights: ${highlights}. Technologies: ${tech}.`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onstart = () => {
      isSpeaking = true;
      updateAudioBtnUI(true);
    };
    utterance.onend = () => {
      isSpeaking = false;
      updateAudioBtnUI(false);
    };
    utterance.onerror = () => {
      isSpeaking = false;
      updateAudioBtnUI(false);
    };
    window.speechSynthesis.speak(utterance);
  }

  function toggleAudio() {
    if (isSpeaking) stopSpeech();
    else speakProject();
  }

  function stopAutoSlide() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (totalSlides <= 1) return;
    slideInterval = setInterval(() => {
      const next = (currentSlideIndex + 1) % totalSlides;
      goToSlide(next);
    }, 4500);
  }

  function updateSlideUI(idx) {
    currentSlideIndex = idx;
    if (dotsTabs) {
      dotsTabs.querySelectorAll(".slider-tab-dot").forEach((dot) => {
        const target = parseInt(dot.dataset.target || "0", 10);
        dot.classList.toggle("active", target === idx);
      });
    }
    const activeTab = dotsTabs?.querySelector(`.slider-tab-dot[data-target="${idx}"]`);
    const label = activeTab?.querySelector(".tab-dot-label")?.textContent || `Preview ${idx + 1}`;
    const icon = activeTab?.querySelector(".tab-dot-icon")?.textContent || "🖥️";
    if (sliderBadgeIcon) sliderBadgeIcon.textContent = icon;
    if (sliderBadgeText) sliderBadgeText.textContent = `Slide ${idx + 1} / ${totalSlides} • ${label}`;
  }

  function goToSlide(idx) {
    if (!scrollContainer) return;
    const width = scrollContainer.clientWidth || 1;
    scrollContainer.scrollTo({
      left: idx * width,
      behavior: "smooth",
    });
    updateSlideUI(idx);
  }

  function openLightbox(src, caption) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  function buildSlidesForItem(item) {
    const slides = [];
    const prob = item.problemSolved || {
      challenge: item.description,
      solution: (item.highlights && item.highlights[0]) || "",
      outcome: "High reliability and clean architecture.",
    };

    if (Array.isArray(item.images) && item.images.length > 0) {
      item.images.forEach((src, i) => {
        const label = (item.imageLabels && item.imageLabels[i]) || `Preview ${i + 1}`;
        const isProblem = label.toLowerCase().includes("problem") || label.includes("💡");
        slides.push({
          src,
          icon: isProblem ? "💡" : "🖥️",
          label: label.replace(/^💡\s*/, ""),
          title: isProblem ? `💡 Developer at Workstation & Problem Solved` : `🖥️ ${label}`,
          desc: isProblem
            ? `Workstation & architecture scene resolving: "${prob.solution.slice(0, 120)}${prob.solution.length > 120 ? "..." : ""}"`
            : `Production interface for ${item.title}. Shows interactive components, visual layout, and user workflows.`,
        });
      });
    } else {
      if (item.image) {
        slides.push({
          src: item.image,
          icon: "🖥️",
          label: "UI Dashboard",
          title: "🖥️ UI Dashboard & Operational Interface",
          desc: `Production interface for ${item.title}. Shows system workflows, active metrics, search filters, and interactive components.`,
        });
      }
      if (item.devImage) {
        slides.push({
          src: item.devImage,
          icon: "💡",
          label: "Problem Solved",
          title: "💡 Developer at Workstation & Problem Solved",
          desc: `Workstation scene for ${item.title}. Visualizes the developer and holographic architecture resolving: "${prob.solution.slice(0, 110)}..."`,
        });
      }
    }
    return slides;
  }

  function renderItem(index, animate = false, pushHistory = true) {
    const item = allDetailItems[index];
    if (!item) return;
    currentIndex = index;
    const isServiceOnly = !projects.some((p) => p.id === item.id);

    const executeRender = () => {
      if (pushHistory && isOpen) {
        const hash = `#details=${encodeURIComponent(item.id)}`;
        if (window.location.hash !== hash) {
          window.history.replaceState({ detailId: item.id }, "", hash);
        }
      }

      if (breadcrumbCategory) breadcrumbCategory.textContent = isServiceOnly ? "Services" : "Projects";
      if (breadcrumbTitle) breadcrumbTitle.textContent = item.title;
      if (categoryBadge) categoryBadge.textContent = item.category || "Engineering";
      if (periodBadge) periodBadge.textContent = item.period || "2026";
      if (statusBadge) {
        statusBadge.innerHTML = `<span class="status-pulse-dot"></span>${item.statusBadge || (item.client ? `Client: ${item.client}` : "Verified Architecture")}`;
      }

      if (titleEl) titleEl.textContent = item.title;
      if (taglineEl) taglineEl.textContent = item.tagline || item.description;

      if (actionsEl) {
        const liveBtn = item.live
          ? `<a href="${item.live}" target="_blank" rel="noopener noreferrer" class="button button-primary detail-action-btn magnetic">
               <span class="btn-icon">🌐</span> Live Demo
             </a>`
          : "";
        const codeBtn = item.github
          ? `<a href="${item.github}" target="_blank" rel="noopener noreferrer" class="button button-ghost detail-action-btn magnetic">
               <span class="btn-icon">💻</span> View Code
             </a>`
          : "";
        const audioBtn = `
          <button id="pd-audio-toggle" class="button button-ghost detail-action-btn magnetic" type="button" aria-label="Listen to project overview">
            <span class="audio-btn-icon">🔊</span>
            <span class="audio-btn-text">Listen Overview</span>
          </button>`;
        const shareBtn = `
          <button id="pd-share-btn" class="button button-ghost detail-action-btn magnetic" type="button" aria-label="Copy share link">
            <span class="btn-icon">🔗</span> Share
          </button>`;

        actionsEl.innerHTML = `${liveBtn}${codeBtn}${audioBtn}${shareBtn}`;
        document.getElementById("pd-audio-toggle")?.addEventListener("click", toggleAudio);
        document.getElementById("pd-share-btn")?.addEventListener("click", () => {
          const shareUrl = `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, "/")}project.html?id=${encodeURIComponent(item.id)}`;
          navigator.clipboard
            .writeText(shareUrl)
            .then(() => showToast("Project link copied to clipboard!"))
            .catch(() => showToast("Could not copy link."));
        });
      }

      if (descEl) descEl.textContent = item.description;

      if (highlightsEl) {
        highlightsEl.innerHTML = (item.highlights || [])
          .map(
            (text) => `
              <li class="highlight-item">
                <span class="highlight-icon">✓</span>
                <span class="highlight-text">${text}</span>
              </li>`
          )
          .join("");
      }

      if (specsGridEl) {
        const specs = item.systemSpecs || {
          architecture: item.problemSolved?.solution || "Modular Component & Clean API Architecture",
          persistence: item.problemSolved?.challenge || "Responsive Client & Reliable State Management",
          security: item.client ? `Tailored Client Delivery (${item.client})` : "Best-Practice Input & Route Security",
          features: item.problemSolved?.outcome || (item.highlights && item.highlights[0]) || "Production Ready",
        };
        const labels = item.systemSpecs
          ? ["Architecture", "Persistence", "Security", "Key Capability"]
          : ["Solution", "Challenge Solved", "Delivery Scope", "Impact & Outcome"];

        specsGridEl.innerHTML = `
          <div class="spec-card">
            <div class="spec-icon">🏛️</div>
            <div class="spec-title">${labels[0]}</div>
            <div class="spec-value">${specs.architecture}</div>
          </div>
          <div class="spec-card">
            <div class="spec-icon">💾</div>
            <div class="spec-title">${labels[1]}</div>
            <div class="spec-value">${specs.persistence}</div>
          </div>
          <div class="spec-card">
            <div class="spec-icon">🛡️</div>
            <div class="spec-title">${labels[2]}</div>
            <div class="spec-value">${specs.security}</div>
          </div>
          <div class="spec-card">
            <div class="spec-icon">⚡</div>
            <div class="spec-title">${labels[3]}</div>
            <div class="spec-value">${specs.features}</div>
          </div>
        `;
      }

      if (techEl) {
        techEl.innerHTML = (item.tech || [])
          .map((t) => `<span class="project-tech-badge">${t}</span>`)
          .join("");
      }

      // Render slide track & dots dynamically
      const slides = buildSlidesForItem(item);
      totalSlides = Math.max(1, slides.length);
      if (scrollTrack) {
        scrollTrack.innerHTML = slides
          .map(
            (s, i) => `
              <article class="picture-slide-item ${i === 0 ? "active" : ""}" data-index="${i}">
                <div class="picture-slide-frame" data-slide-idx="${i}" title="Click to view enlarged preview">
                  <img src="${s.src}" alt="${item.title} - ${s.label}" class="project-detail-img" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" />
                  <div class="picture-zoom-overlay">
                    <span class="zoom-pill">🔍 Enlarge Preview</span>
                  </div>
                </div>
                <div class="picture-slide-caption">
                  <h3 class="slide-caption-title">${s.title}</h3>
                  <p class="slide-caption-desc">${s.desc}</p>
                </div>
              </article>`
          )
          .join("");

        scrollTrack.querySelectorAll(".picture-slide-frame").forEach((frame) => {
          frame.addEventListener("click", () => {
            const sIdx = parseInt(frame.dataset.slideIdx || "0", 10);
            const slide = slides[sIdx];
            if (slide) openLightbox(slide.src, `${item.title} — ${slide.label}`);
          });
        });
      }

      if (dotsTabs) {
        dotsTabs.innerHTML = slides
          .map(
            (s, i) => `
              <button class="slider-tab-dot ${i === 0 ? "active" : ""}" data-target="${i}" type="button" aria-label="View ${s.label}">
                <span class="tab-dot-icon">${s.icon}</span>
                <span class="tab-dot-label">${s.label}</span>
              </button>`
          )
          .join("");

        dotsTabs.querySelectorAll(".slider-tab-dot").forEach((dot) => {
          dot.addEventListener("click", () => {
            goToSlide(parseInt(dot.dataset.target || "0", 10));
          });
        });
      }

      if (sliderPrevBtn) sliderPrevBtn.style.display = totalSlides > 1 ? "" : "none";
      if (sliderNextBtn) sliderNextBtn.style.display = totalSlides > 1 ? "" : "none";

      if (dropdownLabel) {
        dropdownLabel.textContent = `${index + 1}. ${item.title.split(" - ")[0].split(" — ")[0]}`;
      }
      dropdownScroller?.querySelectorAll(".dropdown-item").forEach((btn) => {
        const idx = parseInt(btn.dataset.index || "0", 10);
        btn.classList.toggle("active", idx === index);
        btn.setAttribute("aria-selected", String(idx === index));
      });

      const prevIdx = (index - 1 + allDetailItems.length) % allDetailItems.length;
      const nextIdx = (index + 1) % allDetailItems.length;
      if (prevBtn) prevBtn.innerHTML = `<span>← ${allDetailItems[prevIdx].title.split(" - ")[0].split(" — ")[0]}</span>`;
      if (nextBtn) nextBtn.innerHTML = `<span>${allDetailItems[nextIdx].title.split(" - ")[0].split(" — ")[0]} →</span>`;

      if (scrollContainer) scrollContainer.scrollLeft = 0;
      updateSlideUI(0);
      startAutoSlide();
      overlay.scrollTo({ top: 0, behavior: "auto" });
      if (leftCol) leftCol.scrollTo({ top: 0, behavior: "auto" });
    };

    if (animate && leftCol && rightCol) {
      leftCol.classList.add("project-content-fade-out");
      rightCol.classList.add("project-content-fade-out");
      setTimeout(() => {
        executeRender();
        leftCol.classList.remove("project-content-fade-out");
        leftCol.classList.add("project-content-fade-in");
        rightCol.classList.remove("project-content-fade-out");
        rightCol.classList.add("project-content-fade-in");
        setTimeout(() => {
          leftCol.classList.remove("project-content-fade-in");
          rightCol.classList.remove("project-content-fade-in");
        }, 320);
      }, 150);
    } else {
      executeRender();
    }
  }

  function populateDropdown() {
    if (!dropdownList || !dropdownScroller) return;
    const headerSpan = dropdownList.querySelector(".dropdown-menu-header span");
    if (headerSpan) headerSpan.textContent = `Select Project or Service (${allDetailItems.length} Total)`;

    dropdownScroller.innerHTML = allDetailItems
      .map((item, i) => {
        const shortTitle = item.title.split(" - ")[0].split(" — ")[0];
        const category = item.category || "Engineering";
        const num = String(i + 1).padStart(2, "0");
        return `
          <button type="button" class="dropdown-item" data-index="${i}" role="option" aria-selected="false">
            <span class="item-num">${num}</span>
            <div class="item-content">
              <span class="item-title">${shortTitle}</span>
              <span class="item-category">${category}</span>
            </div>
            <span class="item-check" aria-hidden="true">✓</span>
          </button>`;
      })
      .join("");
  }

  function openById(projectId, pushHistory = true) {
    const idx = allDetailItems.findIndex((p) => p.id.toLowerCase() === String(projectId).toLowerCase());
    const targetIdx = idx !== -1 ? idx : 0;

    if (!isOpen) {
      previousFocus = document.activeElement;
      isOpen = true;
      document.documentElement.classList.add("detail-open");
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      if (pushHistory) {
        const item = allDetailItems[targetIdx];
        window.history.pushState({ detailId: item.id }, "", `#details=${encodeURIComponent(item.id)}`);
      }
    }

    renderItem(targetIdx, false, pushHistory);
    syncFullscreenButton();
  }

  function close(fromPopState = false) {
    if (!isOpen) return;
    isOpen = false;
    stopSpeech();
    stopAutoSlide();
    closeLightbox();
    dropdownContainer?.classList.remove("open");
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("detail-open");

    if (!fromPopState && window.location.hash.startsWith("#details=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    if (previousFocus && typeof previousFocus.focus === "function") {
      try {
        previousFocus.focus({ preventScroll: true });
      } catch (e) {}
    }
  }

  function syncFullscreenButton() {
    if (!fullscreenBtn || typeof getIsFullscreen !== "function") return;
    const active = getIsFullscreen();
    fullscreenBtn.classList.toggle("is-fullscreen", active);
    fullscreenBtn.setAttribute("aria-pressed", String(active));
    const icon = fullscreenBtn.querySelector(".fullscreen-icon");
    if (icon) icon.textContent = active ? "✕" : "⛶";
    fullscreenBtn.title = active ? "Exit Full Screen" : "Enter Full Screen";
  }

  // Event bindings
  populateDropdown();

  backBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    close(false);
  });

  dropdownBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !dropdownContainer.classList.contains("open");
    dropdownContainer.classList.toggle("open", open);
    dropdownBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      const activeItem = dropdownScroller?.querySelector(".dropdown-item.active");
      if (activeItem) requestAnimationFrame(() => activeItem.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
  });

  dropdownScroller?.addEventListener("click", (e) => {
    const btn = e.target.closest(".dropdown-item");
    if (!btn) return;
    const targetIdx = parseInt(btn.dataset.index || "0", 10);
    if (!isNaN(targetIdx) && targetIdx !== currentIndex) {
      stopSpeech();
      renderItem(targetIdx, true, true);
    }
    dropdownContainer?.classList.remove("open");
    dropdownBtn?.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (isOpen && dropdownContainer && !dropdownContainer.contains(e.target)) {
      dropdownContainer.classList.remove("open");
      dropdownBtn?.setAttribute("aria-expanded", "false");
    }
  });

  prevBtn?.addEventListener("click", () => {
    stopSpeech();
    renderItem((currentIndex - 1 + allDetailItems.length) % allDetailItems.length, true, true);
  });

  nextBtn?.addEventListener("click", () => {
    stopSpeech();
    renderItem((currentIndex + 1) % allDetailItems.length, true, true);
  });

  sliderPrevBtn?.addEventListener("click", () => {
    goToSlide((currentSlideIndex - 1 + totalSlides) % totalSlides);
  });

  sliderNextBtn?.addEventListener("click", () => {
    goToSlide((currentSlideIndex + 1) % totalSlides);
  });

  scrollContainer?.addEventListener("scroll", () => {
    const w = scrollContainer.clientWidth;
    if (!w) return;
    const idx = Math.round(scrollContainer.scrollLeft / w);
    if (idx !== currentSlideIndex && idx >= 0 && idx < totalSlides) {
      updateSlideUI(idx);
    }
  });

  rightCol?.addEventListener("mouseenter", stopAutoSlide);
  rightCol?.addEventListener("mouseleave", startAutoSlide);

  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);

  themeBtn?.addEventListener("click", () => {
    if (typeof onThemeToggle === "function") onThemeToggle();
  });

  fullscreenBtn?.addEventListener("click", (e) => {
    if (typeof onFullscreenToggle === "function") onFullscreenToggle(e);
  });

  document.addEventListener("fullscreenchange", syncFullscreenButton);
  document.addEventListener("webkitfullscreenchange", syncFullscreenButton);

  window.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      if (lightboxModal?.classList.contains("open")) {
        closeLightbox();
      } else if (dropdownContainer?.classList.contains("open")) {
        dropdownContainer.classList.remove("open");
        dropdownBtn?.setAttribute("aria-expanded", "false");
      } else {
        close(false);
      }
    } else if (e.key === "ArrowLeft" && !lightboxModal?.classList.contains("open")) {
      stopSpeech();
      renderItem((currentIndex - 1 + allDetailItems.length) % allDetailItems.length, true, true);
    } else if (e.key === "ArrowRight" && !lightboxModal?.classList.contains("open")) {
      stopSpeech();
      renderItem((currentIndex + 1) % allDetailItems.length, true, true);
    }
  });

  window.addEventListener("popstate", () => {
    if (window.location.hash.startsWith("#details=")) {
      const id = decodeURIComponent(window.location.hash.slice("#details=".length));
      openById(id, false);
    } else if (isOpen) {
      close(true);
    }
  });

  return {
    openById,
    close,
    isOpen: () => isOpen,
  };
}
