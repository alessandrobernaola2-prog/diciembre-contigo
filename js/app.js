/**
 * ============================================================================
 * DICIEMBRE CONTIGO — LÓGICA PRINCIPAL DE LA APLICACIÓN
 * - Cálculo exacto de medianoche en zona horaria explícita (America/Lima)
 * - Modo vista previa oculto (?preview=true | ?date=YYYY-MM-DD)
 * - Persistencia de cartas leídas en localStorage
 * - Experiencia especial Día 1 (Cumpleaños de Ivone + Cartas de amigos + Confeti)
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.ADVENT_CONFIG || {};
  const LETTERS = Array.isArray(window.ADVENT_LETTERS) ? window.ADVENT_LETTERS : [];
  const FRIEND_LETTERS = Array.isArray(window.FRIEND_LETTERS) ? window.FRIEND_LETTERS : [];

  const RECIPIENT = CONFIG.destinataria || "Ivone";
  const TARGET_YEAR = Number(CONFIG.anio) || 2026;
  const TARGET_MONTH = Number(CONFIG.mes) || 12;
  const TOTAL_DAYS = Number(CONFIG.totalDias) || 24;
  const TIME_ZONE = CONFIG.zonaHoraria || "America/Lima";

  // Parámetros de vista previa oculta en la URL
  const urlParams = new URLSearchParams(window.location.search);
  const isUnlockAllPreview =
    urlParams.get("preview") === "true" || urlParams.get("preview") === "1";
  const simulatedDateRaw = urlParams.get("date");

  // Claves de localStorage (separa modo vista previa del modo real para no ensuciar pruebas)
  const isAnyPreview = Boolean(isUnlockAllPreview || simulatedDateRaw);
  const STORAGE_KEY_DAYS = isAnyPreview
    ? "diciembre_contigo_preview_read_days"
    : "diciembre_contigo_ivone_read_days_v1";
  const STORAGE_KEY_FRIENDS = isAnyPreview
    ? "diciembre_contigo_preview_read_friends"
    : "diciembre_contigo_ivone_read_friends_v1";

  // Estado en memoria
  const state = {
    readDays: loadSetFromStorage(STORAGE_KEY_DAYS),
    readFriends: loadSetFromStorage(STORAGE_KEY_FRIENDS),
    activeFilter: "all",
    currentModalDay: null,
    currentFriendIndex: 0,
    lockedToastDay: null,
    lockedToastTimerId: null,
    lastUnlockedSignature: "",
    simStartEpochMs: null,
    simStartPerfMs: performance.now()
  };

  /* ==========================================================================
     1. UTILIDADES DE ZONA HORARIA (EXPLÍCITA: America/Lima)
     ========================================================================== */

  /**
   * Extrae año, mes, día, hora, minuto y segundo de un timestamp UTC
   * interpretado explícitamente en la zona horaria indicada.
   */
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

  /**
   * Convierte una fecha/hora de pared (ej. 2026-12-01 00:00:00 en America/Lima)
   * al timestamp UTC exacto en milisegundos, sin depender del huso del navegador.
   */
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

  /**
   * Interpreta ?date=YYYY-MM-DD o ?date=YYYY-MM-DDTHH:MM:SS en America/Lima
   */
  function parseSimulatedDateParam(raw) {
    if (!raw) return null;
    const match = String(raw)
      .trim()
      .match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    // Si solo pasa ?date=2026-12-01, simulamos las 00:00:05 de ese día para que ya esté abierto
    const hasExplicitTime = match[4] !== undefined;
    const hour = hasExplicitTime ? Number(match[4]) : 0;
    const minute = hasExplicitTime ? Number(match[5]) : 0;
    const second = hasExplicitTime ? Number(match[6] || 0) : 5;

    return wallTimeToUtcMs(year, month, day, hour, minute, second, TIME_ZONE);
  }

  state.simStartEpochMs = parseSimulatedDateParam(simulatedDateRaw);

  // Precalcular el instante exacto de apertura (00:00:00 America/Lima) de los días 1..24
  const unlockTimestamps = {};
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    unlockTimestamps[d] = wallTimeToUtcMs(TARGET_YEAR, TARGET_MONTH, d, 0, 0, 0, TIME_ZONE);
  }

  /**
   * Devuelve el "ahora" efectivo en milisegundos UTC (real o simulado con avance en vivo).
   */
  function getNowMs() {
    if (state.simStartEpochMs !== null) {
      const elapsed = performance.now() - state.simStartPerfMs;
      return state.simStartEpochMs + elapsed;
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

  /**
   * Formatea milisegundos restantes en formato legible y elegante.
   */
  function formatCountdown(msRemaining, compact = false) {
    const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hh = String(hours).padStart(2, "0");
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (days > 0) {
      return compact
        ? `${days}d ${hh}h ${mm}m`
        : `${days} ${days === 1 ? "día" : "días"} · ${hh}:${mm}:${ss}`;
    }
    return `${hh}:${mm}:${ss}`;
  }

  /* ==========================================================================
     2. PERSISTENCIA EN LOCALSTORAGE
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
    } catch (_) {
      // Ignorar si almacenamiento privado restringe escritura
    }
  }

  function markDayAsRead(day) {
    state.readDays.add(Number(day));
    saveSetToStorage(STORAGE_KEY_DAYS, state.readDays);
    updateProgressUI();
  }

  function markFriendAsRead(friendId) {
    state.readFriends.add(String(friendId));
    saveSetToStorage(STORAGE_KEY_FRIENDS, state.readFriends);
  }

  /* ==========================================================================
     3. REFERENCIAS AL DOM Y TEXTOS INICIALES
     ========================================================================== */

  const dom = {
    previewBanner: document.getElementById("preview-banner"),
    previewStatusText: document.getElementById("preview-status-text"),
    resetReadBtn: document.getElementById("reset-read-btn"),

    heroMonogram: document.getElementById("hero-monogram"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroStatusCard: document.getElementById("hero-status-card"),
    heroStatusLabel: document.getElementById("hero-status-label"),
    heroStatusMain: document.getElementById("hero-status-main"),
    heroStatusSub: document.getElementById("hero-status-sub"),

    progressText: document.getElementById("progress-text"),
    progressFill: document.getElementById("progress-fill"),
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

  function initStaticContent() {
    document.title = `Diciembre Contigo · Para ${RECIPIENT}`;
    dom.heroMonogram.textContent = RECIPIENT.charAt(0).toUpperCase();

    if (CONFIG.portada) {
      if (CONFIG.portada.eyebrow) dom.heroEyebrow.textContent = CONFIG.portada.eyebrow;
      if (CONFIG.portada.titulo) dom.heroTitle.textContent = CONFIG.portada.titulo;
      if (CONFIG.portada.subtitulo) dom.heroSubtitle.textContent = CONFIG.portada.subtitulo;
    }

    dom.footerRecipient.textContent = RECIPIENT;
    dom.footerYear.textContent = String(TARGET_YEAR);
    dom.footerTz.textContent = `${TIME_ZONE} (UTC-5)`;

    if (isAnyPreview) {
      dom.previewBanner.hidden = false;
      if (isUnlockAllPreview) {
        dom.previewStatusText.textContent =
          "Vista previa activa · Los 24 sobres están desbloqueados";
      } else if (state.simStartEpochMs !== null) {
        const p = getPartsInTimeZone(state.simStartEpochMs, TIME_ZONE);
        dom.previewStatusText.textContent = `Simulando fecha: ${String(p.day).padStart(2, "0")}/${String(p.month).padStart(2, "0")}/${p.year} (${TIME_ZONE})`;
      } else {
        dom.previewStatusText.textContent =
          "Formato ?date inválido (usa YYYY-MM-DD, ej. ?date=2026-12-01)";
      }
    }
  }

  /* ==========================================================================
     4. RENDERIZADO DE LA CUADRÍCULA Y ESTADOS VISUALES
     ========================================================================== */

  function getLetterByDay(day) {
    return (
      LETTERS.find((item) => Number(item.dia) === Number(day)) || {
        dia: day,
        titulo: `Carta del ${day} de diciembre`,
        autor: CONFIG.remitentePrincipal || "Con amor",
        mensaje: ["Pronto encontrarás tus palabras aquí."]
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

  function updateProgressUI() {
    const readCount = state.readDays.size;
    dom.progressText.textContent = `${readCount} de ${TOTAL_DAYS} cartas leídas`;
    const pct = Math.min(100, Math.round((readCount / TOTAL_DAYS) * 100));
    dom.progressFill.style.width = `${pct}%`;
  }

  function renderSealIcon(status) {
    if (status === "locked") {
      return `
        <div class="wax-seal wax-seal--locked" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="5" y="11" width="14" height="10" rx="2"></rect>
            <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
          </svg>
        </div>`;
    }
    if (status === "read") {
      return `
        <div class="wax-seal wax-seal--read" aria-hidden="true" title="Carta leída">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
        </div>`;
    }
    return `
      <div class="wax-seal wax-seal--available" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>`;
  }

  function renderCalendarGrid() {
    const nowMs = getNowMs();
    state.lastUnlockedSignature = computeUnlockedSignature(nowMs);

    const fragment = document.createDocumentFragment();
    let visibleCards = 0;

    for (let day = 1; day <= TOTAL_DAYS; day++) {
      const letter = getLetterByDay(day);
      const status = getCardStatus(day, nowMs);

      // Aplicar filtro activo
      if (state.activeFilter === "available" && status === "locked") continue;
      if (state.activeFilter === "read" && status !== "read") continue;

      visibleCards++;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.day = String(day);

      if (day === 1) {
        // TARJETA PROTAGONISTA DÍA 1 (CUMPLEAÑOS DE IVONE)
        btn.className = `day-card day-card--birthday day-card--${status}`;
        const friendsCount = FRIEND_LETTERS.length;
        const ctaLabel =
          status === "locked"
            ? `Abre en ${formatCountdown(unlockTimestamps[1] - nowMs, false)}`
            : status === "read"
              ? "Volver a leer cartas de cumpleaños →"
              : "Abrir regalo de cumpleaños ✨";

        btn.setAttribute(
          "aria-label",
          `Día 1 de diciembre, cumpleaños de ${RECIPIENT}. ${status === "locked" ? "Bloqueada" : "Disponible"}`
        );

        btn.innerHTML = `
          <div class="birthday-layout">
            <div class="birthday-layout__top">
              <div>
                <span class="birthday-kicker">🎂 1 de diciembre · Cumpleaños de ${escapeHtml(RECIPIENT)}</span>
                <h2 class="birthday-title">${
                  status === "locked"
                    ? `El sobre principal para tu cumpleaños, ${escapeHtml(RECIPIENT)}`
                    : escapeHtml(letter.titulo)
                }</h2>
                <p class="birthday-desc">${
                  status === "locked"
                    ? "Se desbloqueará exactamente a las 00:00 para empezar tu vuelta al sol con mi carta principal y los mensajes de tus amigos."
                    : "Incluye mi carta principal de cumpleaños y una colección especial de sobres escritos por tus amigos."
                }</p>
              </div>
              <div class="wax-seal wax-seal--gold" aria-hidden="true">1</div>
            </div>

            <div class="birthday-layout__bottom">
              <div class="birthday-Includes">
                <span class="birthday-pill">💌 Carta principal</span>
                ${
                  friendsCount > 0
                    ? `<span class="birthday-pill">🤍 +${friendsCount} ${friendsCount === 1 ? "carta de amigo" : "cartas de amigos"}</span>`
                    : ""
                }
                ${status === "read" ? `<span class="birthday-pill">✓ Leída</span>` : ""}
              </div>
              <span class="birthday-cta" ${status === "locked" ? 'data-countdown-day="1" data-countdown-mode="birthday"' : ""}>
                ${escapeHtml(ctaLabel)}
              </span>
            </div>
          </div>
        `;
      } else {
        // SOBRES DÍAS 2 AL 24
        btn.className = `day-card day-card--${status}`;
        btn.setAttribute(
          "aria-label",
          `${day} de diciembre. ${
            status === "locked"
              ? "Bloqueada"
              : status === "read"
                ? `Leída: ${letter.titulo}`
                : `Disponible para abrir: ${letter.titulo}`
          }`
        );

        let statusHtml = "";
        if (status === "today") {
          statusHtml = `<span class="status-pill status-pill--today">Disponible hoy · Ábreme</span>`;
        } else if (status === "available") {
          statusHtml = `<span class="status-pill status-pill--available">Disponible · Sin abrir</span>`;
        } else if (status === "read") {
          statusHtml = `<span class="status-pill status-pill--read">Leída · Volver a leer</span>`;
        } else {
          const remaining = unlockTimestamps[day] - nowMs;
          statusHtml = `<span class="status-pill status-pill--locked" data-countdown-day="${day}">${formatCountdown(remaining, true)}</span>`;
        }

        const teaserText =
          status === "locked"
            ? `Lacrado hasta el ${day} de diciembre`
            : letter.titulo;

        btn.innerHTML = `
          <div class="day-card__top">
            <div class="day-card__number-group">
              <span class="day-card__month">Diciembre</span>
              <span class="day-card__number">${String(day).padStart(2, "0")}</span>
            </div>
            ${renderSealIcon(status)}
          </div>
          <div class="day-card__middle">
            <p class="day-card__teaser">${escapeHtml(teaserText)}</p>
          </div>
          <div class="day-card__bottom">
            ${statusHtml}
          </div>
        `;
      }

      btn.addEventListener("click", () => handleCardClick(day, btn));
      fragment.appendChild(btn);
    }

    dom.calendarGrid.innerHTML = "";
    dom.calendarGrid.appendChild(fragment);

    // Mostrar estado vacío si corresponde al filtro
    if (visibleCards === 0) {
      dom.emptyFilterState.hidden = false;
      if (state.activeFilter === "read") {
        dom.emptyStateTitle.textContent = "Todavía no has abierto ningún sobre";
        dom.emptyStateSub.textContent =
          "Cuando leas tu primera carta, quedará guardada aquí para releerla siempre que quieras.";
      } else {
        dom.emptyStateTitle.textContent = "Aún no hay sobres desbloqueados";
        dom.emptyStateSub.textContent =
          "El primer sobre se abrirá el 1 de diciembre a las 00:00 (hora de Lima).";
      }
    } else {
      dom.emptyFilterState.hidden = true;
    }

    updateProgressUI();
  }

  /* ==========================================================================
     5. RELOJ EN VIVO Y ACTUALIZACIÓN DE CONTADORES CADA SEGUNDO
     ========================================================================== */

  function tickClocks() {
    const nowMs = getNowMs();

    // Si acaba de cruzar medianoche y se desbloqueó un nuevo día, refrescar cuadrícula
    const sig = computeUnlockedSignature(nowMs);
    if (sig !== state.lastUnlockedSignature) {
      renderCalendarGrid();
    }

    // Actualizar cinta de estado del Hero
    updateHeroStatus(nowMs);

    // Actualizar todos los contadores visibles en tarjetas bloqueadas
    const countdownNodes = document.querySelectorAll("[data-countdown-day]");
    countdownNodes.forEach((node) => {
      const day = Number(node.getAttribute("data-countdown-day"));
      const diff = unlockTimestamps[day] - nowMs;
      if (node.getAttribute("data-countdown-mode") === "birthday") {
        node.textContent = `Abre en ${formatCountdown(diff, false)}`;
      } else {
        node.textContent = formatCountdown(diff, true);
      }
    });

    // Actualizar toast de sobre bloqueado si está visible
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

  function updateHeroStatus(nowMs) {
    if (isUnlockAllPreview) {
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "Modo vista previa";
      dom.heroStatusMain.textContent = "24 sobres listos para revisar";
      dom.heroStatusSub.textContent =
        "Haz clic en cualquier día para verificar textos, fotos, canciones y las cartas de amigos.";
      return;
    }

    // Caso 1: Antes del 1 de diciembre a las 00:00 (Víspera del cumpleaños)
    if (nowMs < unlockTimestamps[1]) {
      dom.heroStatusCard.classList.remove("is-birthday");
      dom.heroStatusLabel.textContent = `Cuenta regresiva para el cumpleaños de ${RECIPIENT}`;
      dom.heroStatusMain.textContent = formatCountdown(unlockTimestamps[1] - nowMs, false);
      dom.heroStatusSub.textContent = "Se desbloquea el 1 de diciembre a las 00:00 · Hora de Lima";
      return;
    }

    // Caso 2: Es el 1 de diciembre (¡Cumpleaños de Ivone!)
    if (isTodayInCalendar(1, nowMs)) {
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "1 de diciembre · ¡Hoy es tu día!";
      dom.heroStatusMain.textContent = `¡Feliz cumpleaños, ${RECIPIENT}! ✨`;
      const nextDiff = unlockTimestamps[2] - nowMs;
      dom.heroStatusSub.textContent = `Tu sobre N.º 1 está abierto · El sobre N.º 2 se abre en ${formatCountdown(nextDiff, false)}`;
      return;
    }

    // Caso 3: Entre el 2 y el 23 de diciembre (buscar siguiente sobre bloqueado)
    dom.heroStatusCard.classList.remove("is-birthday");
    let nextLockedDay = null;
    for (let d = 2; d <= TOTAL_DAYS; d++) {
      if (nowMs < unlockTimestamps[d]) {
        nextLockedDay = d;
        break;
      }
    }

    if (nextLockedDay !== null) {
      const diff = unlockTimestamps[nextLockedDay] - nowMs;
      dom.heroStatusLabel.textContent = `Próximo sobre (${nextLockedDay} de diciembre) · Hora de Lima`;
      dom.heroStatusMain.textContent = formatCountdown(diff, false);
      const parts = getPartsInTimeZone(nowMs, TIME_ZONE);
      dom.heroStatusSub.textContent = `La carta de hoy (${parts.day} dic) ya está disponible abajo`;
    } else {
      // Caso 4: 24 de diciembre o posterior (todos los sobres abiertos)
      dom.heroStatusCard.classList.add("is-birthday");
      dom.heroStatusLabel.textContent = "Calendario completo · 1 al 24 de diciembre";
      dom.heroStatusMain.textContent = `Los 24 sobres son tuyos, ${RECIPIENT}`;
      dom.heroStatusSub.textContent = "Puedes releer cada carta cuantas veces quieras.";
    }
  }

  /* ==========================================================================
     6. INTERACCIÓN CON SOBRES BLOQUEADOS Y ABIERTOS
     ========================================================================== */

  function handleCardClick(day, cardEl) {
    const nowMs = getNowMs();
    if (!isDayUnlocked(day, nowMs)) {
      cardEl.classList.remove("is-shaking");
      // Forzar reflow para reiniciar animación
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
        : ["Todavía falta un poquito para abrir este sobre, mi amor."];

    const msg = messages[(day + Math.floor(nowMs / 10000)) % messages.length];

    state.lockedToastDay = day;
    dom.lockedToastDay.textContent =
      day === 1
        ? `Sobre principal · 1 de diciembre (00:00)`
        : `Sobre del ${day} de diciembre (00:00)`;
    dom.lockedToastMessage.textContent = msg;
    dom.lockedToastCountdown.textContent = formatCountdown(
      unlockTimestamps[day] - nowMs,
      false
    );
    dom.lockedToast.hidden = false;

    if (state.lockedToastTimerId) clearTimeout(state.lockedToastTimerId);
    state.lockedToastTimerId = setTimeout(() => {
      hideLockedToast();
    }, 6500);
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
     7. MODAL DE LECTURA, PARSEO DE CONTENIDO Y SECCIÓN DE AMIGOS (DÍA 1)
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
    const paragraphs = parseParagraphs(mensaje);
    paragraphs.forEach((text) => {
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
        ? "Canción dedicada · Spotify"
        : isYouTube
          ? "Canción dedicada · YouTube"
          : "Canción dedicada";
    }

    titleEl.textContent =
      rawTitle && String(rawTitle).trim()
        ? String(rawTitle).trim()
        : isSpotify
          ? "Abrir canción en Spotify"
          : isYouTube
            ? "Escuchar canción en YouTube"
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
            title="Reproductor de Spotify">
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

    // Marcar como leída en localStorage y refrescar estado de las tarjetas
    markDayAsRead(day);
    renderCalendarGrid();

    // Poblar encabezado y contenido de la carta principal
    dom.modalDateBadge.textContent = `${day} de diciembre · ${TARGET_YEAR}`;
    dom.modalKicker.textContent =
      day === 1
        ? letter.etiquetaEspecial || `Sobre N.º 01 · Feliz cumpleaños, ${RECIPIENT}`
        : `Sobre N.º ${String(day).padStart(2, "0")} de ${TOTAL_DAYS}`;

    dom.modalTitle.textContent = letter.titulo || `Carta del ${day} de diciembre`;
    renderBodyParagraphs(dom.modalBody, letter.mensaje);
    dom.modalAuthor.textContent = letter.autor || CONFIG.remitentePrincipal || "Con amor";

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

    // Configurar experiencia especial del Día 1 (Cumpleaños + Amigos)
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

    // Botones inferior Día Anterior / Siguiente Día (solo si están desbloqueados)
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

    // Mostrar modal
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
      dom.envelopeAnimNum.textContent = String(day);

      requestAnimationFrame(() => {
        setTimeout(() => {
          dom.envelopeAnim.classList.add("is-opening");
        }, 40);
      });

      setTimeout(() => {
        dom.envelopeStage.hidden = true;
        dom.letterSheet.hidden = false;
        dom.modalScroll.scrollTop = 0;
        if (isBirthdayDay) launchBirthdayConfetti();
      }, 760);
    } else {
      dom.envelopeStage.hidden = true;
      dom.letterSheet.hidden = false;
      if (isBirthdayDay) launchBirthdayConfetti();
    }
  }

  function closeLetterModal() {
    dom.modal.hidden = true;
    document.body.classList.remove("modal-open");
    // Limpiar iframe de Spotify al cerrar para detener audio si estaba sonando
    dom.modalSpotifyEmbed.innerHTML = "";
    state.currentModalDay = null;
  }

  /* --- SECCIÓN DE AMIGOS DEL DÍA 1 --- */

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

      const card = document.createElement("button");
      card.type = "button";
      card.className = "friend-envelope-card";
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <div class="friend-envelope-card__avatar" aria-hidden="true">${escapeHtml(initial)}</div>
        <div class="friend-envelope-card__info">
          <div class="friend-envelope-card__author">
            <span>${escapeHtml(friend.autor || "Amigo/a")}</span>
            ${
              friend.relacion
                ? `<span class="friend-envelope-card__rel">· ${escapeHtml(friend.relacion)}</span>`
                : ""
            }
          </div>
          <p class="friend-envelope-card__title">“${escapeHtml(friend.titulo || "Feliz cumpleaños")}”</p>
        </div>
        <span class="friend-envelope-card__status">${isRead ? "Leída ✓" : "Abrir →"}</span>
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

    dom.friendReaderCounter.textContent = `Sobre ${index + 1} de ${FRIEND_LETTERS.length}`;
    dom.friendRelation.textContent = friend.relacion
      ? `${friend.autor} · ${friend.relacion}`
      : `Mensaje de ${friend.autor || "amistad"}`;
    dom.friendTitle.textContent = friend.titulo || `¡Feliz cumpleaños, ${RECIPIENT}!`;
    renderBodyParagraphs(dom.friendBody, friend.mensaje);
    dom.friendAuthor.textContent = `Con cariño, ${friend.autor || ""}`;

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
     8. CONFETI SUTIL Y ELEGANTE (TONOS DORADO, MARFIL Y BORGOÑA ROSADO)
     ========================================================================== */

  let confettiAnimId = null;

  function launchBirthdayConfetti() {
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
      "#CDA85F", // Dorado antiguo
      "#E5D1A7", // Champán suave
      "#782034", // Borgoña profundo
      "#A84258", // Rosa vino cálido
      "#FFF8EB"  // Marfil luminoso
    ];

    const count = Math.min(75, Math.max(42, Math.floor(window.innerWidth / 16)));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.35,
      w: 5 + Math.random() * 5,
      h: 3 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 1.3,
      vy: 1.3 + Math.random() * 2.1,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      sway: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.92
    }));

    const startTime = performance.now();
    const duration = 4400;

    function frame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let active = 0;
      for (const p of particles) {
        p.sway += 0.035;
        p.x += p.vx + Math.sin(p.sway) * 0.55;
        p.y += p.vy;
        p.rot += p.vRot;

        if (elapsed > duration * 0.65) {
          p.alpha = Math.max(0, p.alpha - 0.018);
        }

        if (p.y < window.innerHeight + 30 && p.alpha > 0.02) {
          active++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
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
     9. EVENTOS Y ATAJOS DE TECLADO
     ========================================================================== */

  function bindEvents() {
    // Filtros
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

    // Cerrar toast de casilla bloqueada
    dom.lockedToastClose.addEventListener("click", hideLockedToast);

    // Cerrar modal
    dom.modalCloseBtn.addEventListener("click", closeLetterModal);
    dom.bottomCloseBtn.addEventListener("click", closeLetterModal);
    dom.modalBackdrop.addEventListener("click", closeLetterModal);

    // Confeti manual en Día 1
    dom.replayConfettiBtn.addEventListener("click", launchBirthdayConfetti);

    // Pestañas Día 1
    dom.tabMainLetter.addEventListener("click", () => switchDay1View("main"));
    dom.tabFriendsLetters.addEventListener("click", () => switchDay1View("friends"));
    dom.goToFriendsBtn.addEventListener("click", () => switchDay1View("friends"));

    // Navegación dentro de cartas de amigos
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

    // Navegación entre días desbloqueados en el pie del modal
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

    // Botón reiniciar estado de lectura (en barra de vista previa)
    if (dom.resetReadBtn) {
      dom.resetReadBtn.addEventListener("click", () => {
        state.readDays.clear();
        state.readFriends.clear();
        try {
          localStorage.removeItem(STORAGE_KEY_DAYS);
          localStorage.removeItem(STORAGE_KEY_FRIENDS);
          localStorage.removeItem("diciembre_contigo_ivone_read_days_v1");
          localStorage.removeItem("diciembre_contigo_ivone_read_friends_v1");
        } catch (_) {}
        renderCalendarGrid();
      });
    }

    // Tecla Escape para cerrar modal o aviso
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
     10. INICIALIZACIÓN
     ========================================================================== */

  initStaticContent();
  bindEvents();
  renderCalendarGrid();
  tickClocks();
  setInterval(tickClocks, 1000);
})();
