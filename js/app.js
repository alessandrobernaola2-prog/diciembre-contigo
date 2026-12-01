/**
 * ============================================================================
 * DICIEMBRE CONTIGO — LÓGICA INTERACTIVA, RELOJ VISUAL Y ANIMACIONES
 * - Habla siempre en segunda persona ("tú", "amor / mi amor")
 * - Cálculo exacto de medianoche en America/Lima (UTC-5)
 * - Reloj visual en cajas (Días / Horas / Min / Seg)
 * - Temas multicolor para sobres + partículas + confeti con corazones
 * - Vista previa oculta (?preview=true | ?date=YYYY-MM-DD)
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.ADVENT_CONFIG || {};
  const LETTERS = Array.isArray(window.ADVENT_LETTERS) ? window.ADVENT_LETTERS : [];
  const FRIEND_LETTERS = Array.isArray(window.FRIEND_LETTERS) ? window.FRIEND_LETTERS : [];

  const NICKNAME = CONFIG.destinataria || "amor";
  const TARGET_YEAR = Number(CONFIG.anio) || 2026;
  const TARGET_MONTH = Number(CONFIG.mes) || 12;
  const TOTAL_DAYS = Number(CONFIG.totalDias) || 24;
  const TIME_ZONE = CONFIG.zonaHoraria || "America/Lima";

  const CARD_THEMES = [
    "theme-berry",
    "theme-coral",
    "theme-gold",
    "theme-emerald",
    "theme-plum"
  ];

  // Parámetros de vista previa en URL
  const urlParams = new URLSearchParams(window.location.search);
  const isUnlockAllPreview =
    urlParams.get("preview") === "true" || urlParams.get("preview") === "1";
  const simulatedDateRaw = urlParams.get("date");

  const isAnyPreview = Boolean(isUnlockAllPreview || simulatedDateRaw);
  const STORAGE_KEY_DAYS = isAnyPreview
    ? "diciembre_contigo_preview_read_days"
    : "diciembre_contigo_amor_read_days_v2";
  const STORAGE_KEY_FRIENDS = isAnyPreview
    ? "diciembre_contigo_preview_read_friends"
    : "diciembre_contigo_amor_read_friends_v2";

  const state = {
    readDays: loadSetFromStorage(STORAGE_KEY_DAYS),
    readFriends: loadSetFromStorage(STORAGE_KEY_FRIENDS),
    activeFilter: "all",
    currentModalDay: null,
    currentFriendIndex: 0,
    lockedToastDay: null,
    lockedToastTimerId: null,
    lastUnlockedSignature: "",
    lastSecondShown: -1,
    heroActionDay: 1,
    simStartEpochMs: null,
    simStartPerfMs: performance.now()
  };

  /* ==========================================================================
     1. ZONA HORARIA EXPLÍCITA (America/Lima)
     ========================================================================== */

  function getPartsInTimeZone(epochMs, timeZone) {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });

    const parts = formatter.formatToParts(new Date(epochMs));
    const result = {};
    for (const part of parts) {
      if (part.type !== "literal") {
        result[part.type] = Number(part.value);
      }
    }
    if (result.hour === 24) result.hour = 0;
    return result;
  }

  function wallTimeToUtcMs(year, month, day, hour = 0, minute = 0, second = 0, timeZone = TIME_ZONE) {
    const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
    const firstPass = getPartsInTimeZone(utcGuess, timeZone);
    const firstAsUtc = Date.UTC(
      firstPass.year,
      firstPass.month - 1,
      firstPass.day,
      firstPass.hour,
      firstPass.minute,
      firstPass.second
    );
    const adjusted = utcGuess - (firstAsUtc - utcGuess);

    const secondPass = getPartsInTimeZone(adjusted, timeZone);
    const secondAsUtc = Date.UTC(
      secondPass.year,
      secondPass.month - 1,
      secondPass.day,
      secondPass.hour,
      secondPass.minute,
      secondPass.second
    );
    return adjusted - (secondAsUtc - utcGuess);
  }

  function parseSimulatedDateParam(raw) {
    if (!raw) return null;
    const match = String(raw)
      .trim()
      .match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hasExplicitTime = match[4] !== undefined;
    const hour = hasExplicitTime ? Number(match[4]) : 0;
    const minute = hasExplicitTime ? Number(match[5]) : 0;
    const second = hasExplicitTime ? Number(match[6] || 0) : 5;

    return wallTimeToUtcMs(year, month, day, hour, minute, second, TIME_ZONE);
  }

  state.simStartEpochMs = parseSimulatedDateParam(simulatedDateRaw);

  const unlockTimestamps = {};
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    unlockTimestamps[d] = wallTimeToUtcMs(TARGET_YEAR, TARGET_MONTH, d, 0, 0, 0, TIME_ZONE);
  }

  function getNowMs() {
    if (state.simStartEpochMs !== null) {
      return state.simStartEpochMs + (performance.now() - state.simStartPerfMs);
    }
    return Date.now();
  }

  function isDayUnlocked(day, nowMs = getNowMs()) {
    if (isUnlockAllPreview) return true;
    return nowMs >= unlockTimestamps[day];
  }

  function isTodayInCalendar(day, nowMs = getNowMs()) {
    const parts = getPartsInTimeZone(nowMs, TIME_ZONE);
    return (
      parts.year === TARGET_YEAR &&
      parts.month === TARGET_MONTH &&
      parts.day === day
    );
  }

  function splitCountdownParts(msRemaining) {
    const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
  }

  function formatCountdown(msRemaining, compact = false) {
    const { days, hours, minutes, seconds } = splitCountdownParts(msRemaining);
    const hh = String(hours).padStart(2, "0");
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (days > 0) {
      return compact
        ? `${days}d ${hh}h ${mm}m`
        : `${days} ${days === 1 ? "día" : "días"} y ${hh}:${mm}:${ss}`;
    }
    return `${hh}:${mm}:${ss}`;
  }

  /* ==========================================================================
     2. LOCALSTORAGE
     ========================================================================== */

  function loadSetFromStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveSetToStorage(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (_) {}
  }

  function markDayAsRead(day) {
    state.readDays.add(Number(day));
    saveSetToStorage(STORAGE_KEY_DAYS, state.readDays);
  }

  function markFriendAsRead(friendId) {
    state.readFriends.add(String(friendId));
    saveSetToStorage(STORAGE_KEY_FRIENDS, state.readFriends);
  }

  /* ==========================================================================
     3. ELEMENTOS DEL DOM Y PARTÍCULAS AMBIENTALES
     ========================================================================== */

  const dom = {
    floatingSparkles: document.getElementById("floating-sparkles"),
    previewBanner: document.getElementById("preview-banner"),
    previewStatusText: document.getElementById("preview-status-text"),
    resetReadBtn: document.getElementById("reset-read-btn"),

    heroMonogram: document.getElementById("hero-monogram"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),

    heroStatusCard: document.getElementById("hero-status-card"),
    heroStatusLabel: document.getElementById("hero-status-label"),
    countdownDigits: document.getElementById("countdown-digits"),
    digitDaysWrap: document.getElementById("digit-days-wrap"),
    digitDays: document.getElementById("digit-days"),
    digitHours: document.getElementById("digit-hours"),
    digitMins: document.getElementById("digit-mins"),
    digitSecs: document.getElementById("digit-secs"),

    heroCelebration: document.getElementById("hero-celebration"),
    heroStatusMain: document.getElementById("hero-status-main"),
    heroOpenTodayBtn: document.getElementById("hero-open-today-btn"),
    heroStatusSub: document.getElementById("hero-status-sub"),

    progressText: document.getElementById("progress-text"),
    progressPct: document.getElementById("progress-pct"),
    progressFill: document.getElementById("progress-fill"),
    countAll: document.getElementById("count-all"),
    countAvailable: document.getElementById("count-available"),
    countRead: document.getElementById("count-read"),
    filterBtns: document.querySelectorAll(".filter-btn"),

    calendarGrid: document.getElementById("calendar-grid"),
    emptyFilterState: document.getElementById("empty-filter-state"),
    emptyStateTitle: document.getElementById("empty-state-title"),
    emptyStateSub: document.getElementById("empty-state-sub"),
    showAllBtn: document.getElementById("show-all-btn"),

    footerRecipient: document.getElementById("footer-recipient"),
    footerYear: document.getElementById("footer-year"),
    footerTz: document.getElementById("footer-tz"),

    lockedToast: document.getElementById("locked-toast"),
    lockedToastClose: document.getElementById("locked-toast-close"),
    lockedToastDay: document.getElementById("locked-toast-day"),
    lockedToastMessage: document.getElementById("locked-toast-message"),
    lockedToastCountdown: document.getElementById("locked-toast-countdown"),

    modal: document.getElementById("letter-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalScroll: document.getElementById("modal-scroll-container"),
    envelopeStage: document.getElementById("envelope-stage"),
    envelopeAnim: document.querySelector(".envelope-anim"),
    envelopeAnimLabel: document.getElementById("envelope-anim-label"),
    envelopeAnimNum: document.getElementById("envelope-anim-num"),
    letterSheet: document.getElementById("letter-sheet"),

    modalDateBadge: document.getElementById("modal-date-badge"),
    replayConfettiBtn: document.getElementById("replay-confetti-btn"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    bottomCloseBtn: document.getElementById("bottom-close-btn"),

    day1Tabs: document.getElementById("day1-tabs"),
    tabMainLetter: document.getElementById("tab-main-letter"),
    tabFriendsLetters: document.getElementById("tab-friends-letters"),
    friendsCountBadge: document.getElementById("friends-count-badge"),

    mainLetterView: document.getElementById("main-letter-view"),
    modalKicker: document.getElementById("modal-kicker"),
    modalTitle: document.getElementById("modal-letter-title"),
    modalPhotoWrap: document.getElementById("modal-photo-wrap"),
    modalPhotoImg: document.getElementById("modal-photo-img"),
    modalPhotoCaption: document.getElementById("modal-photo-caption"),
    modalBody: document.getElementById("modal-letter-body"),
    modalSongWrap: document.getElementById("modal-song-wrap"),
    modalSpotifyEmbed: document.getElementById("modal-spotify-embed"),
    modalSongLink: document.getElementById("modal-song-link"),
    modalSongProvider: document.getElementById("modal-song-provider"),
    modalSongTitle: document.getElementById("modal-song-title"),
    modalAuthor: document.getElementById("modal-letter-author"),

    day1FriendsCta: document.getElementById("day1-friends-cta"),
    goToFriendsBtn: document.getElementById("go-to-friends-btn"),

    friendsLettersView: document.getElementById("friends-letters-view"),
    friendsGrid: document.getElementById("friends-envelopes-grid"),
    friendReader: document.getElementById("friend-reader"),
    backToFriendsGrid: document.getElementById("back-to-friends-grid"),
    friendReaderCounter: document.getElementById("friend-reader-counter"),
    friendRelation: document.getElementById("friend-letter-relation"),
    friendTitle: document.getElementById("friend-letter-title"),
    friendPhotoWrap: document.getElementById("friend-photo-wrap"),
    friendPhotoImg: document.getElementById("friend-photo-img"),
    friendPhotoCaption: document.getElementById("friend-photo-caption"),
    friendBody: document.getElementById("friend-letter-body"),
    friendSongWrap: document.getElementById("friend-song-wrap"),
    friendSongLink: document.getElementById("friend-song-link"),
    friendSongTitle: document.getElementById("friend-song-title"),
    friendAuthor: document.getElementById("friend-letter-author"),
    prevFriendBtn: document.getElementById("prev-friend-btn"),
    nextFriendBtn: document.getElementById("next-friend-btn"),

    prevDayBtn: document.getElementById("prev-day-btn"),
    nextDayBtn: document.getElementById("next-day-btn"),

    confettiCanvas: document.getElementById("confetti-canvas")
  };

  function initAmbientSparkles() {
    if (!dom.floatingSparkles) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const symbols = ["✨", "💖", "✦", "🌸", "💛", "✧"];
    const total = 14;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.className = "sparkle-particle";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${(i * 7.3 + 4) % 96}%`;
      span.style.setProperty("--size", `${11 + (i % 4) * 3}px`);
      span.style.setProperty("--dur", `${10 + (i % 5) * 2.5}s`);
      span.style.setProperty("--delay", `-${(i * 1.7).toFixed(1)}s`);
      frag.appendChild(span);
    }
    dom.floatingSparkles.appendChild(frag);
  }

  function initStaticContent() {
    document.title = `Diciembre Contigo · Para ti, mi ${NICKNAME}`;
    dom.heroMonogram.textContent = "♥";

    if (CONFIG.portada) {
      if (CONFIG.portada.eyebrow) dom.heroEyebrow.textContent = CONFIG.portada.eyebrow;
      if (CONFIG.portada.titulo) dom.heroTitle.textContent = CONFIG.portada.titulo;
      if (CONFIG.portada.subtitulo) dom.heroSubtitle.textContent = CONFIG.portada.subtitulo;
    }

    dom.footerRecipient.textContent = `mi ${NICKNAME}`;
    dom.footerYear.textContent = String(TARGET_YEAR);
    dom.footerTz.textContent = `hora de Lima (UTC-5)`;

    if (isAnyPreview) {
      dom.previewBanner.hidden = false;
      if (isUnlockAllPreview) {
        dom.previewStatusText.textContent =
          "Modo prueba · Tus 24 cartas están desbloqueadas";
      } else if (state.simStartEpochMs !== null) {
        const p = getPartsInTimeZone(state.simStartEpochMs, TIME_ZONE);
        dom.previewStatusText.textContent = `Simulando fecha: ${String(p.day).padStart(2, "0")}/${String(p.month).padStart(2, "0")}/${p.year}`;
      } else {
        dom.previewStatusText.textContent =
          "Fecha inválida (usa ?date=2026-12-01)";
      }
    }
  }

  /* ==========================================================================
     4. CUADRÍCULA DE SOBRES MULTICOLOR
     ========================================================================== */

  function getLetterByDay(day) {
    return (
      LETTERS.find((item) => Number(item.dia) === Number(day)) || {
        dia: day,
        titulo: `Carta del ${day} de diciembre`,
        autor: CONFIG.remitentePrincipal || "Con todo mi amor",
        mensaje: ["Pronto podrás leer tus palabras de hoy."]
      }
    );
  }

  function getCardStatus(day, nowMs) {
    const unlocked = isDayUnlocked(day, nowMs);
    const read = state.readDays.has(day);
    const isToday = isTodayInCalendar(day, nowMs);

    if (!unlocked) return "locked";
    if (read) return "read";
    if (isToday || isUnlockAllPreview) return "today";
    return "available";
  }

  function computeUnlockedSignature(nowMs) {
    let count = 0;
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (isDayUnlocked(d, nowMs)) count++;
    }
    const parts = getPartsInTimeZone(nowMs, TIME_ZONE);
    return `${count}-${parts.year}-${parts.month}-${parts.day}`;
  }

  function updateToolbarCounters(nowMs = getNowMs()) {
    let unlockedCount = 0;
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (isDayUnlocked(d, nowMs)) unlockedCount++;
    }
    const readCount = state.readDays.size;
    const pct = Math.min(100, Math.round((readCount / TOTAL_DAYS) * 100));

    dom.progressText.textContent = `Has leído ${readCount} de ${TOTAL_DAYS} cartas`;
    dom.progressPct.textContent = `${pct}%`;
    dom.progressFill.style.width = `${pct}%`;

    dom.countAll.textContent = String(TOTAL_DAYS);
    dom.countAvailable.textContent = String(unlockedCount);
    dom.countRead.textContent = String(readCount);
  }

  function renderSealBadge(status, day) {
    if (status === "locked") {
      return `<div class="wax-seal wax-seal--locked" aria-hidden="true">🔒</div>`;
    }
    if (status === "read") {
      return `<div class="wax-seal wax-seal--read" aria-hidden="true">✓</div>`;
    }
    const icons = ["💌", "💖", "✨", "🌸", "💝"];
    const icon = icons[day % icons.length];
    return `<div class="wax-seal wax-seal--available" aria-hidden="true">${icon}</div>`;
  }

  function renderCalendarGrid() {
    const nowMs = getNowMs();
    state.lastUnlockedSignature = computeUnlockedSignature(nowMs);

    const fragment = document.createDocumentFragment();
    let visibleIndex = 0;

    for (let day = 1; day <= TOTAL_DAYS; day++) {
      const letter = getLetterByDay(day);
      const status = getCardStatus(day, nowMs);

      if (state.activeFilter === "available" && status === "locked") continue;
      if (state.activeFilter === "read" && status !== "read") continue;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.day = String(day);
      btn.style.setProperty("--stagger", `${Math.min(visibleIndex * 28, 520)}ms`);
      visibleIndex++;

      if (day === 1) {
        // TARJETA PROTAGONISTA DÍA 1 (TU CUMPLEAÑOS)
        btn.className = `day-card day-card--birthday day-card--${status}`;
        const friendsCount = FRIEND_LETTERS.length;

        const ctaLabel =
          status === "locked"
            ? `🔒 Se abre en ${formatCountdown(unlockTimestamps[1] - nowMs, false)}`
            : status === "read"
              ? "💖 Volver a leer tus cartas de cumpleaños"
              : "🎂 ¡Toca aquí para abrir tu regalo!";

        btn.innerHTML = `
          <div class="birthday-layout">
            <div class="birthday-layout__top">
              <div>
                <span class="birthday-kicker">🎂 1 de diciembre · Tu cumpleaños, mi ${escapeHtml(NICKNAME)}</span>
                <h2 class="birthday-title">${
                  status === "locked"
                    ? `Tu gran sobre de cumpleaños te espera aquí`
                    : escapeHtml(letter.titulo)
                }</h2>
                <p class="birthday-desc">${
                  status === "locked"
                    ? "Apenas el reloj marque las 00:00 podrás abrir mi carta principal y leer todas las sorpresas que te escribieron tus amigos."
                    : "Adentro encontrarás mi carta principal de cumpleaños y los sobres especiales que escribieron tus amigos para ti."
                }</p>
              </div>
              <div class="wax-seal wax-seal--gold" aria-hidden="true">${status === "locked" ? "🔒" : "🎁"}</div>
            </div>

            <div class="birthday-layout__bottom">
              <div class="birthday-includes">
                <span class="birthday-pill">💌 Mi carta para ti</span>
                ${
                  friendsCount > 0
                    ? `<span class="birthday-pill">🎉 +${friendsCount} ${friendsCount === 1 ? "carta de amigo" : "cartas de tus amigos"}</span>`
                    : ""
                }
                ${status === "read" ? `<span class="birthday-pill">✓ Ya la leíste</span>` : ""}
              </div>
              <span class="birthday-cta" ${status === "locked" ? 'data-countdown-day="1" data-countdown-mode="birthday"' : ""}>
                ${escapeHtml(ctaLabel)}
              </span>
            </div>
          </div>
        `;
      } else {
        // DÍAS 2 AL 24 CON TEMAS MULTICOLOR
        const themeClass = CARD_THEMES[(day - 2) % CARD_THEMES.length];
        btn.className = `day-card ${themeClass} day-card--${status}`;

        let bottomTag = "";
        if (status === "today") {
          bottomTag = `<span class="card-action-tag card-action-tag--today">✨ ¡Ábreme hoy!</span>`;
        } else if (status === "available") {
          bottomTag = `<span class="card-action-tag card-action-tag--available">💌 Abrir sobre</span>`;
        } else if (status === "read") {
          bottomTag = `<span class="card-action-tag card-action-tag--read">✓ Leída · Releer</span>`;
        } else {
          const remaining = unlockTimestamps[day] - nowMs;
          bottomTag = `<span class="card-action-tag card-action-tag--locked" data-countdown-day="${day}">🔒 ${formatCountdown(remaining, true)}</span>`;
        }

        const teaserText =
          status === "locked"
            ? `Se abre el ${day} de diciembre a las 00:00`
            : letter.titulo;

        btn.innerHTML = `
          <div class="day-card__top">
            <div class="day-card__date-pill">
              <span class="day-card__number">${String(day).padStart(2, "0")}</span>
              <span class="day-card__month">Dic</span>
            </div>
            ${renderSealBadge(status, day)}
          </div>
          <div class="day-card__middle">
            <p class="day-card__teaser">${escapeHtml(teaserText)}</p>
          </div>
          <div class="day-card__bottom">
            ${bottomTag}
          </div>
        `;
      }

      btn.addEventListener("click", () => handleCardClick(day, btn));
      fragment.appendChild(btn);
    }

    dom.calendarGrid.innerHTML = "";
    dom.calendarGrid.appendChild(fragment);

    if (visibleIndex === 0) {
      dom.emptyFilterState.hidden = false;
      if (state.activeFilter === "read") {
        dom.emptyStateTitle.textContent = `Aún no has leído ninguna carta, ${NICKNAME}`;
        dom.emptyStateSub.textContent =
          "Cuando abras tu primer sobre, quedará guardado aquí para que lo releas cuando quieras.";
      } else {
        dom.emptyStateTitle.textContent = `Falta muy poquito para tu primer sobre, ${NICKNAME}`;
        dom.emptyStateSub.textContent =
          "Tu regalo empieza a abrirse el 1 de diciembre a las 00:00.";
      }
    } else {
      dom.emptyFilterState.hidden = true;
    }

    updateToolbarCounters(nowMs);
  }

  /* ==========================================================================
     5. RELOJ VISUAL DE CAJAS Y CONTADORES EN TIEMPO REAL
     ========================================================================== */

  function renderDigitsBox(msRemaining) {
    const { days, hours, minutes, seconds } = splitCountdownParts(msRemaining);

    // Si faltan 0 días, ocultamos la casilla "Días" para que Horas:Min:Seg se vean grandes en celular
    dom.digitDaysWrap.hidden = days === 0;
    dom.digitDays.textContent = String(days).padStart(2, "0");
    dom.digitHours.textContent = String(hours).padStart(2, "0");
    dom.digitMins.textContent = String(minutes).padStart(2, "0");
    dom.digitSecs.textContent = String(seconds).padStart(2, "0");

    if (seconds !== state.lastSecondShown) {
      state.lastSecondShown = seconds;
      dom.digitSecs.classList.remove("is-ticking");
      void dom.digitSecs.offsetWidth;
      dom.digitSecs.classList.add("is-ticking");
    }
  }

  function updateHeroStatus(nowMs) {
    // Modo ?preview=true
    if (isUnlockAllPreview) {
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "🔓 Modo vista previa activo";
      dom.countdownDigits.hidden = true;
      dom.heroCelebration.hidden = false;
      dom.heroStatusMain.textContent = `¡Tus 24 cartas están listas, mi ${NICKNAME}! ✨`;
      dom.heroOpenTodayBtn.textContent = "🎂 Probar sobre de tu cumpleaños";
      state.heroActionDay = 1;
      dom.heroStatusSub.textContent =
        "Toca cualquier sobre abajo para revisar textos, canciones y cartas de amigos.";
      return;
    }

    // Caso 1: Antes del 1 de diciembre a las 00:00 (Cuenta regresiva para TU cumpleaños)
    if (nowMs < unlockTimestamps[1]) {
      dom.heroStatusCard.classList.remove("is-birthday");
      dom.heroStatusLabel.textContent = `✨ Cuenta regresiva para tu cumpleaños, mi ${NICKNAME} ✨`;
      dom.countdownDigits.hidden = false;
      dom.heroCelebration.hidden = true;
      renderDigitsBox(unlockTimestamps[1] - nowMs);
      dom.heroStatusSub.textContent =
        "Tu primer sobre se desbloquea el 1 de diciembre a las 00:00 (hora de Lima)";
      return;
    }

    // Caso 2: Hoy es 1 de diciembre (¡TU CUMPLEAÑOS!)
    if (isTodayInCalendar(1, nowMs)) {
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "🎂 1 de diciembre · ¡Llegó tu gran día!";
      dom.countdownDigits.hidden = true;
      dom.heroCelebration.hidden = false;
      dom.heroStatusMain.textContent = `¡Feliz cumpleaños, mi ${NICKNAME}! 🎉`;
      dom.heroOpenTodayBtn.textContent = "💌 Abrir tu regalo de cumpleaños";
      state.heroActionDay = 1;

      const nextDiff = unlockTimestamps[2] - nowMs;
      dom.heroStatusSub.textContent = `Tu sobre N.º 2 se abrirá mañana en ${formatCountdown(nextDiff, false)}`;
      return;
    }

    // Caso 3: Entre el 2 y el 23 de diciembre
    let nextLockedDay = null;
    for (let d = 2; d <= TOTAL_DAYS; d++) {
      if (nowMs < unlockTimestamps[d]) {
        nextLockedDay = d;
        break;
      }
    }

    if (nextLockedDay !== null) {
      dom.heroStatusCard.classList.remove("is-birthday");
      const todayDay = Math.max(1, nextLockedDay - 1);
      state.heroActionDay = todayDay;

      dom.heroStatusLabel.textContent = `⏳ Cuenta regresiva para tu sobre N.º ${nextLockedDay}`;
      dom.countdownDigits.hidden = false;
      dom.heroCelebration.hidden = false;
      dom.heroStatusMain.textContent = "";
      dom.heroStatusMain.hidden = true;
      dom.heroOpenTodayBtn.textContent = `💌 Leer tu carta de hoy (${todayDay} dic)`;

      renderDigitsBox(unlockTimestamps[nextLockedDay] - nowMs);
      dom.heroStatusSub.textContent = `Cada medianoche tienes una carta nueva esperando por ti`;
    } else {
      // Caso 4: 24 de diciembre o posterior
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "🎄 Calendario completo · 1 al 24 de diciembre";
      dom.countdownDigits.hidden = true;
      dom.heroCelebration.hidden = false;
      dom.heroStatusMain.hidden = false;
      dom.heroStatusMain.textContent = `¡Los 24 sobres son todos tuyos, mi ${NICKNAME}! 💖`;
      dom.heroOpenTodayBtn.textContent = "💌 Abrir carta de Nochebuena (24 dic)";
      state.heroActionDay = 24;
      dom.heroStatusSub.textContent = "Puedes releer todas tus cartas siempre que quieras.";
    }
  }

  function tickClocks() {
    const nowMs = getNowMs();

    const sig = computeUnlockedSignature(nowMs);
    if (sig !== state.lastUnlockedSignature) {
      renderCalendarGrid();
    }

    dom.heroStatusMain.hidden = false;
    updateHeroStatus(nowMs);

    const countdownNodes = document.querySelectorAll("[data-countdown-day]");
    countdownNodes.forEach((node) => {
      const day = Number(node.getAttribute("data-countdown-day"));
      const diff = unlockTimestamps[day] - nowMs;
      if (node.getAttribute("data-countdown-mode") === "birthday") {
        node.textContent = `🔒 Se abre en ${formatCountdown(diff, false)}`;
      } else {
        node.textContent = `🔒 ${formatCountdown(diff, true)}`;
      }
    });

    if (!dom.lockedToast.hidden && state.lockedToastDay) {
      const diff = unlockTimestamps[state.lockedToastDay] - nowMs;
      if (diff <= 0) {
        hideLockedToast();
        renderCalendarGrid();
      } else {
        dom.lockedToastCountdown.textContent = formatCountdown(diff, false);
      }
    }
  }

  /* ==========================================================================
     6. CLIC EN TARJETAS Y TOAST DE BLOQUEO
     ========================================================================== */

  function handleCardClick(day, cardEl) {
    const nowMs = getNowMs();
    if (!isDayUnlocked(day, nowMs)) {
      cardEl.classList.remove("is-shaking");
      void cardEl.offsetWidth;
      cardEl.classList.add("is-shaking");
      showLockedToast(day, nowMs);
      return;
    }

    hideLockedToast();
    openLetterModal(day, { animateEnvelope: true });
  }

  function showLockedToast(day, nowMs) {
    const messages =
      Array.isArray(CONFIG.mensajesBloqueados) && CONFIG.mensajesBloqueados.length > 0
        ? CONFIG.mensajesBloqueados
        : [`Todavía falta un poquito para abrir este sobre, mi ${NICKNAME} 💕`];

    const msg = messages[(day + Math.floor(nowMs / 10000)) % messages.length];

    state.lockedToastDay = day;
    dom.lockedToastDay.textContent =
      day === 1
        ? `🎂 Tu sobre de cumpleaños · 1 de diciembre`
        : `🔒 Sobre del ${day} de diciembre`;
    dom.lockedToastMessage.textContent = msg;
    dom.lockedToastCountdown.textContent = formatCountdown(
      unlockTimestamps[day] - nowMs,
      false
    );
    dom.lockedToast.hidden = false;

    if (state.lockedToastTimerId) clearTimeout(state.lockedToastTimerId);
    state.lockedToastTimerId = setTimeout(hideLockedToast, 6000);
  }

  function hideLockedToast() {
    dom.lockedToast.hidden = true;
    state.lockedToastDay = null;
    if (state.lockedToastTimerId) {
      clearTimeout(state.lockedToastTimerId);
      state.lockedToastTimerId = null;
    }
  }

  /* ==========================================================================
     7. MODAL DE LECTURA + CARTAS DE TUS AMIGOS (DÍA 1)
     ========================================================================== */

  function parseParagraphs(mensaje) {
    if (Array.isArray(mensaje)) {
      return mensaje.map((p) => String(p).trim()).filter(Boolean);
    }
    if (typeof mensaje === "string") {
      return mensaje
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
    }
    return [];
  }

  function renderBodyParagraphs(containerEl, mensaje) {
    containerEl.innerHTML = "";
    parseParagraphs(mensaje).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      containerEl.appendChild(p);
    });
  }

  function setupPhotoSection(wrapEl, imgEl, captionEl, fotoUrl, fotoPie) {
    const cleanUrl = typeof fotoUrl === "string" ? fotoUrl.trim() : "";
    if (!cleanUrl) {
      wrapEl.hidden = true;
      imgEl.removeAttribute("src");
      return;
    }

    wrapEl.hidden = false;
    imgEl.src = cleanUrl;
    imgEl.onerror = () => {
      wrapEl.hidden = true;
    };

    if (fotoPie && String(fotoPie).trim()) {
      captionEl.textContent = String(fotoPie).trim();
      captionEl.hidden = false;
    } else {
      captionEl.textContent = "";
      captionEl.hidden = true;
    }
  }

  function parseSpotifyEmbedUrl(rawUrl) {
    const match = String(rawUrl).match(
      /open\.spotify\.com\/(?:intl-[a-zA-Z-]+\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/
    );
    if (!match) return null;
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  }

  function setupSongSection(wrapEl, linkEl, titleEl, providerEl, embedContainerEl, rawSong, rawTitle) {
    const url = typeof rawSong === "string" ? rawSong.trim() : "";
    if (!url) {
      wrapEl.hidden = true;
      if (embedContainerEl) {
        embedContainerEl.hidden = true;
        embedContainerEl.innerHTML = "";
      }
      return;
    }

    wrapEl.hidden = false;
    linkEl.href = url;

    const isSpotify = /spotify\.com/i.test(url);
    const isYouTube = /youtube\.com|youtu\.be/i.test(url);

    if (providerEl) {
      providerEl.textContent = isSpotify
        ? "🎵 Canción para ti · Spotify"
        : isYouTube
          ? "🎵 Canción para ti · YouTube"
          : "🎵 Canción dedicada para ti";
    }

    titleEl.textContent =
      rawTitle && String(rawTitle).trim()
        ? String(rawTitle).trim()
        : isSpotify
          ? "Escuchar en Spotify"
          : isYouTube
            ? "Ver y escuchar en YouTube"
            : "Escuchar canción especial";

    if (embedContainerEl) {
      const spotifyEmbed = parseSpotifyEmbedUrl(url);
      if (spotifyEmbed) {
        embedContainerEl.hidden = false;
        embedContainerEl.innerHTML = `
          <iframe
            style="border-radius:12px"
            src="${spotifyEmbed}"
            width="100%"
            height="80"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Canción en Spotify">
          </iframe>`;
      } else {
        embedContainerEl.hidden = true;
        embedContainerEl.innerHTML = "";
      }
    }
  }

  function openLetterModal(day, options = { animateEnvelope: true }) {
    const letter = getLetterByDay(day);
    const wasAlreadyRead = state.readDays.has(day);
    state.currentModalDay = day;

    markDayAsRead(day);
    renderCalendarGrid();

    dom.modalDateBadge.textContent = `📅 ${day} de diciembre`;
    dom.modalKicker.textContent =
      day === 1
        ? letter.etiquetaEspecial || `🎂 Feliz cumpleaños, mi ${NICKNAME}`
        : `Sobre N.º ${String(day).padStart(2, "0")} de ${TOTAL_DAYS} · Para ti, ${NICKNAME}`;

    dom.modalTitle.textContent = letter.titulo || `Carta del ${day} de diciembre`;
    renderBodyParagraphs(dom.modalBody, letter.mensaje);
    dom.modalAuthor.textContent = letter.autor || CONFIG.remitentePrincipal || "Te amo";

    setupPhotoSection(
      dom.modalPhotoWrap,
      dom.modalPhotoImg,
      dom.modalPhotoCaption,
      letter.foto,
      letter.fotoPie
    );

    setupSongSection(
      dom.modalSongWrap,
      dom.modalSongLink,
      dom.modalSongTitle,
      dom.modalSongProvider,
      dom.modalSpotifyEmbed,
      letter.cancion,
      letter.cancionTitulo
    );

    const isBirthdayDay = day === 1;
    const hasFriendLetters = isBirthdayDay && FRIEND_LETTERS.length > 0;

    dom.replayConfettiBtn.hidden = !isBirthdayDay;
    dom.day1Tabs.hidden = !hasFriendLetters;
    dom.day1FriendsCta.hidden = !hasFriendLetters;

    if (hasFriendLetters) {
      dom.friendsCountBadge.textContent = String(FRIEND_LETTERS.length);
      renderFriendsGrid();
    }
    switchDay1View("main");

    // Botones inferior Anterior / Siguiente
    const nowMs = getNowMs();
    if (day > 1 && isDayUnlocked(day - 1, nowMs)) {
      dom.prevDayBtn.hidden = false;
      dom.prevDayBtn.textContent = `← ${day - 1} dic`;
    } else {
      dom.prevDayBtn.hidden = true;
    }

    if (day < TOTAL_DAYS && isDayUnlocked(day + 1, nowMs)) {
      dom.nextDayBtn.hidden = false;
      dom.nextDayBtn.textContent = `${day + 1} dic →`;
    } else {
      dom.nextDayBtn.hidden = true;
    }

    dom.modal.hidden = false;
    document.body.classList.add("modal-open");
    dom.modalScroll.scrollTop = 0;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const shouldPlayEnvelope =
      options.animateEnvelope && !prefersReducedMotion && !wasAlreadyRead;

    if (shouldPlayEnvelope) {
      dom.letterSheet.hidden = true;
      dom.envelopeStage.hidden = false;
      dom.envelopeAnim.classList.remove("is-opening");
      dom.envelopeAnimLabel.textContent = `${day} de diciembre`;
      dom.envelopeAnimNum.textContent = day === 1 ? "🎂" : "♥";

      requestAnimationFrame(() => {
        setTimeout(() => {
          dom.envelopeAnim.classList.add("is-opening");
        }, 45);
      });

      setTimeout(() => {
        dom.envelopeStage.hidden = true;
        dom.letterSheet.hidden = false;
        dom.modalScroll.scrollTop = 0;
        if (isBirthdayDay) {
          launchCelebrationConfetti("birthday");
        } else {
          launchCelebrationConfetti("hearts");
        }
      }, 820);
    } else {
      dom.envelopeStage.hidden = true;
      dom.letterSheet.hidden = false;
      if (isBirthdayDay) {
        launchCelebrationConfetti("birthday");
      }
    }
  }

  function closeLetterModal() {
    dom.modal.hidden = true;
    document.body.classList.remove("modal-open");
    dom.modalSpotifyEmbed.innerHTML = "";
    state.currentModalDay = null;
  }

  /* --- SOBRES DE AMIGOS (DÍA 1) --- */

  function mapFriendColorToTheme(colorName, idx) {
    const map = {
      rose: "theme-berry",
      coral: "theme-coral",
      gold: "theme-gold",
      emerald: "theme-emerald",
      lavender: "theme-plum"
    };
    return map[colorName] || CARD_THEMES[idx % CARD_THEMES.length];
  }

  function switchDay1View(viewName) {
    const isFriends = viewName === "friends";
    dom.mainLetterView.hidden = isFriends;
    dom.friendsLettersView.hidden = !isFriends;

    dom.tabMainLetter.classList.toggle("is-active", !isFriends);
    dom.tabFriendsLetters.classList.toggle("is-active", isFriends);

    if (isFriends) {
      dom.friendsGrid.hidden = false;
      dom.friendReader.hidden = true;
      renderFriendsGrid();
    }

    dom.modalScroll.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderFriendsGrid() {
    dom.friendsGrid.innerHTML = "";
    FRIEND_LETTERS.forEach((friend, idx) => {
      const fid = friend.id || `friend-${idx + 1}`;
      const isRead = state.readFriends.has(fid);
      const initial = (friend.autor || "A").trim().charAt(0).toUpperCase();
      const themeClass = mapFriendColorToTheme(friend.color, idx);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `friend-envelope-card ${themeClass}`;
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <div class="friend-envelope-card__avatar" aria-hidden="true">${escapeHtml(initial)}</div>
        <div class="friend-envelope-card__info">
          <div class="friend-envelope-card__author">
            <span>${escapeHtml(friend.autor || "Tu amigo/a")}</span>
            ${
              friend.relacion
                ? `<span class="friend-envelope-card__rel">· ${escapeHtml(friend.relacion)}</span>`
                : ""
            }
          </div>
          <p class="friend-envelope-card__title">“${escapeHtml(friend.titulo || "Feliz cumpleaños")}”</p>
        </div>
        <span class="friend-envelope-card__status">${isRead ? "✓ Leída" : "💌 Abrir"}</span>
      `;

      card.addEventListener("click", () => openFriendLetter(idx));
      dom.friendsGrid.appendChild(card);
    });
  }

  function openFriendLetter(index) {
    if (index < 0 || index >= FRIEND_LETTERS.length) return;
    state.currentFriendIndex = index;
    const friend = FRIEND_LETTERS[index];
    const fid = friend.id || `friend-${index + 1}`;

    markFriendAsRead(fid);

    dom.friendsGrid.hidden = true;
    dom.friendReader.hidden = false;

    dom.friendReaderCounter.textContent = `Carta ${index + 1} de ${FRIEND_LETTERS.length}`;
    dom.friendRelation.textContent = friend.relacion
      ? `${friend.autor} · ${friend.relacion}`
      : `De ${friend.autor || "tus amigos"} para ti`;
    dom.friendTitle.textContent = friend.titulo || `¡Feliz cumpleaños!`;
    renderBodyParagraphs(dom.friendBody, friend.mensaje);
    dom.friendAuthor.textContent =
      friend.firma || `Con mucho cariño, ${friend.autor || ""}`;

    setupPhotoSection(
      dom.friendPhotoWrap,
      dom.friendPhotoImg,
      dom.friendPhotoCaption,
      friend.foto,
      friend.fotoPie
    );

    setupSongSection(
      dom.friendSongWrap,
      dom.friendSongLink,
      dom.friendSongTitle,
      null,
      null,
      friend.cancion,
      friend.cancionTitulo
    );

    dom.prevFriendBtn.disabled = index === 0;
    dom.nextFriendBtn.disabled = index === FRIEND_LETTERS.length - 1;

    dom.modalScroll.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==========================================================================
     8. CONFETI MULTICOLOR Y LLUVIA DE CORAZONES EN CANVAS
     ========================================================================== */

  let confettiAnimId = null;

  function drawHeart(ctx, size) {
    const s = size / 2;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.6);
    ctx.bezierCurveTo(-s * 1.2, -s * 0.4, -s * 0.6, -s * 1.3, 0, -s * 0.5);
    ctx.bezierCurveTo(s * 0.6, -s * 1.3, s * 1.2, -s * 0.4, 0, s * 0.6);
    ctx.closePath();
    ctx.fill();
  }

  function launchCelebrationConfetti(mode = "birthday") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = dom.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const palette = [
      "#E03E6D", // Rosa frambuesa vivo
      "#F5B642", // Dorado miel
      "#F2746B", // Coral cálido
      "#3BB28B", // Verde menta/esmeralda
      "#A76BC4", // Lavanda alegre
      "#FF9BB8"  // Rosa pastel
    ];

    const isFullBirthday = mode === "birthday";
    const count = isFullBirthday
      ? Math.min(95, Math.max(55, Math.floor(window.innerWidth / 12)))
      : 32;

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.35,
      size: 6 + Math.random() * 6,
      isHeart: i % 3 === 0,
      vx: (Math.random() - 0.5) * 1.6,
      vy: 1.5 + Math.random() * 2.4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      sway: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.95
    }));

    const startTime = performance.now();
    const duration = isFullBirthday ? 4600 : 2800;

    function frame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let active = 0;
      for (const p of particles) {
        p.sway += 0.04;
        p.x += p.vx + Math.sin(p.sway) * 0.65;
        p.y += p.vy;
        p.rot += p.vRot;

        if (elapsed > duration * 0.62) {
          p.alpha = Math.max(0, p.alpha - 0.02);
        }

        if (p.y < window.innerHeight + 30 && p.alpha > 0.02) {
          active++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.isHeart) {
            drawHeart(ctx, p.size * 1.45);
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          }
          ctx.restore();
        }
      }

      if (active > 0 && elapsed < duration + 800) {
        confettiAnimId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        confettiAnimId = null;
      }
    }

    confettiAnimId = requestAnimationFrame(frame);
  }

  /* ==========================================================================
     9. EVENTOS
     ========================================================================== */

  function bindEvents() {
    dom.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter || "all";
        dom.filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderCalendarGrid();
      });
    });

    dom.showAllBtn.addEventListener("click", () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn) allBtn.click();
    });

    if (dom.heroOpenTodayBtn) {
      dom.heroOpenTodayBtn.addEventListener("click", () => {
        if (isDayUnlocked(state.heroActionDay)) {
          openLetterModal(state.heroActionDay, { animateEnvelope: true });
        }
      });
    }

    dom.lockedToastClose.addEventListener("click", hideLockedToast);

    dom.modalCloseBtn.addEventListener("click", closeLetterModal);
    dom.bottomCloseBtn.addEventListener("click", closeLetterModal);
    dom.modalBackdrop.addEventListener("click", closeLetterModal);

    dom.replayConfettiBtn.addEventListener("click", () =>
      launchCelebrationConfetti("birthday")
    );

    dom.tabMainLetter.addEventListener("click", () => switchDay1View("main"));
    dom.tabFriendsLetters.addEventListener("click", () => switchDay1View("friends"));
    dom.goToFriendsBtn.addEventListener("click", () => switchDay1View("friends"));

    dom.backToFriendsGrid.addEventListener("click", () => {
      dom.friendReader.hidden = true;
      dom.friendsGrid.hidden = false;
      renderFriendsGrid();
    });

    dom.prevFriendBtn.addEventListener("click", () => {
      openFriendLetter(state.currentFriendIndex - 1);
    });

    dom.nextFriendBtn.addEventListener("click", () => {
      openFriendLetter(state.currentFriendIndex + 1);
    });

    dom.prevDayBtn.addEventListener("click", () => {
      if (state.currentModalDay && state.currentModalDay > 1) {
        openLetterModal(state.currentModalDay - 1, { animateEnvelope: false });
      }
    });

    dom.nextDayBtn.addEventListener("click", () => {
      if (state.currentModalDay && state.currentModalDay < TOTAL_DAYS) {
        openLetterModal(state.currentModalDay + 1, { animateEnvelope: false });
      }
    });

    if (dom.resetReadBtn) {
      dom.resetReadBtn.addEventListener("click", () => {
        state.readDays.clear();
        state.readFriends.clear();
        try {
          localStorage.removeItem(STORAGE_KEY_DAYS);
          localStorage.removeItem(STORAGE_KEY_FRIENDS);
          localStorage.removeItem("diciembre_contigo_amor_read_days_v2");
          localStorage.removeItem("diciembre_contigo_amor_read_friends_v2");
        } catch (_) {}
        renderCalendarGrid();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.modal.hidden) {
          closeLetterModal();
        } else if (!dom.lockedToast.hidden) {
          hideLockedToast();
        }
      }
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ==========================================================================
     10. INICIO
     ========================================================================== */

  initAmbientSparkles();
  initStaticContent();
  bindEvents();
  renderCalendarGrid();
  tickClocks();
  setInterval(tickClocks, 1000);
})();
