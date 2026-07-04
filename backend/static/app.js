// Progressive enhancement for the staged search -> result -> email -> inbox flow.
(function () {
  "use strict";

  let turnstileToken = "";
  window.onTurnstile = function (token) {
    turnstileToken = token;
  };

  const DOW = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS_SHORT = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  // "YYYY-MM-DD" -> "Tue, Apr 8" (parsed as local to avoid timezone drift).
  function formatShortDate(iso) {
    const parts = (iso || "").split("-");
    if (parts.length !== 3) return "";
    const dt = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    return DOW_SHORT[dt.getDay()] + ", " + MONTHS_SHORT[+parts[1] - 1] + " " + +parts[2];
  }

  // Whole days from local midnight today to the given "YYYY-MM-DD" (null if unparseable).
  function daysUntil(iso) {
    const parts = (iso || "").split("-");
    if (parts.length !== 3) return null;
    const target = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / 86400000);
  }

  // 0 -> "today", 1 -> "tomorrow", else "in 32d".
  function countdownLabel(iso) {
    const days = daysUntil(iso);
    if (days === null || days < 0) return "";
    if (days === 0) return "Next sweep today";
    if (days === 1) return "Next sweep tomorrow";
    return "Next sweep in " + days + "d";
  }

  const views = document.querySelectorAll("[data-view]");
  function showView(name) {
    views.forEach(function (v) {
      v.hidden = v.id !== "view-" + name;
    });
    window.scrollTo(0, 0);
  }

  document.querySelectorAll("[data-go]").forEach(function (el) {
    el.addEventListener("click", function () {
      showView(el.getAttribute("data-go"));
    });
  });

  // Header nav. Only intercept "How it works" if a page still provides that
  // anchor; otherwise normal links handle navigation.
  const navHow = document.getElementById("nav-how");
  if (navHow) {
    navHow.addEventListener("click", function (e) {
      const target = document.getElementById("how-it-works");
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // Hero map: a calm stylized vector illustration that crossfades through three
  // real Chicago sweep areas. Each scene is hand-placed to read as that
  // neighborhood (its river/lake, parks, street lattice, named arterials, the
  // highlighted swept zone, the sweep route, and a star pin). Not a tile map —
  // the real Leaflet maps are reserved for the search result + confirm pages.
  //
  // Coordinate space matches the SVG viewBox: 0 0 600 420.
  const HERO_SCENES = [
    {
      // River North: the Chicago River sweeps down the west side and bends east
      // along Wacker, with a dense street grid (Grand, Kinzie, Wells, LaSalle) to
      // the east. The swept section is a block of streets east of the river.
      ward: "42",
      water: [
        {
          kind: "line",
          d: "M130 -20 C150 80 152 180 162 260 C170 318 205 348 275 352 C405 356 525 356 625 356",
          w: 30,
        },
      ],
      parks: [{ x: 60, y: 300, w: 44, h: 30, r: 8 }],
      grid: [
        "M40 0 L40 420", "M80 0 L80 420", "M120 0 L120 420", "M160 0 L160 420",
        "M200 0 L200 420", "M240 0 L240 420", "M280 0 L280 420", "M320 0 L320 420",
        "M360 0 L360 420", "M400 0 L400 420", "M440 0 L440 420", "M480 0 L480 420",
        "M520 0 L520 420", "M560 0 L560 420",
        "M0 30 L600 30", "M0 70 L600 70", "M0 110 L600 110", "M0 150 L600 150",
        "M0 230 L600 230", "M0 270 L600 270", "M0 310 L600 310", "M0 350 L600 350",
        "M0 390 L600 390",
      ],
      arterials: [
        "M0 190 L600 190",
        "M380 0 L380 420",
        "M500 0 L500 420",
      ],
      zone: "M240 150 L480 150 L480 310 L320 310 L320 230 L240 230 Z",
      route: { d: "M380 160 L380 300" },
      pin: { x: 380, y: 190 },
      labels: [
        { x: 486, y: 184, text: "GRAND AVE" },
        { x: 372, y: 142, text: "WELLS ST", angle: -90 },
        { x: 128, y: 150, text: "CHICAGO RIVER", angle: 64 },
      ],
    },
    {
      // West Loop: the Kennedy/Dan Ryan (I-90/94) runs down the west edge, the
      // Chicago River's south branch runs down the east with Wacker Dr beside it,
      // and a dense Madison/Clinton grid sits between. The section is west of the river.
      ward: "27",
      water: [
        { kind: "road", d: "M140 -20 C136 120 142 250 158 440", w: 44 },
        { kind: "line", d: "M470 -20 C460 120 478 250 466 440", w: 30 },
      ],
      parks: [{ x: 300, y: 358, w: 50, h: 26, r: 8 }],
      grid: [
        "M40 0 L40 420", "M120 0 L120 420", "M160 0 L160 420", "M200 0 L200 420",
        "M280 0 L280 420", "M320 0 L320 420", "M360 0 L360 420", "M400 0 L400 420",
        "M480 0 L480 420", "M520 0 L520 420", "M560 0 L560 420",
        "M0 30 L600 30", "M0 70 L600 70", "M0 110 L600 110", "M0 150 L600 150",
        "M0 230 L600 230", "M0 310 L600 310", "M0 350 L600 350", "M0 390 L600 390",
      ],
      arterials: [
        "M0 190 L455 190",
        "M0 270 L455 270",
        "M80 0 L80 420",
        "M240 0 L240 420",
        "M440 0 L440 420",
      ],
      zone: "M220 150 L440 150 L440 270 L340 270 L340 330 L220 330 Z",
      route: { d: "M250 190 L420 190" },
      pin: { x: 330, y: 190 },
      labels: [
        { x: 24, y: 184, text: "MADISON ST" },
        { x: 432, y: 348, text: "WACKER DR", angle: -90 },
        { x: 118, y: 132, text: "I-90/94", angle: -86 },
      ],
    },
    {
      // Lincoln Park: Lake Michigan fills the east with Lincoln Park's green
      // against the shore and Lake Shore Dr curving along it; a dense Clark St /
      // Fullerton Ave grid sits to the west. The section is blocks west of the park.
      ward: "43",
      water: [
        { kind: "fill", d: "M520 0 L600 0 L600 420 L516 420 Q500 210 520 0 Z" },
      ],
      parks: [{ x: 424, y: 8, w: 92, h: 404, r: 20 }],
      grid: [
        "M60 0 L60 420", "M100 0 L100 420", "M140 0 L140 420", "M180 0 L180 420",
        "M220 0 L220 420", "M260 0 L260 420", "M330 0 L330 420", "M370 0 L370 420",
        "M0 60 L420 60", "M0 100 L420 100", "M0 140 L420 140",
        "M0 240 L420 240", "M0 280 L420 280", "M0 320 L420 320", "M0 360 L420 360",
      ],
      arterials: [
        "M0 200 L420 200",
        "M290 0 L290 420",
        "M512 -10 C492 130 486 280 500 430",
      ],
      zone: "M140 200 L260 200 L260 140 L370 140 L370 320 L140 320 Z",
      route: { d: "M290 160 L290 300" },
      pin: { x: 290, y: 200 },
      labels: [
        { x: 282, y: 132, text: "CLARK ST", angle: -90 },
        { x: 24, y: 194, text: "FULLERTON AVE" },
        { x: 520, y: 120, text: "LAKE SHORE DR", angle: 80 },
      ],
    },
  ];

  const SVGNS = "http://www.w3.org/2000/svg";
  function svgEl(name, attrs) {
    const el = document.createElementNS(SVGNS, name);
    for (const k in attrs) {
      if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    return el;
  }

  function renderScene(wrap, scene) {
    const layer = function (name) {
      return wrap.querySelector('[data-layer="' + name + '"]');
    };
    const clear = function (el) {
      while (el && el.firstChild) el.removeChild(el.firstChild);
    };

    const water = layer("water");
    const parks = layer("parks");
    const grid = layer("grid");
    const arterials = layer("arterials");
    const zone = layer("zone");
    const route = layer("route");
    const pin = layer("pin");
    const labels = layer("labels");
    [water, parks, grid, arterials, zone, route, pin, labels].forEach(clear);

    (scene.water || []).forEach(function (w) {
      if (w.kind === "fill") {
        water.appendChild(svgEl("path", { d: w.d, class: "is-fill" }));
      } else if (w.kind === "road") {
        water.appendChild(svgEl("path", { d: w.d, class: "is-road", "stroke-width": w.w || 30 }));
      } else {
        water.appendChild(svgEl("path", { d: w.d, class: "is-line", "stroke-width": w.w || 20 }));
      }
    });

    (scene.parks || []).forEach(function (p) {
      parks.appendChild(svgEl("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: p.r || 10 }));
    });

    (scene.grid || []).forEach(function (d) {
      grid.appendChild(svgEl("path", { d: d }));
    });

    (scene.arterials || []).forEach(function (d) {
      arterials.appendChild(svgEl("path", { d: d }));
    });

    if (scene.zone) {
      zone.appendChild(svgEl("path", {
        class: "hero-poly", d: scene.zone,
        "stroke-width": 3.5, "stroke-linejoin": "round",
      }));
    }

    if (scene.route && scene.route.d) {
      const line = svgEl("path", {
        class: "hero-route", d: scene.route.d, fill: "none",
        "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round",
        "stroke-dasharray": "2 14",
      });
      const dash = svgEl("animate", {
        attributeName: "stroke-dashoffset", from: "0", to: "-160",
        dur: "6s", repeatCount: "indefinite",
      });
      line.appendChild(dash);
      route.appendChild(line);

      const sweeper = svgEl("circle", {
        class: "hero-sweeper", r: 6, stroke: "#fff", "stroke-width": 2.5,
      });
      const motion = svgEl("animateMotion", {
        dur: "6s", repeatCount: "indefinite", path: scene.route.d,
      });
      sweeper.appendChild(motion);
      route.appendChild(sweeper);
    }

    if (scene.pin) {
      const g = svgEl("g", { transform: "translate(" + scene.pin.x + "," + scene.pin.y + ")" });
      g.appendChild(svgEl("ellipse", { cx: 0, cy: 26, rx: 16, ry: 5, fill: "rgba(14,34,56,0.18)" }));
      g.appendChild(svgEl("circle", { class: "hero-pin-disc", cx: 0, cy: 0, r: 22, "stroke-width": 3 }));
      g.appendChild(svgEl("path", {
        class: "hero-pin-star", transform: "translate(-11,-11) scale(0.22)",
        d: "M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z",
      }));
      pin.appendChild(g);
    }

    (scene.labels || []).forEach(function (lab) {
      const t = svgEl("text", {
        class: "hero-street", x: lab.x, y: lab.y,
        "font-size": 13, "font-weight": 600, "letter-spacing": "0.04em",
      });
      if (lab.angle) t.setAttribute("transform", "rotate(" + lab.angle + " " + lab.x + " " + lab.y + ")");
      t.textContent = lab.text;
      labels.appendChild(t);
    });
  }

  function initHeroMap() {
    const wrap = document.getElementById("hero-map");
    if (!wrap) return;
    const wardEl = wrap.querySelector("[data-ward-label]");

    let i = 0;
    function apply() {
      const scene = HERO_SCENES[i];
      if (wardEl) wardEl.textContent = "Ward " + scene.ward;
      renderScene(wrap, scene);
    }
    apply();

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(function () {
      i = (i + 1) % HERO_SCENES.length;
      wrap.classList.add("is-fading");
      setTimeout(function () {
        apply();
        wrap.classList.remove("is-fading");
      }, 360);
    }, 4600);
  }
  initHeroMap();

  // Result map: created lazily, reused across searches.
  let resultMap = null;
  function ensureResultMap() {
    if (resultMap) return resultMap;
    const el = document.getElementById("result-map-canvas");
    if (!el || !window.SweepMaps || !window.L) return null;
    resultMap = window.SweepMaps.create(el, { interactive: true });
    return resultMap;
  }

  function initFindPreviewMap() {
    const el = document.getElementById("find-map-canvas");
    if (!el || !window.SweepMaps || !window.L) return;
    const previewMap = window.SweepMaps.create(el, {
      interactive: false,
      center: [41.881, -87.618],
      zoom: 13,
    });
    setTimeout(function () {
      previewMap.invalidate();
    }, 60);
    setTimeout(function () {
      previewMap.invalidate();
    }, 300);
  }
  initFindPreviewMap();

  async function postJSON(url, body) {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await resp.json().catch(function () {
      return {};
    });
    return { ok: resp.ok, data };
  }

  function show(el) {
    if (el) el.hidden = false;
  }
  function hide(el) {
    if (el) el.hidden = true;
  }

  // --- DOM refs ---
  const searchForm = document.getElementById("search-form");
  const searchError = document.getElementById("search-error");
  const searchBtn = document.getElementById("search-btn");
  const resultHeading = document.getElementById("result-heading");
  const resultCountdown = document.getElementById("result-countdown");
  const resultCountdownLabel = document.getElementById("result-countdown-label");
  const resultAddress = document.getElementById("result-address");
  const resultDates = document.getElementById("result-dates");
  const resultNoDates = document.getElementById("result-no-dates");
  const resultMapLabel = document.querySelector("#result-map [data-ward-label]");
  const toEmail = document.getElementById("to-email");
  const toEmailLabel = document.getElementById("to-email-label");
  const emailWardNum = document.getElementById("email-ward-num");
  const notifyCard = document.getElementById("notify-card");
  const notifyTabs = document.querySelectorAll("[data-notify-tab]");
  const notifyPanels = document.querySelectorAll("[data-notify-panel]");
  const downloadIcs = document.getElementById("download-ics");
  const downloadIcsLabel = document.getElementById("download-ics-label");
  const wardInput = document.getElementById("ward");
  const sectionInput = document.getElementById("section");
  const subscribeForm = document.getElementById("subscribe-form");
  const emailField = document.getElementById("email-field");
  const emailError = document.getElementById("email-error");
  const inboxEmail = document.getElementById("inbox-email");
  const inboxWaiting = document.getElementById("inbox-waiting");
  const inboxContinue = document.getElementById("inbox-continue");
  const inboxContinueLink = document.getElementById("inbox-continue-link");
  let currentResult = null;
  let currentDates = [];
  let currentSeasonDates = [];

  function activateNotifyTab(name) {
    notifyTabs.forEach(function (tab) {
      const active = tab.getAttribute("data-notify-tab") === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    notifyPanels.forEach(function (panel) {
      const active = panel.getAttribute("data-notify-panel") === name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  notifyTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateNotifyTab(tab.getAttribute("data-notify-tab"));
    });
  });

  function compactDate(iso) {
    return (iso || "").replace(/-/g, "");
  }

  function nextCompactDate(iso) {
    const parts = (iso || "").split("-");
    if (parts.length !== 3) return "";
    const dt = new Date(+parts[0], +parts[1] - 1, +parts[2] + 1);
    const y = String(dt.getFullYear());
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return y + m + d;
  }

  function escapeIcsText(value) {
    return String(value || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function downloadCalendarFile() {
    if (!currentSeasonDates.length || !currentResult) return;
    const wardLabel = "Ward " + currentResult.ward;
    const address = currentResult.matched_address || "Your Chicago address";
    const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sweep Dreams//Street Sweeping//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Sweep Dreams " + escapeIcsText(wardLabel),
    ];
    currentSeasonDates.forEach(function (d, i) {
      const start = compactDate(d.iso);
      const end = nextCompactDate(d.iso);
      if (!start || !end) return;
      lines.push(
        "BEGIN:VEVENT",
        "UID:sweepdreams-" + wardLabel.toLowerCase().replace(/\s+/g, "-") + "-" + start + "-" + i + "@sweepdreams.local",
        "DTSTAMP:" + now,
        "DTSTART;VALUE=DATE:" + start,
        "DTEND;VALUE=DATE:" + end,
        "SUMMARY:" + escapeIcsText("Street sweeping in " + wardLabel),
        "DESCRIPTION:" + escapeIcsText("Street sweeping near " + address + ". Sweep Dreams has your back."),
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");

    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sweep-dreams-" + wardLabel.toLowerCase().replace(/\s+/g, "-") + ".ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  if (downloadIcs) {
    downloadIcs.addEventListener("click", downloadCalendarFile);
  }

  function updateCalendarDownload() {
    if (!downloadIcs || !downloadIcsLabel) return;
    const count = currentSeasonDates.length;
    downloadIcs.disabled = count === 0;
    downloadIcsLabel.textContent = count ? "Download season calendar" : "No dates to download yet";
  }

  // --- wait for the email confirmation click, then advance to the payoff ---
  let statusPollTimer = null;
  function goToPayoff(token) {
    window.location.href = "/done?token=" + encodeURIComponent(token);
  }
  function startStatusPolling(token) {
    if (!token) return;
    // Surface a manual continue link as a fallback (e.g. confirmed on another device).
    if (inboxContinueLink) inboxContinueLink.href = "/done?token=" + encodeURIComponent(token);

    const startedAt = Date.now();
    const MAX_MS = 15 * 60 * 1000; // stop polling after 15 minutes
    if (statusPollTimer) clearInterval(statusPollTimer);
    statusPollTimer = setInterval(function () {
      if (Date.now() - startedAt > MAX_MS) {
        clearInterval(statusPollTimer);
        if (inboxWaiting) inboxWaiting.hidden = true;
        if (inboxContinue) inboxContinue.hidden = false;
        return;
      }
      fetch("/api/status?token=" + encodeURIComponent(token))
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .then(function (data) {
          if (data && data.status === "confirmed") {
            clearInterval(statusPollTimer);
            goToPayoff(token);
          }
        })
        .catch(function () {
          /* transient network errors: keep polling */
        });
    }, 3000);
  }
  // If the tab regains focus (user came back from their email), check right away.
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && statusPollTimer && inboxContinueLink && inboxContinueLink.href) {
      const m = inboxContinueLink.href.match(/token=([^&]+)/);
      if (!m) return;
      fetch("/api/status?token=" + m[1])
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .then(function (data) {
          if (data && data.status === "confirmed") {
            clearInterval(statusPollTimer);
            window.location.href = inboxContinueLink.href;
          }
        })
        .catch(function () {});
    }
  });

  // --- address autocomplete ---
  const addressInput = document.getElementById("address");
  const suggestList = document.getElementById("suggestions");
  const MAP_PIN_SVG =
    '<span class="icon" style="width:16px;height:16px">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>';
  let suggestTimer = null;
  let suggestSeq = 0;
  let suggestItems = [];
  let activeIndex = -1;

  function clearSuggestions() {
    if (!suggestList) return;
    suggestList.innerHTML = "";
    suggestList.hidden = true;
    suggestItems = [];
    activeIndex = -1;
    if (addressInput) addressInput.setAttribute("aria-expanded", "false");
  }

  function setActive(idx) {
    activeIndex = idx;
    const children = suggestList.children;
    for (let i = 0; i < children.length; i++) {
      children[i].classList.toggle("is-active", i === idx);
    }
  }

  function selectSuggestion(idx) {
    const addr = suggestItems[idx];
    if (addr == null || !addressInput) return;
    addressInput.value = addr;
    clearSuggestions();
    if (searchForm) {
      if (searchForm.requestSubmit) searchForm.requestSubmit();
      else searchForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  }

  function renderSuggestions(list) {
    if (!suggestList) return;
    suggestList.innerHTML = "";
    suggestItems = (list || []).slice(0, 5);
    activeIndex = -1;
    if (!suggestItems.length) {
      clearSuggestions();
      return;
    }
    suggestItems.forEach(function (addr, idx) {
      const li = document.createElement("li");
      li.className = "suggest-item";
      li.setAttribute("role", "option");
      li.innerHTML = MAP_PIN_SVG;
      const textSpan = document.createElement("span");
      textSpan.className = "suggest-text";
      textSpan.textContent = addr;
      li.appendChild(textSpan);
      // Use mousedown so selection fires before the input's blur handler.
      li.addEventListener("mousedown", function (e) {
        e.preventDefault();
        selectSuggestion(idx);
      });
      li.addEventListener("mousemove", function () {
        setActive(idx);
      });
      suggestList.appendChild(li);
    });
    suggestList.hidden = false;
    if (addressInput) addressInput.setAttribute("aria-expanded", "true");
  }

  if (addressInput && suggestList) {
    addressInput.addEventListener("input", function () {
      const q = addressInput.value.trim();
      if (suggestTimer) clearTimeout(suggestTimer);
      if (q.length < 4) {
        clearSuggestions();
        return;
      }
      suggestTimer = setTimeout(function () {
        const seq = ++suggestSeq;
        fetch("/api/suggest?q=" + encodeURIComponent(q))
          .then(function (r) {
            return r.json();
          })
          .then(function (data) {
            if (seq !== suggestSeq) return; // ignore stale responses
            renderSuggestions(data && data.suggestions);
          })
          .catch(function () {
            /* network errors leave the dropdown closed */
          });
      }, 250);
    });

    addressInput.addEventListener("keydown", function (e) {
      if (suggestList.hidden || !suggestItems.length) return; // let Enter submit normally
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((activeIndex + 1) % suggestItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((activeIndex - 1 + suggestItems.length) % suggestItems.length);
      } else if (e.key === "Enter") {
        if (activeIndex >= 0) {
          e.preventDefault();
          selectSuggestion(activeIndex);
        }
      } else if (e.key === "Escape") {
        clearSuggestions();
      }
    });

    addressInput.addEventListener("blur", function () {
      // Delay so a click/mousedown on a suggestion registers first.
      setTimeout(clearSuggestions, 150);
    });
  }

  function buildSweepRow(d, soon) {
    const li = document.createElement("li");
    li.className = "sweep-row" + (soon ? " sweep-row--soon" : "");

    // ISO is YYYY-MM-DD; parse as local to avoid timezone drift.
    const parts = (d.iso || "").split("-");
    let dow = "";
    let dayNum = "";
    let month = "";
    if (parts.length === 3) {
      const dt = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      dow = DOW[dt.getDay()];
      dayNum = String(+parts[2]);
      month = MONTHS[+parts[1] - 1];
    }

    const box = document.createElement("div");
    box.className = "sweep-row__date";
    box.innerHTML =
      '<div class="sweep-row__dow">' + dow + '</div>' +
      '<div class="sweep-row__day">' + dayNum + "</div>";

    const main = document.createElement("div");
    main.className = "sweep-row__main";
    main.innerHTML =
      '<div class="sweep-row__primary">' + (month || d.label || "") + "</div>" +
      '<div class="sweep-row__secondary">Street sweeping</div>';

    li.appendChild(box);
    li.appendChild(main);

    if (soon) {
      const badge = document.createElement("span");
      badge.className = "badge badge--alert";
      badge.textContent = "Next up";
      li.appendChild(badge);
    }
    return li;
  }

  // The live search/result flow only runs when the result view exists.
  const isFindFlow = !!document.getElementById("view-result");

  if (searchForm && isFindFlow) {
    searchForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      clearSuggestions();
      hide(searchError);
      searchBtn.disabled = true;
      const address = document.getElementById("address").value;
      const { ok, data } = await postJSON("/api/search", { address });
      searchBtn.disabled = false;
      if (!ok) {
        searchError.textContent = data.error || "Something went wrong.";
        show(searchError);
        return;
      }

      currentResult = data;
      currentDates = data.upcoming_dates || [];
      currentSeasonDates = data.season_dates || currentDates;
      updateCalendarDownload();

      const wardLabel = "Ward " + data.ward;
      if (resultHeading) resultHeading.textContent = wardLabel;
      if (resultMapLabel) resultMapLabel.textContent = wardLabel;
      if (emailWardNum) emailWardNum.textContent = wardLabel;
      if (toEmailLabel) toEmailLabel.textContent = "Get alerts before sweeps in " + wardLabel;
      if (resultAddress) resultAddress.textContent = data.matched_address || "";
      if (wardInput) wardInput.value = data.ward;
      if (sectionInput) sectionInput.value = data.section;

      resultDates.innerHTML = "";
      const dates = currentDates;
      if (resultCountdownLabel && resultCountdown) {
        const label = dates.length ? countdownLabel(dates[0].iso) : "";
        if (label) {
          resultCountdownLabel.textContent = label;
          resultCountdown.hidden = false;
        } else {
          resultCountdown.hidden = true;
        }
      }
      if (dates.length) {
        hide(resultNoDates);
        dates.forEach(function (d, i) {
          resultDates.appendChild(buildSweepRow(d, i === 0));
        });
      } else {
        show(resultNoDates);
      }

      showView("result");

      // Draw the real ward/section + address pin. Leaflet needs invalidateSize()
      // because the map container was hidden until showView() above.
      const rmap = ensureResultMap();
      if (rmap) {
        rmap.invalidate();
        rmap.setZone({ geometry: data.geometry, bounds: data.bounds, point: data.point });
        setTimeout(function () {
          rmap.invalidate();
          rmap.setZone({ geometry: data.geometry, bounds: data.bounds, point: data.point });
        }, 60);
      }
    });

    // Prefill from ?q=..., then drop the address from the URL so it isn't
    // shareable or persisted.
    const initialQuery = new URLSearchParams(window.location.search).get("q");
    if (initialQuery && addressInput) {
      addressInput.value = initialQuery.trim();
      window.history.replaceState({}, "", window.location.pathname);
      if (searchForm.requestSubmit) searchForm.requestSubmit();
      else searchForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  }

  if (toEmail) {
    toEmail.addEventListener("click", function () {
      activateNotifyTab("email");
      if (notifyCard) notifyCard.scrollIntoView({ behavior: "smooth", block: "start" });
      const el = document.getElementById("email");
      if (el) setTimeout(function () { el.focus(); }, 260);
    });
  }

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      hide(emailError);
      if (emailField) emailField.classList.remove("field--error");

      const emailValue = document.getElementById("email").value;
      const daysEl = subscribeForm.querySelector("input[name=days_before]:checked");
      const body = {
        email: emailValue,
        ward: wardInput.value,
        section: sectionInput.value,
        days_before: daysEl ? daysEl.value : "1",
        website: document.getElementById("website").value,
        turnstile_token: turnstileToken,
      };
      const { ok, data } = await postJSON("/api/subscribe", body);
      if (!ok) {
        if (emailField) emailField.classList.add("field--error");
        emailError.textContent = data.error || "Something went wrong.";
        show(emailError);
        return;
      }

      // Already-confirmed (zone change): go straight to the payoff.
      if (data.status === "confirmed" && data.status_token) {
        goToPayoff(data.status_token);
        return;
      }

      // New signup: show the waiting screen and poll until the email is clicked.
      if (inboxEmail) inboxEmail.textContent = emailValue;
      if (inboxWaiting) inboxWaiting.hidden = false;
      if (inboxContinue) inboxContinue.hidden = true;
      showView("inbox");
      startStatusPolling(data.status_token);
    });
  }
})();
