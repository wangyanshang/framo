(() => {
  const SHELLS = [
    {
      id: "t1s",
      code: "T1-S",
      shortName: "Cool Flash",
      finish: "Brushed Silver-Titanium",
      filter: "contrast(1.10) saturate(0.92) hue-rotate(-10deg) brightness(1.04)",
      body: "#cbd2dc",
      lens: "#1c222b",
      accent: "#60a5fa",
      thumbBg: "linear-gradient(155deg, #273848, #141922)"
    },
    {
      id: "f400",
      code: "F-400",
      shortName: "Cyan Street",
      finish: "Deep Forest Metal",
      filter: "contrast(1.12) saturate(1.14) hue-rotate(8deg) brightness(1.02)",
      body: "#2b3d36",
      lens: "#151d1a",
      accent: "#34d399",
      thumbBg: "linear-gradient(155deg, #1c3a35, #111c19)"
    },
    {
      id: "ix85",
      code: "IX-85",
      shortName: "Warm Gold",
      finish: "Warm Champagne White-Titanium",
      filter: "contrast(1.04) saturate(1.22) sepia(0.20) brightness(1.06)",
      body: "#dcd2c4",
      lens: "#28221b",
      accent: "#f59e0b",
      thumbBg: "linear-gradient(155deg, #523b26, #1f1914)"
    },
    {
      id: "gr28",
      code: "GR-28",
      shortName: "Hi-Con B&W",
      finish: "Matte Magnesium Obsidian",
      filter: "grayscale(1) contrast(1.48) brightness(0.96)",
      body: "#23252a",
      lens: "#0f1013",
      accent: "#e5e7eb",
      thumbBg: "linear-gradient(155deg, #32343a, #0e0f12)"
    }
  ];

  function camSilhouetteSVG(shell) {
    return `<svg viewBox="0 0 60 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="5" width="56" height="27" rx="5" fill="${shell.body}" stroke="rgba(255,255,255,0.48)" stroke-width="0.9"/>
      <rect x="7" y="2.5" width="12" height="3" rx="1" fill="${shell.body}" opacity="0.9"/>
      <rect x="44" y="2" width="9" height="3" rx="1" fill="#e5e7eb"/>
      <circle cx="34" cy="18.5" r="10.5" fill="${shell.lens}" stroke="rgba(255,255,255,0.58)" stroke-width="1"/>
      <circle cx="34" cy="18.5" r="6.8" fill="#0c0f14" stroke="rgba(255,255,255,0.22)" stroke-width="0.8"/>
      <circle cx="31.5" cy="16" r="2.2" fill="${shell.accent}" opacity="0.58"/>
      <rect x="8" y="10" width="9" height="4.5" rx="1" fill="#f8fafc" opacity="0.88"/>
      <line x1="19" y1="5" x2="19" y2="32" stroke="rgba(0,0,0,0.24)" stroke-width="1"/>
    </svg>`;
  }

  // Hydrate the 4 Linked Metallic Shell showcase cards with CAD camera vector silhouettes
  document.querySelectorAll("[data-shell-svg]").forEach((el) => {
    const id = el.getAttribute("data-shell-svg");
    const found = SHELLS.find((s) => s.id === id);
    if (found) {
      el.innerHTML = camSilhouetteSVG(found);
    }
  });

  // Direction A Interactive Hero Camera
  const stage = document.getElementById("rangefinder");
  if (stage) {
    const chassisFrame = stage.querySelector(".camera-chassis-frame");
    const viewport = document.getElementById("vf-a");
    const scene = document.getElementById("vf-scene");
    const reticleOuter = document.getElementById("reticle-outer");
    const reticleInner = document.getElementById("reticle-inner");
    const levelTick = document.getElementById("level-tick");
    const tapFocus = document.getElementById("tap-focus");
    const afDot = document.getElementById("af-dot");
    const afTxt = document.getElementById("af-txt");
    const osdRight = document.getElementById("osd-right");
    const osdDate = document.getElementById("osd-date");
    const codeTop = document.getElementById("a-code");
    const miniSvg = document.getElementById("a-mini-svg");
    const miniCode = document.getElementById("a-mini-code");
    const shutterRing = document.getElementById("a-shutter-ring");
    const shutterBtn = document.getElementById("a-shutter");
    const flashBtn = document.getElementById("a-flash");
    const lockBtn = document.getElementById("a-lock");
    const moreBtn = document.getElementById("a-more");
    const popover = document.getElementById("a-popover");
    const drawer = document.getElementById("a-drawer");
    const camGrid = document.getElementById("cam-grid");
    const camPickBtn = document.getElementById("a-cam-pick");
    const galleryBtn = document.getElementById("a-gallery");
    const thumbCount = document.getElementById("a-thumb-count");
    const flashFx = document.getElementById("flash-fx");
    const statusLine = document.getElementById("hero-status");
    const latencyLine = document.getElementById("hero-latency");
    const coshootJump = document.getElementById("a-coshoot-jump");

    const focalButtons = Array.from(stage.querySelectorAll("[data-zoom]"));
    const shellButtons = Array.from(stage.querySelectorAll("[data-shell-btn]"));
    const evButtons = Array.from(stage.querySelectorAll("[data-ev]"));
    const timerButtons = Array.from(stage.querySelectorAll("[data-tm]"));
    const autoSnapButtons = Array.from(stage.querySelectorAll("[data-autosnap]"));
    const dateButtons = Array.from(stage.querySelectorAll("[data-date]"));

    const FLASH_MODES = ["Auto", "On", "Soft Ring", "Off"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const state = {
      shellIdx: 0,
      zoom: 1,
      ev: -0.5,
      dateOn: true,
      autoSnap: true,
      flashIdx: 0,
      timer: "OFF",
      shotNo: 4,
      manualLock: false,
      targetX: 18,
      targetY: -12,
      curX: 18,
      curY: -12,
      dragging: false,
      dragMoved: false,
      lastClientX: 0,
      lastClientY: 0,
      lockedSince: null,
      autoSnappedForLock: false
    };

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    function setStatus(text) {
      if (statusLine) statusLine.textContent = text;
    }

    function buildDrawerCards() {
      if (!camGrid) return;
      camGrid.innerHTML = SHELLS.map((s, idx) => `
        <button type="button" class="cam-card ${idx === state.shellIdx ? "active" : ""}" data-drawer-idx="${idx}">
          ${camSilhouetteSVG(s)}
          <span class="cam-code">${s.code}</span>
          <span class="cam-sub">${s.shortName}</span>
        </button>
      `).join("");

      camGrid.querySelectorAll("[data-drawer-idx]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          selectShell(Number(btn.getAttribute("data-drawer-idx")));
          closeOverlays();
        });
      });
    }

    function closeOverlays() {
      if (popover) {
        popover.classList.remove("open");
        popover.setAttribute("aria-hidden", "true");
      }
      if (moreBtn) moreBtn.setAttribute("aria-expanded", "false");
      if (drawer) {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
      }
      if (camPickBtn) camPickBtn.setAttribute("aria-expanded", "false");
    }

    function selectShell(idx) {
      if (idx < 0 || idx >= SHELLS.length) return;
      state.shellIdx = idx;
      const shell = SHELLS[idx];
      syncVisuals();
      setStatus(`${shell.code} · ${shell.finish} (${shell.shortName})`);
    }

    function fireShutter(triggerLabel) {
      state.shotNo = state.shotNo >= 36 ? 1 : state.shotNo + 1;
      if (flashFx) {
        flashFx.classList.add("hit");
        setTimeout(() => flashFx.classList.remove("hit"), 75);
      }
      const shell = SHELLS[state.shellIdx];
      if (galleryBtn) {
        galleryBtn.style.background = shell.thumbBg;
      }
      syncVisuals();
      setStatus(`Captured R01 ${String(state.shotNo).padStart(2, "0")}/36 · ${shell.code} (${triggerLabel})`);
    }

    function syncVisuals() {
      const shell = SHELLS[state.shellIdx];
      const evBright = (1 + state.ev * 0.14).toFixed(2);
      if (chassisFrame) chassisFrame.setAttribute("data-shell", shell.id);
      if (scene) scene.style.filter = `${shell.filter} brightness(${evBright})`;
      if (codeTop) codeTop.textContent = shell.code;
      if (miniCode) miniCode.textContent = shell.code;
      if (miniSvg) miniSvg.innerHTML = camSilhouetteSVG(shell);
      if (osdDate) osdDate.style.display = state.dateOn ? "block" : "none";
      if (osdRight) {
        const evSign = state.ev >= 0 ? "+" : "";
        osdRight.textContent = `R01 ${String(state.shotNo).padStart(2, "0")}/36 · EV ${evSign}${state.ev.toFixed(1)}`;
      }
      if (thumbCount) {
        thumbCount.textContent = String(state.shotNo).padStart(2, "0");
      }

      focalButtons.forEach((btn) => {
        const active = Number(btn.getAttribute("data-zoom")) === state.zoom;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      shellButtons.forEach((btn) => {
        const active = btn.getAttribute("data-shell-btn") === shell.id;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (camGrid) {
        camGrid.querySelectorAll("[data-drawer-idx]").forEach((btn, i) => {
          btn.classList.toggle("active", i === state.shellIdx);
        });
      }
    }

    function animate(now) {
      const lerp = reducedMotion ? 1 : 0.2;
      state.curX += (state.targetX - state.curX) * lerp;
      state.curY += (state.targetY - state.curY) * lerp;

      const dist = Math.hypot(state.curX, state.curY);
      const isLocked = state.manualLock || dist < 6.5;
      const tiltDeg = isLocked ? 0 : clamp(-state.curX * 0.08, -4.5, 4.5);

      if (reticleInner) {
        reticleInner.style.transform = `translate(${state.curX.toFixed(1)}px, ${state.curY.toFixed(1)}px) rotate(${tiltDeg.toFixed(2)}deg)`;
        reticleInner.classList.toggle("locked", isLocked);
      }
      if (reticleOuter) reticleOuter.classList.toggle("locked", isLocked);
      if (levelTick) {
        levelTick.style.transform = `rotate(${tiltDeg.toFixed(2)}deg)`;
        levelTick.classList.toggle("locked", isLocked);
      }
      if (afDot) afDot.classList.toggle("locked", isLocked);
      if (afTxt) afTxt.textContent = isLocked ? "LOCK" : "AF-S";
      if (shutterRing) shutterRing.classList.toggle("locked", isLocked);
      if (lockBtn) lockBtn.classList.toggle("is-locked-btn", isLocked);

      if (scene) {
        const px = (-state.curX * 0.16).toFixed(1);
        const py = (-state.curY * 0.16).toFixed(1);
        scene.style.transform = `translate(${px}px, ${py}px) scale(${state.zoom})`;
      }

      if (isLocked) {
        if (state.lockedSince === null) {
          state.lockedSince = now;
        } else if (state.autoSnap && !state.manualLock && !state.autoSnappedForLock && now - state.lockedSince > 320) {
          state.autoSnappedForLock = true;
          fireShutter("Auto-Snap");
        }
      } else {
        state.lockedSince = null;
        state.autoSnappedForLock = false;
      }

      if (latencyLine && Math.floor(now / 280) !== Math.floor((now - 16) / 280)) {
        const ms = (13.4 + ((Math.sin(now * 0.004) + 1) * 0.6)).toFixed(1);
        latencyLine.textContent = `${ms}ms · 120Hz`;
      }

      requestAnimationFrame(animate);
    }

    // Viewfinder drag (Dual-Frame Lock) & tap-to-focus
    if (viewport) {
      viewport.addEventListener("pointerdown", (e) => {
        closeOverlays();
        state.dragging = true;
        state.dragMoved = false;
        state.manualLock = false;
        state.lastClientX = e.clientX;
        state.lastClientY = e.clientY;
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener("pointermove", (e) => {
        if (!state.dragging) return;
        const dx = e.clientX - state.lastClientX;
        const dy = e.clientY - state.lastClientY;
        if (Math.hypot(dx, dy) > 2) state.dragMoved = true;
        state.lastClientX = e.clientX;
        state.lastClientY = e.clientY;
        state.targetX = clamp(state.targetX + dx, -42, 42);
        state.targetY = clamp(state.targetY + dy, -36, 36);
      });

      const endDrag = (e) => {
        if (!state.dragging) return;
        state.dragging = false;
        if (!state.dragMoved && tapFocus) {
          const rect = viewport.getBoundingClientRect();
          tapFocus.style.left = `${e.clientX - rect.left}px`;
          tapFocus.style.top = `${e.clientY - rect.top}px`;
          tapFocus.classList.add("show");
          clearTimeout(tapFocus._t);
          tapFocus._t = setTimeout(() => tapFocus.classList.remove("show"), 1300);
          setStatus("Tap-to-Focus & Exposure metering locked");
        }
      };

      viewport.addEventListener("pointerup", endDrag);
      viewport.addEventListener("pointercancel", () => {
        state.dragging = false;
      });
    }

    if (moreBtn && popover) {
      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !popover.classList.contains("open");
        closeOverlays();
        if (willOpen) {
          popover.classList.add("open");
          popover.setAttribute("aria-hidden", "false");
          moreBtn.setAttribute("aria-expanded", "true");
        }
      });
    }

    if (camPickBtn && drawer) {
      camPickBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !drawer.classList.contains("open");
        closeOverlays();
        if (willOpen) {
          drawer.classList.add("open");
          drawer.setAttribute("aria-hidden", "false");
          camPickBtn.setAttribute("aria-expanded", "true");
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (!stage.contains(e.target)) {
        closeOverlays();
      }
    });

    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        if (state.manualLock || Math.hypot(state.targetX, state.targetY) < 6.5) {
          state.manualLock = false;
          state.targetX = 18;
          state.targetY = -12;
          setStatus("Free-framing active · Drag viewfinder to align");
        } else {
          state.manualLock = true;
          state.targetX = 0;
          state.targetY = 0;
          setStatus("Dual-Frame Lock engaged · Optical Emerald AF");
        }
      });
    }

    if (flashBtn) {
      flashBtn.addEventListener("click", () => {
        state.flashIdx = (state.flashIdx + 1) % FLASH_MODES.length;
        const mode = FLASH_MODES[state.flashIdx];
        flashBtn.classList.toggle("on", mode !== "Off");
        setStatus(`Flash mode: ${mode}`);
      });
    }

    if (shutterBtn) {
      shutterBtn.addEventListener("click", () => fireShutter("Manual"));
    }

    if (galleryBtn) {
      galleryBtn.addEventListener("click", () => {
        setStatus(`35mm Contact Sheet · ${state.shotNo} frames ready for Batch Re-Grade`);
      });
    }

    if (coshootJump) {
      coshootJump.addEventListener("click", () => {
        closeOverlays();
        const target = document.getElementById("coshoot");
        if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      });
    }

    focalButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.zoom = Number(btn.getAttribute("data-zoom"));
        syncVisuals();
        setStatus(`Optical focal preset: ${btn.textContent.trim()}`);
      });
    });

    shellButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-shell-btn");
        const idx = SHELLS.findIndex((s) => s.id === id);
        if (idx !== -1) selectShell(idx);
      });
    });

    evButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        evButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.ev = Number(btn.getAttribute("data-ev"));
        syncVisuals();
      });
    });

    timerButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        timerButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.timer = btn.getAttribute("data-tm");
        setStatus(`Self-timer: ${state.timer}`);
      });
    });

    autoSnapButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        autoSnapButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.autoSnap = btn.getAttribute("data-autosnap") === "auto";
        setStatus(`Auto-Snap: ${state.autoSnap ? "Auto (Eye-Open Check)" : "Manual Shutter"}`);
      });
    });

    dateButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        dateButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.dateOn = btn.getAttribute("data-date") === "on";
        syncVisuals();
      });
    });

    // Shell section "Preview Shell" buttons jump up & activate that linked metallic shell
    document.querySelectorAll("[data-jump-shell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-jump-shell");
        const idx = SHELLS.findIndex((s) => s.id === id);
        if (idx !== -1) {
          selectShell(idx);
          stage.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        }
      });
    });

    buildDrawerCards();
    syncVisuals();
    requestAnimationFrame(animate);
  }

  // Co-Shoot Tap-to-Pin Interactive Mini Demo
  const coshoot = document.getElementById("coshoot-demo");
  if (coshoot) {
    const peerPad = coshoot.querySelector("[data-peer-pad]");
    const peerPin = coshoot.querySelector("[data-peer-pin]");
    const hostPin = coshoot.querySelector("[data-host-pin]");
    const coordEl = coshoot.querySelector("[data-pin-coords]");
    const modeEl = coshoot.querySelector("[data-pin-mode]");
    const resetBtn = coshoot.querySelector("[data-pin-reset]");

    function setPin(nx, ny, isAI) {
      const cx = Math.max(0.14, Math.min(0.86, nx));
      const cy = Math.max(0.18, Math.min(0.82, ny));
      const leftPct = `${(cx * 100).toFixed(1)}%`;
      const topPct = `${(cy * 100).toFixed(1)}%`;
      peerPin.style.left = leftPct;
      peerPin.style.top = topPct;
      hostPin.style.left = leftPct;
      hostPin.style.top = topPct;
      coordEl.textContent = `(${cx.toFixed(2)}, ${cy.toFixed(2)})`;
      modeEl.textContent = isAI ? "AI Auto-Subject · P2P Sync" : "Tap-to-Pin Locked · 0 B Cloud";
    }

    function handlePadPointer(e) {
      const rect = peerPad.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      setPin(nx, ny, false);
    }

    peerPad.addEventListener("click", handlePadPointer);
    peerPad.addEventListener("dblclick", () => setPin(0.50, 0.46, true));
    if (resetBtn) {
      resetBtn.addEventListener("click", () => setPin(0.50, 0.46, true));
    }
    setPin(0.50, 0.46, true);
  }
})();
