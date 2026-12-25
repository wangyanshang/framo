(() => {
  const shell = document.getElementById("rangefinder");
  if (shell) {
    const viewport = shell.querySelector(".rf-viewport");
    const scene = shell.querySelector(".rf-scene");
    const liveFrame = shell.querySelector(".rf-live-frame");
    const statusText = shell.querySelector("[data-rf-status]");
    const latencyEl = shell.querySelector("[data-rf-latency]");
    const stockReadout = shell.querySelector("[data-rf-stock-label]");
    const flashEl = shell.querySelector(".rf-flash");
    const stripEl = shell.querySelector("[data-rf-strip]");
    const stripCountEl = shell.querySelector("[data-rf-count]");
    const stockButtons = Array.from(shell.querySelectorAll("[data-stock-btn]"));
    const alignBtn = shell.querySelector("[data-rf-align]");
    const snapBtn = shell.querySelector("[data-rf-snap]");

    const STOCK_META = {
      t1: { label: "SONY T1 · Cool Teal", short: "T1", cls: "stock-t1" },
      ixus: { label: "IXUS · Warm Gold", short: "IXUS", cls: "stock-ixus" },
      fuji: { label: "FUJI · Crisp Mint", short: "FUJI", cls: "stock-fuji" },
      gr: { label: "GR · High-Contrast", short: "GR", cls: "stock-gr" }
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let currentStock = "t1";
    let targetX = 48;
    let targetY = -28;
    let curX = 48;
    let curY = -28;
    let dragging = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let lockedSince = null;
    let autoSnappedForLock = false;
    let shotCount = 0;
    let animatingDemo = false;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    function updateStock(stockKey) {
      if (!STOCK_META[stockKey]) return;
      currentStock = stockKey;
      viewport.setAttribute("data-stock", stockKey);
      stockReadout.textContent = STOCK_META[stockKey].label;
      stockButtons.forEach((btn) => {
        const active = btn.getAttribute("data-stock-btn") === stockKey;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function triggerShutter(modeLabel) {
      flashEl.classList.add("is-flashing");
      requestAnimationFrame(() => {
        setTimeout(() => flashEl.classList.remove("is-flashing"), 55);
      });
      shotCount += 1;
      const meta = STOCK_META[currentStock];
      const emptyEl = stripEl.querySelector(".rf-strip-empty");
      if (emptyEl) emptyEl.remove();

      const thumb = document.createElement("div");
      thumb.className = "rf-thumb " + meta.cls;
      const idx = String(shotCount).padStart(2, "0");
      thumb.title = "Frame #" + idx + " · " + meta.label + " (" + modeLabel + ")";
      thumb.textContent = "#" + idx + " " + meta.short;
      stripEl.prepend(thumb);
      while (stripEl.children.length > 6) {
        stripEl.lastElementChild.remove();
      }
      stripCountEl.textContent = shotCount + (shotCount === 1 ? " frame saved · RAW + CCD" : " frames saved · RAW + CCD");
      statusText.textContent = modeLabel === "AUTO" ? "AUTO-SNAP CAPTURED · EYES OPEN" : "SHUTTER CAPTURED · DUAL-SAVE";
    }

    function scatterFrame() {
      const angle = (shotCount * 1.9 + 0.7) % (Math.PI * 2);
      targetX = Math.round(Math.cos(angle) * 52);
      targetY = Math.round(Math.sin(angle) * 32);
    }

    function step(now) {
      const lerp = reducedMotion ? 1 : 0.22;
      curX += (targetX - curX) * lerp;
      curY += (targetY - curY) * lerp;

      liveFrame.style.transform = `translate(calc(-50% + ${curX.toFixed(1)}px), calc(-50% + ${curY.toFixed(1)}px))`;
      scene.style.transform = `translate(${(-curX * 0.14).toFixed(1)}px, ${(-curY * 0.14).toFixed(1)}px)`;

      const dist = Math.hypot(curX, curY);
      const isLocked = dist < 11;

      if (isLocked) {
        shell.classList.add("is-locked");
        if (lockedSince === null) {
          lockedSince = now;
          statusText.textContent = "DUAL-FRAME LOCK · CHECKING EYES...";
        } else if (!autoSnappedForLock && now - lockedSince > 280) {
          autoSnappedForLock = true;
          animatingDemo = false;
          triggerShutter("AUTO");
        }
      } else {
        shell.classList.remove("is-locked");
        lockedSince = null;
        autoSnappedForLock = false;
        const dx = Math.round(curX);
        const dy = Math.round(curY);
        const hintX = Math.abs(dx) < 8 ? "CENTER" : dx > 0 ? "LEFT" : "RIGHT";
        const hintY = Math.abs(dy) < 8 ? "LEVEL" : dy > 0 ? "UP" : "DOWN";
        statusText.textContent = `SHIFT ${hintX} / ${hintY} · Δ${Math.round(dist)}px`;
      }

      if (latencyEl && Math.floor(now / 260) !== Math.floor((now - 16) / 260)) {
        const ms = (13.4 + ((Math.sin(now * 0.004) + 1) * 0.65)).toFixed(1);
        latencyEl.textContent = `${ms}ms · 120Hz`;
      }

      requestAnimationFrame(step);
    }

    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      animatingDemo = false;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastClientX;
      const dy = e.clientY - lastClientY;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      const rect = viewport.getBoundingClientRect();
      const maxX = Math.min(110, rect.width * 0.28);
      const maxY = Math.min(76, rect.height * 0.25);
      targetX = clamp(targetX + dx, -maxX, maxX);
      targetY = clamp(targetY + dy, -maxY, maxY);
    });

    const endDrag = () => {
      dragging = false;
    };
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    stockButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateStock(btn.getAttribute("data-stock-btn"));
      });
    });

    if (alignBtn) {
      alignBtn.addEventListener("click", () => {
        if (Math.hypot(targetX, targetY) < 12) {
          scatterFrame();
          setTimeout(() => {
            targetX = 0;
            targetY = 0;
          }, 260);
        } else {
          targetX = 0;
          targetY = 0;
        }
        animatingDemo = true;
      });
    }

    if (snapBtn) {
      snapBtn.addEventListener("click", () => {
        triggerShutter("MANUAL");
      });
    }

    updateStock("t1");
    requestAnimationFrame(step);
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
      const leftPct = (cx * 100).toFixed(1) + "%";
      const topPct = (cy * 100).toFixed(1) + "%";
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
