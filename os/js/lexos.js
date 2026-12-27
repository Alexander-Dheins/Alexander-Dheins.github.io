/* ==========================================================================
   Linux Web Desktop Engine — Toggleable Views, Public IP, Audio Player & GitHub
   ========================================================================== */

(() => {
  "use strict";

  const CONFIG = window.LEXOS_CONFIG;
  if (!CONFIG) return;

  const state = {
    repos: [...CONFIG.fallbackRepos],
    profile: { public_repos: 21, followers: 8 },
    widgetFilter: "all",
    widgetQuery: "",
    rmCategory: "all",
    rmQuery: "",
    rmSortKey: "created_at",
    rmSortDir: "desc",
    selectedRepoName: null,
    zCounter: 320,
    openWindows: new Set(),
    activeWindow: null,
    widgetsVisible: false, // HIDDEN BY DEFAULT!
    publicIp: "Detectando...",
    termHistory: [],
    termHistoryIndex: -1,
    cpuHistory: Array.from({ length: 24 }, () => 18 + Math.round(Math.random() * 14)),
    bootTime: Date.now(),
    wallIndex: 0,
    audioPlaying: false,
    audioMuted: false,
    audioVolume: 0.20,
    synthCtx: null,
    synthNodes: null,
    synthGain: null,
    browserTabs: [],
    activeBrowserTabId: null
  };

  // Authentic Ubuntu Yaru / GNOME Icon Library
  const ICONS = {
    launcher: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><rect x="3.5" y="3.5" width="4" height="4" rx="1"/><rect x="10" y="3.5" width="4" height="4" rx="1"/><rect x="16.5" y="3.5" width="4" height="4" rx="1"/><rect x="3.5" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="16.5" y="10" width="4" height="4" rx="1"/><rect x="3.5" y="16.5" width="4" height="4" rx="1"/><rect x="10" y="16.5" width="4" height="4" rx="1"/><rect x="16.5" y="16.5" width="4" height="4" rx="1"/></svg>`,
    folder: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M2.5 6.5C2.5 5.4 3.4 4.5 4.5 4.5H9.2L11.2 6.5H19.5C20.6 6.5 21.5 7.4 21.5 8.5V18C21.5 19.1 20.6 20 19.5 20H4.5C3.4 20 2.5 19.1 2.5 18V6.5Z" fill="#C7431A"/><path d="M2.5 9.2C2.5 8.4 3.2 7.8 4 7.8H20C20.8 7.8 21.5 8.4 21.5 9.2V18C21.5 19.1 20.6 20 19.5 20H4.5C3.4 20 2.5 19.1 2.5 18V9.2Z" fill="#E95420"/><rect x="6" y="12.2" width="12" height="1.3" rx="0.65" fill="rgba(255,255,255,0.28)"/></svg>`,
    ubuntuFolderLarge: `<svg width="56" height="50" viewBox="0 0 64 56" fill="none"><path d="M5 12C5 8.686 7.686 6 11 6H24.5L30.2 12H53C56.314 12 59 14.686 59 18V45C59 48.314 56.314 51 53 51H11C7.686 51 5 48.314 5 45V12Z" fill="#B83B14"/><path d="M5 19.5C5 16.462 7.462 14 10.5 14H53.5C56.538 14 59 16.462 59 19.5V45C59 48.314 56.314 51 53 51H11C7.686 51 5 48.314 5 45V19.5Z" fill="#E95420"/><path d="M5 19.5C5 16.462 7.462 14 10.5 14H53.5C56.538 14 59 16.462 59 19.5V21H5V19.5Z" fill="rgba(255,255,255,0.18)"/><path d="M24 31L28.5 34.5L24 38M31.5 38H39.5" stroke="rgba(255,255,255,0.86)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    ubuntuPdfLarge: `<svg width="50" height="54" viewBox="0 0 56 60" fill="none"><path d="M10 6C10 3.79 11.79 2 14 2H34L48 16V54C48 56.21 46.21 58 44 58H14C11.79 58 10 56.21 10 54V6Z" fill="#f4f4f5"/><path d="M34 2L48 16H38C35.79 16 34 14.21 34 12V2Z" fill="#d4d4d8"/><rect x="16" y="19" width="16" height="2.4" rx="1.2" fill="#a1a1aa"/><rect x="16" y="25" width="24" height="2.4" rx="1.2" fill="#cbd5e1"/><rect x="16" y="31" width="20" height="2.4" rx="1.2" fill="#cbd5e1"/><rect x="4" y="38" width="44" height="14" rx="3.5" fill="#dc2626"/><text x="26" y="48.2" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="0.8">PDF</text></svg>`,
    terminal: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#2c091f" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 6.5C2.5 4.84 3.84 3.5 5.5 3.5H18.5C20.16 3.5 21.5 4.84 21.5 6.5V7.5H2.5V6.5Z" fill="rgba(255,255,255,0.15)"/><polyline points="6.5 11.2 9.8 13.7 6.5 16.2" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="16.2" x2="17" y2="16.2" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/></svg>`,
    user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.6" fill="rgba(255,255,255,0.06)"/><circle cx="12" cy="9.2" r="3" fill="currentColor"/><path d="M6.4 18.6C7.6 15.8 9.6 14.5 12 14.5C14.4 14.5 16.4 15.8 17.6 18.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    globe: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#1c3c6e" stroke="#60a5fa" stroke-width="1.4"/><path d="M12 2.5C9.4 5.4 8.5 8.6 8.5 12C8.5 15.4 9.4 18.6 12 21.5C14.6 18.6 15.5 15.4 15.5 12C15.5 8.6 14.6 5.4 12 2.5Z" stroke="#e2e8f0" stroke-width="1.3"/><path d="M3 12H21M4.5 7.5H19.5M4.5 16.5H19.5" stroke="#e2e8f0" stroke-width="1.2"/></svg>`,
    layers: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 3L21 7.5L12 12L3 7.5L12 3Z" fill="#E95420"/><path d="M3 12L12 16.5L21 12" stroke="#fb923c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 16.5L12 21L21 16.5" stroke="#e4e4e7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cpu: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="2.5" fill="#14532d" stroke="#22c55e" stroke-width="1.5"/><rect x="9" y="9" width="6" height="6" rx="1" fill="#22c55e"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" stroke="#d4d4d8" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    shield: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 2.5L20 5.8V11.8C20 16.8 16.6 20.6 12 22C7.4 20.6 4 16.8 4 11.8V5.8L12 2.5Z" fill="#18273d" stroke="#38bdf8" stroke-width="1.5"/><path d="M9 12.2L11.1 14.3L15.4 10" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    wallet: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13.5" rx="2.5" fill="#26262b" stroke="#e4e4e7" stroke-width="1.4"/><path d="M5 6V5C5 3.9 5.9 3 7 3H17C18.1 3 19 3.9 19 5V6" stroke="#a1a1aa" stroke-width="1.4"/><rect x="15" y="10.5" width="6" height="4.5" rx="1.2" fill="#22c55e"/></svg>`,
    building: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" fill="#26262b" stroke="#d4d4d8" stroke-width="1.4"/><rect x="9.5" y="15.5" width="5" height="5.5" fill="#E95420"/><path d="M8 7.5H10M14 7.5H16M8 11.5H10M14 11.5H16" stroke="#fafafa" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(title, message) {
    const stack = $("#toastStack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = "os-toast";
    toast.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(16px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  // =========================================================================
  // 1. Boot Screen
  // =========================================================================
  function initBootScreen() {
    const boot = $("#bootScreen");
    if (!boot) return;
    if (sessionStorage.getItem("os_booted_v2")) {
      boot.classList.add("hidden");
      return;
    }
    const dismiss = () => {
      boot.classList.add("hidden");
      sessionStorage.setItem("os_booted_v2", "1");
    };
    setTimeout(dismiss, 900);
    boot.addEventListener("click", dismiss, { once: true });
  }

  // =========================================================================
  // 2. Smooth 4-Second Crossfade Wallpaper Loop & Accent Theme Engine
  // =========================================================================
  let wallLoopTimer = null;

  function buildWallpaperSlides() {
    const wallEl = $("#osWallpaper");
    if (!wallEl) return;

    // Remove previous slides if any and inject stacked crossfade layers
    wallEl.querySelectorAll(".wallpaper-slide").forEach((el) => el.remove());
    const fragment = document.createDocumentFragment();
    CONFIG.wallpapers.forEach((w, idx) => {
      const slide = document.createElement("div");
      slide.className = `wallpaper-slide${idx === 0 ? " active" : ""}`;
      slide.dataset.wallSlide = w.id;
      slide.style.backgroundImage = `url("${w.src}")`;
      fragment.appendChild(slide);
    });
    wallEl.prepend(fragment);
  }

  function startWallpaperLoop() {
    clearInterval(wallLoopTimer);
    const intervalMs = Number(CONFIG.wallpaperIntervalMs || 4000);
    wallLoopTimer = setInterval(() => {
      if (document.hidden) return;
      const nextIdx = (state.wallIndex + 1) % CONFIG.wallpapers.length;
      applyWallpaper(CONFIG.wallpapers[nextIdx].id, true, false);
    }, intervalMs);
  }

  function applyWallpaper(wallId, silent = false, resetLoop = true) {
    const wall = CONFIG.wallpapers.find((w) => w.id === wallId) || CONFIG.wallpapers[0];
    state.wallIndex = CONFIG.wallpapers.findIndex((w) => w.id === wall.id);

    const wallEl = $("#osWallpaper");
    wallEl?.setAttribute("data-wall", wall.id);
    $$(".wallpaper-slide").forEach((slide) => {
      slide.classList.toggle("active", slide.dataset.wallSlide === wall.id);
    });
    $$(".wall-thumb").forEach((b) => b.classList.toggle("active", b.dataset.wall === wall.id));

    if (resetLoop) startWallpaperLoop();
    if (!silent) showToast("HyprPaper", `Fondo: ${wall.name}`);
  }

  function applyAccent(accentId, silent = false) {
    const acc = CONFIG.accents.find((a) => a.id === accentId) || CONFIG.accents[0];
    document.documentElement.style.setProperty("--accent", acc.hex);
    document.documentElement.style.setProperty("--on-accent", acc.onAccent || "#031208");
    document.documentElement.style.setProperty("--accent-soft", acc.soft);
    document.documentElement.style.setProperty("--accent-glow", acc.glow);
    localStorage.setItem("os_accent_v2", acc.id);
    $$(".accent-dot").forEach((b) => b.classList.toggle("active", b.dataset.accent === acc.id));
    if (!silent) showToast("Tema Linux", `Acento aplicado: ${acc.name}`);
  }

  function initAppearanceControls() {
    buildWallpaperSlides();
    const thumbs = $("#wallThumbs");
    const dots = $("#accentDots");

    if (thumbs) {
      thumbs.innerHTML = CONFIG.wallpapers
        .map(
          (w) => `
          <button
            type="button"
            class="wall-thumb"
            data-wall="${w.id}"
            title="${w.name} (${w.tag})"
            style="background-image: ${w.preview};"
            aria-label="Fondo ${w.name}"
          ></button>`
        )
        .join("");
      thumbs.addEventListener("click", (e) => {
        const btn = e.target.closest(".wall-thumb");
        if (btn) applyWallpaper(btn.dataset.wall, false, true);
      });
    }

    if (dots) {
      dots.innerHTML = CONFIG.accents
        .map(
          (a) => `
          <button
            type="button"
            class="accent-dot"
            data-accent="${a.id}"
            title="${a.name}"
            style="background: ${a.hex}; color: ${a.hex};"
            aria-label="Color ${a.name}"
          ></button>`
        )
        .join("");
      dots.addEventListener("click", (e) => {
        const btn = e.target.closest(".accent-dot");
        if (btn) applyAccent(btn.dataset.accent);
      });
    }

    applyWallpaper(CONFIG.wallpapers[0].id, true, true);
    applyAccent(localStorage.getItem("os_accent_v2") || "green", true);
  }

  // =========================================================================
  // 3. Public IP / Network Tray Module
  // =========================================================================
  async function fetchPublicIp() {
    const topIp = $("#topPublicIp");
    const popIp = $("#netPopIp");
    const badge = $("#netStatusBadge");
    const onlineState = $("#netOnlineState");

    const endpoints = [
      { url: "https://api.ipify.org?format=json", parse: (d) => d.ip },
      { url: "https://api64.ipify.org?format=json", parse: (d) => d.ip }
    ];

    for (const ep of endpoints) {
      try {
        const res = await fetch(ep.url, { cache: "no-store" });
        if (!res.ok) continue;
        const data = await res.json();
        const ip = ep.parse(data);
        if (ip) {
          state.publicIp = ip;
          if (topIp) topIp.textContent = ip;
          if (popIp) popIp.textContent = ip;
          if (badge) badge.textContent = "ONLINE";
          if (onlineState) onlineState.textContent = navigator.onLine ? "Conectado" : "Sin conexión";
          return;
        }
      } catch (_) {}
    }

    state.publicIp = navigator.onLine ? "Conectado" : "Offline";
    if (topIp) topIp.textContent = state.publicIp;
    if (popIp) popIp.textContent = state.publicIp;
  }

  // =========================================================================
  // 4. Apple-Style Desktop Mini-Player + Top Bar Volume Sync
  // =========================================================================
  function formatTimeSec(s) {
    if (!Number.isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
  }

  function initAudioPlayer() {
    const audioEl = $("#osAudioPlayer");
    const playerCard = $("#applePlayer");
    const btnToggle = $("#btnAudioToggle");
    const btnPlay = $("#btnAudioPlay");
    const btnBack10 = $("#btnApBack10");
    const btnFwd10 = $("#btnApFwd10");
    const btnMuteTop = $("#btnAudioMute");
    const slider = $("#audioVolumeSlider");
    const volVal = $("#audioVolumeVal");
    const badge = $("#audioStateBadge");
    const titleEl = $("#audioTrackTitle");
    const subEl = $("#audioTrackSub");
    const playIcon = $("#playIconSvg");
    const scrubber = $("#apWaveScrubber");
    const waveCanvas = $("#apWaveCanvas");
    const progFill = $("#apProgressFill");
    const progThumb = $("#apProgressThumb");
    const timeCur = $("#apTimeCur");
    const timeDur = $("#apTimeDur");

    let isDragging = false;
    let progressRatio = 0;
    let wavePhase = 0;

    const musicCfg = CONFIG.music || { title: "Sweet Heat Lightning", artist: "Gregory Alan Isakov", cover: "", src: "" };
    if (titleEl) titleEl.textContent = musicCfg.title;
    if (subEl) subEl.textContent = musicCfg.artist;
    if ($("#audioCoverImg") && musicCfg.cover) $("#audioCoverImg").src = musicCfg.cover;

    // Default volume always starts at 20%
    state.audioVolume = 0.20;
    if (slider) slider.value = "20";
    if (volVal) volVal.textContent = "20%";

    function setProgressVisual(ratio) {
      progressRatio = Math.max(0, Math.min(1, ratio));
      const pct = `${(progressRatio * 100).toFixed(2)}%`;
      if (progFill) progFill.style.width = pct;
      if (progThumb) progThumb.style.left = pct;
      scrubber?.setAttribute("aria-valuenow", String(Math.round(progressRatio * 100)));
    }

    if (audioEl && musicCfg.src) {
      audioEl.src = musicCfg.src;
      audioEl.preload = "auto";
      audioEl.volume = state.audioVolume;

      audioEl.addEventListener("loadedmetadata", () => {
        if (timeDur && Number.isFinite(audioEl.duration)) {
          timeDur.textContent = formatTimeSec(audioEl.duration);
        }
      });

      audioEl.addEventListener("timeupdate", () => {
        if (isDragging || !audioEl.duration) return;
        setProgressVisual(audioEl.currentTime / audioEl.duration);
        if (timeCur) timeCur.textContent = formatTimeSec(audioEl.currentTime);
        if (timeDur) timeDur.textContent = formatTimeSec(audioEl.duration);
      });
    }

    // Flowing multi-ribbon white/silver harmonic silk waves (inspired by modern Apple/ribbon waveform)
    function drawFlowingWaves() {
      if (waveCanvas) {
        const ctx = waveCanvas.getContext("2d");
        const w = waveCanvas.width;
        const h = waveCanvas.height;
        ctx.clearRect(0, 0, w, h);

        const active = state.audioPlaying && !state.audioMuted;
        wavePhase += active ? 0.048 : 0.008;
        const ampScale = active ? 1 : 0.24;
        const playedX = progressRatio * w;
        const lines = 7;

        for (let l = 0; l < lines; l++) {
          const norm = (l - (lines - 1) / 2) / ((lines - 1) / 2);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 4) {
            const env = Math.sin((x / w) * Math.PI);
            const w1 = Math.sin(x * 0.032 + wavePhase + norm * 1.15);
            const w2 = Math.cos(x * 0.068 - wavePhase * 1.35 + norm * 0.8);
            const y = h / 2 + (w1 * 6.5 + w2 * 3.0 + norm * 2.5) * env * ampScale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          const grad = ctx.createLinearGradient(0, 0, w, 0);
          const stop = Math.max(0.001, Math.min(0.999, playedX / w));
          const brightAlpha = active ? 0.55 - Math.abs(norm) * 0.26 : 0.26 - Math.abs(norm) * 0.12;
          const dimAlpha = active ? 0.2 - Math.abs(norm) * 0.1 : 0.12 - Math.abs(norm) * 0.05;
          grad.addColorStop(0, `rgba(255, 255, 255, ${brightAlpha.toFixed(2)})`);
          grad.addColorStop(stop, `rgba(255, 255, 255, ${brightAlpha.toFixed(2)})`);
          grad.addColorStop(Math.min(1, stop + 0.02), `rgba(255, 255, 255, ${dimAlpha.toFixed(2)})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${dimAlpha.toFixed(2)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = l === 3 ? 1.4 : 0.9;
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawFlowingWaves);
    }
    requestAnimationFrame(drawFlowingWaves);

    function seekToClientX(clientX) {
      if (!scrubber || !audioEl) return;
      const rect = scrubber.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      setProgressVisual(ratio);
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        const targetTime = ratio * audioEl.duration;
        audioEl.currentTime = targetTime;
        if (timeCur) timeCur.textContent = formatTimeSec(targetTime);
      }
    }

    scrubber?.addEventListener("pointerdown", (e) => {
      isDragging = true;
      scrubber.classList.add("dragging");
      scrubber.setPointerCapture?.(e.pointerId);
      seekToClientX(e.clientX);
    });
    scrubber?.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      seekToClientX(e.clientX);
    });
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      scrubber?.classList.remove("dragging");
    };
    scrubber?.addEventListener("pointerup", endDrag);
    scrubber?.addEventListener("pointercancel", endDrag);

    function updateAudioUI() {
      const activeSound = state.audioPlaying && !state.audioMuted;
      btnToggle?.classList.toggle("muted", state.audioMuted);
      playerCard?.classList.toggle("playing", activeSound);
      if (badge) {
        badge.textContent = state.audioPlaying ? (state.audioMuted ? "MUTE" : "SONANDO") : "PAUSA";
        badge.className = activeSound ? "status-pill-online" : "status-pill-muted";
      }
      if (playIcon) {
        playIcon.innerHTML = state.audioPlaying
          ? `<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>`
          : `<polygon points="7 4 20 12 7 20 7 4"/>`;
      }
    }

    function applyVolume() {
      const effectiveVol = state.audioMuted ? 0 : state.audioVolume;
      if (audioEl) audioEl.volume = effectiveVol;
      if (volVal) volVal.textContent = state.audioMuted ? "0%" : `${Math.round(state.audioVolume * 100)}%`;
      if (btnToggle) btnToggle.title = `Volumen (${state.audioMuted ? "0%" : Math.round(state.audioVolume * 100) + "%"})`;
      updateAudioUI();
    }

    btnPlay?.addEventListener("click", () => {
      if (!audioEl || !musicCfg.src) return;
      if (audioEl.paused) {
        audioEl.volume = state.audioMuted ? 0 : state.audioVolume;
        audioEl.play().then(() => {
          state.audioPlaying = true;
          updateAudioUI();
        }).catch(() => {});
      } else {
        audioEl.pause();
        state.audioPlaying = false;
        updateAudioUI();
      }
    });

    btnBack10?.addEventListener("click", () => {
      if (!audioEl || !Number.isFinite(audioEl.duration)) return;
      audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
      setProgressVisual(audioEl.currentTime / audioEl.duration);
      if (timeCur) timeCur.textContent = formatTimeSec(audioEl.currentTime);
    });

    btnFwd10?.addEventListener("click", () => {
      if (!audioEl || !Number.isFinite(audioEl.duration)) return;
      audioEl.currentTime = Math.min(audioEl.duration - 0.5, audioEl.currentTime + 10);
      setProgressVisual(audioEl.currentTime / audioEl.duration);
      if (timeCur) timeCur.textContent = formatTimeSec(audioEl.currentTime);
    });

    btnMuteTop?.addEventListener("click", () => {
      state.audioMuted = !state.audioMuted;
      applyVolume();
    });

    slider?.addEventListener("input", (e) => {
      state.audioVolume = Number(e.target.value) / 100;
      if (state.audioVolume > 0) state.audioMuted = false;
      applyVolume();
    });

    applyVolume();
  }

  // =========================================================================
  // 5. Clock, Uptime & Calendar
  // =========================================================================
  function updateClocks() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit", hour12: false });
    const shortDate = now.toLocaleDateString("es-PE", { weekday: "short", day: "2-digit", month: "short" });
    const longDate = now.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });

    if ($("#topClockText")) $("#topClockText").textContent = `${shortDate} · ${timeStr}`;
    if ($("#envClockBig")) $("#envClockBig").textContent = timeStr;
    if ($("#envDateSub")) $("#envDateSub").textContent = longDate;
    if ($("#idleClock")) $("#idleClock").textContent = timeStr;
    if ($("#idleDate")) $("#idleDate").textContent = longDate;
    if ($("#lockClock")) $("#lockClock").textContent = timeStr;
    if ($("#lockDate")) $("#lockDate").textContent = longDate;

    const elapsed = Math.floor((Date.now() - state.bootTime) / 1000);
    const hrs = String(Math.floor(elapsed / 3600)).padStart(2, "0");
    const mins = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
    const secs = String(elapsed % 60).padStart(2, "0");
    if ($("#nfUptime")) $("#nfUptime").textContent = `${hrs}:${mins}:${secs}`;
  }

  function renderCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();

    if ($("#calMonthTitle")) {
      $("#calMonthTitle").textContent = now.toLocaleDateString("es-PE", { month: "long", year: "numeric" });
    }
    const grid = $("#calGrid");
    if (!grid) return;

    const dows = ["L", "M", "X", "J", "V", "S", "D"];
    let html = dows.map((d) => `<div class="cal-dow">${d}</div>`).join("");
    const firstDay = new Date(year, month, 1).getDay();
    const offset = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < offset; i++) html += `<div class="cal-day"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      html += `<div class="cal-day ${d === today ? "today" : ""}">${d}</div>`;
    }
    grid.innerHTML = html;
  }

  // =========================================================================
  // 6. Telemetry + Real FPS
  // =========================================================================
  function initTelemetry() {
    let frames = 0;
    let lastTime = performance.now();
    function measureFps(now) {
      frames++;
      if (now - lastTime >= 1000) {
        const fps = Math.min(144, Math.max(24, Math.round((frames * 1000) / (now - lastTime))));
        if ($("#valFps")) $("#valFps").textContent = `${fps} FPS`;
        if ($("#barFps")) $("#barFps").style.width = `${Math.min(100, Math.round((fps / 60) * 92))}%`;
        frames = 0;
        lastTime = now;
      }
      requestAnimationFrame(measureFps);
    }
    requestAnimationFrame(measureFps);

    function tickTelemetry() {
      const prevCpu = state.cpuHistory[state.cpuHistory.length - 1];
      const nextCpu = Math.max(9, Math.min(72, prevCpu + Math.round((Math.random() - 0.48) * 14)));
      state.cpuHistory.push(nextCpu);
      if (state.cpuHistory.length > 26) state.cpuHistory.shift();

      const ramPct = Math.max(28, Math.min(64, 38 + Math.round(Math.sin(Date.now() / 7000) * 6 + Math.random() * 4)));
      const ramGb = ((ramPct / 100) * 16).toFixed(1);
      const netVal = (0.6 + Math.random() * 3.2).toFixed(1);
      const netPct = Math.min(95, Math.round((parseFloat(netVal) / 4.5) * 100));

      if ($("#valCpu")) $("#valCpu").textContent = `${nextCpu}%`;
      if ($("#barCpu")) $("#barCpu").style.width = `${nextCpu}%`;
      if ($("#topCpu")) $("#topCpu").textContent = `${nextCpu}%`;

      if ($("#valRam")) $("#valRam").textContent = `${ramGb} GB`;
      if ($("#barRam")) $("#barRam").style.width = `${ramPct}%`;
      if ($("#topRam")) $("#topRam").textContent = `${ramPct}%`;

      if ($("#valNet")) $("#valNet").textContent = `${netVal} MB/s`;
      if ($("#barNet")) $("#barNet").style.width = `${netPct}%`;

      const line = $("#sparkLine");
      const area = $("#sparkArea");
      const peakEl = $("#sparkPeak");
      if (line && area) {
        const w = 280;
        const h = 44;
        const pts = state.cpuHistory;
        const step = w / (pts.length - 1);
        const coords = pts.map((v, i) => [+(i * step).toFixed(1), +(h - (v / 85) * (h - 6) - 2).toFixed(1)]);
        const dLine = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0]},${c[1]}`).join(" ");
        line.setAttribute("d", dLine);
        area.setAttribute("d", `${dLine} L${w},${h} L0,${h} Z`);
        if (peakEl) peakEl.textContent = `peak ${Math.max(...pts)}%`;
      }
    }

    tickTelemetry();
    setInterval(tickTelemetry, 1800);
  }

  // =========================================================================
  // 7. Desktop Icons (Ubuntu "Repositorio" Folder + "Mi CV" PDF!) & Bottom Dock
  // =========================================================================
  function renderDesktopIcons() {
    const container = $("#desktopIcons");
    if (!container) return;

    container.innerHTML = `
      <button class="desktop-icon" type="button" data-open-win="win-repos" title="Abrir explorador de Repositorios">
        <div class="desktop-icon-folder">${ICONS.ubuntuFolderLarge}</div>
        <span class="desktop-icon-label">Repositorio</span>
      </button>
      <button class="desktop-icon" type="button" data-open-win="win-cv" title="Abrir Mi CV (Documento PDF)">
        <div class="desktop-icon-folder">${ICONS.ubuntuPdfLarge}</div>
        <span class="desktop-icon-label">Mi CV</span>
      </button>
    `;
  }

  function renderBottomDock() {
    const dock = $("#osDock");
    if (!dock) return;

    const osApps = [
      { id: "dock-widgets", action: "widgets", label: "Escritorio y Widgets", icon: "launcher" }
    ];

    const osHtml = osApps
      .map(
        (app) => `
        <button
          type="button"
          class="dock-item icon-only dock-app-btn"
          id="${app.id}"
          data-dock-action="${app.action}"
          ${app.target ? `data-target-win="${app.target}"` : ""}
          title="${app.label}"
          aria-label="${app.label}"
        >
          <span class="dock-icon-glyph">${ICONS[app.icon]}</span>
          <span class="dock-running-indicator"></span>
        </button>`
      )
      .join("");

    const linksHtml = CONFIG.dockDirectLinks
      .map(
        (item) => `
        <a
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="dock-item dock-window-link"
          data-preview-id="${item.id}"
          data-internal-url="${escapeHtml(item.url)}"
          data-internal-title="${escapeHtml(item.title)}"
          data-internal-repo="${escapeHtml(item.repoUrl || "")}"
          aria-label="${item.windowTitle} — Abrir en navegador interno"
        >
          <span class="dock-icon-glyph">
            ${item.favicon ? `<img class="dock-favicon" src="${item.favicon}" alt="" loading="lazy" />` : (ICONS[item.icon] || ICONS.globe)}
          </span>
          <span class="dock-win-title">${escapeHtml(item.title)}</span>
          <span class="dock-running-indicator"></span>
        </a>`
      )
      .join("");

    dock.innerHTML = `${osHtml}<div class="dock-divider" aria-hidden="true"></div>${linksHtml}`;

    dock.addEventListener("click", (e) => {
      const btn = e.target.closest(".dock-app-btn");
      if (!btn) return;
      if (btn.dataset.dockAction === "widgets") {
        toggleDesktopWidgets();
      } else if (btn.dataset.targetWin) {
        toggleWindow(btn.dataset.targetWin);
      }
    });

    const preview = $("#dockPreviewCard");
    if (preview) {
      dock.querySelectorAll(".dock-window-link").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          const item = CONFIG.dockDirectLinks.find((d) => d.id === el.dataset.previewId);
          if (!item) return;

          $("#dpTitle").textContent = item.windowTitle;
          $("#dpDesc").textContent = item.subtitle;
          $("#dpUrl").textContent = item.url.replace(/^https?:\/\//, "");
          $("#dpTech").textContent = item.tech;

          const rect = el.getBoundingClientRect();
          const centerX = Math.max(140, Math.min(window.innerWidth - 140, rect.left + rect.width / 2));
          preview.style.left = `${centerX}px`;
          preview.classList.add("visible");
          preview.setAttribute("aria-hidden", "false");
        });

        el.addEventListener("mouseleave", () => {
          preview.classList.remove("visible");
          preview.setAttribute("aria-hidden", "true");
        });
      });
    }
  }

  // =========================================================================
  // 8. GitHub Repositories Sync & Views
  // =========================================================================
  async function syncGitHubRepos(force = false) {
    const cacheKey = "os_gh_cache_v3";
    const badge = $("#githubSyncBadge");

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached && Date.now() - cached.ts < 10 * 60 * 1000 && Array.isArray(cached.repos)) {
          state.repos = cached.repos;
          if (cached.profile) state.profile = cached.profile;
          renderAllRepoViews();
          if (badge) badge.textContent = "GH SYNC";
          return;
        }
      } catch (_) {}
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(CONFIG.user.githubApi),
        fetch(CONFIG.user.githubReposApi)
      ]);
      if (!reposRes.ok) throw new Error("GitHub API limit");

      const reposData = await reposRes.json();
      const userData = userRes.ok ? await userRes.json() : null;

      if (Array.isArray(reposData) && reposData.length > 0) {
        const fallbackMap = new Map(CONFIG.fallbackRepos.map((r) => [r.name.toLowerCase(), r]));
        state.repos = reposData
          .filter((r) => !r.fork)
          .map((r) => {
            const fb = fallbackMap.get(r.name.toLowerCase());
            return {
              name: r.name,
              description: r.description || (fb ? fb.description : "Repositorio público en GitHub."),
              language: r.language || (fb ? fb.language : "Code"),
              stargazers_count: r.stargazers_count || 0,
              forks_count: r.forks_count || 0,
              size: typeof r.size === "number" ? r.size : (fb?.size || 0),
              fork: !!r.fork,
              homepage: r.homepage || (fb ? fb.homepage : ""),
              html_url: r.html_url,
              created_at: r.created_at || (fb ? fb.created_at : r.updated_at),
              updated_at: r.updated_at
            };
          });
      }

      if (userData && typeof userData.public_repos === "number") {
        state.profile = {
          public_repos: userData.public_repos,
          followers: userData.followers || 0,
          avatar_url: userData.avatar_url || CONFIG.user.avatar
        };
        applyProfileAvatar(state.profile.avatar_url);
      }

      localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), repos: state.repos, profile: state.profile }));
      if (badge) badge.textContent = "GH LIVE";
      renderAllRepoViews();
      if (force) showToast("GitHub Sync", `${state.repos.length} repositorios actualizados.`);
    } catch (_) {
      if (badge) badge.textContent = "GH LOCAL";
      renderAllRepoViews();
    }
  }

  function filterReposList(list, category, query) {
    const q = (query || "").trim().toLowerCase();
    return list.filter((r) => {
      if (category === "live" && !r.homepage) return false;
      if (category === "stars" && (r.stargazers_count || 0) <= 0) return false;
      if (category === "web" && !["TypeScript", "JavaScript", "HTML", "CSS"].includes(r.language)) return false;
      if (category === "systems" && !["Rust", "C#", "Java", "PHP", "Python", "Kotlin"].includes(r.language)) return false;
      if (q) {
        const hay = `${r.name} ${r.description || ""} ${r.language || ""} ${r.homepage || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function buildRepoCardHtml(repo, includeClone = false) {
    const lang = repo.language || "Code";
    const langColor = CONFIG.langColors[lang] || "#94a3b8";
    const hasLive = Boolean(repo.homepage && repo.homepage.trim());
    const cleanUrl = hasLive ? (repo.homepage.startsWith("http") ? repo.homepage : `https://${repo.homepage}`) : "";

    return `
      <div class="repo-card">
        <div>
          <div class="repo-card-top">
            <a class="repo-name" href="${repo.html_url}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(repo.name)}">${escapeHtml(repo.name)}</a>
            ${hasLive ? `<span class="repo-live-badge">LIVE</span>` : ""}
          </div>
          <p class="repo-desc">${escapeHtml(repo.description || "Proyecto de desarrollo en GitHub.")}</p>
        </div>

        <div class="repo-meta-row">
          <span class="repo-lang">
            <span class="lang-dot" style="background: ${langColor};"></span>
            ${escapeHtml(lang)}
            ${repo.stargazers_count > 0 ? `&nbsp;· ★ ${repo.stargazers_count}` : ""}
          </span>

          <div class="repo-links">
            ${includeClone ? `<button class="repo-btn" type="button" data-copy-clone="${escapeHtml(repo.html_url)}.git" title="Copiar git clone">clone</button>` : ""}
            ${hasLive ? `<a class="repo-btn demo" href="${cleanUrl}" data-internal-url="${escapeHtml(cleanUrl)}" data-internal-title="${escapeHtml(repo.name)}" data-internal-repo="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>` : ""}
            <a class="repo-btn" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  function formatRepoDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
  }

  function formatRepoSize(kb) {
    const n = Number(kb || 0);
    if (n <= 0) return "1 KB";
    if (n >= 1024) return `${(n / 1024).toFixed(1)} MB`;
    return `${n} KB`;
  }

  function sortReposList(list) {
    const key = state.rmSortKey;
    const dir = state.rmSortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      if (key === "name") return a.name.localeCompare(b.name) * dir;
      if (key === "language") return (a.language || "ZZZ").localeCompare(b.language || "ZZZ") * dir;
      if (key === "size") return ((a.size || 0) - (b.size || 0)) * dir;
      const ta = new Date(a.created_at || a.updated_at || 0).getTime();
      const tb = new Date(b.created_at || b.updated_at || 0).getTime();
      return (ta - tb) * dir;
    });
  }

  function buildNautilusRowHtml(repo) {
    const lang = repo.language || "Code";
    const langColor = CONFIG.langColors[lang] || "#a1a1aa";
    const hasLive = Boolean(repo.homepage && repo.homepage.trim());
    const cleanUrl = hasLive ? (repo.homepage.startsWith("http") ? repo.homepage : `https://${repo.homepage}`) : "";
    const isSelected = state.selectedRepoName === repo.name;

    return `
      <div
        class="nautilus-row ${isSelected ? "selected" : ""}"
        role="listitem"
        data-repo-row="${escapeHtml(repo.name)}"
        data-row-url="${escapeHtml(cleanUrl || repo.html_url)}"
        data-row-has-live="${hasLive ? "1" : "0"}"
        data-row-repo="${escapeHtml(repo.html_url)}"
      >
        <div class="nr-name-cell">
          <span class="nr-folder-ico">${ICONS.folder}</span>
          <div class="nr-name-stack">
            <div class="nr-title-line">
              <span class="nr-title" title="${escapeHtml(repo.name)}">${escapeHtml(repo.name)}</span>
              ${hasLive ? `<span class="repo-live-badge">LIVE</span>` : ""}
              ${repo.stargazers_count > 0 ? `<span class="nr-cell-mono" style="font-size:0.64rem;">★ ${repo.stargazers_count}</span>` : ""}
            </div>
            <span class="nr-sub">${escapeHtml(repo.description || "Repositorio público en GitHub.")}</span>
            <span class="nr-mobile-meta">${escapeHtml(lang)} · ${formatRepoDate(repo.created_at)}</span>
          </div>
        </div>

        <div class="nr-cell-mono nr-col-lang">
          <span class="repo-lang"><span class="lang-dot" style="background: ${langColor};"></span>${escapeHtml(lang)}</span>
        </div>

        <div class="nr-cell-mono nr-col-size">${formatRepoSize(repo.size)}</div>

        <div class="nr-cell-mono nr-col-date" title="Creado el ${formatRepoDate(repo.created_at)}">${formatRepoDate(repo.created_at)}</div>

        <div class="nr-actions">
          <button class="repo-btn btn-clone-repo" type="button" data-copy-clone="${escapeHtml(repo.html_url)}.git" title="Copiar git clone">clone</button>
          ${hasLive ? `<a class="repo-btn demo" href="${cleanUrl}" data-internal-url="${escapeHtml(cleanUrl)}" data-internal-title="${escapeHtml(repo.name)}" data-internal-repo="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">Demo</a>` : ""}
          <a class="repo-btn" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">Git ↗</a>
        </div>
      </div>
    `;
  }

  function renderAllRepoViews() {
    const totalStars = state.repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    const liveCount = state.repos.filter((r) => r.homepage).length;
    if ($("#statRepos")) $("#statRepos").textContent = String(state.profile.public_repos || state.repos.length);
    if ($("#statStars")) $("#statStars").textContent = String(totalStars);
    if ($("#statLive")) $("#statLive").textContent = String(liveCount);

    if ($("#cntAll")) $("#cntAll").textContent = String(state.repos.length);
    if ($("#cntLive")) $("#cntLive").textContent = String(liveCount);
    if ($("#cntStars")) $("#cntStars").textContent = String(state.repos.filter((r) => r.stargazers_count > 0).length);
    if ($("#cntWeb")) $("#cntWeb").textContent = String(filterReposList(state.repos, "web", "").length);
    if ($("#cntSys")) $("#cntSys").textContent = String(filterReposList(state.repos, "systems", "").length);

    const widgetGrid = $("#widgetRepoGrid");
    if (widgetGrid) {
      const filtered = filterReposList(state.repos, state.widgetFilter, state.widgetQuery);
      widgetGrid.innerHTML = filtered.length
        ? filtered.map((r) => buildRepoCardHtml(r, false)).join("")
        : `<div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.78rem;">No se encontraron repositorios.</div>`;
    }

    const rmList = $("#rmRepoList");
    if (rmList) {
      const filtered = sortReposList(filterReposList(state.repos, state.rmCategory, state.rmQuery));
      rmList.innerHTML = filtered.length
        ? filtered.map((r) => buildNautilusRowHtml(r)).join("")
        : `<div style="padding: 36px; text-align: center; color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.8rem;">La carpeta está vacía o sin coincidencias.</div>`;

      const statusEl = $("#nautilusStatusCount");
      if (statusEl) {
        statusEl.textContent = `${filtered.length} ${filtered.length === 1 ? "repositorio" : "repositorios"} · Ordenado por ${state.rmSortKey === "created_at" ? "fecha de creación" : state.rmSortKey === "name" ? "nombre" : state.rmSortKey === "size" ? "tamaño" : "tipo"}`;
      }
    }
  }

  function initRepoControls() {
    $("#widgetRepoSearch")?.addEventListener("input", (e) => { state.widgetQuery = e.target.value; renderAllRepoViews(); });
    $("#widgetRepoFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.widgetFilter = btn.dataset.filter;
      $$("#widgetRepoFilters .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderAllRepoViews();
    });
    $("#rmSearchInput")?.addEventListener("input", (e) => { state.rmQuery = e.target.value; renderAllRepoViews(); });
    $("#rmSidebar")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".rm-cat-btn[data-rm-cat]");
      if (!btn) return;
      state.rmCategory = btn.dataset.rmCat;
      $$("#rmSidebar .rm-cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
      if ($("#nautilusCurrentDir")) $("#nautilusCurrentDir").textContent = btn.dataset.dirName || "Repositorio";
      renderAllRepoViews();
    });

    // Sortable Linux File Explorer columns
    $$(".sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.sort;
        if (state.rmSortKey === key) {
          state.rmSortDir = state.rmSortDir === "asc" ? "desc" : "asc";
        } else {
          state.rmSortKey = key;
          state.rmSortDir = key === "created_at" || key === "size" ? "desc" : "asc";
        }
        $$(".sort-btn").forEach((b) => {
          const isActive = b.dataset.sort === state.rmSortKey;
          b.classList.toggle("active-sort", isActive);
          const ind = b.querySelector(".sort-ind");
          if (ind) ind.textContent = isActive ? (state.rmSortDir === "asc" ? "↑" : "↓") : "";
        });
        renderAllRepoViews();
      });
    });

    // Row click select & double-click open
    $("#rmRepoList")?.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const row = e.target.closest(".nautilus-row");
      if (!row) return;
      state.selectedRepoName = row.dataset.repoRow;
      $$(".nautilus-row").forEach((r) => r.classList.toggle("selected", r === row));
    });

    $("#rmRepoList")?.addEventListener("dblclick", (e) => {
      if (e.target.closest("a, button")) return;
      const row = e.target.closest(".nautilus-row");
      if (!row) return;
      if (row.dataset.rowHasLive === "1") {
        openInInternalBrowser(row.dataset.rowUrl, row.dataset.repoRow, row.dataset.rowRepo);
      } else {
        window.open(row.dataset.rowRepo, "_blank", "noopener,noreferrer");
      }
    });

    $("#rmRefreshBtn")?.addEventListener("click", () => syncGitHubRepos(true));

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-clone]");
      if (!copyBtn) return;
      const cmd = `git clone ${copyBtn.dataset.copyClone}`;
      navigator.clipboard?.writeText(cmd).then(
        () => showToast("Portapapeles", `Copiado: ${cmd}`),
        () => showToast("Git Clone", cmd)
      );
    });
  }

  // =========================================================================
  // 9. About Window Content (Trayectoria Timeline + Fixed Social/Email Fit)
  // =========================================================================
  function initAboutWindow() {
    const trajWrap = $("#aboutTrajectoryList");
    if (trajWrap && Array.isArray(CONFIG.trajectory)) {
      trajWrap.innerHTML = CONFIG.trajectory
        .map(
          (item) => `
          <article class="traj-card ${item.current ? "current" : ""}">
            <span class="traj-node" aria-hidden="true"></span>
            <div class="traj-top">
              <span class="traj-period">${escapeHtml(item.period)}</span>
              ${item.current ? `<span class="traj-now-pill">ACTUALIDAD</span>` : ""}
            </div>
            <h4 class="traj-role">${escapeHtml(item.role)}</h4>
            <div class="traj-company">${escapeHtml(item.company)}</div>
            <p class="traj-summary">${escapeHtml(item.summary)}</p>
          </article>`
        )
        .join("");
    }

    const socialWrap = $("#aboutSocialLinks");
    if (socialWrap) {
      socialWrap.innerHTML = CONFIG.user.socials
        .map(
          (s) => `
          <a class="about-social-link" href="${s.url}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(s.label)}: ${escapeHtml(s.user)}">
            <span class="asl-label">${escapeHtml(s.label)}</span>
            <span class="asl-val">${escapeHtml(s.user)} ↗</span>
          </a>`
        )
        .join("");
    }

    const badgesWrap = $("#aboutBadgesRow");
    if (badgesWrap && Array.isArray(CONFIG.user.badges)) {
      badgesWrap.innerHTML = CONFIG.user.badges
        .map(
          (b) => `
          <div class="about-badge-item" title="${escapeHtml(b.name)}">
            <img src="${b.src}" alt="${escapeHtml(b.name)}" loading="lazy" />
          </div>`
        )
        .join("");
    }
  }

  // =========================================================================
  // 10. View & Window Manager (All views hidden by default until clicked!)
  // =========================================================================
  function updateActiveViewUI() {
    const label = $("#wbActiveWindow");
    const idleHero = $("#desktopIdleHero");

    // Keep desktop clock, badge & Apple player visible behind floating windows!
    // Only hide when the full desktop widgets overlay is toggled on.
    idleHero?.classList.toggle("hidden", state.widgetsVisible);

    if (label) {
      if (state.activeWindow) {
        label.textContent = $(`#${state.activeWindow}`)?.dataset.title || state.activeWindow;
      } else if (state.widgetsVisible) {
        label.textContent = "~/desktop · widgets";
      } else {
        label.textContent = "~/desktop";
      }
    }

    // Update dock running indicators
    $("#dock-widgets")?.classList.toggle("running", state.widgetsVisible);
    $$(".dock-app-btn[data-target-win]").forEach((btn) => {
      btn.classList.toggle("running", state.openWindows.has(btn.dataset.targetWin));
    });

    // Highlight active project tab in bottom dock when internal browser is open
    const browserOpen = state.openWindows.has("win-browser");
    const activeTab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
    $$(".dock-window-link").forEach((el) => {
      const isCurrent = browserOpen && activeTab && normalizeUrl(el.dataset.internalUrl) === normalizeUrl(activeTab.url);
      el.classList.toggle("active-tab", Boolean(isCurrent));
    });

    // Update top animated view icons active states
    $$('.ws-btn[data-ws="desktop"]').forEach((b) => b.classList.toggle("active", state.widgetsVisible && !state.activeWindow));
    $$('.ws-btn[data-ws="repos"]').forEach((b) => b.classList.toggle("active", state.openWindows.has("win-repos")));
    $$('.ws-btn[data-ws="terminal"]').forEach((b) => b.classList.toggle("active", state.openWindows.has("win-terminal")));
    $$('.ws-btn[data-ws="about"]').forEach((b) => b.classList.toggle("active", state.openWindows.has("win-about")));
  }

  function setDesktopWidgets(visible) {
    state.widgetsVisible = visible;
    const panel = $("#desktopWidgetsPanel");
    if (panel) {
      panel.classList.toggle("widgets-hidden", !visible);
      panel.setAttribute("aria-hidden", String(!visible));
    }
    updateActiveViewUI();
  }

  function toggleDesktopWidgets() {
    if (state.widgetsVisible) {
      setDesktopWidgets(false);
    } else {
      // Minimize open floating windows so user clearly sees the widgets panel they clicked
      Array.from(state.openWindows).forEach((id) => closeWindow(id));
      setDesktopWidgets(true);
    }
  }

  function focusWindow(winId) {
    const win = $(`#${winId}`);
    if (!win) return;
    state.zCounter += 2;
    win.style.zIndex = String(state.zCounter);
    $$(".os-window").forEach((w) => w.classList.toggle("focused", w.id === winId));
    state.activeWindow = winId;
    updateActiveViewUI();
  }

  function openWindow(winId) {
    const win = $(`#${winId}`);
    if (!win) return;
    if (winId === "win-cv") {
      const pdfFrame = $("#cvPdfIframe");
      if (pdfFrame && !pdfFrame.getAttribute("src")) {
        pdfFrame.setAttribute("src", `${CONFIG.user.cvUrl || "assets/docs/CV-Alexander-Puma.pdf"}#toolbar=1&navpanes=0&view=FitH`);
      }
    }
    win.classList.add("open");
    state.openWindows.add(winId);
    focusWindow(winId);
    if (winId === "win-terminal") {
      setTimeout(() => $("#fullTermInput")?.focus(), 80);
    }
  }

  function applyProfileAvatar(url) {
    if (!url) return;
    ["#aboutAvatarImg", "#idAvatar", "#lockAvatarImg"].forEach((sel) => {
      const img = $(sel);
      if (img && img.src !== url) img.src = url;
    });
  }

  function closeWindow(winId) {
    const win = $(`#${winId}`);
    if (!win) return;
    if (winId === "win-about") {
      try { localStorage.setItem("os_profile_dismissed_at", String(Date.now())); } catch (_) {}
    }
    if (winId === "win-cv") {
      const pdfFrame = $("#cvPdfIframe");
      if (pdfFrame) pdfFrame.removeAttribute("src");
    }
    win.classList.remove("open", "focused", "maximized");
    state.openWindows.delete(winId);
    if (state.activeWindow === winId) {
      const remaining = Array.from(state.openWindows);
      state.activeWindow = remaining.length ? remaining[remaining.length - 1] : null;
      if (state.activeWindow) focusWindow(state.activeWindow);
    }
    updateActiveViewUI();
  }

  function toggleWindow(winId) {
    if (state.openWindows.has(winId)) {
      if (state.activeWindow === winId) closeWindow(winId);
      else focusWindow(winId);
    } else {
      openWindow(winId);
    }
  }

  function initWindowManager() {
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-toggle-widgets]")) {
        toggleDesktopWidgets();
        return;
      }
      if (e.target.closest("#btnCloseWidgets")) {
        setDesktopWidgets(false);
        return;
      }
      const openTrigger = e.target.closest("[data-open-win]");
      if (openTrigger) {
        openWindow(openTrigger.dataset.openWin);
        return;
      }
      const closeBtn = e.target.closest("[data-win-close], [data-win-min]");
      if (closeBtn) {
        closeWindow(closeBtn.dataset.winClose || closeBtn.dataset.winMin);
        return;
      }
      const maxBtn = e.target.closest("[data-win-max]");
      if (maxBtn) {
        const win = $(`#${maxBtn.dataset.winMax}`);
        if (win) {
          win.classList.toggle("maximized");
          focusWindow(win.id);
        }
        return;
      }
      const clickedWin = e.target.closest(".os-window");
      if (clickedWin && clickedWin.classList.contains("open")) {
        focusWindow(clickedWin.id);
      }
    });

    // Top bar animated view icons: click to toggle ONLY what user wants!
    $$(".ws-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ws = btn.dataset.ws;
        if (ws === "desktop") {
          toggleDesktopWidgets();
        } else if (ws === "repos") {
          toggleWindow("win-repos");
        } else if (ws === "terminal") {
          toggleWindow("win-terminal");
        } else if (ws === "about") {
          toggleWindow("win-about");
        }
      });
    });

    // Dragging windows by titlebar
    $$("[data-drag-handle]").forEach((bar) => {
      const winId = bar.dataset.dragHandle;
      const win = $(`#${winId}`);
      if (!win) return;

      bar.addEventListener("mousedown", (e) => {
        if (e.target.closest(".win-ctrl") || win.classList.contains("maximized")) return;
        focusWindow(winId);
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = win.getBoundingClientRect();
        const origLeft = rect.left;
        const origTop = rect.top;

        function onMove(ev) {
          win.style.left = `${Math.max(8, Math.min(window.innerWidth - 140, origLeft + (ev.clientX - startX)))}px`;
          win.style.top = `${Math.max(58, Math.min(window.innerHeight - 130, origTop + (ev.clientY - startY)))}px`;
        }
        function onUp() {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        }
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      bar.addEventListener("dblclick", (e) => {
        if (!e.target.closest(".win-ctrl")) win.classList.toggle("maximized");
      });
    });

    updateActiveViewUI();
  }

  // =========================================================================
  // 11. Interactive Linux Terminal
  // =========================================================================
  function appendTermLine(html, cls = "") {
    ["#miniTermOutput", "#fullTermOutput"].forEach((sel) => {
      const out = $(sel);
      if (!out) return;
      const div = document.createElement("div");
      div.className = `term-line ${cls}`.trim();
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    });
  }

  function clearTerminals() {
    ["#miniTermOutput", "#fullTermOutput"].forEach((sel) => {
      const out = $(sel);
      if (out) out.innerHTML = "";
    });
  }

  function runTerminalCommand(raw) {
    const input = (raw || "").trim();
    if (!input) return;

    state.termHistory.unshift(input);
    state.termHistoryIndex = -1;
    appendTermLine(`<span style="color: var(--green);">alex@linux:~$</span> ${escapeHtml(input)}`, "cmd");

    const [cmd, ...args] = input.split(/\s+/);
    const argStr = args.join(" ").toLowerCase();

    switch (cmd.toLowerCase()) {
      case "help":
        appendTermLine("Comandos disponibles:", "accent");
        appendTermLine("  <b>neofetch</b>    — Información del sistema y perfil");
        appendTermLine("  <b>repos</b>       — Listar repositorios y demos en vivo");
        appendTermLine("  <b>open &lt;app&gt;</b>  — Abrir proyecto (ej: open mineops)");
        appendTermLine("  <b>ip</b>          — Mostrar dirección IP pública");
        appendTermLine("  <b>skills</b>      — Ver stack tecnológico");
        appendTermLine("  <b>wallpaper</b>   — Cambiar fondo de escritorio");
        appendTermLine("  <b>clear</b>       — Limpiar terminal");
        break;

      case "neofetch":
      case "whoami":
        appendTermLine(`<b>${CONFIG.user.fullName}</b> (@${CONFIG.user.handle})`, "accent");
        appendTermLine(`OS: ${CONFIG.user.osName} · Kernel: ${CONFIG.user.kernel}`);
        appendTermLine(`Role: ${CONFIG.user.role} @ ${CONFIG.user.company}`);
        appendTermLine(`Location: ${CONFIG.user.location} · Community: ${CONFIG.user.community}`);
        appendTermLine(`Web: <a href="${CONFIG.user.website}" target="_blank" rel="noopener noreferrer">${CONFIG.user.website}</a>`, "success");
        break;

      case "ip":
      case "ifconfig":
        appendTermLine(`IP Pública detectada: <b>${escapeHtml(state.publicIp)}</b>`, "success");
        break;

      case "ls":
      case "repos":
        appendTermLine(`Repositorios públicos (${state.repos.length}):`, "accent");
        state.repos.slice(0, 8).forEach((r) => {
          const demoPart = r.homepage ? ` → <a href="${r.homepage}" target="_blank" rel="noopener noreferrer">demo ↗</a>` : "";
          appendTermLine(`  <span style="color: var(--green);">▸</span> <a href="${r.html_url}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)}</a> <span style="color: var(--text-muted);">[${escapeHtml(r.language || "Code")}]</span>${demoPart}`);
        });
        break;

      case "open": {
        if (!argStr) {
          appendTermLine("Uso: open &lt;proyecto&gt; (ej: open lexpy, open lexbar, open mineops, open hse)", "warn");
          break;
        }
        const dockMatch = CONFIG.dockDirectLinks.find((d) => d.title.toLowerCase().includes(argStr) || d.windowTitle.toLowerCase().includes(argStr));
        const repoMatch = state.repos.find((r) => r.name.toLowerCase().includes(argStr));
        const targetUrl = dockMatch ? dockMatch.url : repoMatch ? repoMatch.homepage || repoMatch.html_url : null;
        const targetName = dockMatch ? dockMatch.windowTitle : repoMatch ? repoMatch.name : null;

        if (targetUrl) {
          if (targetUrl.includes("github.com") || targetUrl.includes("linkedin.com")) {
            window.open(targetUrl, "_blank", "noopener,noreferrer");
          } else {
            openInInternalBrowser(targetUrl, targetName, dockMatch?.repoUrl || repoMatch?.html_url || "");
          }
          appendTermLine(`Abriendo <b>${escapeHtml(targetName)}</b> → <a href="${targetUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(targetUrl)}</a>`, "success");
        } else {
          appendTermLine(`No se encontró '${escapeHtml(argStr)}'.`, "warn");
        }
        break;
      }

      case "skills":
        appendTermLine("Tech Stack:", "accent");
        CONFIG.skills.forEach((s) => {
          const bars = "█".repeat(Math.round(s.level / 10)) + "░".repeat(10 - Math.round(s.level / 10));
          appendTermLine(`  ${escapeHtml(s.name.padEnd(24, " "))} <span style="color: var(--accent);">${bars}</span> ${s.level}%`);
        });
        break;

      case "wallpaper":
      case "theme": {
        const next = CONFIG.wallpapers[(state.wallIndex + 1) % CONFIG.wallpapers.length];
        applyWallpaper(next.id);
        appendTermLine(`Wallpaper cambiado a <b>${next.name}</b>.`, "success");
        break;
      }

      case "clear":
        clearTerminals();
        break;

      default:
        appendTermLine(`zsh: comando no encontrado: ${escapeHtml(cmd)}. Escribe <b>help</b>.`, "warn");
    }
  }

  function initTerminals() {
    appendTermLine(`Bienvenido al hub de repositorios de <b>Alexander Dheins</b>.`, "accent");
    appendTermLine(`Escribe <b>help</b>, <b>repos</b> o <b>ip</b> para explorar.`, "muted");

    const bindForm = (formSel, inputSel) => {
      const form = $(formSel);
      const input = $(inputSel);
      if (!form || !input) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        runTerminalCommand(input.value);
        input.value = "";
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" && state.termHistory.length) {
          e.preventDefault();
          state.termHistoryIndex = Math.min(state.termHistory.length - 1, state.termHistoryIndex + 1);
          input.value = state.termHistory[state.termHistoryIndex];
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          state.termHistoryIndex = Math.max(-1, state.termHistoryIndex - 1);
          input.value = state.termHistoryIndex === -1 ? "" : state.termHistory[state.termHistoryIndex];
        }
      });
    };
    bindForm("#miniTermForm", "#miniTermInput");
    bindForm("#fullTermForm", "#fullTermInput");
    $$(".term-hint-btn").forEach((btn) => btn.addEventListener("click", () => runTerminalCommand(btn.dataset.cmd)));
  }

  // =========================================================================
  // 12. Rofi Launcher & Top Bar Tray Popovers (Calendar, Network IP, Audio)
  // =========================================================================
  function getLauncherEntries(query) {
    const q = (query || "").trim().toLowerCase();
    const entries = [
      { title: "Escritorio y Widgets", sub: "Mostrar u ocultar panel de widgets y temas", badge: "Vista", icon: "launcher", run: () => toggleDesktopWidgets() },
      { title: "Gestor de Repositorios", sub: "Explorar todos los repositorios de GitHub", badge: "App", icon: "folder", run: () => openWindow("win-repos") },
      { title: "Mi CV (PDF)", sub: "Ver y descargar Curriculum Vitae en PDF", badge: "PDF", icon: "folder", run: () => openWindow("win-cv") },
      { title: "Terminal ZSH", sub: "Abrir consola interactiva", badge: "App", icon: "terminal", run: () => openWindow("win-terminal") },
      { title: "Perfil &amp; Sistema", sub: "Trayectoria profesional y certificaciones", badge: "App", icon: "user", run: () => openWindow("win-about") },
      ...CONFIG.dockDirectLinks.map((d) => ({ title: d.windowTitle, sub: d.subtitle, badge: `${d.tag}`, icon: d.icon, favicon: d.favicon, run: () => openInInternalBrowser(d.url, d.title, d.repoUrl || "") })),
      ...state.repos.map((r) => ({
        title: r.name,
        sub: r.description || "Repositorio en GitHub",
        badge: `${r.language || "GitHub"}`,
        icon: "github",
        run: r.homepage ? () => openInInternalBrowser(r.homepage, r.name, r.html_url) : null,
        url: r.html_url
      }))
    ];
    if (!q) return entries.slice(0, 10);
    return entries.filter((item) => `${item.title} ${item.sub} ${item.badge}`.toLowerCase().includes(q)).slice(0, 12);
  }

  function renderLauncherResults(query) {
    const list = $("#launcherResults");
    if (!list) return;
    const entries = getLauncherEntries(query);
    list.innerHTML = entries.length
      ? entries
          .map(
            (item, idx) => `
            <div class="launcher-item ${idx === 0 ? "selected" : ""}" data-l-idx="${idx}" tabindex="0">
              <div class="launcher-item-left">
                <span class="dock-icon-box">${item.favicon ? `<img class="dock-favicon" src="${item.favicon}" alt="" />` : (ICONS[item.icon] || ICONS.globe)}</span>
                <div style="min-width: 0;">
                  <div class="launcher-item-title">${item.title}</div>
                  <div class="launcher-item-sub">${escapeHtml(item.sub)}</div>
                </div>
              </div>
              <span class="launcher-item-badge">${escapeHtml(item.badge)}</span>
            </div>`
          )
          .join("")
      : `<div style="padding: 20px; text-align: center; color: var(--text-secondary); font-size: 0.82rem;">Sin resultados para "${escapeHtml(query)}".</div>`;
    list._entries = entries;
  }

  function toggleLauncher(forceOpen) {
    const overlay = $("#launcherOverlay");
    const input = $("#launcherInput");
    if (!overlay) return;
    const isOpen = typeof forceOpen === "boolean" ? forceOpen : !overlay.classList.contains("open");
    overlay.classList.toggle("open", isOpen);
    if (isOpen && input) {
      input.value = "";
      renderLauncherResults("");
      setTimeout(() => input.focus(), 40);
    }
  }

  function closeAllTrayPopovers(exceptId = null) {
    ["calendarPopover", "netPopover", "audioPopover"].forEach((id) => {
      if (id !== exceptId) $(`#${id}`)?.classList.remove("open");
    });
  }

  function initLauncherAndPopovers() {
    $("#btnStartLauncher")?.addEventListener("click", () => toggleLauncher(true));
    $("#btnSearchPill")?.addEventListener("click", () => toggleLauncher(true));
    $("#launcherOverlay")?.addEventListener("click", (e) => { if (e.target.id === "launcherOverlay") toggleLauncher(false); });
    $("#launcherInput")?.addEventListener("input", (e) => renderLauncherResults(e.target.value));
    $("#launcherInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = $("#launcherResults")?._entries?.[0];
        if (first) {
          toggleLauncher(false);
          if (first.run) first.run();
          else if (first.url) window.open(first.url, "_blank", "noopener,noreferrer");
        }
      }
    });
    $("#launcherResults")?.addEventListener("click", (e) => {
      const row = e.target.closest(".launcher-item");
      const list = $("#launcherResults");
      if (!row || !list?._entries) return;
      const item = list._entries[Number(row.dataset.lIdx)];
      if (!item) return;
      toggleLauncher(false);
      if (item.run) item.run();
      else if (item.url) window.open(item.url, "_blank", "noopener,noreferrer");
    });

    // Calendar Popover
    $("#btnCalendarToggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !$("#calendarPopover")?.classList.contains("open");
      closeAllTrayPopovers("calendarPopover");
      $("#calendarPopover")?.classList.toggle("open", willOpen);
    });

    // Network / IP Popover
    $("#btnNetToggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !$("#netPopover")?.classList.contains("open");
      closeAllTrayPopovers("netPopover");
      $("#netPopover")?.classList.toggle("open", willOpen);
    });
    $("#btnCopyIp")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(state.publicIp).then(
        () => showToast("Red", `IP copiada: ${state.publicIp}`),
        () => showToast("IP Pública", state.publicIp)
      );
    });

    // Audio / Music Popover
    $("#btnAudioToggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !$("#audioPopover")?.classList.contains("open");
      closeAllTrayPopovers("audioPopover");
      $("#audioPopover")?.classList.toggle("open", willOpen);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".tray-popover")) closeAllTrayPopovers();
    });

    // Lock screen
    const lock = $("#lockScreen");
    $("#btnLockScreen")?.addEventListener("click", () => {
      closeAllTrayPopovers();
      lock?.classList.add("open");
      lock?.setAttribute("aria-hidden", "false");
    });
    $("#btnUnlock")?.addEventListener("click", () => {
      lock?.classList.remove("open");
      lock?.setAttribute("aria-hidden", "true");
      showToast("Sistema", "Sesión desbloqueada.");
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleLauncher();
      } else if (e.key === "Escape") {
        toggleLauncher(false);
        closeAllTrayPopovers();
      }
    });
  }

  // =========================================================================
  // 13. Internal Multi-Tab Linux Web Browser Engine
  // =========================================================================
  function normalizeUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
    return withProto.replace(/\/+$/, "");
  }

  function renderBrowserTabs() {
    const tabsEl = $("#browserTabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = state.browserTabs
      .map(
        (tab) => `
        <div class="browser-tab ${tab.id === state.activeBrowserTabId ? "active" : ""}" data-tab-id="${tab.id}" role="tab" aria-selected="${tab.id === state.activeBrowserTabId}">
          <span class="browser-tab-label" title="${escapeHtml(tab.url)}">${escapeHtml(tab.title)}</span>
          <button class="browser-tab-close" data-tab-close="${tab.id}" type="button" title="Cerrar pestaña" aria-label="Cerrar pestaña">×</button>
        </div>`
      )
      .join("");
  }

  function isKnownIframeBlocked(url) {
    const lower = String(url || "").toLowerCase();
    const blockedHosts = ["github.com", "linkedin.com"];
    if (blockedHosts.some((h) => lower.includes(h))) return true;
    const dockItem = CONFIG.dockDirectLinks.find((d) => normalizeUrl(d.url) === normalizeUrl(url));
    return Boolean(dockItem?.blocksIframe);
  }

  function loadUrlInIframe(tab, forceEmbed = false) {
    const iframe = $("#browserIframe");
    const urlInput = $("#browserUrlInput");
    const extBtn = $("#btnBrowserExternal");
    const repoBtn = $("#btnBrowserRepo");
    const loadBar = $("#browserLoadBar");
    const overlay = $("#browserLoadingOverlay");
    const blockedOverlay = $("#browserBlockedOverlay");
    const loadingText = $("#browserLoadingText");
    const statusText = $("#browserStatusText");
    const winEl = $("#win-browser");

    if (!tab || !iframe) return;

    const url = tab.url;
    if (urlInput) urlInput.value = url;
    if (extBtn) extBtn.href = url;
    if (repoBtn) {
      if (tab.repoUrl) {
        repoBtn.href = tab.repoUrl;
        repoBtn.classList.remove("hidden");
      } else {
        repoBtn.classList.add("hidden");
      }
    }
    if (winEl) winEl.dataset.title = `${tab.title} — Navegador`;

    // Show clean native OS card if target server blocks iframe via X-Frame-Options
    if (!forceEmbed && isKnownIframeBlocked(url)) {
      clearTimeout(iframe._loadFallbackTimer);
      iframe.src = "about:blank";
      overlay?.classList.remove("visible");
      loadBar?.classList.remove("loading");
      loadBar?.classList.add("done");

      const dockItem = CONFIG.dockDirectLinks.find((d) => normalizeUrl(d.url) === normalizeUrl(url));
      if ($("#bbTitle")) $("#bbTitle").textContent = dockItem ? dockItem.windowTitle : tab.title;
      if ($("#bbDesc")) {
        $("#bbDesc").textContent = dockItem
          ? `${dockItem.subtitle}. El servidor actual envía X-Frame-Options: SAMEORIGIN, por lo que el navegador bloquea su vista embebida.`
          : "Este servidor restringe la carga dentro de un iframe por política de seguridad (X-Frame-Options).";
      }
      if ($("#bbUrl")) $("#bbUrl").textContent = url;
      if ($("#bbOpenExt")) $("#bbOpenExt").href = url;
      blockedOverlay?.classList.add("visible");
      blockedOverlay?.setAttribute("aria-hidden", "false");
      if (statusText) statusText.textContent = `${url.replace(/^https?:\/\//, "")} · bloqueado por X-Frame-Options`;
      updateBrowserNavButtons();
      updateActiveViewUI();
      return;
    }

    blockedOverlay?.classList.remove("visible");
    blockedOverlay?.setAttribute("aria-hidden", "true");
    if (loadingText) loadingText.textContent = `Cargando ${url.replace(/^https?:\/\//, "")}...`;
    if (statusText) statusText.textContent = `Conectando con ${url.replace(/^https?:\/\//, "")}...`;

    loadBar?.classList.remove("done");
    loadBar?.classList.add("loading");
    overlay?.classList.add("visible");

    clearTimeout(iframe._loadFallbackTimer);
    iframe._loadFallbackTimer = setTimeout(() => {
      overlay?.classList.remove("visible");
      loadBar?.classList.remove("loading");
      loadBar?.classList.add("done");
      if (statusText) statusText.textContent = url.replace(/^https?:\/\//, "");
    }, 3200);

    iframe.src = url;
    updateBrowserNavButtons();
    updateActiveViewUI();
  }

  function updateBrowserNavButtons() {
    const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
    const backBtn = $("#btnBrowserBack");
    const fwdBtn = $("#btnBrowserFwd");
    if (backBtn) backBtn.disabled = !tab || tab.historyIdx <= 0;
    if (fwdBtn) fwdBtn.disabled = !tab || tab.historyIdx >= tab.history.length - 1;
  }

  function selectBrowserTab(tabId) {
    const tab = state.browserTabs.find((t) => t.id === tabId);
    if (!tab) return;
    state.activeBrowserTabId = tab.id;
    renderBrowserTabs();
    loadUrlInIframe(tab);
  }

  function closeBrowserTab(tabId) {
    const idx = state.browserTabs.findIndex((t) => t.id === tabId);
    if (idx === -1) return;
    state.browserTabs.splice(idx, 1);

    if (state.browserTabs.length === 0) {
      state.activeBrowserTabId = null;
      const iframe = $("#browserIframe");
      if (iframe) iframe.src = "about:blank";
      closeWindow("win-browser");
      renderBrowserTabs();
      return;
    }

    if (state.activeBrowserTabId === tabId) {
      const nextTab = state.browserTabs[Math.max(0, idx - 1)];
      selectBrowserTab(nextTab.id);
    } else {
      renderBrowserTabs();
      updateActiveViewUI();
    }
  }

  function openInInternalBrowser(url, title, repoUrl = "") {
    const cleanUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    const existing = state.browserTabs.find((t) => normalizeUrl(t.url) === normalizeUrl(cleanUrl));

    if (existing) {
      openWindow("win-browser");
      if (state.activeBrowserTabId !== existing.id) {
        selectBrowserTab(existing.id);
      } else {
        updateActiveViewUI();
      }
      return;
    }

    const label = title || cleanUrl.replace(/^https?:\/\//, "").split("/")[0];
    const newTab = {
      id: `btab-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title: label,
      url: cleanUrl,
      repoUrl,
      history: [cleanUrl],
      historyIdx: 0
    };

    state.browserTabs.push(newTab);
    state.activeBrowserTabId = newTab.id;
    openWindow("win-browser");
    renderBrowserTabs();
    loadUrlInIframe(newTab);
  }

  function initInternalBrowser() {
    const iframe = $("#browserIframe");
    const loadBar = $("#browserLoadBar");
    const overlay = $("#browserLoadingOverlay");
    const statusText = $("#browserStatusText");

    iframe?.addEventListener("load", () => {
      clearTimeout(iframe._loadFallbackTimer);
      overlay?.classList.remove("visible");
      loadBar?.classList.remove("loading");
      loadBar?.classList.add("done");
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (statusText && tab) statusText.textContent = `${tab.url.replace(/^https?:\/\//, "")} · cargado`;
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-internal-url]");
      if (!link) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;

      e.preventDefault();
      $("#dockPreviewCard")?.classList.remove("visible");
      openInInternalBrowser(
        link.dataset.internalUrl,
        link.dataset.internalTitle || link.textContent.trim(),
        link.dataset.internalRepo || ""
      );
    });

    $("#browserTabs")?.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-tab-close]");
      if (closeBtn) {
        e.stopPropagation();
        closeBrowserTab(closeBtn.dataset.tabClose);
        return;
      }
      const tabEl = e.target.closest(".browser-tab[data-tab-id]");
      if (tabEl) selectBrowserTab(tabEl.dataset.tabId);
    });

    $("#btnBrowserNewTab")?.addEventListener("click", () => {
      openInInternalBrowser("https://lexpy.cloud/", "LexBar", "https://github.com/Alexander-Dheins/lexbar_win");
    });

    $("#bbForceTry")?.addEventListener("click", () => {
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (tab) loadUrlInIframe(tab, true);
    });

    $("#btnBrowserBack")?.addEventListener("click", () => {
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (!tab || tab.historyIdx <= 0) return;
      tab.historyIdx -= 1;
      tab.url = tab.history[tab.historyIdx];
      loadUrlInIframe(tab);
    });

    $("#btnBrowserFwd")?.addEventListener("click", () => {
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (!tab || tab.historyIdx >= tab.history.length - 1) return;
      tab.historyIdx += 1;
      tab.url = tab.history[tab.historyIdx];
      loadUrlInIframe(tab);
    });

    $("#btnBrowserReload")?.addEventListener("click", () => {
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (tab) loadUrlInIframe(tab);
    });

    $("#browserUrlForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = $("#browserUrlInput")?.value.trim();
      if (!raw) return;
      const target = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      const tab = state.browserTabs.find((t) => t.id === state.activeBrowserTabId);
      if (!tab) {
        openInInternalBrowser(target, target.replace(/^https?:\/\//, "").split("/")[0]);
        return;
      }
      tab.history = tab.history.slice(0, tab.historyIdx + 1);
      tab.history.push(target);
      tab.historyIdx = tab.history.length - 1;
      tab.url = target;
      tab.title = target.replace(/^https?:\/\//, "").split("/")[0];
      tab.repoUrl = "";
      renderBrowserTabs();
      loadUrlInIframe(tab);
    });
  }

  function initAutoOpenProfile() {
    const cooldownHours = Number(CONFIG.user.profileAutoOpenCooldownHours || 6);
    const cooldownMs = cooldownHours * 60 * 60 * 1000;
    const now = Date.now();

    let isReload = false;
    try {
      const nav = performance.getEntriesByType?.("navigation")?.[0];
      if (nav && nav.type === "reload") isReload = true;
    } catch (_) {}

    const seenInSession = sessionStorage.getItem("os_profile_seen") === "1";
    const dismissedAt = Number(localStorage.getItem("os_profile_dismissed_at") || 0);
    const lastAutoAt = Number(localStorage.getItem("os_profile_last_auto") || 0);
    const lastInteraction = Math.max(dismissedAt, lastAutoAt);
    const withinCooldown = lastInteraction > 0 && now - lastInteraction < cooldownMs;

    // Do not reopen on page reload or while within cooldown after user closed/saw it
    if (isReload || seenInSession || withinCooldown) {
      return;
    }

    openWindow("win-about");
    try {
      sessionStorage.setItem("os_profile_seen", "1");
      localStorage.setItem("os_profile_last_auto", String(now));
    } catch (_) {}
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================
  function init() {
    initBootScreen();
    initAppearanceControls();
    applyProfileAvatar(CONFIG.user.avatar);
    updateClocks();
    setInterval(updateClocks, 1000);
    renderCalendar();
    initTelemetry();
    renderDesktopIcons();
    renderBottomDock();
    initAboutWindow();
    initRepoControls();
    initWindowManager();
    initInternalBrowser();
    initTerminals();
    initAudioPlayer();
    initLauncherAndPopovers();
    renderAllRepoViews();
    initAutoOpenProfile();
    syncGitHubRepos(false);
    fetchPublicIp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
