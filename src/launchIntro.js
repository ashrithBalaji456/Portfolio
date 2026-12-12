/**
 * Rocket Launch Opening Animation & Effects Module
 * Features:
 * - Interactive "Click to Open" Gate screen (no sudden auto-launch)
 * - Explosive Screen-Filling Iridescent 3D Bubble Burst & Floating Bubbles Simulation
 * - Web Audio API Synthesizer (Liquid Bubble Pops, Warp Chime Chords, Countdown Ticks, Thruster Rumble, Ignition Roar)
 * - Canvas Particle Engine (Stars, Bubbles, Fire Exhaust, Smoke Clouds)
 * - CSS Screen Rumble & Device Vibration Haptics
 * - Rocket Capsule with Ashrith Balaji's Profile Photo & Title
 * - Full Skip Launch & Replay Launch integration
 */

export class LaunchIntroController {
  constructor() {
    this.overlay = null;
    this.gate = null;
    this.gateBtn = null;
    this.hud = null;
    this.rocketContainer = null;
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.bubbles = [];
    this.stars = [];
    this.tailStars = [];
    this.comets = [];
    this.nextTailStarTime = Date.now() + 350; // First tail star spawns right away
    this.nextCometTime = Date.now() + 900; // First grand comet sweeps across within 0.9s
    this.timers = [];
    this.animFrameId = null;
    this.audioCtx = null;
    this.isMuted = false;
    this.isFinished = false;
    this.isGateOpen = false;
    this.countdownValue = 7;
    this.screenRumbleLevel = 0; // 0: none, 1: light, 2: heavy, 3: extreme
    this.bannerTow = null;
    this.towRafId = null;
  }

  init() {
    this.overlay = document.querySelector("#launch-overlay");
    if (!this.overlay) return;

    this.gate = document.querySelector("#launch-gate");
    this.gateBtn = document.querySelector("#launch-gate-btn");
    this.hud = document.querySelector("#launch-hud");
    this.rocketContainer = document.querySelector("#launch-rocket-container");

    this.canvas = document.querySelector("#launch-canvas");
    if (this.canvas) {
      this.ctx = this.canvas.getContext("2d");
      this.initStars();
    }

    this.bubbleCanvas = document.querySelector("#launch-bubble-canvas");
    if (this.bubbleCanvas) {
      this.bubbleCtx = this.bubbleCanvas.getContext("2d");
    }

    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());
    document.addEventListener("fullscreenchange", () => this.resizeCanvas());

    this.bindEvents();

    // Check if navigating directly to a section anchor (e.g. #projects from project details page),
    // or if query parameter skipLaunch=true is present.
    const hasHashTarget = Boolean(
      window.location.hash &&
      window.location.hash !== "#" &&
      window.location.hash !== "#hero"
    );
    const skipParam = new URLSearchParams(window.location.search).get("skipLaunch") === "true";

    if (hasHashTarget || skipParam) {
      this.isFinished = true;
      try {
        sessionStorage.setItem("portfolio_launched", "true");
      } catch (e) {}
      if (this.overlay) {
        this.overlay.classList.remove("launch-active");
        this.overlay.classList.add("launch-hidden");
        this.overlay.style.display = "none";
      }
      this.setScrollLock(false);

      if (hasHashTarget) {
        setTimeout(() => {
          const target = document.querySelector(window.location.hash);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      }
      return;
    }

    // Ensure initial visual state: Gate is visible, HUD and Rocket hidden until user clicks!
    if (this.gate) {
      this.gate.classList.remove("launch-gate-leaving", "launch-gate-hidden");
    }
    if (this.hud) {
      this.hud.style.display = "none";
    }
    if (this.rocketContainer) {
      this.rocketContainer.style.display = "none";
      this.rocketContainer.className = "launch-rocket-container rocket-prelaunch";
    }

    if (this.overlay) {
      this.overlay.style.display = "";
      this.overlay.classList.remove("launch-hidden", "launch-dissolve");
      this.overlay.classList.add("launch-active");
    }

    this.setScrollLock(true);
    this.initStars();
    this.spawnTailStar();
    this.startParticleLoop();
  }

  setScrollLock(locked) {
    if (locked) {
      document.documentElement.classList.add("launch-locked");
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.classList.remove("launch-locked");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
  }

  resizeCanvas() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    let sizeChanged = false;

    if (this.canvas) {
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
        sizeChanged = true;
      }
    }
    if (this.bubbleCanvas) {
      this.bubbleCanvas.width = w;
      this.bubbleCanvas.height = h;
    }

    if (sizeChanged && !this.isFinished) {
      this.repopulateStarfieldOnly();
    }
  }

  repopulateStarfieldOnly() {
    const starCount = Math.floor((window.innerWidth * window.innerHeight) / 2200);
    const starColors = ["#ffffff", "#ffffff", "#e0f2fe", "#fef08a", "#bae6fd", "#f8fafc"];
    this.stars = [];
    for (let i = 0; i < starCount; i++) {
      const isHero = Math.random() < 0.09;
      const isMedium = Math.random() < 0.28;
      this.stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: isHero ? Math.random() * 1.4 + 2.0 : (isMedium ? Math.random() * 0.8 + 1.2 : Math.random() * 0.5 + 0.6),
        baseAlpha: isHero ? Math.random() * 0.25 + 0.45 : Math.random() * 0.3 + 0.15,
        twinkleAmp: isHero ? Math.random() * 0.45 + 0.35 : Math.random() * 0.35 + 0.2,
        twinkleSpeed: Math.random() * 0.05 + 0.018,
        twinklePhase: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        hasGlint: isHero,
        speed: Math.random() * 0.5 + 0.2,
      });
    }
  }

  initStars() {
    this.stars = [];
    this.tailStars = [];
    this.comets = [];
    this.cometBlasts = [];
    this.nextTailStarTime = Date.now() + 350;
    this.nextCometTime = Date.now() + 900;
    this.repopulateStarfieldOnly();
  }

  spawnTailStar() {
    if (!this.canvas) return;
    const isPortrait = this.canvas.height > this.canvas.width * 0.9;
    const fromLeft = Math.random() > 0.45;

    let startX, startY, angle;

    if (isPortrait || Math.random() < 0.65) {
      // Dive toward Earth horizon at the bottom
      startX = fromLeft
        ? Math.random() * (this.canvas.width * 0.45) - 30
        : this.canvas.width * (0.55 + Math.random() * 0.45) + 30;
      startY = Math.random() * (this.canvas.height * 0.25) - 40;
      const targetX = this.canvas.width * (0.2 + Math.random() * 0.6);
      const targetY = this.canvas.height + 30;
      angle = Math.atan2(targetY - startY, targetX - startX);
    } else {
      startX = fromLeft ? -50 : this.canvas.width + 50;
      startY = Math.random() * (this.canvas.height * 0.35) - 20;
      angle = fromLeft
        ? Math.PI * 0.25 + (Math.random() - 0.5) * 0.15
        : Math.PI * 0.75 + (Math.random() - 0.5) * 0.15;
    }

    const tailThemes = [
      { core: "#ffffff", glow: "rgba(56, 189, 248, 0.8)", tailTip: "rgba(56, 189, 248, 0.15)" },
      { core: "#ffffff", glow: "rgba(254, 240, 138, 0.85)", tailTip: "rgba(251, 191, 36, 0.15)" },
      { core: "#ffffff", glow: "rgba(192, 132, 252, 0.8)", tailTip: "rgba(168, 85, 247, 0.15)" },
      { core: "#ffffff", glow: "rgba(94, 234, 212, 0.85)", tailTip: "rgba(20, 184, 166, 0.15)" },
    ];
    const theme = tailThemes[Math.floor(Math.random() * tailThemes.length)];

    this.tailStars.push({
      x: startX,
      y: startY,
      len: Math.random() * 110 + 130, // Long glowing tail (130px - 240px)
      speed: Math.random() * 8 + 18, // Swift meteor speed
      angle,
      theme,
      life: 1.0,
      decay: Math.random() * 0.014 + 0.016,
    });
  }

  spawnComet() {
    if (!this.canvas) return;
    const isPortrait = this.canvas.height > this.canvas.width * 0.85;
    const fromLeft = Math.random() > 0.45;

    let startX, startY, angle, curveDir;
    const moon = this.getMoonBounds();
    const targetRoll = Math.random();

    if (moon && targetRoll < 0.42) {
      // Aim directly at the Moon's circular surface so asteroids & comets strike the Moon!
      startX = fromLeft
        ? Math.random() * (this.canvas.width * 0.25) - 60
        : this.canvas.width * (0.45 + Math.random() * 0.45) + 60;
      startY = Math.random() * (this.canvas.height * 0.16) - 60;

      // Strike the upper/front sunlit limb of the Moon
      const hitAngle = -Math.PI * (0.15 + Math.random() * 0.7);
      const targetX = moon.cx + Math.cos(hitAngle) * (moon.r * 0.88);
      const targetY = moon.cy + Math.sin(hitAngle) * (moon.r * 0.88);

      angle = Math.atan2(targetY - startY, targetX - startX);
      curveDir = fromLeft ? -1 : 1;
    } else if (isPortrait || targetRoll < 0.88) {
      startX = fromLeft
        ? Math.random() * (this.canvas.width * 0.35) - 60
        : this.canvas.width * (0.65 + Math.random() * 0.35) + 60;
      startY = Math.random() * (this.canvas.height * 0.18) - 60;

      // Target Earth surface situated at the bottom
      const targetX = this.canvas.width * (0.24 + Math.random() * 0.52);
      const targetY = this.getEarthSurfaceY(targetX);

      angle = Math.atan2(targetY - startY, targetX - startX);
      curveDir = fromLeft ? -1 : 1;
    } else {
      startX = fromLeft ? -120 : this.canvas.width + 120;
      startY = Math.random() * (this.canvas.height * 0.32) - 40;
      angle = fromLeft
        ? Math.PI * 0.22 + (Math.random() - 0.5) * 0.1
        : Math.PI * 0.78 + (Math.random() - 0.5) * 0.1;
      curveDir = fromLeft ? -1 : 1;
    }

    const cometTypes = [
      {
        nucleus: "#ffffff",
        innerComa: "#38bdf8",
        outerComa: "rgba(56, 189, 248, 0.28)",
        ionTail: "rgba(56, 189, 248, 0.75)",
        dustTail: "rgba(129, 140, 248, 0.35)",
        dustColor: "#7dd3fc",
      },
      {
        nucleus: "#ffffff",
        innerComa: "#f59e0b",
        outerComa: "rgba(251, 191, 36, 0.28)",
        ionTail: "rgba(251, 191, 36, 0.75)",
        dustTail: "rgba(249, 115, 22, 0.35)",
        dustColor: "#fde047",
      },
      {
        nucleus: "#ffffff",
        innerComa: "#2dd4bf",
        outerComa: "rgba(45, 212, 191, 0.28)",
        ionTail: "rgba(45, 212, 191, 0.75)",
        dustTail: "rgba(56, 189, 248, 0.35)",
        dustColor: "#5eead4",
      },
    ];
    const theme = cometTypes[Math.floor(Math.random() * cometTypes.length)];

    this.comets.push({
      x: startX,
      y: startY,
      speed: Math.random() * 1.5 + 3.4, // Graceful, majestic cosmic speed
      angle,
      curveDir,
      tailLen: Math.random() * 80 + 320,
      nucleusRadius: Math.random() * 1.0 + 3.5,
      theme,
      alpha: 0.0,
      maxAlpha: Math.random() * 0.12 + 0.88,
      fadeIn: true,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.08 + 0.06, // Rapid, lively twinkling rate
      reachedEarth: false,
      hasBlasted: false,
    });
  }

  // Dynamic Earth Surface line (parabolic curvature of the globe at the bottom)
  getEarthSurfaceY(x) {
    if (!this.canvas) return window.innerHeight - 35;
    const w = this.canvas.width;
    const h = this.canvas.height;
    // Parabolic curvature of Earth horizon image: crest is ~35px above bottom at center
    const normX = (x - w * 0.5) / (w * 0.5);
    const curveDrop = Math.min(30, Math.pow(normX, 2) * 26);
    return h - 35 + curveDrop;
  }

  // Real-time circular collision bounds for the lower-left Moon
  getMoonBounds() {
    const moonEl = document.querySelector("#cosmos-planet-moon");
    if (!moonEl) return null;
    const rect = moonEl.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    return {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      r: rect.width * 0.48,
    };
  }

  // Realistic Small-to-Medium Fire Blast on Earth or Moon Surface
  spawnCometBlast(impactX, impactY, theme, impactAngle, normalAngle = -Math.PI * 0.5) {
    // 1. Play punchy impact sound
    this.playCometImpactBoom();

    // 3. Fiery Surface Shockwave Ring (Skimming flatly along Earth/Moon surface curvature)
    const shockwaves = [
      {
        r: 4,
        maxR: Math.random() * 10 + 40, // Small-to-medium: 40px - 50px max
        speed: 4.6,
        width: 3.0,
        alpha: 0.95,
        decay: 0.038,
        color: "#ffa726", // Blazing golden orange
      },
      {
        r: 2,
        maxR: Math.random() * 8 + 26,
        speed: 3.0,
        width: 2.0,
        alpha: 0.85,
        decay: 0.046,
        color: "#ffffff",
      },
    ];

    // 4. Burning Fire Embers & Sparks (Bursting outward like volcanic sparks)
    const fireEmbers = [];
    const emberCount = 18 + Math.floor(Math.random() * 6);
    const fireColors = ["#ffffff", "#fff066", "#ffa726", "#ff5722", "#ef4444"];
    const nx = Math.cos(normalAngle);
    const ny = Math.sin(normalAngle);

    for (let i = 0; i < emberCount; i++) {
      // Fan outward into space perpendicular to the impacted planetary surface
      const fanAngle = normalAngle + (Math.random() - 0.5) * (Math.PI * 0.72);
      const speed = Math.random() * 4.8 + 2.2;
      const pColor = fireColors[Math.floor(Math.random() * fireColors.length)];

      fireEmbers.push({
        x: impactX + (Math.random() - 0.5) * 8,
        y: impactY + (Math.random() - 0.5) * 6,
        vx: Math.cos(fanAngle) * speed + nx * (Math.random() * 1.4),
        vy: Math.sin(fanAngle) * speed + ny * (Math.random() * 1.4),
        drag: 0.938,
        gravity: 0.08,
        size: Math.random() * 1.8 + 1.2,
        alpha: 1.0,
        decay: Math.random() * 0.026 + 0.022,
        color: pColor,
        trail: [],
      });
    }

    // 5. Fire blast object
    this.cometBlasts.push({
      x: impactX,
      y: impactY,
      normalAngle,
      progress: 0,
      maxRadius: Math.random() * 8 + 36, // Small to medium: 36px - 44px
      fireEmbers,
      shockwaves,
      life: 1.0,
      decay: 0.03, // Smooth ~33 frames (~0.55s) transition
    });
  }

  playCometImpactBoom() {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    try {
      const now = this.audioCtx.currentTime;
      // 1. Punchy low-end atmospheric impact thump
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.45);

      gain.gain.setValueAtTime(0.38, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.52);

      // 2. High-energy spark crackle
      const punch = this.audioCtx.createOscillator();
      const punchGain = this.audioCtx.createGain();
      punch.type = "triangle";
      punch.frequency.setValueAtTime(160, now);
      punch.frequency.exponentialRampToValueAtTime(40, now + 0.14);
      punchGain.gain.setValueAtTime(0.22, now);
      punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      punch.connect(punchGain);
      punchGain.connect(this.audioCtx.destination);
      punch.start(now);
      punch.stop(now + 0.18);
    } catch (e) {}
  }

  renderCometBlasts() {
    if (!this.cometBlasts || this.cometBlasts.length === 0) return;
    const bCtx = this.bubbleCtx || this.ctx;
    if (!bCtx) return;

    for (let bIdx = this.cometBlasts.length - 1; bIdx >= 0; bIdx--) {
      const blast = this.cometBlasts[bIdx];
      blast.progress = Math.min(1.0, blast.progress + 0.075); // Quick bloom, smooth dissolve

      // Smooth quarter-sine wave expansion
      const currentRadius = blast.maxRadius * Math.sin(blast.progress * Math.PI * 0.5);
      const alpha = Math.max(0, blast.life);
      const normalAngle = typeof blast.normalAngle === "number" ? blast.normalAngle : -Math.PI * 0.5;
      const surfaceRotation = normalAngle + Math.PI * 0.5;
      const nx = Math.cos(normalAngle);
      const ny = Math.sin(normalAngle);

      bCtx.save();

      // A. Surface Scorching & Ambient Ground Glow (Lighting up Earth/Moon terrain)
      const groundGlowR = currentRadius * 1.5;
      const groundGrad = bCtx.createRadialGradient(blast.x, blast.y, 0, blast.x, blast.y, groundGlowR);
      groundGrad.addColorStop(0, `rgba(255, 180, 60, ${alpha * 0.75})`);
      groundGrad.addColorStop(0.45, `rgba(255, 90, 10, ${alpha * 0.35})`);
      groundGrad.addColorStop(1, "transparent");

      bCtx.fillStyle = groundGrad;
      bCtx.beginPath();
      // Elliptical ground glow hugging the curved Earth or Moon surface
      bCtx.ellipse(blast.x, blast.y, groundGlowR * 1.45, groundGlowR * 0.5, surfaceRotation, 0, Math.PI * 2);
      bCtx.fill();

      // B. Expanding Fireball Dome (Rising outward from Earth or Moon crust)
      const domeX = blast.x + nx * currentRadius * 0.35;
      const domeY = blast.y + ny * currentRadius * 0.35;
      const fireGrad = bCtx.createRadialGradient(
        domeX,
        domeY,
        0,
        domeX,
        domeY,
        currentRadius
      );
      // Incandescent core -> bright golden fire -> blazing flame red -> dissipate
      fireGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      fireGrad.addColorStop(0.22, `rgba(255, 235, 90, ${alpha * 0.95})`);
      fireGrad.addColorStop(0.52, `rgba(255, 110, 15, ${alpha * 0.88})`);
      fireGrad.addColorStop(0.82, `rgba(225, 40, 20, ${alpha * 0.55})`);
      fireGrad.addColorStop(1, "transparent");

      bCtx.fillStyle = fireGrad;
      bCtx.beginPath();
      bCtx.ellipse(domeX, domeY, currentRadius * 1.15, currentRadius * 0.9, surfaceRotation, 0, Math.PI * 2);
      bCtx.fill();

      // C. Surface Fiery Shockwave Ring (Flat elliptical expansion along Earth or Moon surface)
      blast.shockwaves.forEach((sw) => {
        if (sw.alpha > 0.01) {
          sw.r += sw.speed;
          sw.speed *= 0.93;
          sw.alpha -= sw.decay;

          bCtx.save();
          bCtx.globalAlpha = Math.max(0, sw.alpha);
          bCtx.strokeStyle = sw.color;
          bCtx.lineWidth = sw.width * Math.max(0.3, sw.alpha);
          bCtx.beginPath();
          // Hugs surface curvature flatly
          bCtx.ellipse(blast.x, blast.y, sw.r * 1.4, sw.r * 0.42, surfaceRotation, 0, Math.PI * 2);
          bCtx.stroke();
          bCtx.restore();
        }
      });

      // D. Burning Embers & Fire Sparks (Flying upward like fireworks from crater)
      for (let pIdx = blast.fireEmbers.length - 1; pIdx >= 0; pIdx--) {
        const p = blast.fireEmbers[pIdx];
        p.trail.unshift({ x: p.x, y: p.y });
        if (p.trail.length > 4) p.trail.pop();

        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y >= this.canvas.height + 10) {
          blast.fireEmbers.splice(pIdx, 1);
          continue;
        }

        bCtx.save();
        bCtx.globalAlpha = Math.max(0, p.alpha);

        // Fire ember streak
        if (p.trail.length > 1) {
          bCtx.strokeStyle = p.color;
          bCtx.lineWidth = p.size * 0.75;
          bCtx.lineCap = "round";
          bCtx.beginPath();
          bCtx.moveTo(p.x, p.y);
          bCtx.lineTo(p.trail[p.trail.length - 1].x, p.trail[p.trail.length - 1].y);
          bCtx.stroke();
        }

        // Glowing ember head
        bCtx.fillStyle = "#ffffff";
        bCtx.beginPath();
        bCtx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.restore();
      }

      bCtx.restore();

      // E. Smooth life decay
      blast.life -= blast.decay;
      const activeShock = blast.shockwaves.some((s) => s.alpha > 0.01);
      if (blast.life <= 0 && blast.fireEmbers.length === 0 && !activeShock) {
        this.cometBlasts.splice(bIdx, 1);
      }
    }
  }

  bindEvents() {
    const unlockAudio = () => {
      this.initAudio();
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
    };

    // Primary Click to Open Trigger
    if (this.gateBtn) {
      this.gateBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        unlockAudio();
        this.triggerGateOpen(e);
      });
    }

    if (this.gate) {
      this.gate.addEventListener("click", (e) => {
        if (!this.isGateOpen) {
          unlockAudio();
          this.triggerGateOpen(e);
        }
      });
    }

    // Clicking anywhere on the launch overlay when gate is visible also launches
    if (this.overlay) {
      this.overlay.addEventListener("click", (e) => {
        if (e.target.closest(".launch-top-controls")) return;
        if (!this.isGateOpen && !this.isFinished) {
          unlockAudio();
          this.triggerGateOpen(e);
        }
      });
    }

    const skipBtn = document.querySelector("#launch-skip-btn");
    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.skipLaunch();
      });
    }

    const muteBtn = document.querySelector("#launch-audio-toggle");
    if (muteBtn) {
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.isMuted = !this.isMuted;
        muteBtn.classList.toggle("muted", this.isMuted);
        const icon = muteBtn.querySelector(".audio-icon");
        if (icon) {
          icon.textContent = this.isMuted ? "🔇" : "🔊";
        }
        if (!this.isMuted) {
          this.initAudio();
          this.playBubblePop(750, 0.08);
        }
      });
    }

    // Attach replay handlers to buttons across the portfolio + delegated click listener
    document.querySelectorAll(".trigger-rocket-launch").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        unlockAudio();
        this.replayLaunch();
      });
    });

    document.addEventListener("click", (e) => {
      const launchBtn = e.target.closest(".trigger-rocket-launch");
      if (launchBtn) {
        e.preventDefault();
        unlockAudio();
        this.replayLaunch();
      }
    });

    // Keyboard support: Enter / Space / ArrowDown to launch; Escape to skip
    window.addEventListener("keydown", (e) => {
      if (this.overlay && !this.overlay.classList.contains("launch-hidden") && !this.isFinished) {
        if (e.key === "Escape") {
          this.skipLaunch();
        } else if ((e.key === "Enter" || e.key === " " || e.key === "ArrowDown") && !this.isGateOpen) {
          unlockAudio();
          this.triggerGateOpen();
        }
      }
    });

    // Natural wheel / scroll gesture on the gate screen opens the gate
    window.addEventListener(
      "wheel",
      (e) => {
        if (this.overlay && !this.overlay.classList.contains("launch-hidden") && !this.isGateOpen && !this.isFinished) {
          if (e.deltaY > 20) {
            unlockAudio();
            this.triggerGateOpen(e);
          }
        }
      },
      { passive: true }
    );

    // Touch swipe gesture on mobile
    let touchStartY = 0;
    window.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches[0]) {
          touchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );
    window.addEventListener(
      "touchend",
      (e) => {
        if (this.overlay && !this.overlay.classList.contains("launch-hidden") && !this.isGateOpen && !this.isFinished) {
          if (e.changedTouches && e.changedTouches[0]) {
            const deltaY = touchStartY - e.changedTouches[0].clientY;
            if (deltaY > 40) {
              unlockAudio();
              this.triggerGateOpen();
            }
          }
        }
      },
      { passive: true }
    );
  }

  // Web Audio Synthesizer
  initAudio() {
    if (this.isMuted || this.isFinished) return;
    try {
      if (!this.audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.audioCtx = new AudioContext();
        }
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
    } catch (e) {
      console.warn("Web Audio initialization skipped:", e);
    }
  }

  // Liquid bubble pop audio effect
  playBubblePop(freq = 600, duration = 0.08) {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    try {
      const time = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(freq * 2.3, time + duration * 0.65);

      gain.gain.setValueAtTime(0.35, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {}
  }

  playBubblePopSequence() {
    const popNotes = [520, 780, 640, 920, 840, 1150, 960, 1380, 1200, 1600, 720, 1080, 880, 1240];
    popNotes.forEach((freq, index) => {
      setTimeout(() => {
        this.playBubblePop(freq, 0.08);
      }, index * 70);
    });
  }

  playWarpChime() {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    try {
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51]; // A4, C#5, E5, A5, C#6, E6
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.playBeep(freq, 0.45, "triangle");
        }, i * 65);
      });
    } catch (e) {}
  }

  playBeep(freq = 800, duration = 0.2, type = "sine") {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    try {
      const time = this.audioCtx.currentTime;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.45, time);
      gain.gain.linearRampToValueAtTime(0.001, time + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration);

      const osc2 = this.audioCtx.createOscillator();
      const gain2 = this.audioCtx.createGain();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 1.5, time);
      gain2.gain.setValueAtTime(0.2, time);
      gain2.gain.linearRampToValueAtTime(0.001, time + duration);

      osc2.connect(gain2);
      gain2.connect(this.audioCtx.destination);
      osc2.start(time);
      osc2.stop(time + duration);
    } catch (e) {
      console.warn("playBeep error:", e);
    }
  }

  playEngineRumble(duration = 1.0) {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    try {
      const time = this.audioCtx.currentTime;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(60, time);
      osc.frequency.linearRampToValueAtTime(110, time + duration);

      gain.gain.setValueAtTime(0.35, time);
      gain.gain.linearRampToValueAtTime(0.001, time + duration);

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(180, time);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {
      console.warn("playEngineRumble error:", e);
    }
  }

  playIgnitionRoar(duration = 4.0) {
    if (this.isMuted || this.isFinished) return;
    this.initAudio();
    if (!this.audioCtx) return;
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    try {
      const time = this.audioCtx.currentTime;

      const bufferSize = Math.floor(this.audioCtx.sampleRate * duration);
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.6;
      }

      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(150, time);
      filter.frequency.linearRampToValueAtTime(1200, time + 0.6);
      filter.frequency.linearRampToValueAtTime(150, time + duration);

      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(0.1, time);
      gain.gain.linearRampToValueAtTime(0.8, time + 0.3);
      gain.gain.linearRampToValueAtTime(0.001, time + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);
      noise.start(time);

      const subOsc = this.audioCtx.createOscillator();
      const subGain = this.audioCtx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(140, time);
      subOsc.frequency.linearRampToValueAtTime(40, time + 1.5);

      subGain.gain.setValueAtTime(0.9, time);
      subGain.gain.linearRampToValueAtTime(0.001, time + 2.5);

      subOsc.connect(subGain);
      subGain.connect(this.audioCtx.destination);
      subOsc.start(time);
      subOsc.stop(time + 2.5);
    } catch (e) {
      console.warn("playIgnitionRoar error:", e);
    }
  }

  triggerHaptic(pattern) {
    if ("vibrate" in navigator && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(pattern);
      } catch (e) {}
    }
  }

  clearTimers() {
    if (this.timers && this.timers.length) {
      this.timers.forEach((t) => clearTimeout(t));
    }
    this.timers = [];
  }

  setRumble(level) {
    this.screenRumbleLevel = level;

    const rocketWrapper = document.querySelector(".rocket-wrapper");
    if (!rocketWrapper) return;

    rocketWrapper.classList.remove("engine-rumble-light", "engine-rumble-heavy");
    if (level === 1 || level === 2) {
      rocketWrapper.classList.add("engine-rumble-light");
    } else if (level >= 3) {
      rocketWrapper.classList.add("engine-rumble-heavy");
    }
  }

  /**
   * Main Trigger: When User Clicks "Click to Open"
   */
  triggerGateOpen(e) {
    if (this.isGateOpen) return;
    this.isGateOpen = true;

    // 1. Audio sound effects
    this.initAudio();
    this.playBubblePopSequence();
    this.playWarpChime();
    this.triggerHaptic([60, 40, 60]);

    // 2. Spawn massive 3D bubble burst from click coordinate
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight * 0.55;
    if (e && typeof e.clientX === "number" && e.clientX > 0) {
      originX = e.clientX;
      originY = e.clientY;
    } else if (this.gateBtn) {
      const rect = this.gateBtn.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    // Spawn dramatic, giant bubbles covering the entire screen
    this.spawnBubbleBurst(originX, originY, 180);

    // 3. Smooth transition from Gate to Rocket Launch
    if (this.gate) {
      this.gate.classList.add("launch-gate-leaving");
    }

    // Step 1: Let the majestic bubbles bloom and float across the screen for 1.5s
    const t1 = setTimeout(() => {
      if (this.gate) {
        this.gate.classList.add("launch-gate-hidden");
      }
      if (this.hud) {
        this.hud.style.display = "flex";
      }
      if (this.rocketContainer) {
        this.rocketContainer.style.display = "flex";
        this.rocketContainer.className = "launch-rocket-container rocket-entering";
      }

      // Smoothly dissolve the bubbles over the next ~750ms as the rocket materializes
      this.dissolveRemainingBubbles();
    }, 1500);
    this.timers.push(t1);

    // Step 2: Start the countdown once the rocket has smoothly settled and bubbles naturally dissipated
    const t2 = setTimeout(() => {
      this.startCountdownSequence();
    }, 2350);
    this.timers.push(t2);
  }

  spawnBubbleBurst(originX, originY, count = 180) {
    const colors = [
      "#38bdf8", // Sky Cyan
      "#818cf8", // Indigo
      "#c084fc", // Purple
      "#f472b6", // Rose
      "#34d399", // Mint
      "#fbbf24", // Amber
      "#ffffff", // Crystal White
      "#67e8f9", // Bright Turquoise
    ];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      // High-velocity outward blast to reach every corner of the viewport
      const speed = Math.random() * 24 + 4.5;

      // Bubble size distribution:
      // ~30% Giant hero bubbles (radius 55px - 110px) to cover the whole screen!
      // ~45% Medium-large bubbles (radius 26px - 54px)
      // ~25% Sparkle accent bubbles (radius 10px - 25px)
      let radius;
      const sizeRand = Math.random();
      if (sizeRand < 0.30) {
        radius = Math.random() * 55 + 55; // 55px to 110px radius (up to 220px across!)
      } else if (sizeRand < 0.75) {
        radius = Math.random() * 28 + 26; // 26px to 54px radius
      } else {
        radius = Math.random() * 15 + 10; // 10px to 25px radius
      }

      this.bubbles.push({
        x: originX + (Math.random() * 40 - 20),
        y: originY + (Math.random() * 40 - 20),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 3.0 + 1.0),
        friction: 0.945, // Gentle deceleration as bubbles billow
        floatVy: -(Math.random() * 1.6 + 0.6), // Buoyant upward float
        radius: radius,
        growth: Math.random() * 0.12 + 0.03, // Slight natural soap bubble expansion
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.35 + 0.65,
        decay: Math.random() * 0.005 + 0.0035, // Natural ~2.5s floating lifespan
        wobbleSpeed: Math.random() * 0.05 + 0.02,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: Math.random() * 3.5 + 1.5,
      });
    }
  }

  dissolveRemainingBubbles() {
    // Gracefully accelerate fade-out of remaining bubbles as the rocket materializes
    this.bubbles.forEach((b) => {
      b.decay = Math.max(b.decay, 0.022);
    });
  }

  spawnAmbientBubbles() {
    // No ambient bubbles during countdown or rocket launch - bubbles only on click
  }

  startCountdownSequence() {
    this.isFinished = false;
    this.clearTimers();
    // Clear any residual bubbles before countdown begins so space is clean for the rocket
    this.bubbles = [];

    const countdownEl = document.querySelector("#launch-countdown-num");
    const statusTextEl = document.querySelector("#launch-status-text");
    const rocketEl = document.querySelector("#launch-rocket-container");

    if (rocketEl) {
      rocketEl.className = "launch-rocket-container rocket-prelaunch";
    }

    // 7-SECOND COUNTDOWN TIMELINE
    const steps = [
      { val: "7", status: "SYSTEMS ONLINE • INITIALIZING TELEMETRY", beep: 550, rumble: 1, haptic: [40] },
      { val: "6", status: "FUEL PUMPS & PRIMARY HYDRAULICS ENGAGED", beep: 600, rumble: 1, haptic: [50] },
      { val: "5", status: "VERIFYING SPRING BOOT & MICROSERVICES STACK", beep: 650, rumble: 1, haptic: [50, 30] },
      { val: "4", status: "GUIDANCE & VECTOR CONTROL SYSTEMS LOCKED", beep: 700, rumble: 2, haptic: [60, 40, 60], engine: true },
      { val: "3", status: "BOOSTER PRESSURE OPTIMAL • 100% CAPABILITY", beep: 750, rumble: 2, haptic: [80, 50, 80], engine: true },
      { val: "2", status: "MAIN ENGINE PRE-HEAT ACTIVATED", beep: 820, rumble: 2, haptic: [100, 50, 100], engine: true },
      { val: "1", status: "THRUSTERS IGNITED • LAUNCH IMMINENT", beep: 900, rumble: 2, haptic: [120, 60, 120], engine: true },
    ];

    steps.forEach((stepItem, index) => {
      const timer = setTimeout(() => {
        if (this.isFinished) return;
        this.countdownValue = stepItem.val;
        if (countdownEl) countdownEl.textContent = stepItem.val;
        if (statusTextEl) statusTextEl.textContent = stepItem.status;
        this.playBeep(stepItem.beep, 0.2);
        if (stepItem.engine) {
          this.playEngineRumble(0.9);
        }
        this.triggerHaptic(stepItem.haptic);
        this.setRumble(stepItem.rumble);
      }, index * 1000);
      this.timers.push(timer);
    });

    // 7000ms: GO! BLAST OFF!
    const goTimer = setTimeout(() => {
      if (this.isFinished) return;
      if (countdownEl) countdownEl.textContent = "GO!";
      if (statusTextEl) statusTextEl.textContent = "IGNITION! BLAST OFF! 🚀";
      this.playBeep(1250, 0.45, "triangle");
      this.playIgnitionRoar(3.8);
      this.triggerHaptic([200, 100, 300, 100, 400]);
      this.setRumble(3);

      if (rocketEl) {
        rocketEl.className = "launch-rocket-container";
      }

      const earthEl = document.querySelector("#launch-earth-horizon");
      if (earthEl) {
        earthEl.classList.add("earth-liftoff-active");
      }

      this.spawnIgnitionBurst();
      this.startBannerTowReveal();
    }, 7000);
    this.timers.push(goTimer);
  }

  startBannerTowReveal() {
    const rocketEl = document.querySelector("#launch-rocket-container");
    const profileCard = rocketEl?.querySelector(".launch-profile-card");
    const spaceCurtain = document.querySelector("#launch-space-curtain");
    const mainEl = document.querySelector("main");
    const topbarEl = document.querySelector(".topbar");
    const hudEl = this.hud;

    if (!rocketEl || !spaceCurtain || !mainEl) {
      this.finishLaunch();
      return;
    }

    // Fade out the small launch card so the real portfolio slides directly up underneath the rocket
    if (profileCard) {
      profileCard.style.transition = "opacity 0.28s ease, transform 0.28s ease";
      profileCard.style.opacity = "0";
      profileCard.style.transform = "translateY(16px) scale(0.95)";
    }

    // Immediately fade countdown HUD out of the rocket's flight path
    if (hudEl) {
      hudEl.classList.add("launch-hud-departing");
    }

    // Place portfolio just off the bottom edge and hide topbar until final docking
    const vh = window.innerHeight || 800;
    mainEl.classList.add("portfolio-towing");
    mainEl.style.transform = `translate3d(0, ${vh}px, 0)`;
    if (topbarEl) {
      topbarEl.classList.add("topbar-towing");
    }

    // Read true zero-transform nozzle baseline (prevents any residual transition/animation offset)
    rocketEl.style.transition = "none";
    rocketEl.style.animation = "none";
    rocketEl.style.transform = "translate3d(0, 0px, 0)";
    const baseNozzleRect = (document.querySelector(".rocket-nozzle") || rocketEl).getBoundingClientRect();
    const baseNozzleY = baseNozzleRect.bottom;
    const initialGap = Math.max(48, vh - baseNozzleY);
    const flightGap = 54; // Keeps full curved rocket (nose cone to exhaust) framed right above the rising banner

    // Initial clip & transform on frame 0 so spaceCurtain, mainEl, rocketEl & canvas stay 100% frame-locked
    spaceCurtain.style.clipPath = "inset(0 0 0% 0)";

    this.bannerTow = {
      active: true,
      bannerTopY: vh,
      rocketOffsetY: 0,
      towOpacity: 0,
      startTime: performance.now(),
      duration: 3000,
      vh,
      baseNozzleY,
      initialGap,
      flightGap,
      rocketEl,
      spaceCurtain,
      mainEl,
      topbarEl,
    };
  }

  stepBannerTow(now) {
    const tow = this.bannerTow;
    if (!tow || !tow.active || this.isFinished) return;

    const { vh, baseNozzleY, initialGap, flightGap, rocketEl, spaceCurtain, mainEl, topbarEl, startTime, duration } = tow;
    const elapsed = now - startTime;
    const p = Math.min(1, elapsed / duration);

    // Smooth ease-in-out curve (tension pull -> steady sky-banner climb -> gentle dock at top)
    const towRaw = Math.max(0, Math.min(1, (p - 0.12) / 0.88));
    const towEase = towRaw < 0.5 ? 4 * towRaw * towRaw * towRaw : 1 - Math.pow(-2 * towRaw + 2, 3) / 2;
    const bannerTopY = vh * (1 - towEase);

    // Smoothly transition from pad gap -> 54px towing clearance, then boost rocket off the top in final 22%
    const gapBlend = Math.min(1, p / 0.25);
    const currentGap = initialGap + (flightGap - initialGap) * gapBlend;
    const releaseBoost = towEase > 0.78 ? Math.pow((towEase - 0.78) / 0.22, 1.45) * 330 : 0;
    const targetNozzleY = bannerTopY - currentGap - releaseBoost;
    const currentRocketY = targetNozzleY - baseNozzleY;
    rocketEl.style.transform = `translate3d(0, ${currentRocketY.toFixed(2)}px, 0)`;

    // Keep space backdrop clipped strictly above bannerTopY so portfolio rises seamlessly underneath
    const clippedFromBottomPct = ((vh - bannerTopY) / vh) * 100;
    spaceCurtain.style.clipPath = `inset(0 0 ${clippedFromBottomPct.toFixed(3)}% 0)`;

    // Drag <main> upward smoothly from down to up!
    mainEl.style.transform = `translate3d(0, ${bannerTopY.toFixed(2)}px, 0)`;

    // Dock navbar gracefully as banner settles near top
    if (topbarEl && towEase > 0.84) {
      topbarEl.classList.remove("topbar-towing");
      topbarEl.classList.add("topbar-docked");
    }

    tow.bannerTopY = bannerTopY;
    tow.rocketOffsetY = currentRocketY;
    tow.towOpacity = Math.min(1, p * 4.5) * (1 - Math.max(0, (towEase - 0.88) / 0.12));

    if (p >= 1) {
      this.finishLaunch();
    }
  }

  drawBannerTowTethers() {
    if (!this.bannerTow || !this.bannerTow.active) return;
    const bCtx = this.bubbleCtx || this.ctx;
    const cw = (this.bubbleCanvas || this.canvas)?.width || window.innerWidth;
    const { bannerTopY, towOpacity } = this.bannerTow;
    if (!bCtx || towOpacity <= 0.01) return;

    const nozzleEl = document.querySelector(".rocket-nozzle");
    const wrapperEl = document.querySelector(".rocket-wrapper");
    const anchorEl = nozzleEl || wrapperEl;
    if (!anchorEl) return;

    const rect = anchorEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const rocketAnchorY = rect.top - 16;

    // Only draw tow cables while rocket SRB hitches sit above the rising banner edge
    if (bannerTopY > rocketAnchorY + 8) {
      const leftRocketX = cx - 49;
      const rightRocketX = cx + 49;
      const bannerSpread = Math.min(260, cw * 0.24);
      const leftBannerX = cx - bannerSpread;
      const rightBannerX = cx + bannerSpread;

      bCtx.save();
      bCtx.globalAlpha = Math.max(0, Math.min(1, towOpacity));

      // Glowing Left & Right Tow Cables connecting Rocket Boosters -> Rising Portfolio Banner Edge
      const drawCable = (x1, y1, x2, y2, curveSign) => {
        const ctrlX = (x1 + x2) / 2 + curveSign * 14;
        const ctrlY = (y1 + y2) / 2;
        const grad = bCtx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, "rgba(253, 224, 71, 0.85)");
        grad.addColorStop(0.45, "rgba(89, 234, 210, 0.72)");
        grad.addColorStop(1, "rgba(138, 180, 255, 0.92)");

        bCtx.strokeStyle = grad;
        bCtx.lineWidth = 2.0;
        bCtx.shadowColor = "rgba(89, 234, 210, 0.65)";
        bCtx.shadowBlur = 10;
        bCtx.beginPath();
        bCtx.moveTo(x1, y1);
        bCtx.quadraticCurveTo(ctrlX, ctrlY, x2, y2);
        bCtx.stroke();

        // Hitch energy anchor bead at the portfolio edge
        bCtx.fillStyle = "#59ead2";
        bCtx.beginPath();
        bCtx.arc(x2, bannerTopY, 3.6, 0, Math.PI * 2);
        bCtx.fill();
      };

      drawCable(leftRocketX, rocketAnchorY, leftBannerX, bannerTopY, -1);
      drawCable(rightRocketX, rocketAnchorY, rightBannerX, bannerTopY, 1);

      // Luminous leading-edge horizon line across the top of the dragged portfolio banner
      const edgeGrad = bCtx.createLinearGradient(0, bannerTopY, cw, bannerTopY);
      edgeGrad.addColorStop(0, "transparent");
      edgeGrad.addColorStop(0.25, "rgba(89, 234, 210, 0.55)");
      edgeGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.9)");
      edgeGrad.addColorStop(0.75, "rgba(138, 180, 255, 0.55)");
      edgeGrad.addColorStop(1, "transparent");

      bCtx.shadowColor = "rgba(89, 234, 210, 0.5)";
      bCtx.shadowBlur = 14;
      bCtx.strokeStyle = edgeGrad;
      bCtx.lineWidth = 2.4;
      bCtx.beginPath();
      bCtx.moveTo(0, bannerTopY);
      bCtx.lineTo(cw, bannerTopY);
      bCtx.stroke();

      bCtx.restore();
    }
  }

  spawnIgnitionBurst() {
    const nozzleEl = document.querySelector(".rocket-nozzle") || document.querySelector(".rocket-wrapper");
    if (!nozzleEl) return;

    const rect = nozzleEl.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.bottom;

    // 1. Dense Volumetric Illuminated Smoke Cloud Burst rolling outward from launchpad
    for (let i = 0; i < 65; i++) {
      const spreadAngle = Math.PI * 0.5 + (Math.random() - 0.5) * (Math.PI * 0.88);
      const speed = Math.random() * 5.2 + 1.8;
      this.particles.push({
        x: startX + (Math.random() * 44 - 22),
        y: startY + (Math.random() * 16 - 4),
        vx: Math.cos(spreadAngle) * speed * 1.45,
        vy: Math.sin(spreadAngle) * speed * 0.85,
        drag: 0.955,
        turbulence: Math.random() * Math.PI * 2,
        size: Math.random() * 28 + 22,
        warmth: Math.random() * 0.85, // Lit by orange ignition glow initially
        alpha: Math.random() * 0.28 + 0.42,
        decay: Math.random() * 0.008 + 0.006,
        type: "smoke",
      });
    }

    // 2. Superheated Plasma Plume & Glowing Incandescent Sparks
    for (let i = 0; i < 95; i++) {
      const angle = Math.PI * 0.5 + (Math.random() - 0.5) * (Math.PI * 0.44);
      const speed = Math.random() * 14 + 5.5;
      const isSpark = i > 58;
      this.particles.push({
        x: startX + (Math.random() * 22 - 11),
        y: startY + (Math.random() * 8),
        vx: Math.cos(angle) * speed * 0.65,
        vy: Math.sin(angle) * speed,
        drag: isSpark ? 0.965 : 0.93,
        size: isSpark ? Math.random() * 2.4 + 1.2 : Math.random() * 20 + 10,
        color: Math.random() > 0.45 ? "#ff7b00" : (Math.random() > 0.5 ? "#fde047" : "#ef4444"),
        alpha: 1.0,
        decay: isSpark ? Math.random() * 0.025 + 0.02 : Math.random() * 0.032 + 0.024,
        type: isSpark ? "spark" : "fire",
        trail: [],
      });
    }
  }

  startParticleLoop() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);

    const loop = () => {
      if (this.isFinished) {
        this.animFrameId = null;
        return;
      }
      this.updateAndRenderParticles();
      if (!this.isFinished) {
        this.animFrameId = requestAnimationFrame(loop);
      } else {
        this.animFrameId = null;
      }
    };
    loop();
  }

  updateAndRenderParticles() {
    if (!this.ctx || !this.canvas || this.isFinished) return;

    // Advance unified banner-tow physics in the exact same frame before rendering canvas layers
    if (this.bannerTow?.active) {
      this.stepBannerTow(performance.now());
      if (this.isFinished) return;
    }

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (this.bubbleCtx && this.bubbleCanvas) {
      this.bubbleCtx.clearRect(0, 0, this.bubbleCanvas.width, this.bubbleCanvas.height);
    }

    // 1. Draw Starfield with Realistic Twinkling & Diffraction Spikes
    this.stars.forEach((star) => {
      if (this.screenRumbleLevel >= 2) {
        star.y += star.speed * 4;
        if (star.y > this.canvas.height) star.y = 0;
      }

      // Dynamic sine-wave scintillation / twinkling
      star.twinklePhase += star.twinkleSpeed;
      const currentAlpha = Math.max(0.08, Math.min(1.0, star.baseAlpha + Math.sin(star.twinklePhase) * star.twinkleAmp));

      this.ctx.save();
      this.ctx.globalAlpha = currentAlpha;

      // Soft radiant aura around bright stars
      if (star.hasGlint && currentAlpha > 0.6) {
        const glowRadius = star.size * 2.8;
        const glowGrad = this.ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, glowRadius);
        glowGrad.addColorStop(0, star.color);
        glowGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.3)");
        glowGrad.addColorStop(1, "transparent");
        this.ctx.fillStyle = glowGrad;
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, glowRadius, 0, Math.PI * 2);
        this.ctx.fill();

        // 4-point diamond diffraction glint when star reaches peak twinkle
        if (currentAlpha > 0.78) {
          const spikeLen = star.size * 3.4 * ((currentAlpha - 0.78) / 0.22);
          this.ctx.strokeStyle = star.color;
          this.ctx.lineWidth = 0.75;
          this.ctx.beginPath();
          this.ctx.moveTo(star.x - spikeLen, star.y);
          this.ctx.lineTo(star.x + spikeLen, star.y);
          this.ctx.moveTo(star.x, star.y - spikeLen);
          this.ctx.lineTo(star.x, star.y + spikeLen);
          this.ctx.stroke();
        }
      }

      // Star core
      this.ctx.fillStyle = star.color;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    });

    // Regular Interval Tail Stars & Majestic Comets Scheduler
    const now = Date.now();
    const moonBounds = this.getMoonBounds();
    if (now >= this.nextTailStarTime && this.tailStars.length < 3) {
      this.spawnTailStar();
      this.nextTailStarTime = now + Math.random() * 1200 + 2400; // Regular interval every ~2.4-3.6s
    }
    if (now >= this.nextCometTime && this.comets.length < 2) {
      this.spawnComet();
      this.nextCometTime = now + Math.random() * 2500 + 4800; // Regular interval every ~4.8-7.3s
    }

    // A. Render Tail Stars (Swift meteors with clean glowing trailing streaks)
    for (let i = this.tailStars.length - 1; i >= 0; i--) {
      const ts = this.tailStars[i];
      ts.x += Math.cos(ts.angle) * ts.speed;
      ts.y += Math.sin(ts.angle) * ts.speed;
      ts.life -= ts.decay;

      // Check collision with the Moon's surface
      if (moonBounds) {
        const dxM = ts.x - moonBounds.cx;
        const dyM = ts.y - moonBounds.cy;
        if (dxM * dxM + dyM * dyM <= (moonBounds.r + 3) * (moonBounds.r + 3)) {
          const moonNormal = Math.atan2(dyM, dxM);
          const impactX = moonBounds.cx + Math.cos(moonNormal) * moonBounds.r;
          const impactY = moonBounds.cy + Math.sin(moonNormal) * moonBounds.r;
          this.spawnCometBlast(impactX, impactY, { innerComa: ts.theme.glow }, ts.angle, moonNormal);
          this.tailStars.splice(i, 1);
          continue;
        }
      }

      // Check collision with Earth horizon at the bottom
      const earthY = this.getEarthSurfaceY(ts.x);
      if (ts.y >= earthY) {
        this.spawnCometBlast(ts.x, earthY, { innerComa: ts.theme.glow }, ts.angle, -Math.PI * 0.5);
        this.tailStars.splice(i, 1);
        continue;
      }

      if (ts.life <= 0 || ts.x < -120 || ts.x > this.canvas.width + 120) {
        this.tailStars.splice(i, 1);
        continue;
      }

      if (ts.life > 0) {
        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, ts.life);

        const tailX = ts.x - Math.cos(ts.angle) * ts.len;
        const tailY = ts.y - Math.sin(ts.angle) * ts.len;

        const streakGrad = this.ctx.createLinearGradient(tailX, tailY, ts.x, ts.y);
        streakGrad.addColorStop(0, "transparent");
        streakGrad.addColorStop(0.5, ts.theme.tailTip);
        streakGrad.addColorStop(0.85, ts.theme.glow);
        streakGrad.addColorStop(1, ts.theme.core);

        this.ctx.strokeStyle = streakGrad;
        this.ctx.lineWidth = 2.2;
        this.ctx.beginPath();
        this.ctx.moveTo(tailX, tailY);
        this.ctx.lineTo(ts.x, ts.y);
        this.ctx.stroke();

        // Glowing star head with cross glint
        this.ctx.fillStyle = ts.theme.core;
        this.ctx.beginPath();
        this.ctx.arc(ts.x, ts.y, 2.5, 0, Math.PI * 2);
        this.ctx.fill();

        const glintLen = 6.5;
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
        this.ctx.lineWidth = 0.8;
        this.ctx.beginPath();
        this.ctx.moveTo(ts.x - glintLen, ts.y);
        this.ctx.lineTo(ts.x + glintLen, ts.y);
        this.ctx.moveTo(ts.x, ts.y - glintLen);
        this.ctx.lineTo(ts.x, ts.y + glintLen);
        this.ctx.stroke();

        this.ctx.restore();
      }
    }

    // B. Render Majestic Comets (Luminous gas coma & grand spreading ion/dust tail)
    for (let i = this.comets.length - 1; i >= 0; i--) {
      const c = this.comets[i];
      c.x += Math.cos(c.angle) * c.speed;
      c.y += Math.sin(c.angle) * c.speed;

      if (c.fadeIn) {
        c.alpha += 0.015;
        if (c.alpha >= c.maxAlpha) {
          c.alpha = c.maxAlpha;
          c.fadeIn = false;
        }
      }

      const margin = 200;
      const surfaceY = this.getEarthSurfaceY(c.x);
      const isTouchingEarth = c.y >= surfaceY;

      let isTouchingMoon = false;
      let moonNormal = -Math.PI * 0.5;
      let moonImpactX = c.x;
      let moonImpactY = c.y;
      if (moonBounds && !c.hasBlasted) {
        const dxM = c.x - moonBounds.cx;
        const dyM = c.y - moonBounds.cy;
        if (dxM * dxM + dyM * dyM <= (moonBounds.r + 4) * (moonBounds.r + 4)) {
          isTouchingMoon = true;
          moonNormal = Math.atan2(dyM, dxM);
          moonImpactX = moonBounds.cx + Math.cos(moonNormal) * moonBounds.r;
          moonImpactY = moonBounds.cy + Math.sin(moonNormal) * moonBounds.r;
        }
      }

      if (isTouchingMoon && !c.hasBlasted) {
        c.hasBlasted = true;
        c.reachedEarth = true;
        // Impact occurs directly on the Moon's surface!
        this.spawnCometBlast(moonImpactX, moonImpactY, c.theme, c.angle, moonNormal);
        c.alpha = 0;
      } else if (isTouchingEarth && !c.hasBlasted) {
        c.hasBlasted = true;
        c.reachedEarth = true;
        // Impact occurs directly on Earth's surface!
        this.spawnCometBlast(c.x, surfaceY, c.theme, c.angle, -Math.PI * 0.5);
        c.alpha = 0; // Seamless transition: nucleus detonates directly into the surface fire blast!
      }

      const isPastBoundary = c.x < -margin || c.x > this.canvas.width + margin || c.y > this.canvas.height + 40 || (c.reachedEarth && c.alpha <= 0);
      if (isPastBoundary && !isTouchingEarth && !isTouchingMoon) {
        c.alpha -= 0.015;
      }

      if (c.alpha <= 0 && (isPastBoundary || c.hasBlasted)) {
        this.comets.splice(i, 1);
        continue;
      }

      if (c.alpha > 0) {
        this.ctx.save();
        this.ctx.globalAlpha = c.alpha;

        const ux = Math.cos(c.angle);
        const uy = Math.sin(c.angle);
        const perpX = -uy;
        const perpY = ux;

        // 1. Broad Ethereal Curved Dust Tail (Smooth lightweight vapor puffs)
        const steps = 10;
        for (let s = steps; s >= 1; s--) {
          const t = s / steps;
          const dist = t * c.tailLen;
          // Natural solar wind parabolic curve
          const curveOffset = Math.pow(t, 1.4) * 45 * c.curveDir;
          const px = c.x - ux * dist + perpX * curveOffset;
          const py = c.y - uy * dist + perpY * curveOffset;

          // Billowing expansion from head to tail tip
          const r = 4 + Math.pow(t, 0.85) * 36;
          const pAlpha = (1 - t * 0.85) * c.alpha * 0.14;

          const vaporGrad = this.ctx.createRadialGradient(px, py, 0, px, py, r);
          vaporGrad.addColorStop(0, c.theme.tailColor1 || c.theme.innerComa);
          vaporGrad.addColorStop(0.4, c.theme.dustTail);
          vaporGrad.addColorStop(0.8, "rgba(56, 189, 248, 0.03)");
          vaporGrad.addColorStop(1, "transparent");

          this.ctx.save();
          this.ctx.globalAlpha = pAlpha;
          this.ctx.fillStyle = vaporGrad;
          this.ctx.beginPath();
          this.ctx.arc(px, py, r, 0, Math.PI * 2);
          this.ctx.fill();
          this.ctx.restore();
        }

        // 2. Electric Ion Tail (Straight, delicate ionized gas filament)
        const ionEndX = c.x - ux * (c.tailLen * 0.95);
        const ionEndY = c.y - uy * (c.tailLen * 0.95);

        const ionPasses = [
          { width: 12, color: "rgba(56, 189, 248, 0.08)" },
          { width: 5.5, color: "rgba(125, 211, 252, 0.22)" },
          { width: 2.0, color: "rgba(224, 242, 254, 0.65)" },
        ];

        for (const pass of ionPasses) {
          const ionGrad = this.ctx.createLinearGradient(c.x, c.y, ionEndX, ionEndY);
          ionGrad.addColorStop(0, pass.color);
          ionGrad.addColorStop(0.7, pass.color.replace(/[\d.]+\)$/, "0.04)"));
          ionGrad.addColorStop(1, "transparent");

          this.ctx.save();
          this.ctx.strokeStyle = ionGrad;
          this.ctx.lineWidth = pass.width;
          this.ctx.lineCap = "round";
          this.ctx.beginPath();
          this.ctx.moveTo(c.x, c.y);
          this.ctx.lineTo(ionEndX, ionEndY);
          this.ctx.stroke();
          this.ctx.restore();
        }

        // 3. Incandescent Gas Coma Halo (Glowing misty aura around nucleus)
        const comaRadius = c.nucleusRadius * 5.2;
        const comaGrad = this.ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, comaRadius);
        comaGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        comaGrad.addColorStop(0.2, c.theme.innerComa);
        comaGrad.addColorStop(0.55, c.theme.outerComa);
        comaGrad.addColorStop(0.85, "rgba(56, 189, 248, 0.05)");
        comaGrad.addColorStop(1, "transparent");

        this.ctx.save();
        this.ctx.fillStyle = comaGrad;
        this.ctx.beginPath();
        this.ctx.arc(c.x, c.y, comaRadius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();

        // 4. Brilliant Twinkling Starlight Nucleus (Dynamic scintillation & diamond glints)
        c.twinklePhase += c.twinkleSpeed;
        const headTwinkle = Math.sin(c.twinklePhase) * 0.32 + 0.68; // Smooth scintillation between 0.36 and 1.0
        const rotAngle = c.twinklePhase * 0.25; // Gentle celestial sparkle rotation

        this.ctx.save();
        this.ctx.translate(c.x, c.y);
        this.ctx.rotate(rotAngle);

        // Radiant starlight core
        this.ctx.fillStyle = "#ffffff";
        this.ctx.beginPath();
        this.ctx.arc(0, 0, c.nucleusRadius * 0.75 * headTwinkle, 0, Math.PI * 2);
        this.ctx.fill();

        // Dynamic 8-point diamond diffraction starburst (fading to fine needle points)
        const primarySpike = (c.nucleusRadius * 3.8 + 4) * headTwinkle;
        const secondarySpike = primarySpike * 0.52;

        const rayGrad = this.ctx.createRadialGradient(0, 0, 0, 0, 0, primarySpike);
        rayGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        rayGrad.addColorStop(0.25, c.theme.innerComa);
        rayGrad.addColorStop(0.7, "rgba(255, 255, 255, 0.15)");
        rayGrad.addColorStop(1, "transparent");

        this.ctx.strokeStyle = rayGrad;
        this.ctx.lineWidth = 1.1;
        this.ctx.beginPath();
        // Primary cross
        this.ctx.moveTo(-primarySpike, 0);
        this.ctx.lineTo(primarySpike, 0);
        this.ctx.moveTo(0, -primarySpike);
        this.ctx.lineTo(0, primarySpike);
        // Diagonal rays
        this.ctx.moveTo(-secondarySpike, -secondarySpike);
        this.ctx.lineTo(secondarySpike, secondarySpike);
        this.ctx.moveTo(-secondarySpike, secondarySpike);
        this.ctx.lineTo(secondarySpike, -secondarySpike);
        this.ctx.stroke();

        this.ctx.restore();

        this.ctx.restore();
      }
    }

    // Clip bubbleCanvas effects strictly above the rising portfolio edge during banner tow
    const towClipActive = Boolean(this.bannerTow?.active && this.bubbleCtx && this.bubbleCanvas);
    if (towClipActive) {
      this.bubbleCtx.save();
      this.bubbleCtx.beginPath();
      this.bubbleCtx.rect(0, 0, this.bubbleCanvas.width, Math.max(0, this.bannerTow.bannerTopY + 8));
      this.bubbleCtx.clip();
    }

    // C. Render Realistic Comet Atmospheric Impact Blasts (Superbolide detonation, shockwaves & plasma ejecta)
    this.renderCometBlasts();

    // D. Draw Luminous Banner-Tow Cables & Leading Edge when Rocket is dragging portfolio upward
    this.drawBannerTowTethers();

    // 2. Render Bubbles (Screen-filling iridescent 3D bubbles from click burst)
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];

      b.vx *= b.friction;
      b.vy *= b.friction;
      b.x += b.vx;
      b.y += b.vy + b.floatVy;
      b.wobblePhase += b.wobbleSpeed;
      b.alpha -= b.decay;
      if (b.growth) {
        b.radius += b.growth;
      }

      // Check if bubble drifted completely off canvas or faded out
      const pad = b.radius + 80;
      if (b.alpha <= 0 || b.y < -pad || b.x < -pad || b.x > this.canvas.width + pad) {
        this.bubbles.splice(i, 1);
        continue;
      }

      this.drawBubble(b);
    }

    if (towClipActive) {
      this.bubbleCtx.restore();
    }

    // 3. Generate Realistic Cryogenic Nozzle Fire, Sparks & Volumetric Smoke during ignition & launch
    const nozzleEl = document.querySelector(".rocket-nozzle") || document.querySelector(".rocket-wrapper");
    if (nozzleEl && this.screenRumbleLevel > 0) {
      const rect = nozzleEl.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.bottom;

      const isLiftoff = this.screenRumbleLevel === 3;
      const fCount = isLiftoff ? 8 : (this.screenRumbleLevel === 2 ? 5 : 2);
      for (let i = 0; i < fCount; i++) {
        // Turbulent supersonic fire & embers
        this.particles.push({
          x: originX + (Math.random() * 20 - 10),
          y: originY + Math.random() * 8,
          vx: (Math.random() - 0.5) * (isLiftoff ? 3.2 : 1.8),
          vy: Math.random() * (isLiftoff ? 13 : 7.5) + 4.5,
          drag: 0.94,
          size: Math.random() * (isLiftoff ? 18 : 11) + 7,
          color: Math.random() > 0.45 ? "#ff7b00" : (Math.random() > 0.45 ? "#facc15" : "#dc2626"),
          alpha: 0.95,
          decay: Math.random() * 0.045 + 0.032,
          type: "fire",
        });

        // Fast incandescent thruster sparks
        if (Math.random() > 0.45) {
          this.particles.push({
            x: originX + (Math.random() * 24 - 12),
            y: originY + Math.random() * 6,
            vx: (Math.random() - 0.5) * 4.5,
            vy: Math.random() * 15 + 7,
            drag: 0.97,
            size: Math.random() * 2.0 + 1.0,
            color: Math.random() > 0.5 ? "#fef08a" : "#fb923c",
            alpha: 1,
            decay: Math.random() * 0.03 + 0.025,
            type: "spark",
            trail: [],
          });
        }

        // Feathered volumetric billowing smoke clouds (warm-lit near nozzle, cooling to pale grey)
        if (Math.random() > 0.2) {
          this.particles.push({
            x: originX + (Math.random() * 44 - 22),
            y: originY + Math.random() * 20 + 12,
            vx: (Math.random() - 0.5) * (isLiftoff ? 6.2 : 3.8),
            vy: Math.random() * (isLiftoff ? 4.8 : 3.2) + 2.0,
            drag: 0.958,
            turbulence: Math.random() * Math.PI * 2,
            size: Math.random() * (isLiftoff ? 34 : 22) + 20,
            warmth: Math.random() * 0.75 + 0.25,
            alpha: isLiftoff ? 0.56 : 0.36,
            decay: Math.random() * 0.01 + 0.006,
            type: "smoke",
          });
        }
      }
    }

    // 4. Render Volumetric Rocket Exhaust Particles (Fire Plumes, Radial Cloud Smoke, Spark Streaks)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      if (p.drag) {
        p.vx *= p.drag;
        p.vy *= p.drag;
      }
      if (p.type === "spark" && p.trail) {
        p.trail.unshift({ x: p.x, y: p.y });
        if (p.trail.length > 4) p.trail.pop();
      }
      if (p.type === "smoke") {
        p.turbulence = (p.turbulence || 0) + 0.06;
        p.x += p.vx + Math.sin(p.turbulence) * 0.55;
        p.y += p.vy;
        p.size *= 1.024;
        p.warmth = Math.max(0, (p.warmth || 0) - 0.022);
      } else {
        p.x += p.vx;
        p.y += p.vy;
        if (p.type === "fire") p.size *= 0.95;
      }
      p.alpha -= p.decay;

      if (p.alpha <= 0.01 || p.size <= 0.5) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.alpha);

      if (p.type === "fire") {
        const radGrd = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        radGrd.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        radGrd.addColorStop(0.28, "rgba(254, 240, 138, 0.85)");
        radGrd.addColorStop(0.62, p.color);
        radGrd.addColorStop(1, "rgba(220, 38, 38, 0)");
        this.ctx.fillStyle = radGrd;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.type === "spark") {
        if (p.trail && p.trail.length > 1) {
          this.ctx.strokeStyle = p.color;
          this.ctx.lineWidth = p.size * 0.85;
          this.ctx.lineCap = "round";
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p.trail[p.trail.length - 1].x, p.trail[p.trail.length - 1].y);
          this.ctx.stroke();
        }
        this.ctx.fillStyle = "#ffffff";
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // Multi-layered soft feathered cloud gradient (warm amber core -> cool vapor edge -> zero hard ring)
        const w = p.warmth || 0;
        const r = Math.round(180 + w * 75);
        const g = Math.round(192 + w * 8);
        const b = Math.round(208 - w * 115);
        const smokeGrd = this.ctx.createRadialGradient(p.x, p.y, p.size * 0.08, p.x, p.y, p.size);
        smokeGrd.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
        smokeGrd.addColorStop(0.45, `rgba(${Math.round(145 + w * 40)}, 155, 175, 0.26)`);
        smokeGrd.addColorStop(0.78, "rgba(100, 116, 139, 0.08)");
        smokeGrd.addColorStop(1, "rgba(71, 85, 105, 0)");
        this.ctx.fillStyle = smokeGrd;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }
  }

  drawBubble(b) {
    const ctx = this.bubbleCtx || this.ctx;
    const r = b.radius;
    const x = b.x + Math.sin(b.wobblePhase) * b.wobbleAmp;
    const y = b.y + Math.cos(b.wobblePhase) * (b.wobbleAmp * 0.6);

    ctx.save();
    ctx.globalAlpha = Math.max(0, b.alpha);

    // 1. Soft iridescent soap bubble gradient fill
    const fillGrad = ctx.createRadialGradient(
      x - r * 0.35, y - r * 0.35, r * 0.05,
      x, y, r
    );
    fillGrad.addColorStop(0, "rgba(255, 255, 255, 0.5)");
    fillGrad.addColorStop(0.25, b.color + "22");
    fillGrad.addColorStop(0.7, b.color + "33");
    fillGrad.addColorStop(0.92, b.color + "66");
    fillGrad.addColorStop(1, "rgba(255, 255, 255, 0.8)");

    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // 2. Luminous outer boundary ring with chromatic shimmer
    ctx.lineWidth = Math.max(1, r * 0.08);
    const strokeGrad = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    strokeGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    strokeGrad.addColorStop(0.35, b.color);
    strokeGrad.addColorStop(0.7, "rgba(255, 255, 255, 0.4)");
    strokeGrad.addColorStop(1, b.color);
    ctx.strokeStyle = strokeGrad;
    ctx.stroke();

    // 3. Primary curved specular highlight glint
    ctx.beginPath();
    ctx.arc(x, y, r * 0.76, Math.PI * 1.15, Math.PI * 1.48);
    ctx.lineWidth = Math.max(1.5, r * 0.15);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
    ctx.lineCap = "round";
    ctx.stroke();

    // 4. Secondary reflection point
    ctx.beginPath();
    ctx.arc(x + r * 0.45, y + r * 0.45, Math.max(1, r * 0.1), 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.fill();

    ctx.restore();
  }

  skipLaunch() {
    this.finishLaunch();
  }

  finishLaunch() {
    if (this.isFinished) return;
    this.isFinished = true;

    try {
      sessionStorage.setItem("portfolio_launched", "true");
    } catch (e) {}

    this.clearTimers();
    this.setRumble(0);

    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }

    if (this.towRafId) {
      cancelAnimationFrame(this.towRafId);
      this.towRafId = null;
    }
    this.bannerTow = null;
    this.bubbles = [];
    this.particles = [];
    this.tailStars = [];
    this.comets = [];
    this.cometBlasts = [];

    // Silence any active launch audio context immediately once inside the portfolio
    if (this.audioCtx && this.audioCtx.state === "running") {
      this.audioCtx.suspend().catch(() => {});
    }

    // Cleanly restore main, topbar, space curtain, rocket, and HUD transforms
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.classList.remove("portfolio-towing");
      mainEl.style.transform = "";
    }
    const topbarEl = document.querySelector(".topbar");
    if (topbarEl) {
      topbarEl.classList.remove("topbar-towing", "topbar-docked");
    }
    if (this.hud) {
      this.hud.classList.remove("launch-hud-departing");
      this.hud.style.opacity = "";
    }
    if (this.rocketContainer) {
      this.rocketContainer.style.transform = "";
      this.rocketContainer.style.transition = "";
      this.rocketContainer.style.animation = "";
      const profileCard = this.rocketContainer.querySelector(".launch-profile-card");
      if (profileCard) {
        profileCard.style.opacity = "";
        profileCard.style.transform = "";
        profileCard.style.transition = "";
      }
    }

    this.setScrollLock(false);

    if (this.overlay) {
      this.overlay.classList.add("launch-dissolve");
      setTimeout(() => {
        this.overlay.classList.remove("launch-active");
        this.overlay.classList.add("launch-hidden");
        this.overlay.style.display = "none";
        const spaceCurtain = document.querySelector("#launch-space-curtain");
        if (spaceCurtain) {
          spaceCurtain.style.clipPath = "";
        }
      }, 400);
    }
  }

  replayLaunch() {
    window.scrollTo({ top: 0, behavior: "smooth" });

    this.isFinished = false;
    this.isGateOpen = false;
    this.countdownValue = 7;
    this.clearTimers();
    if (this.towRafId) {
      cancelAnimationFrame(this.towRafId);
      this.towRafId = null;
    }
    this.bannerTow = null;
    this.bubbles = [];
    this.particles = [];
    this.tailStars = [];
    this.comets = [];
    this.cometBlasts = [];

    // Silence any active launch audio context immediately once inside the portfolio
    if (this.audioCtx && this.audioCtx.state === "running") {
      this.audioCtx.suspend().catch(() => {});
    }
    this.setRumble(0);
    this.bubbles = [];
    this.particles = [];
    this.tailStars = [];
    this.comets = [];
    this.cometBlasts = [];
    this.nextTailStarTime = Date.now() + 350;
    this.nextCometTime = Date.now() + 900;
    if (this.bubbleCtx && this.bubbleCanvas) {
      this.bubbleCtx.clearRect(0, 0, this.bubbleCanvas.width, this.bubbleCanvas.height);
    }

    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.classList.remove("portfolio-towing");
      mainEl.style.transform = "";
    }
    const topbarEl = document.querySelector(".topbar");
    if (topbarEl) {
      topbarEl.classList.remove("topbar-towing", "topbar-docked");
    }
    const spaceCurtain = document.querySelector("#launch-space-curtain");
    if (spaceCurtain) {
      spaceCurtain.style.clipPath = "";
    }

    if (this.overlay) {
      this.overlay.style.display = "";
      this.overlay.classList.remove("launch-hidden", "launch-dissolve");
      this.overlay.classList.add("launch-active");
    }

    // Reset gate, hud, and rocket
    if (this.gate) {
      this.gate.classList.remove("launch-gate-leaving", "launch-gate-hidden");
    }
    if (this.hud) {
      this.hud.classList.remove("launch-hud-departing");
      this.hud.style.display = "none";
      this.hud.style.opacity = "";
    }

    const countdownEl = document.querySelector("#launch-countdown-num");
    if (countdownEl) countdownEl.textContent = "7";
    const statusTextEl = document.querySelector("#launch-status-text");
    if (statusTextEl) statusTextEl.textContent = "SYSTEMS PRECHECK • AWAITING MANUAL IGNITION";

    if (this.rocketContainer) {
      this.rocketContainer.style.display = "none";
      this.rocketContainer.style.transform = "";
      this.rocketContainer.style.transition = "";
      this.rocketContainer.style.animation = "";
      this.rocketContainer.className = "launch-rocket-container rocket-prelaunch";
      const profileCard = this.rocketContainer.querySelector(".launch-profile-card");
      if (profileCard) {
        profileCard.style.opacity = "";
        profileCard.style.transform = "";
        profileCard.style.transition = "";
      }
    }

    const earthEl = document.querySelector("#launch-earth-horizon");
    if (earthEl) {
      earthEl.classList.remove("earth-liftoff-active");
    }

    this.setScrollLock(true);
    this.initAudio();
    this.initStars();
    this.spawnTailStar();
    this.startParticleLoop();
  }
}

export function initLaunchIntro() {
  const intro = new LaunchIntroController();
  intro.init();
  return intro;
}
