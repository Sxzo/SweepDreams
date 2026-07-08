(function () {
  "use strict";

  const stage = document.querySelector("[data-slice-stage]");
  if (!stage) return;

  const ticketWrap = stage.querySelector("[data-slice-ticket]");
  const resetButton = document.querySelector("[data-slice-reset]");
  const message = stage.querySelector("[data-slice-message]");
  const canvas = stage.querySelector("[data-slice-canvas]");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MIN_SLICES = 3;
  const completionMessages = [
    {
      title: "Nice cut.",
      body: "$60.00 never stood a chance.",
    },
    {
      title: "Ticket, handled.",
      body: "The notice has left the ward.",
    },
    {
      title: "Clean getaway.",
      body: "Your wallet remains unswept.",
    },
    {
      title: "Paperwork confetti.",
      body: "Chicago bureaucracy, reduced to scraps.",
    },
    {
      title: "No fine today.",
      body: "A tiny civic victory.",
    },
    {
      title: "That'll do.",
      body: "The curb owes you one.",
    },
  ];

  let pointerId = null;
  let trail = [];
  let slashFrames = [];
  let sliceCount = 0;
  let sliceArmed = true;
  let pieces = [];
  let originalTicketHTML = ticketWrap ? ticketWrap.innerHTML : "";
  let lastMessageIndex = -1;

  function localPoint(event) {
    const rect = stage.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      t: performance.now(),
    };
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawSlashes() {
    if (!ctx || !canvas) return;
    const now = performance.now();
    const rect = stage.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    slashFrames = slashFrames.filter(function (slash) {
      return now - slash.t < 360;
    });

    slashFrames.forEach(function (slash) {
      const age = (now - slash.t) / 360;
      ctx.globalAlpha = 1 - age;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#41b6e6";
      ctx.lineWidth = 9 - age * 5;
      ctx.shadowColor = "rgba(65, 182, 230, 0.28)";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(slash.a.x, slash.a.y);
      ctx.lineTo(slash.b.x, slash.b.y);
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(slash.a.x, slash.a.y);
      ctx.lineTo(slash.b.x, slash.b.y);
      ctx.stroke();
    });

    ctx.globalAlpha = 1;
    if (slashFrames.length) requestAnimationFrame(drawSlashes);
  }

  function distance(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function lineIntersectsRect(a, b, rect) {
    const insideA = a.x >= rect.left && a.x <= rect.right && a.y >= rect.top && a.y <= rect.bottom;
    const insideB = b.x >= rect.left && b.x <= rect.right && b.y >= rect.top && b.y <= rect.bottom;
    if (insideA || insideB) return true;

    return [
      [{ x: rect.left, y: rect.top }, { x: rect.right, y: rect.top }],
      [{ x: rect.right, y: rect.top }, { x: rect.right, y: rect.bottom }],
      [{ x: rect.right, y: rect.bottom }, { x: rect.left, y: rect.bottom }],
      [{ x: rect.left, y: rect.bottom }, { x: rect.left, y: rect.top }],
    ].some(function (edge) {
      return segmentsIntersect(a, b, edge[0], edge[1]);
    });
  }

  function segmentsIntersect(a, b, c, d) {
    function ccw(p1, p2, p3) {
      return (p3.y - p1.y) * (p2.x - p1.x) > (p2.y - p1.y) * (p3.x - p1.x);
    }
    return ccw(a, c, d) !== ccw(b, c, d) && ccw(a, b, c) !== ccw(a, b, d);
  }

  function ticketRectInStage() {
    const stageRect = stage.getBoundingClientRect();
    const ticketRect = ticketWrap.getBoundingClientRect();
    return {
      left: ticketRect.left - stageRect.left,
      top: ticketRect.top - stageRect.top,
      right: ticketRect.right - stageRect.left,
      bottom: ticketRect.bottom - stageRect.top,
      width: ticketRect.width,
      height: ticketRect.height,
    };
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function polygon(points, ticketRect) {
    return "polygon(" + points.map(function (p) {
      return clamp((p.x / ticketRect.width) * 100, 0, 100).toFixed(2) + "% " +
        clamp((p.y / ticketRect.height) * 100, 0, 100).toFixed(2) + "%";
    }).join(", ") + ")";
  }

  function currentTicketNode() {
    const liveTicket = ticketWrap.querySelector(".ticket");
    if (liveTicket) return liveTicket;

    const source = document.createElement("div");
    source.innerHTML = originalTicketHTML;
    return source.querySelector(".ticket");
  }

  function removeHeldPieces() {
    stage.querySelectorAll(".slice-held-piece").forEach(function (piece) {
      piece.remove();
    });
  }

  function polygonArea(points) {
    let area = 0;
    for (let i = 0; i < points.length; i += 1) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      area += a.x * b.y - b.x * a.y;
    }
    return Math.abs(area) / 2;
  }

  function polygonCenterPoint(points, ticketRect) {
    const center = points.reduce(function (sum, p) {
      return { x: sum.x + p.x, y: sum.y + p.y };
    }, { x: 0, y: 0 });

    return {
      x: ticketRect.left + center.x / points.length,
      y: ticketRect.top + center.y / points.length,
    };
  }

  function ensurePieces(ticketRect) {
    if (pieces.length) return;
    pieces = [{
      points: [
        { x: 0, y: 0 },
        { x: ticketRect.width, y: 0 },
        { x: ticketRect.width, y: ticketRect.height },
        { x: 0, y: ticketRect.height },
      ],
      driftX: 0,
      driftY: 0,
      rotation: 0,
    }];
  }

  function sideOfLine(point, a, b) {
    return (b.x - a.x) * (point.y - a.y) - (b.y - a.y) * (point.x - a.x);
  }

  function lineIntersection(p1, p2, d1, d2) {
    const t = d1 / (d1 - d2);
    return {
      x: p1.x + (p2.x - p1.x) * t,
      y: p1.y + (p2.y - p1.y) * t,
    };
  }

  function clipPolygon(points, a, b, keepPositive) {
    const clipped = [];
    const epsilon = 0.01;

    for (let i = 0; i < points.length; i += 1) {
      const current = points[i];
      const next = points[(i + 1) % points.length];
      const currentDistance = sideOfLine(current, a, b);
      const nextDistance = sideOfLine(next, a, b);
      const currentInside = keepPositive ? currentDistance >= -epsilon : currentDistance <= epsilon;
      const nextInside = keepPositive ? nextDistance >= -epsilon : nextDistance <= epsilon;

      if (currentInside && nextInside) {
        clipped.push(next);
      } else if (currentInside && !nextInside) {
        clipped.push(lineIntersection(current, next, currentDistance, nextDistance));
      } else if (!currentInside && nextInside) {
        clipped.push(lineIntersection(current, next, currentDistance, nextDistance));
        clipped.push(next);
      }
    }

    return clipped.filter(function (point, index, all) {
      const previous = all[index - 1] || all[all.length - 1];
      return !previous || distance(previous, point) > 0.5;
    });
  }

  function splitPiecesBySlice(a, b, ticketRect) {
    const localA = { x: a.x - ticketRect.left, y: a.y - ticketRect.top };
    const localB = { x: b.x - ticketRect.left, y: b.y - ticketRect.top };
    const nextPieces = [];
    let didSplit = false;

    ensurePieces(ticketRect);
    pieces.forEach(function (piece) {
      const positive = clipPolygon(piece.points, localA, localB, true);
      const negative = clipPolygon(piece.points, localA, localB, false);
      const positiveArea = polygonArea(positive);
      const negativeArea = polygonArea(negative);

      if (positive.length >= 3 && negative.length >= 3 && positiveArea > 180 && negativeArea > 180) {
        didSplit = true;
        nextPieces.push({ points: positive, driftX: piece.driftX || 0, driftY: piece.driftY || 0, rotation: piece.rotation || 0 });
        nextPieces.push({ points: negative, driftX: piece.driftX || 0, driftY: piece.driftY || 0, rotation: piece.rotation || 0 });
      } else {
        nextPieces.push(piece);
      }
    });

    return didSplit ? nextPieces : null;
  }

  function renderPieces(nextPieces, a, b, explode) {
    const ticketRect = ticketRectInStage();
    const ticket = currentTicketNode();
    if (!ticket) return;

    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const centerX = ticketRect.left + ticketRect.width / 2;
    const centerY = ticketRect.top + ticketRect.height / 2;

    removeHeldPieces();
    ticketWrap.classList.toggle("is-cut", !explode);
    ticketWrap.classList.toggle("is-sliced", explode);
    if (explode) ticketWrap.innerHTML = "";

    nextPieces.forEach(function (pieceData, index) {
      const piece = document.createElement("div");
      piece.className = explode ? "slice-scrap" : "slice-held-piece";
      piece.style.left = ticketRect.left + "px";
      piece.style.top = ticketRect.top + "px";
      piece.style.width = ticketRect.width + "px";
      piece.style.height = ticketRect.height + "px";
      piece.style.clipPath = polygon(pieceData.points, ticketRect);

      const copy = ticket.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.style.width = ticketRect.width + "px";
      piece.appendChild(copy);
      stage.appendChild(piece);

      const pieceCenter = polygonCenterPoint(pieceData.points, ticketRect);
      const awayX = pieceCenter.x - centerX;
      const awayY = pieceCenter.y - centerY;
      const length = Math.max(1, Math.hypot(awayX, awayY));
      const tangentOffset = index - (nextPieces.length - 1) / 2;
      const spread = explode ? 170 + index * 8 : 18 + sliceCount * 9;
      const driftX = (awayX / length) * spread + Math.cos(angle) * tangentOffset * (explode ? 12 : 3);
      const driftY = (awayY / length) * spread + (explode ? 90 : 0) + Math.sin(angle) * tangentOffset * (explode ? 12 : 3);
      const rotation = (pieceData.rotation || 0) + tangentOffset * (explode ? 9 : 2.5) + (explode ? Math.random() * 12 - 6 : 0);
      const startTransform = "translate3d(" + (pieceData.driftX || 0) + "px," + (pieceData.driftY || 0) + "px,0) rotate(" + (pieceData.rotation || 0) + "deg)";
      const endTransform = "translate3d(" + driftX + "px," + driftY + "px,0) rotate(" + rotation + "deg)";
      piece.style.transform = endTransform;
      pieceData.driftX = driftX;
      pieceData.driftY = driftY;
      pieceData.rotation = rotation;

      if (!reduceMotion && piece.animate) {
        piece.animate(
          [
            { transform: startTransform, opacity: 1 },
            { transform: endTransform, opacity: explode ? 0 : 1 },
          ],
          { duration: explode ? 860 + index * 24 : 260, easing: "cubic-bezier(0.22,0.61,0.36,1)", fill: "both" }
        );
      } else if (explode) {
        piece.style.opacity = "0";
      }
    });

    if (explode) {
      setTimeout(function () {
        stage.querySelectorAll(".slice-scrap").forEach(function (scrap) {
          scrap.remove();
        });
      }, reduceMotion ? 120 : 1300);
    }
  }

  function burstConfetti(point) {
    const colors = ["#41b6e6", "#ba0c2f", "#f4c44a", "#1f8a5b", "#e8531c"];
    const count = reduceMotion ? 0 : 28;
    for (let i = 0; i < count; i += 1) {
      const bit = document.createElement("span");
      bit.className = "slice-confetti";
      bit.style.left = point.x + "px";
      bit.style.top = point.y + "px";
      bit.style.background = colors[i % colors.length];
      stage.appendChild(bit);

      const angle = (Math.PI * 2 * i) / count;
      const radius = 70 + Math.random() * 90;
      const tx = Math.cos(angle) * radius;
      const ty = Math.sin(angle) * radius + 30;
      bit.animate(
        [
          { transform: "translate3d(0,0,0) rotate(0deg)", opacity: 1 },
          { transform: "translate3d(" + tx + "px," + ty + "px,0) rotate(" + (160 + Math.random() * 180) + "deg)", opacity: 0 },
        ],
        { duration: 760 + Math.random() * 260, easing: "cubic-bezier(0.22,0.61,0.36,1)", fill: "forwards" }
      );
      setTimeout(function () {
        bit.remove();
      }, 1100);
    }
  }

  function setCompletionMessage() {
    if (!message || !completionMessages.length) return;

    let nextIndex = Math.floor(Math.random() * completionMessages.length);
    if (completionMessages.length > 1 && nextIndex === lastMessageIndex) {
      nextIndex = (nextIndex + 1) % completionMessages.length;
    }
    lastMessageIndex = nextIndex;

    const nextMessage = completionMessages[nextIndex];
    const title = message.querySelector("strong");
    const body = message.querySelector("span");
    if (title) title.textContent = nextMessage.title;
    if (body) body.textContent = nextMessage.body;
  }

  function addCutMark(a, b) {
    const ticketRect = ticketRectInStage();
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    const markLength = Math.min(distance(a, b), Math.max(ticketRect.width, ticketRect.height) * 1.2);
    const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    const mark = document.createElement("span");

    mark.className = "slice-cut";
    mark.style.left = midX + "px";
    mark.style.top = midY + "px";
    mark.style.width = markLength + "px";
    mark.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)";
    stage.appendChild(mark);

    if (!reduceMotion) {
      mark.animate(
        [
          { opacity: 0, transform: "translate(-50%, -50%) rotate(" + angle + "deg) scaleX(0.2)" },
          { opacity: 1, transform: "translate(-50%, -50%) rotate(" + angle + "deg) scaleX(1)" },
        ],
        { duration: 150, easing: "cubic-bezier(0.22,0.61,0.36,1)", fill: "both" }
      );
    }
  }

  function slice(a, b) {
    if (!ticketWrap || ticketWrap.classList.contains("is-sliced") || !sliceArmed) return;
    const rect = ticketRectInStage();
    if (!lineIntersectsRect(a, b, rect)) return;

    const nextPieces = splitPiecesBySlice(a, b, rect);
    if (!nextPieces) return;

    sliceArmed = false;
    sliceCount += 1;
    pieces = nextPieces;
    stage.setAttribute("data-slice-count", String(sliceCount));
    slashFrames.push({ a: a, b: b, t: performance.now() });
    drawSlashes();

    if (sliceCount < MIN_SLICES) {
      addCutMark(a, b);
      renderPieces(pieces, a, b, false);
      return;
    }

    renderPieces(pieces, a, b, true);
    burstConfetti({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    if (message) {
      setCompletionMessage();
      message.classList.add("is-visible");
    }
  }

  function onPointerDown(event) {
    pointerId = event.pointerId;
    trail = [localPoint(event)];
    sliceArmed = true;
    stage.setPointerCapture(pointerId);
    stage.classList.add("is-dragging");
  }

  function onPointerMove(event) {
    if (event.pointerId !== pointerId) return;
    const point = localPoint(event);
    const previous = trail[trail.length - 1];
    trail.push(point);
    if (trail.length > 8) trail.shift();

    if (!previous) return;
    const dt = Math.max(1, point.t - previous.t);
    const speed = distance(previous, point) / dt;
    const start = trail[0];
    const travel = distance(start, point);

    if (speed > 0.65 && travel > 70) {
      slice(start, point);
    }
  }

  function onPointerUp(event) {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    trail = [];
    sliceArmed = true;
    stage.classList.remove("is-dragging");
  }

  function reset() {
    stage.querySelectorAll(".slice-scrap, .slice-held-piece, .slice-confetti, .slice-cut").forEach(function (el) {
      el.remove();
    });
    sliceCount = 0;
    sliceArmed = true;
    pieces = [];
    stage.removeAttribute("data-slice-count");
    ticketWrap.innerHTML = originalTicketHTML;
    ticketWrap.classList.remove("is-cut", "is-sliced");
    if (message) message.classList.remove("is-visible");
    resizeCanvas();
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  stage.addEventListener("pointerdown", onPointerDown);
  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerup", onPointerUp);
  stage.addEventListener("pointercancel", onPointerUp);
  if (resetButton) resetButton.addEventListener("click", reset);
})();
