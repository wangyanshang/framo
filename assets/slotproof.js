(function () {
  "use strict";

  /* Theme Switcher (Light / Dark / System) */
  var themeBtns = document.querySelectorAll(".theme-btn");
  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
      try { localStorage.setItem("slotproof_theme", mode); } catch (e) {}
    } else {
      document.documentElement.removeAttribute("data-theme");
      try { localStorage.removeItem("slotproof_theme"); } catch (e) {}
    }
    themeBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-value") === mode));
    });
  }
  var savedTheme = "system";
  try {
    var stored = localStorage.getItem("slotproof_theme");
    if (stored === "light" || stored === "dark") savedTheme = stored;
  } catch (e) {}
  applyTheme(savedTheme);
  themeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-value") || "system");
    });
  });

  /* Interactive SlotProof Workbench */
  var vf = document.getElementById("sp-viewfinder");
  if (!vf) return;

  var PACKS = {
    airbnb: {
      name: "Airbnb & Rental Turnover",
      coords: "37.7749 N, 122.4194 W · 214 deg SW",
      slots: [
        { code: "01", name: "Entry & Lockbox", note: "Keypad & deadbolt intact", tone: "#2B2233" },
        { code: "02", name: "Living & Floors", note: "Hardwood & sofa clear", tone: "#242736" },
        { code: "03", name: "Kitchen & Stove", note: "Countertop & oven clean", tone: "#29232E" },
        { code: "04", name: "Bath & Linens", note: "Fixture & mirror sealed", tone: "#202A30" }
      ],
      svg: function (slotIdx, lensScale) {
        var accent = ["#A788B3", "#7FA3C4", "#C29C7E", "#7CB3A8"][slotIdx % 4];
        return (
          '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs><linearGradient id="bgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#221D2B"/><stop offset="100%" stop-color="#111018"/></linearGradient></defs>' +
          '<rect width="400" height="300" fill="url(#bgA)"/>' +
          '<g transform="translate(200 150) scale(' + lensScale + ') translate(-200 -150)">' +
          '<rect x="44" y="54" width="312" height="192" rx="10" fill="rgba(255,255,255,0.04)" stroke="' + accent + '" stroke-opacity="0.55" stroke-width="1.5"/>' +
          '<line x1="44" y1="196" x2="356" y2="196" stroke="' + accent + '" stroke-opacity="0.4" stroke-width="1.2"/>' +
          '<rect x="74" y="88" width="96" height="108" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.28)"/>' +
          '<circle cx="152" cy="144" r="5" fill="' + accent + '"/>' +
          '<rect x="196" y="102" width="130" height="72" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.22)"/>' +
          '<line x1="212" y1="126" x2="310" y2="126" stroke="' + accent + '" stroke-opacity="0.65" stroke-width="2"/>' +
          '<line x1="212" y1="146" x2="286" y2="146" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>' +
          '</g></svg>'
        );
      }
    },
    trade: {
      name: "Home & Trade Service",
      coords: "30.2672 N, 97.7431 W · 092 deg E",
      slots: [
        { code: "01", name: "Panel & Breaker", note: "Main load labeled", tone: "#222632" },
        { code: "02", name: "Valve & Piping", note: "Zero active drip", tone: "#292230" },
        { code: "03", name: "Work Area Before", note: "Floor protection down", tone: "#222B2B" },
        { code: "04", name: "Tested Sign-Off", note: "Pressure & flow verified", tone: "#2A2433" }
      ],
      svg: function (slotIdx, lensScale) {
        var accent = ["#B695C2", "#7CB5A6", "#C9A57C", "#8EA3C9"][slotIdx % 4];
        return (
          '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect width="400" height="300" fill="#171620"/>' +
          '<g transform="translate(200 150) scale(' + lensScale + ') translate(-200 -150)">' +
          '<rect x="66" y="56" width="268" height="188" rx="10" fill="rgba(255,255,255,0.04)" stroke="' + accent + '" stroke-opacity="0.55" stroke-width="1.5"/>' +
          '<rect x="96" y="84" width="90" height="132" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)"/>' +
          '<rect x="112" y="102" width="24" height="14" rx="2" fill="' + accent + '"/>' +
          '<rect x="144" y="102" width="24" height="14" rx="2" fill="rgba(255,255,255,0.28)"/>' +
          '<rect x="112" y="128" width="24" height="14" rx="2" fill="rgba(255,255,255,0.28)"/>' +
          '<rect x="144" y="128" width="24" height="14" rx="2" fill="' + accent + '"/>' +
          '<path d="M214 114 H296 V186 H232" fill="none" stroke="' + accent + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.72"/>' +
          '<circle cx="255" cy="114" r="14" fill="#171620" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2.2"/>' +
          '</g></svg>'
        );
      }
    },
    electronics: {
      name: "Electronics & Console Rental",
      coords: "40.7128 N, 74.0060 W · 148 deg SE",
      slots: [
        { code: "01", name: "Serial & Seal", note: "Chassis sticker intact", tone: "#252030" },
        { code: "02", name: "Screen & Glass", note: "Display lit, zero crack", tone: "#1F2633" },
        { code: "03", name: "Ports & Shell", note: "USB-C & HDMI pins clean", tone: "#2B2432" },
        { code: "04", name: "Cables & Case", note: "Power brick & dock packed", tone: "#22292D" }
      ],
      svg: function (slotIdx, lensScale) {
        var accent = ["#B695C2", "#88A8CC", "#C99F84", "#84BFA8"][slotIdx % 4];
        return (
          '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect width="400" height="300" fill="#15131D"/>' +
          '<g transform="translate(200 150) scale(' + lensScale + ') translate(-200 -150)">' +
          '<rect x="78" y="82" width="244" height="136" rx="18" fill="rgba(255,255,255,0.05)" stroke="' + accent + '" stroke-width="2"/>' +
          '<rect x="116" y="96" width="168" height="108" rx="8" fill="rgba(106,80,115,0.22)" stroke="rgba(255,255,255,0.34)"/>' +
          '<circle cx="97" cy="128" r="9" fill="rgba(255,255,255,0.24)"/>' +
          '<circle cx="303" cy="128" r="9" fill="' + accent + '"/>' +
          '<rect x="144" y="138" width="112" height="22" rx="4" fill="rgba(255,255,255,0.12)"/>' +
          '<line x1="154" y1="149" x2="246" y2="149" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="6 4"/>' +
          '</g></svg>'
        );
      }
    },
    vehicle: {
      name: "Vehicle Exterior Condition",
      coords: "34.0522 N, 118.2437 W · 301 deg NW",
      slots: [
        { code: "01", name: "Front Bumper", note: "Grille & lamps checked", tone: "#23222E" },
        { code: "02", name: "Driver Side", note: "Doors & alloy rims", tone: "#282231" },
        { code: "03", name: "Rear & Trunk", note: "Tailgate & sensor line", tone: "#212830" },
        { code: "04", name: "Odometer & Fuel", note: "Dash mileage & gauge", tone: "#2A242D" }
      ],
      svg: function (slotIdx, lensScale) {
        var accent = ["#B695C2", "#8CA8C8", "#C8A182", "#7EB8A3"][slotIdx % 4];
        return (
          '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect width="400" height="300" fill="#14131B"/>' +
          '<g transform="translate(200 150) scale(' + lensScale + ') translate(-200 -150)">' +
          '<path d="M72 178 L98 124 C104 112 118 104 134 104 H266 C282 104 296 112 302 124 L328 178 Z" fill="rgba(255,255,255,0.06)" stroke="' + accent + '" stroke-width="2"/>' +
          '<rect x="64" y="176" width="272" height="34" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.34)"/>' +
          '<circle cx="118" cy="212" r="22" fill="#14131B" stroke="' + accent + '" stroke-width="3"/>' +
          '<circle cx="282" cy="212" r="22" fill="#14131B" stroke="' + accent + '" stroke-width="3"/>' +
          '<rect x="134" y="122" width="132" height="36" rx="6" fill="rgba(106,80,115,0.25)"/>' +
          '</g></svg>'
        );
      }
    }
  };

  var state = {
    packKey: "airbnb",
    activeSlot: 0,
    lens: "1x",
    defectMode: true,
    pageSize: "A4",
    sigRole: "inspector",
    captured: [false, false, false, false],
    defects: [],
    signatures: { inspector: "", client: "" }
  };

  var packTabs = document.querySelectorAll(".pack-tab");
  var lensBtns = document.querySelectorAll(".lens-btn");
  var pageBtns = document.querySelectorAll(".page-size-btn");
  var roleBtns = document.querySelectorAll(".sig-role-btn");
  var vfScene = document.getElementById("sp-vf-scene");
  var vfFlash = document.getElementById("sp-vf-flash");
  var defectLayer = document.getElementById("sp-defect-layer");
  var slotStrip = document.getElementById("sp-slot-strip");
  var slotKicker = document.getElementById("sp-slot-kicker");
  var slotName = document.getElementById("sp-slot-name");
  var lockBadge = document.getElementById("sp-lock-badge");
  var defectCountBadge = document.getElementById("sp-defect-badge");
  var hudBottom = document.getElementById("sp-hud-bottom");
  var shutterBtn = document.getElementById("sp-shutter-btn");
  var dropDefectBtn = document.getElementById("sp-drop-defect-btn");
  var resetPackBtn = document.getElementById("sp-reset-pack-btn");

  var pdfTitle = document.getElementById("sp-pdf-title");
  var pdfMeta = document.getElementById("sp-pdf-meta");
  var pdfSeal = document.getElementById("sp-pdf-seal");
  var pdfBeforeThumb = document.getElementById("sp-pdf-before");
  var pdfAfterThumb = document.getElementById("sp-pdf-after");
  var pdfHash = document.getElementById("sp-pdf-hash");
  var pdfSigInspector = document.getElementById("sp-pdf-sig-inspector");
  var pdfSigClient = document.getElementById("sp-pdf-sig-client");

  var canvas = document.getElementById("sp-sig-canvas");
  var sigPlaceholder = document.getElementById("sp-sig-placeholder");
  var sigStatus = document.getElementById("sp-sig-status");
  var clearSigBtn = document.getElementById("sp-sig-clear");
  var demoSigBtn = document.getElementById("sp-sig-demo");
  var ctx = canvas ? canvas.getContext("2d") : null;
  var drawing = false;

  function computeHash() {
    var seed = state.packKey + "|" + state.lens + "|" + state.captured.join("") + "|" + state.defects.length + "|" + (state.signatures.inspector ? "I" : "0") + (state.signatures.client ? "C" : "0") + "|" + state.pageSize;
    var h1 = 0x811c9dc5;
    var h2 = 0x9e3779b9;
    for (var i = 0; i < seed.length; i++) {
      h1 ^= seed.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= seed.charCodeAt(i) + i;
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    var hex = (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0") + "9a4f7c2e108b5d63").slice(0, 32);
    return hex.toUpperCase();
  }

  function lensScaleValue() {
    if (state.lens === "0.5x") return 0.84;
    if (state.lens === "2x") return 1.24;
    return 1.0;
  }

  function render() {
    var pack = PACKS[state.packKey];
    var slot = pack.slots[state.activeSlot];
    var capturedCount = state.captured.filter(Boolean).length;
    var digest = computeHash();

    slotKicker.textContent = "SLOT " + slot.code + "/04 · " + pack.name;
    slotName.textContent = slot.name;
    lockBadge.textContent = state.lens.replace("x", "\u00d7") + " LENS LOCKED · NO MACRO JUMP";
    defectCountBadge.textContent = state.defects.length + (state.defects.length === 1 ? " DEFECT MARK" : " DEFECT MARKS");

    vfScene.innerHTML = pack.svg(state.activeSlot, lensScaleValue());
    hudBottom.textContent = pack.coords + " · 2026-12-31 UTC · SHA-256 " + digest.slice(0, 12);

    defectLayer.innerHTML = "";
    state.defects.forEach(function (d, idx) {
      var pin = document.createElement("div");
      pin.className = "defect-pin";
      pin.style.left = d.x + "%";
      pin.style.top = d.y + "%";
      var tag = document.createElement("span");
      tag.className = "defect-pin-tag";
      tag.textContent = "#" + (idx + 1) + " MARK";
      pin.appendChild(tag);
      defectLayer.appendChild(pin);
    });

    slotStrip.innerHTML = "";
    pack.slots.forEach(function (s, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-chip" + (idx === state.activeSlot ? " active" : "") + (state.captured[idx] ? " captured" : "");
      btn.innerHTML =
        '<span class="slot-chip-num"><span>' + s.code + "</span><span>" + (state.captured[idx] ? "DONE" : idx === state.activeSlot ? "LIVE" : "WAIT") + "</span></span>" +
        '<span class="slot-chip-label">' + s.name + "</span>";
      btn.addEventListener("click", function () {
        state.activeSlot = idx;
        render();
      });
      slotStrip.appendChild(btn);
    });

    /* PDF Preview Sync */
    pdfTitle.textContent = pack.name + " — Condition Report";
    pdfMeta.textContent = state.pageSize + " · " + capturedCount + "/4 slots captured · " + state.defects.length + " defect mark(s) · Lens " + state.lens.replace("x", "\u00d7");

    var isSigned = Boolean(state.signatures.inspector || state.signatures.client);
    if (capturedCount > 0 && isSigned) {
      pdfSeal.textContent = "VERIFIED OFFLINE SEAL";
      pdfSeal.classList.add("verified");
    } else if (capturedCount > 0) {
      pdfSeal.textContent = "AWAITING SIGNATURE";
      pdfSeal.classList.remove("verified");
    } else {
      pdfSeal.textContent = "DRAFT PREVIEW";
      pdfSeal.classList.remove("verified");
    }

    pdfBeforeThumb.innerHTML =
      '<span>' + (state.captured[0] ? "01 " + pack.slots[0].name + " · LOCKED" : "Slot 01 Ready") + "</span>";
    var afterIdx = Math.min(state.activeSlot, 3);
    pdfAfterThumb.innerHTML =
      '<span>' + (capturedCount > 1 ? "0" + capturedCount + " " + pack.slots[capturedCount - 1].name + " · LOCKED" : "Next Slot Auto-Advance") + "</span>";
    state.defects.forEach(function (d) {
      var dot = document.createElement("span");
      dot.className = "pdf-thumb-dot";
      dot.style.left = d.x + "%";
      dot.style.top = d.y + "%";
      pdfAfterThumb.appendChild(dot);
    });

    pdfSigInspector.innerHTML = state.signatures.inspector
      ? '<img src="' + state.signatures.inspector + '" alt="Inspector signature preview">'
      : "Unsigned";
    pdfSigClient.innerHTML = state.signatures.client
      ? '<img src="' + state.signatures.client + '" alt="Client signature preview">'
      : "Optional second sign-off";

    pdfHash.textContent = "SHA-256 INTEGRITY SEAL · " + digest + " · OFFLINE ON-DEVICE";

    var signedRoles = [];
    if (state.signatures.inspector) signedRoles.push("Inspector");
    if (state.signatures.client) signedRoles.push("Client");
    sigStatus.textContent = signedRoles.length ? "Signed: " + signedRoles.join(" + ") : "Draw on canvas or use Quick Sign";
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(260, Math.round(rect.width * dpr));
    canvas.height = Math.max(100, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#18151C";
    redrawCurrentSignature();
  }

  function redrawCurrentSignature() {
    if (!canvas || !ctx) return;
    var rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    var data = state.signatures[state.sigRole];
    if (data) {
      sigPlaceholder.style.display = "none";
      var img = new Image();
      img.onload = function () {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = data;
    } else {
      sigPlaceholder.style.display = "flex";
    }
  }

  function pointFromEvent(ev) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  if (canvas && ctx) {
    canvas.addEventListener("pointerdown", function (ev) {
      drawing = true;
      canvas.setPointerCapture(ev.pointerId);
      sigPlaceholder.style.display = "none";
      var pt = pointFromEvent(ev);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    });
    canvas.addEventListener("pointermove", function (ev) {
      if (!drawing) return;
      var pt = pointFromEvent(ev);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    });
    function finishStroke() {
      if (!drawing) return;
      drawing = false;
      state.signatures[state.sigRole] = canvas.toDataURL("image/png");
      render();
    }
    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    clearSigBtn.addEventListener("click", function () {
      state.signatures[state.sigRole] = "";
      redrawCurrentSignature();
      render();
    });

    demoSigBtn.addEventListener("click", function () {
      var rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      sigPlaceholder.style.display = "none";
      ctx.beginPath();
      if (state.sigRole === "inspector") {
        ctx.moveTo(28, 72);
        ctx.bezierCurveTo(44, 24, 62, 24, 66, 68);
        ctx.bezierCurveTo(72, 82, 92, 42, 114, 56);
        ctx.bezierCurveTo(132, 68, 152, 44, 182, 58);
        ctx.lineTo(222, 54);
      } else {
        ctx.moveTo(34, 64);
        ctx.bezierCurveTo(56, 30, 78, 80, 102, 48);
        ctx.bezierCurveTo(126, 26, 148, 76, 178, 52);
        ctx.lineTo(214, 60);
      }
      ctx.stroke();
      state.signatures[state.sigRole] = canvas.toDataURL("image/png");
      render();
    });

    window.addEventListener("resize", resizeCanvas);
  }

  packTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      packTabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
      tab.setAttribute("aria-selected", "true");
      state.packKey = tab.getAttribute("data-pack") || "airbnb";
      state.activeSlot = 0;
      state.captured = [false, false, false, false];
      state.defects = [];
      render();
    });
  });

  lensBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      lensBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.lens = btn.getAttribute("data-lens") || "1x";
      render();
    });
  });

  pageBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      pageBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.pageSize = btn.getAttribute("data-page") || "A4";
      render();
    });
  });

  roleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      roleBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      state.sigRole = btn.getAttribute("data-role") || "inspector";
      redrawCurrentSignature();
      render();
    });
  });

  vf.addEventListener("click", function (ev) {
    var rect = vf.getBoundingClientRect();
    var x = Math.max(12, Math.min(88, Math.round(((ev.clientX - rect.left) / rect.width) * 100)));
    var y = Math.max(18, Math.min(76, Math.round(((ev.clientY - rect.top) / rect.height) * 100)));
    if (state.defects.length >= 4) state.defects.shift();
    state.defects.push({ x: x, y: y });
    render();
  });

  dropDefectBtn.addEventListener("click", function () {
    var presets = [{ x: 64, y: 46 }, { x: 34, y: 54 }, { x: 52, y: 38 }, { x: 72, y: 60 }];
    var pick = presets[state.defects.length % presets.length];
    if (state.defects.length >= 4) state.defects.shift();
    state.defects.push(pick);
    render();
  });

  shutterBtn.addEventListener("click", function () {
    vfFlash.classList.add("active");
    window.setTimeout(function () { vfFlash.classList.remove("active"); }, 120);
    state.captured[state.activeSlot] = true;
    var next = state.captured.indexOf(false);
    if (next !== -1) {
      state.activeSlot = next;
    } else {
      state.activeSlot = (state.activeSlot + 1) % 4;
    }
    render();
  });

  resetPackBtn.addEventListener("click", function () {
    state.activeSlot = 0;
    state.captured = [false, false, false, false];
    state.defects = [];
    render();
  });

  resizeCanvas();
  render();
})();
