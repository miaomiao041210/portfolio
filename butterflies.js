/**
 * Blue Morpho Gallery — 60fps Interactive Animated Butterfly Engine
 * Recreates the museum-editorial fluttering butterfly flock (Blue Morpho, Swallowtail,
 * Monarch Ochre, Sulfur Gold) with 3D wing foreshortening and gentle cursor breeze physics.
 */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SPECIES = [
    {
      name: "morpho",
      weight: 0.48,
      inner: "#6EB2F2",
      mid: "#3973BD",
      outer: "#1D2A3A",
      vein: "rgba(180, 224, 255, 0.45)",
      spots: "#F4F8FC",
      tail: false
    },
    {
      name: "morpho-deep",
      weight: 0.16,
      inner: "#5A96DF",
      mid: "#2B5A9E",
      outer: "#16202C",
      vein: "rgba(162, 208, 255, 0.38)",
      spots: "#EDF4FB",
      tail: false
    },
    {
      name: "swallowtail",
      weight: 0.16,
      inner: "#8BB98A",
      mid: "#3D5B42",
      outer: "#1F2721",
      vein: "rgba(204, 232, 198, 0.42)",
      spots: "#E6EFE2",
      tail: true
    },
    {
      name: "monarch",
      weight: 0.11,
      inner: "#E5A158",
      mid: "#BE6F32",
      outer: "#352419",
      vein: "rgba(62, 36, 18, 0.35)",
      spots: "#FFF5E8",
      tail: false
    },
    {
      name: "sulfur",
      weight: 0.09,
      inner: "#F4DF7C",
      mid: "#D9B33C",
      outer: "#635524",
      vein: "rgba(255, 250, 220, 0.4)",
      spots: "#FFFDF2",
      tail: false
    }
  ];

  function pickSpecies(forceMorpho) {
    if (forceMorpho) return SPECIES[0];
    let r = Math.random();
    for (let i = 0; i < SPECIES.length; i++) {
      r -= SPECIES[i].weight;
      if (r <= 0) return SPECIES[i];
    }
    return SPECIES[0];
  }

  function drawButterfly(ctx, b) {
    const s = b.species;
    const size = b.size;
    // Asymmetric natural wingbeat: crisp open + light glide
    const raw = Math.sin(b.flapPhase);
    const wingOpen = 0.24 + 0.76 * Math.abs(raw);
    const tilt = Math.cos(b.flapPhase) * 0.08;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle + Math.PI / 2);

    // Whisper-soft gallery paper shadow beneath larger butterflies
    if (size >= 11) {
      ctx.save();
      ctx.translate(4, 9);
      ctx.scale(wingOpen * 0.92, 0.92);
      ctx.fillStyle = `rgba(34, 43, 53, ${0.045 * b.alpha})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 1.05, size * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.globalAlpha = b.alpha;

    // Draw Left & Right symmetrical wings with 3D horizontal foreshortening
    for (let side = -1; side <= 1; side += 2) {
      ctx.save();
      ctx.scale(side * wingOpen, 1 + tilt * side);

      // Upper Forewing
      const foreGrad = ctx.createRadialGradient(
        size * 0.25,
        -size * 0.15,
        size * 0.06,
        size * 0.55,
        -size * 0.35,
        size * 1.15
      );
      foreGrad.addColorStop(0, s.inner);
      foreGrad.addColorStop(0.62, s.mid);
      foreGrad.addColorStop(0.92, s.outer);
      foreGrad.addColorStop(1, s.outer);

      ctx.fillStyle = foreGrad;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.14);
      ctx.bezierCurveTo(
        size * 0.34,
        -size * 0.95,
        size * 1.16,
        -size * 0.92,
        size * 1.12,
        -size * 0.18
      );
      ctx.bezierCurveTo(
        size * 1.05,
        size * 0.14,
        size * 0.42,
        size * 0.18,
        0,
        size * 0.06
      );
      ctx.closePath();
      ctx.fill();

      // Lower Hindwing
      const hindGrad = ctx.createRadialGradient(
        size * 0.2,
        size * 0.2,
        size * 0.05,
        size * 0.45,
        size * 0.42,
        size * 0.9
      );
      hindGrad.addColorStop(0, s.inner);
      hindGrad.addColorStop(0.68, s.mid);
      hindGrad.addColorStop(1, s.outer);

      ctx.fillStyle = hindGrad;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.04);
      ctx.bezierCurveTo(
        size * 0.68,
        size * 0.08,
        size * 0.88,
        size * 0.56,
        size * 0.44,
        size * 0.78
      );
      if (s.tail) {
        ctx.lineTo(size * 0.49, size * 1.04);
        ctx.lineTo(size * 0.33, size * 0.82);
      }
      ctx.bezierCurveTo(
        size * 0.18,
        size * 0.85,
        size * 0.04,
        size * 0.55,
        0,
        size * 0.36
      );
      ctx.closePath();
      ctx.fill();

      // Iridescent wing sheen & delicate veins on medium/hero butterflies
      if (size >= 10) {
        ctx.strokeStyle = s.vein;
        ctx.lineWidth = Math.max(0.6, size * 0.045);
        ctx.beginPath();
        ctx.moveTo(size * 0.06, -size * 0.08);
        ctx.quadraticCurveTo(size * 0.52, -size * 0.42, size * 0.88, -size * 0.42);
        ctx.moveTo(size * 0.06, -size * 0.02);
        ctx.quadraticCurveTo(size * 0.48, -size * 0.12, size * 0.86, -size * 0.12);
        ctx.moveTo(size * 0.05, size * 0.14);
        ctx.quadraticCurveTo(size * 0.34, size * 0.38, size * 0.46, size * 0.62);
        ctx.stroke();

        // Crisp marginal white dots (signature Blue Morpho detail)
        ctx.fillStyle = s.spots;
        ctx.beginPath();
        ctx.arc(size * 0.96, -size * 0.46, Math.max(0.65, size * 0.042), 0, Math.PI * 2);
        ctx.arc(size * 0.99, -size * 0.28, Math.max(0.55, size * 0.036), 0, Math.PI * 2);
        ctx.arc(size * 0.58, size * 0.54, Math.max(0.55, size * 0.034), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // Slender dark thorax & antennae
    ctx.fillStyle = "#1E2630";
    ctx.beginPath();
    ctx.ellipse(0, 0.06 * size, Math.max(1.0, size * 0.085), size * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    if (size >= 10) {
      ctx.strokeStyle = "rgba(30, 38, 48, 0.72)";
      ctx.lineWidth = Math.max(0.6, size * 0.035);
      ctx.beginPath();
      ctx.moveTo(-size * 0.03, -size * 0.24);
      ctx.quadraticCurveTo(-size * 0.15, -size * 0.46, -size * 0.22, -size * 0.5);
      ctx.moveTo(size * 0.03, -size * 0.24);
      ctx.quadraticCurveTo(size * 0.15, -size * 0.46, size * 0.22, -size * 0.5);
      ctx.stroke();
    }

    ctx.restore();
  }

  function createFlock(canvas, options) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, active: false };
    const butterflies = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedButterflies() {
      butterflies.length = 0;
      const isSmall = width < 760;
      const count = isSmall ? options.mobileCount : options.desktopCount;

      for (let i = 0; i < count; i++) {
        const isHeroAccent = options.heroMode && i < 2;
        const species = pickSpecies(isHeroAccent || i < Math.floor(count * 0.35));

        // Distribute organically in a graceful sweeping gallery arc (like Blue morpho.)
        let x, y;
        if (options.heroMode) {
          const t = i / Math.max(1, count - 1);
          const arcX = width * (0.14 + t * 0.72) + (Math.random() - 0.5) * width * 0.18;
          const waveY =
            height * (0.48 + Math.sin(t * Math.PI * 2.1 - 0.5) * 0.24) +
            (Math.random() - 0.5) * height * 0.24;
          x = Math.max(24, Math.min(width - 24, arcX));
          y = Math.max(36, Math.min(height - 36, waveY));
        } else {
          // Subtle quiet ambient butterflies drifting naturally across the background
          const leftSide = i % 2 === 0;
          x = leftSide
            ? Math.random() * width * 0.18
            : width - Math.random() * width * 0.18;
          y = Math.random() * height;
        }

        const size = isHeroAccent
          ? 20 + Math.random() * 7
          : options.minSize + Math.random() * (options.maxSize - options.minSize);

        const speed = (options.heroMode ? 0.34 : 0.22) + Math.random() * 0.42;
        const angle = Math.random() * Math.PI * 2;

        butterflies.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          angle,
          baseSpeed: speed,
          size,
          species,
          alpha: isHeroAccent ? 0.96 : options.baseAlpha * (0.72 + Math.random() * 0.28),
          flapPhase: Math.random() * Math.PI * 2,
          flapSpeed: 0.11 + Math.random() * 0.09,
          turnOffset: Math.random() * 1000,
          turnFreq: 0.0045 + Math.random() * 0.006,
          boost: 0
        });
      }
      butterflies.sort((a, b) => a.size - b.size);
    }

    function step(time) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];

        if (!prefersReduced) {
          // Organic wandering steering
          const wander =
            Math.sin(time * 0.0007 + b.turnOffset) * 0.022 +
            Math.cos(time * 0.0011 + b.turnOffset * 1.7) * 0.015;
          b.angle += wander;

          // Gentle boundary return steering so the gallery flock stays balanced
          const pad = options.heroMode ? 48 : 20;
          if (b.x < pad) b.angle += 0.06;
          else if (b.x > width - pad) b.angle -= 0.06;
          if (b.y < pad) b.angle += 0.06;
          else if (b.y > height - pad) b.angle -= 0.06;

          // Cursor breeze interaction (graceful swirl away when pointer sweeps close)
          if (mouse.active) {
            const dx = b.x - mouse.x;
            const dy = b.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const radius = 135;
            if (distSq < radius * radius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 0.16;
              const awayAngle = Math.atan2(dy, dx);
              let diff = awayAngle - b.angle;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              b.angle += diff * force;
              b.boost = Math.min(1.8, b.boost + force * 1.4);
            }
          }

          b.boost *= 0.96;
          const speed = b.baseSpeed * (1 + b.boost);
          b.vx = Math.cos(b.angle) * speed;
          b.vy = Math.sin(b.angle) * speed;

          // Slight bob perpendicular to flight on each wingstroke
          const flapDelta = b.flapSpeed * (1 + b.boost * 0.85);
          b.flapPhase += flapDelta;
          const lift = Math.sin(b.flapPhase) * 0.22;

          b.x += b.vx - Math.sin(b.angle) * lift;
          b.y += b.vy + Math.cos(b.angle) * lift;

          // Soft wrap safety
          if (b.x < -40) b.x = width + 30;
          if (b.x > width + 40) b.x = -30;
          if (b.y < -40) b.y = height + 30;
          if (b.y > height + 40) b.y = -30;
        }

        drawButterfly(ctx, b);
      }

      if (!prefersReduced) {
        requestAnimationFrame(step);
      }
    }

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    }

    window.addEventListener(
      "mousemove",
      (e) => updatePointer(e.clientX, e.clientY),
      { passive: true }
    );

    window.addEventListener("click", (e) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      if (cx < 0 || cx > rect.width || cy < 0 || cy > rect.height) return;
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        const dx = b.x - cx;
        const dy = b.y - cy;
        const d = Math.hypot(dx, dy);
        if (d < 210) {
          b.boost = Math.min(2.2, b.boost + (1 - d / 210) * 1.9);
          b.angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.45;
        }
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        seedButterflies();
        if (prefersReduced) step(0);
      }, 180);
    });

    resize();
    seedButterflies();
    if (prefersReduced) {
      step(0);
    } else {
      requestAnimationFrame(step);
    }

    return { resize };
  }

  function init() {
    createFlock(document.getElementById("heroButterflyCanvas"), {
      heroMode: true,
      desktopCount: 30,
      mobileCount: 15,
      minSize: 7.5,
      maxSize: 16.5,
      baseAlpha: 0.92
    });

    createFlock(document.getElementById("ambientButterflyCanvas"), {
      heroMode: false,
      desktopCount: 6,
      mobileCount: 3,
      minSize: 8,
      maxSize: 13.5,
      baseAlpha: 0.48
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
