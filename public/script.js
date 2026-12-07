/* ==========================================================================
   I Love HR — National HR Excellence Pageant 2027
   Interactions: header, menu, reveal, nav state, countdown, registration form,
   gold ember canvas, cinema motion reels, 3D card tilt, count-up, parallax,
   phase filter tabs, journey spine, and celebration confetti
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const toTop = document.getElementById("toTop");
  const progress = document.getElementById("scrollProgress");
  const journeyList = document.getElementById("journeyList");
  const journeySpineFill = document.getElementById("journeySpineFill");
  const parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));

  /* ---------------- Header / scroll / parallax / journey spine ---------------- */
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;

    body.classList.toggle("is-scrolled", y > 24);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, y / docHeight) : 0;
      progress.style.width = (pct * 100).toFixed(2) + "%";
    }

    if (toTop) toTop.classList.toggle("is-visible", y > 700);

    // Smooth GPU scroll parallax on hero layers
    if (!prefersReducedMotion && parallaxEls.length && y < window.innerHeight * 1.4) {
      parallaxEls.forEach(function (el) {
        const rate = parseFloat(el.getAttribute("data-parallax") || "0.1");
        el.style.setProperty("--py", (y * rate).toFixed(1) + "px");
      });
    }

    // Illuminated vertical golden route spine in Journey section
    if (journeyList && journeySpineFill) {
      const rect = journeyList.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height + viewH * 0.25;
      const passed = viewH * 0.72 - rect.top;
      const ratio = Math.max(0, Math.min(1, total > 0 ? passed / total : 0));
      journeySpineFill.style.transform = "scaleY(" + ratio.toFixed(3) + ")";
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("menu-locked", open);
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("menu-open"));
    });
  }

  if (mobileMenu) {
    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header && header.classList.contains("menu-open")) {
      setMenu(false);
      if (navToggle) navToggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1080 && header && header.classList.contains("menu-open")) {
      setMenu(false);
    }
  });

  /* ---------------- Active nav link ---------------- */
  const navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"], .footer__nav a[href^="#"]')
  );
  const sectionIds = ["about", "objectives", "journey", "levels", "judging", "rewards", "benefits", "eligibility", "register"];
  const sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            const matches = link.getAttribute("href") === "#" + id;
            link.classList.toggle("active", matches);
            if (matches) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------------- Immediate Visibility (No Scroll-Appearing Animation) ---------------- */
  const revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  revealItems.forEach(function (el) {
    el.classList.add("is-in");
  });

  /* ---------------- Spiral Crown Scroll Guide + Golden Stardust Trail ---------------- */
  const spiralCrown = document.getElementById("spiralCrownGuide");
  const spiralCanvas = document.getElementById("spiralTrailCanvas");

  if (!prefersReducedMotion && spiralCrown && spiralCanvas) {
    const sCtx = spiralCanvas.getContext("2d");
    let sw = window.innerWidth;
    let sh = window.innerHeight;
    let targetP = 0;
    let currentP = 0;
    let spiralRaf = null;
    let lastX = null;
    let lastY = null;
    const trail = [];
    const sparkles = [];

    function resizeSpiralCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = window.innerWidth;
      sh = window.innerHeight;
      spiralCanvas.width = Math.round(sw * dpr);
      spiralCanvas.height = Math.round(sh * dpr);
      if (sCtx) sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getScrollProgress() {
      const y = window.scrollY || window.pageYOffset;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      return docH > 0 ? Math.max(0, Math.min(1, y / docH)) : 0;
    }

    function computeSpiralPosition(p) {
      // 3.5 full graceful 3D spiral turns from top to bottom of the page
      const turns = 3.5;
      const theta = p * Math.PI * 2 * turns - Math.PI * 0.5;
      const radiusX = Math.min(sw * 0.41, 520);
      const centerX = sw * 0.5;
      // Spiral loops sweep wide across the screen and weave gently vertically
      const x = centerX + Math.cos(theta) * radiusX;
      const baseY = sh * (0.20 + p * 0.62);
      const y = baseY + Math.sin(theta) * Math.min(sh * 0.14, 108);
      // Depth factor from sin(theta) creates a true 3D helix illusion
      const depth = (Math.sin(theta) + 1) * 0.5; // 0..1
      const scale = 0.72 + depth * 0.42;
      const tiltZ = -Math.sin(theta) * 18;
      const spinY = (theta * 180) / Math.PI;
      return { x: x, y: y, scale: scale, tiltZ: tiltZ, spinY: spinY, depth: depth };
    }

    function stepSpiral() {
      const diff = targetP - currentP;
      currentP += diff * 0.11;
      if (Math.abs(diff) < 0.00015) currentP = targetP;

      const y = window.scrollY || window.pageYOffset;
      const active = y > 90;
      spiralCrown.classList.toggle("is-active", active);

      const pos = computeSpiralPosition(currentP);
      spiralCrown.style.transform =
        "translate3d(" +
        pos.x.toFixed(1) +
        "px," +
        pos.y.toFixed(1) +
        "px,0) scale(" +
        pos.scale.toFixed(3) +
        ") rotate(" +
        pos.tiltZ.toFixed(1) +
        "deg)";

      const moved =
        lastX === null ? 0 : Math.hypot(pos.x - lastX, pos.y - lastY);

      if (active && moved > 1.2) {
        trail.push({ x: pos.x, y: pos.y, alpha: 0.72, size: 2.2 * pos.scale });
        if (trail.length > 42) trail.shift();

        if (moved > 3.5 && sparkles.length < 48) {
          sparkles.push({
            x: pos.x + (Math.random() - 0.5) * 18,
            y: pos.y + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -0.35 - Math.random() * 0.75,
            r: 1.2 + Math.random() * 2.2,
            alpha: 0.85
          });
        }
      }

      lastX = pos.x;
      lastY = pos.y;

      if (sCtx) {
        sCtx.clearRect(0, 0, sw, sh);

        // Draw luminous golden spiral ribbon behind the crown
        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const prev = trail[i - 1];
            const curr = trail[i];
            const ratio = i / trail.length;
            sCtx.strokeStyle = "rgba(238, 212, 143, " + (curr.alpha * ratio * 0.65).toFixed(3) + ")";
            sCtx.lineWidth = Math.max(0.8, curr.size * ratio * 1.45);
            sCtx.lineCap = "round";
            sCtx.beginPath();
            sCtx.moveTo(prev.x, prev.y);
            sCtx.lineTo(curr.x, curr.y);
            sCtx.stroke();
          }
        }

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].alpha -= 0.022;
          if (trail[i].alpha <= 0) trail.splice(i, 1);
        }

        // Draw twinkling stardust embers along the spiral
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const sp = sparkles[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.alpha -= 0.024;
          if (sp.alpha <= 0) {
            sparkles.splice(i, 1);
            continue;
          }
          const g = sCtx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r * 3);
          g.addColorStop(0, "rgba(255, 250, 232, " + sp.alpha.toFixed(3) + ")");
          g.addColorStop(0.45, "rgba(238, 212, 143, " + (sp.alpha * 0.65).toFixed(3) + ")");
          g.addColorStop(1, "rgba(201, 162, 74, 0)");
          sCtx.fillStyle = g;
          sCtx.beginPath();
          sCtx.arc(sp.x, sp.y, sp.r * 3, 0, Math.PI * 2);
          sCtx.fill();
        }
      }

      if (Math.abs(targetP - currentP) > 0.00015 || trail.length > 0 || sparkles.length > 0) {
        spiralRaf = requestAnimationFrame(stepSpiral);
      } else {
        spiralRaf = null;
      }
    }

    function kickSpiral() {
      targetP = getScrollProgress();
      if (!spiralRaf) spiralRaf = requestAnimationFrame(stepSpiral);
    }

    resizeSpiralCanvas();
    window.addEventListener("resize", resizeSpiralCanvas, { passive: true });
    window.addEventListener("scroll", kickSpiral, { passive: true });
    kickSpiral();
  }

  /* ---------------- Animated Count-Up Numbers ---------------- */
  const countEls = Array.prototype.slice.call(document.querySelectorAll("[data-countup]"));
  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-countup") || "0", 10);
    if (!target || prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.max(1, Math.round(target * eased));
      el.textContent = String(val);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    requestAnimationFrame(step);
  }

  if (countEls.length && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    countEls.forEach(function (el) {
      countObserver.observe(el);
    });
  }

  /* ---------------- Live Gold Bokeh & Ember Particle Canvas ---------------- */
  if (!prefersReducedMotion) {
    const canvases = Array.prototype.slice.call(document.querySelectorAll(".gold-canvas"));
    const pointer = { x: 0, y: 0 };

    window.addEventListener(
      "pointermove",
      function (e) {
        pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    canvases.forEach(function (canvas) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const density = parseInt(canvas.getAttribute("data-density") || "30", 10);
      let width = 0;
      let height = 0;
      let particles = [];
      let isVisible = false;
      let rafId = null;

      function resize() {
        const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(rect.width, 320);
        height = Math.max(rect.height, 240);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!particles.length) {
          for (let i = 0; i < density; i++) {
            particles.push({
              x: Math.random() * width,
              y: Math.random() * height,
              r: 0.9 + Math.random() * 2.4,
              vy: -0.18 - Math.random() * 0.42,
              vx: (Math.random() - 0.5) * 0.24,
              alpha: 0.22 + Math.random() * 0.58,
              phase: Math.random() * Math.PI * 2,
              speed: 0.015 + Math.random() * 0.025,
              warm: Math.random() > 0.35
            });
          }
        }
      }

      function frame() {
        if (!isVisible) {
          rafId = null;
          return;
        }
        const parentReel = canvas.closest(".cinema-reel");
        const paused = parentReel && parentReel.classList.contains("is-paused");

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!paused) {
            p.phase += p.speed;
            p.x += p.vx + Math.sin(p.phase) * 0.14 + pointer.x * 0.12;
            p.y += p.vy;
            if (p.y < -12) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
            if (p.x < -12) p.x = width + 12;
            if (p.x > width + 12) p.x = -12;
          }

          const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 1.6);
          const a = p.alpha * twinkle;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
          if (p.warm) {
            grad.addColorStop(0, "rgba(255, 248, 224, " + Math.min(1, a * 1.25).toFixed(3) + ")");
            grad.addColorStop(0.4, "rgba(238, 212, 143, " + (a * 0.72).toFixed(3) + ")");
            grad.addColorStop(1, "rgba(201, 162, 74, 0)");
          } else {
            grad.addColorStop(0, "rgba(255, 232, 174, " + a.toFixed(3) + ")");
            grad.addColorStop(0.5, "rgba(184, 143, 50, " + (a * 0.45).toFixed(3) + ")");
            grad.addColorStop(1, "rgba(184, 143, 50, 0)");
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        rafId = requestAnimationFrame(frame);
      }

      resize();
      window.addEventListener("resize", resize, { passive: true });

      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          function (entries) {
            isVisible = entries[0].isIntersecting;
            if (isVisible && !rafId) rafId = requestAnimationFrame(frame);
          },
          { rootMargin: "120px 0px" }
        );
        obs.observe(canvas);
      } else {
        isVisible = true;
        rafId = requestAnimationFrame(frame);
      }
    });
  }

  /* ---------------- Interactive Section Cinema Motion Reels ---------------- */
  const reels = Array.prototype.slice.call(document.querySelectorAll(".cinema-reel"));
  const reelModal = document.getElementById("reelModal");
  const reelModalStage = document.getElementById("reelModalStage");
  let activeModalReelController = null;

  function setupReel(reelEl) {
    const slides = Array.prototype.slice.call(reelEl.querySelectorAll(".cinema-reel__slide"));
    const captions = Array.prototype.slice.call(reelEl.querySelectorAll(".cinema-reel__caption"));
    const segs = Array.prototype.slice.call(reelEl.querySelectorAll(".cinema-reel__seg"));
    const toggleBtn = reelEl.querySelector("[data-reel-toggle]");
    const expandBtn = reelEl.querySelector("[data-reel-expand]");
    const duration = parseInt(reelEl.getAttribute("data-duration") || "5200", 10);

    let current = 0;
    let paused = false;
    let elapsed = 0;
    let lastTick = performance.now();
    let inView = false;
    let rafId = null;

    function activate(index) {
      current = ((index % slides.length) + slides.length) % slides.length;
      elapsed = 0;

      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === current);
      });
      captions.forEach(function (c, i) {
        c.classList.toggle("is-active", i === current);
      });
      segs.forEach(function (seg, i) {
        seg.classList.toggle("is-active", i === current);
        seg.classList.toggle("is-done", i < current);
        const bar = seg.querySelector("span");
        if (bar) {
          bar.style.transform = i < current ? "scaleX(1)" : "scaleX(0)";
        }
      });
    }

    function setPaused(nextPaused) {
      paused = nextPaused;
      reelEl.classList.toggle("is-paused", paused);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(paused));
        toggleBtn.setAttribute("aria-label", paused ? "Play motion reel" : "Pause motion reel");
      }
      lastTick = performance.now();
    }

    function tick(now) {
      if (!inView) {
        rafId = null;
        return;
      }
      const dt = Math.min(100, now - lastTick);
      lastTick = now;

      if (!paused && !prefersReducedMotion) {
        elapsed += dt;
        const pct = Math.min(1, elapsed / duration);
        const activeBar = segs[current] && segs[current].querySelector("span");
        if (activeBar) activeBar.style.transform = "scaleX(" + pct.toFixed(4) + ")";

        if (elapsed >= duration) {
          activate(current + 1);
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    segs.forEach(function (seg, idx) {
      seg.addEventListener("click", function () {
        activate(idx);
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        setPaused(!paused);
      });
    }

    if (expandBtn && reelModal && reelModalStage) {
      expandBtn.addEventListener("click", function () {
        openReelModal(reelEl, current);
      });
    }

    activate(0);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView) {
            lastTick = performance.now();
            if (!rafId) rafId = requestAnimationFrame(tick);
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(reelEl);
    } else {
      inView = true;
      rafId = requestAnimationFrame(tick);
    }

    return {
      activate: activate,
      stop: function () {
        inView = false;
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  reels.forEach(setupReel);

  function openReelModal(sourceReel, startIndex) {
    if (!reelModal || !reelModalStage) return;
    if (activeModalReelController) {
      activeModalReelController.stop();
      activeModalReelController = null;
    }
    const clone = sourceReel.cloneNode(true);
    clone.classList.remove("reveal", "reveal--zoom", "is-in", "is-paused");
    clone.classList.add("cinema-reel--modal");
    const cloneExpand = clone.querySelector("[data-reel-expand]");
    if (cloneExpand) cloneExpand.remove();
    const cloneCanvas = clone.querySelector(".cinema-reel__canvas");
    if (cloneCanvas) cloneCanvas.remove();

    reelModalStage.innerHTML = "";
    reelModalStage.appendChild(clone);
    reelModal.hidden = false;
    body.classList.add("menu-locked");

    activeModalReelController = setupReel(clone);
    activeModalReelController.activate(startIndex || 0);
  }

  function closeReelModal() {
    if (!reelModal || reelModal.hidden) return;
    if (activeModalReelController) {
      activeModalReelController.stop();
      activeModalReelController = null;
    }
    reelModal.hidden = true;
    reelModalStage.innerHTML = "";
    body.classList.remove("menu-locked");
  }

  if (reelModal) {
    reelModal.addEventListener("click", function (e) {
      if (e.target.closest("[data-modal-close]")) closeReelModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !reelModal.hidden) closeReelModal();
    });
  }

  /* ---------------- 3D Perspective Tilt + Cursor Gold Spotlight ---------------- */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const tiltCards = Array.prototype.slice.call(document.querySelectorAll(".tilt-card"));
    tiltCards.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 7;
        const ry = (x - 0.5) * 7;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        card.style.setProperty("--rx", rx.toFixed(2) + "deg");
        card.style.setProperty("--ry", ry.toFixed(2) + "deg");
        card.classList.add("is-tilting");
      });
      card.addEventListener("pointerleave", function () {
        card.classList.remove("is-tilting");
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      });
    });
  }

  /* ---------------- Competition Levels Phase Filter Tabs ---------------- */
  const phaseTabs = Array.prototype.slice.call(document.querySelectorAll("[data-phase-filter]"));
  const phaseBlocks = Array.prototype.slice.call(document.querySelectorAll(".phase[data-phase]"));

  if (phaseTabs.length && phaseBlocks.length) {
    phaseTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const filter = tab.getAttribute("data-phase-filter");
        phaseTabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        phaseBlocks.forEach(function (block) {
          const match = filter === "all" || block.getAttribute("data-phase") === filter;
          block.hidden = !match;
          if (match) {
            block.classList.add("is-in");
            block.classList.remove("phase--pulse");
            void block.offsetWidth;
            block.classList.add("phase--pulse");
          }
        });
      });
    });
  }

  /* ---------------- Crown sparkles ---------------- */
  if (!prefersReducedMotion) {
    const sparkleHosts = document.querySelectorAll(".crown-wrap, .reward-crown-img");
    const sparkleSizes = ["sparkle--s", "sparkle--m", "sparkle--l"];
    function spawnSparkle(host) {
      const s = document.createElement("span");
      s.className = "sparkle " + sparkleSizes[Math.floor(Math.random() * sparkleSizes.length)];
      s.style.left = 15 + Math.random() * 70 + "%";
      s.style.top = Math.random() * 70 + "%";
      s.style.animation = "sparklePop 1.4s ease-out forwards";
      const parent = host.classList.contains("reward-crown-img") ? host.parentElement : host;
      if (!parent) return;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      parent.appendChild(s);
      s.addEventListener("animationend", function () {
        s.remove();
      });
    }
    sparkleHosts.forEach(function (host, i) {
      setTimeout(function () {
        spawnSparkle(host);
        setInterval(function () {
          spawnSparkle(host);
        }, 1600 + Math.random() * 1400);
      }, i * 420);
    });
  }

  /* ---------------- Countdown ---------------- */
  const countdown = document.getElementById("countdown");
  if (countdown) {
    const deadline = new Date(countdown.getAttribute("data-deadline") || "2027-01-15T23:59:59+05:30").getTime();
    const units = {
      days: countdown.querySelector('[data-unit="days"]'),
      hours: countdown.querySelector('[data-unit="hours"]'),
      minutes: countdown.querySelector('[data-unit="minutes"]'),
      seconds: countdown.querySelector('[data-unit="seconds"]')
    };
    const label = countdown.querySelector(".countdown__label");
    let timerId = null;

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function updateCountdown() {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        countdown.classList.add("is-closed");
        if (label) label.textContent = "Applications closed";
        if (timerId) window.clearInterval(timerId);
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (units.days) units.days.textContent = pad(days);
      if (units.hours) units.hours.textContent = pad(hours);
      if (units.minutes) units.minutes.textContent = pad(minutes);
      if (units.seconds) units.seconds.textContent = pad(seconds);
    }

    updateCountdown();
    timerId = window.setInterval(updateCountdown, 1000);
  }

  /* ---------------- Golden Celebration Confetti on Form Success ---------------- */
  function fireConfetti(canvasId) {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById(canvasId || "confettiCanvas");
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#f8e6a8", "#dfbc63", "#c9a24a", "#fff8e3", "#96163a", "#e8c468"];
    const pieces = [];
    for (let i = 0; i < 85; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const speed = 5 + Math.random() * 9;
      pieces.push({
        x: rect.width * 0.5 + (Math.random() - 0.5) * 120,
        y: rect.height * 0.45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length],
        life: 1
      });
    }

    function step() {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.0085;
        if (p.life <= 0) return;
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, rect.width, rect.height);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- Back to top ---------------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- Reusable Registration Form Controller ---------------- */
  function initRegistrationForm(options) {
    const form = options.form;
    const successPanel = options.successPanel;
    if (!form || !successPanel) return null;

    const fields = {
      fullName: form.querySelector('[name="fullName"]'),
      email: form.querySelector('[name="email"]'),
      phone: form.querySelector('[name="phone"]'),
      city: form.querySelector('[name="city"]'),
      category: form.querySelector('[name="category"]'),
      organisation: form.querySelector('[name="organisation"]'),
      designation: form.querySelector('[name="designation"]'),
      linkedin: form.querySelector('[name="linkedin"]'),
      consent: form.querySelector('[name="consent"]')
    };

    function errorEl(name) {
      return form.querySelector('[data-error-for="' + name + '"]');
    }

    function setError(name, message) {
      const input = fields[name];
      const error = errorEl(name);
      if (!input) return;
      const field = input.closest(".field") || input.closest(".consent");
      if (field) field.classList.toggle("has-error", Boolean(message));
      if (error) {
        error.textContent = message || "";
        error.classList.toggle("is-shown", Boolean(message));
      }
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }

    function clearError(name) {
      setError(name, "");
    }

    function isEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    }

    function isPhone(value) {
      const digits = value.replace(/[^\d]/g, "");
      return digits.length >= 10 && digits.length <= 13;
    }

    function validUrl(value) {
      try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
      } catch (err) {
        return false;
      }
    }

    function validateField(name) {
      const input = fields[name];
      if (!input) return true;
      const value = (input.value || "").trim();

      switch (name) {
        case "fullName":
          if (value.length < 2) {
            setError(name, "Please enter your full name.");
            return false;
          }
          break;
        case "email":
          if (!isEmail(value)) {
            setError(name, "Please enter a valid email address.");
            return false;
          }
          break;
        case "phone":
          if (!isPhone(value)) {
            setError(name, "Please enter a valid mobile number (10 digits).");
            return false;
          }
          break;
        case "city":
          if (value.length < 2) {
            setError(name, "Please enter your city.");
            return false;
          }
          break;
        case "category":
          if (!value) {
            setError(name, "Please select your age category.");
            return false;
          }
          break;
        case "organisation":
          if (value.length < 2) {
            setError(name, "Please enter your organisation.");
            return false;
          }
          break;
        case "designation":
          if (value.length < 2) {
            setError(name, "Please enter your designation.");
            return false;
          }
          break;
        case "linkedin":
          if (value && !validUrl(value.startsWith("http") ? value : "https://" + value)) {
            setError(name, "Please enter a valid LinkedIn or profile URL.");
            return false;
          }
          break;
        case "consent":
          if (!input.checked) {
            setError(name, "Please confirm the details before submitting.");
            return false;
          }
          break;
        default:
          break;
      }

      clearError(name);
      return true;
    }

    Object.keys(fields).forEach(function (name) {
      const input = fields[name];
      if (!input) return;
      const eventName = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(eventName, function () {
        if (input.getAttribute("aria-invalid") === "true") validateField(name);
      });
      input.addEventListener("blur", function () {
        if (name === "linkedin" && !(input.value || "").trim()) return;
        if ((input.value || "").trim() || name === "consent") validateField(name);
      });
    });

    function makeReference() {
      const n = Math.floor(1000 + Math.random() * 9000);
      return "ILH-2027-" + n;
    }

    function showSuccess(data) {
      const nameEl = successPanel.querySelector("#successName, [data-success-name]");
      const emailEl = successPanel.querySelector("#successEmail, [data-success-email]");
      const refEl = successPanel.querySelector("#successRef, [data-success-ref]");
      if (nameEl) nameEl.textContent = data.fullName.split(" ")[0];
      if (emailEl) emailEl.textContent = data.email;
      if (refEl) refEl.textContent = makeReference();

      form.hidden = true;
      successPanel.hidden = false;
      fireConfetti(options.confettiId);
      if (options.scrollIntoView) {
        successPanel.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center"
        });
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const names = Object.keys(fields);
      let firstInvalid = null;

      names.forEach(function (name) {
        const ok = validateField(name);
        if (!ok && !firstInvalid) firstInvalid = fields[name];
      });

      if (firstInvalid) {
        firstInvalid.focus({ preventScroll: true });
        firstInvalid.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center"
        });
        return;
      }

      const data = {
        fullName: fields.fullName.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        city: fields.city.value.trim(),
        category: fields.category.value,
        organisation: fields.organisation.value.trim(),
        designation: fields.designation.value.trim(),
        linkedin: fields.linkedin.value.trim(),
        submittedAt: new Date().toISOString()
      };

      const submitButton = form.querySelector('button[type="submit"]');
      const endpoint = form.getAttribute("data-endpoint");

      if (endpoint) {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.dataset.label = submitButton.innerHTML;
          submitButton.textContent = "Submitting…";
        }

        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        })
          .then(function (response) {
            if (!response.ok) throw new Error("Request failed");
            return response.json().catch(function () {
              return {};
            });
          })
          .then(function () {
            showSuccess(data);
          })
          .catch(function () {
            const error = errorEl("consent");
            if (error) {
              error.textContent = "We couldn't submit your application. Please try again or write to us on ilovehr.co.in.";
              error.classList.add("is-shown");
            }
          })
          .finally(function () {
            if (submitButton) {
              submitButton.disabled = false;
              if (submitButton.dataset.label) submitButton.innerHTML = submitButton.dataset.label;
            }
          });
      } else {
        showSuccess(data);
      }
    });

    const resetButton = successPanel.querySelector("#resetForm, [data-reset-form]");
    if (resetButton) {
      resetButton.addEventListener("click", function () {
        form.reset();
        Object.keys(fields).forEach(clearError);
        successPanel.hidden = true;
        form.hidden = false;
        if (fields.fullName) fields.fullName.focus();
      });
    }

    return {
      focusFirst: function () {
        if (form.hidden) {
          form.reset();
          Object.keys(fields).forEach(clearError);
          successPanel.hidden = true;
          form.hidden = false;
        }
        if (fields.fullName) fields.fullName.focus();
      }
    };
  }

  // Initialize bottom inline registration form
  initRegistrationForm({
    form: document.getElementById("regForm"),
    successPanel: document.getElementById("formSuccess"),
    confettiId: "confettiCanvas",
    scrollIntoView: true
  });

  // Initialize popup registration modal form
  const registerModal = document.getElementById("registerModal");
  const modalFormCtrl = initRegistrationForm({
    form: document.getElementById("modalRegForm"),
    successPanel: document.getElementById("modalFormSuccess"),
    confettiId: "modalConfettiCanvas",
    scrollIntoView: false
  });
  let lastTriggerEl = null;

  function openRegisterModal(triggerEl) {
    if (!registerModal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    setMenu(false);
    registerModal.hidden = false;
    body.classList.add("menu-locked");
    window.requestAnimationFrame(function () {
      if (modalFormCtrl) modalFormCtrl.focusFirst();
    });
  }

  function closeRegisterModal() {
    if (!registerModal || registerModal.hidden) return;
    registerModal.hidden = true;
    body.classList.remove("menu-locked");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  if (registerModal) {
    registerModal.addEventListener("click", function (event) {
      if (event.target.closest("[data-reg-close]")) closeRegisterModal();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !registerModal.hidden) closeRegisterModal();
    });
  }

  document.addEventListener("click", function (event) {
    const opener = event.target.closest("[data-open-register]");
    if (opener && registerModal) {
      event.preventDefault();
      openRegisterModal(opener);
    }
  });

  /* ---------------- Anchor focus management ---------------- */
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-open-register]")) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!target) return;
    setMenu(false);
    window.setTimeout(function () {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }, prefersReducedMotion ? 0 : 650);
  });
})();
