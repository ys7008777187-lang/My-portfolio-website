"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HomeAbout.module.css";

const BURN_DURATION_MS = 3400;
const RESTORE_DURATION_MS = 1150;
const HEAT_W = 0.052;
const EMBER_W = 0.024;
const CHAR_W = 0.016;
const MIN_SWEEP = -(HEAT_W + 0.008);
const MAX_SWEEP = 1.0 + EMBER_W + CHAR_W + 0.016;
const MAX_BUF_WIDTH = 420;

// Deterministic hash for continuous value noise
function hash2(ix, iy) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = fade(x - ix);
  const fy = fade(y - iy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  const x1 = a + (b - a) * fx;
  const x2 = c + (d - c) * fx;
  return x1 + (x2 - x1) * fy;
}

function buildBurnFields(w, h) {
  const total = w * h;
  const burnMap = new Float32Array(total);
  const detailNoise = new Float32Array(total);

  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const idx = y * w + x;

      // 5-octave fBm so paper edges tear organically with fibrous perforations
      const fbm =
        valueNoise(nx * 3.8 + 1.3, ny * 4.5 + 0.7) * 0.5 +
        valueNoise(nx * 8.2 + 5.1, ny * 9.4 + 2.4) * 0.25 +
        valueNoise(nx * 17.0 + 9.2, ny * 20.0 + 6.8) * 0.13 +
        valueNoise(nx * 35.0 + 3.7, ny * 41.0 + 8.1) * 0.08 +
        valueNoise(nx * 70.0 + 11.4, ny * 82.0 + 4.3) * 0.04;

      detailNoise[idx] = fbm;

      // Ignite organically from upper-right edge + outer paper margin inward
      const cornerDist = Math.hypot((0.9 - nx) * 0.92, (ny - 0.14) * 1.0) / 1.32;
      const marginDist = Math.min(nx, 1 - nx, ny, 1 - ny) * 2.0;
      const raw = cornerDist * 0.44 + marginDist * 0.12 + fbm * 0.44;

      burnMap[idx] = raw;
      if (raw < minVal) minVal = raw;
      if (raw > maxVal) maxVal = raw;
    }
  }

  const span = maxVal - minVal || 1;
  for (let i = 0; i < total; i++) {
    burnMap[i] = (burnMap[i] - minVal) / span;
  }

  return { burnMap, detailNoise };
}

function drawCoverImage(ctx, img, w, h) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;

  // Match CSS `object-fit: cover; object-position: center 15%`
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (w - dw) * 0.5;
  const dy = (h - dh) * 0.15;

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, dx, dy, dw, dh);
}

export default function PaperBurnPortrait({ baseSrc, revealSrc, alt }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({
    progress: 0,
    target: 0,
    rafId: 0,
    lastTs: 0,
    w: 0,
    h: 0,
    srcPixels: null,
    outImageData: null,
    burnMap: null,
    detailNoise: null,
    sparks: [],
    ready: false,
    reducedMotion: false,
  });

  const lastPointerTypeRef = useRef("mouse");
  const [isBurning, setIsBurning] = useState(false);
  const [canvasActive, setCanvasActive] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);

  const renderCanvasFrame = useCallback((p, timeSec, dtSec, isAdvancing) => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !s.ready || !s.srcPixels || !s.outImageData) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h, srcPixels, outImageData, burnMap, detailNoise, sparks } = s;
    const dst = outImageData.data;

    if (p <= 0.0005 && sparks.length === 0) {
      dst.set(srcPixels);
      ctx.putImageData(outImageData, 0, 0);
      return;
    }

    if (p >= 0.9995 && sparks.length === 0) {
      ctx.clearRect(0, 0, w, h);
      return;
    }

    const sweep = MIN_SWEEP + p * (MAX_SWEEP - MIN_SWEEP);
    const total = w * h;
    const emberLimit = -EMBER_W;
    const charLimit = -(EMBER_W + CHAR_W);
    const wavePhase = timeSec * 10.5;

    let spawnCount = 0;

    for (let i = 0; i < total; i++) {
      const p4 = i << 2;
      const n = detailNoise[i];
      const baseD = burnMap[i] - sweep;

      // Fast-path untouched interior pixels cleanly without distortion
      if (baseD > HEAT_W + 0.012) {
        dst[p4] = srcPixels[p4];
        dst[p4 + 1] = srcPixels[p4 + 1];
        dst[p4 + 2] = srcPixels[p4 + 2];
        dst[p4 + 3] = 255;
        continue;
      }

      // Fast-path completely consumed ash
      if (baseD < charLimit - 0.012) {
        dst[p4 + 3] = 0;
        continue;
      }

      // Organic micro-flicker only along the active front
      const d = baseD + (n - 0.5) * 0.012 + Math.sin(wavePhase + n * 16.0) * 0.0022;

      if (d > HEAT_W) {
        dst[p4] = srcPixels[p4];
        dst[p4 + 1] = srcPixels[p4 + 1];
        dst[p4 + 2] = srcPixels[p4 + 2];
        dst[p4 + 3] = 255;
      } else if (d > 0) {
        // Scorched / toasted paper band ahead of flame front
        const cool = d / HEAT_W;
        const heat = 1 - cool;
        const darkMul = 1 - heat * 0.72;
        dst[p4] = Math.min(255, srcPixels[p4] * darkMul + heat * 68);
        dst[p4 + 1] = Math.max(0, srcPixels[p4 + 1] * darkMul + heat * 20);
        dst[p4 + 2] = Math.max(0, srcPixels[p4 + 2] * (darkMul * 0.78));
        dst[p4 + 3] = 255;
      } else if (d > emberLimit) {
        // Incandescent orange-amber-gold ember filament
        const e = -d / EMBER_W;
        const pulse = 0.88 + 0.12 * Math.sin(wavePhase * 1.4 + n * 24.0);
        if (e < 0.45) {
          const t = e / 0.45;
          dst[p4] = Math.min(255, 255 * pulse);
          dst[p4 + 1] = Math.round((232 - t * 92) * pulse);
          dst[p4 + 2] = Math.round((130 - t * 115) * pulse);
        } else {
          const t = (e - 0.45) / 0.55;
          dst[p4] = Math.round((255 - t * 75) * pulse);
          dst[p4 + 1] = Math.round((140 - t * 112) * pulse);
          dst[p4 + 2] = Math.round(15 * (1 - t));
        }
        dst[p4 + 3] = 255;

        // Occasional spark emission only while actively burning forward
        if (
          isAdvancing &&
          p > 0.04 &&
          p < 0.96 &&
          sparks.length < 24 &&
          spawnCount < 2 &&
          Math.random() < 0.0025
        ) {
          const sx = i % w;
          const sy = (i / w) | 0;
          sparks.push({
            x: sx,
            y: sy,
            vx: (Math.random() - 0.55) * 28,
            vy: -(36 + Math.random() * 54),
            life: 0,
            maxLife: 0.45 + Math.random() * 0.5,
            size: 1.1 + Math.random() * 1.6,
          });
          spawnCount++;
        }
      } else if (d > charLimit) {
        // Fragile charcoal soot rim before turning completely transparent
        const c = (-d - EMBER_W) / CHAR_W;
        const remain = 1 - c;
        dst[p4] = 22;
        dst[p4 + 1] = 13;
        dst[p4 + 2] = 10;
        dst[p4 + 3] = Math.max(0, Math.round(240 * remain * remain));
      } else {
        dst[p4 + 3] = 0;
      }
    }

    ctx.putImageData(outImageData, 0, 0);

    // Draw rising glowing embers on top of active paper front
    if (sparks.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dtSec;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dtSec;
        sp.y += sp.vy * dtSec;
        sp.vx += Math.sin(timeSec * 6 + i) * 14 * dtSec;

        const alpha = (1 - sp.life / sp.maxLife) * 0.9;
        ctx.fillStyle = `rgba(255, 168, 40, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - (sp.life / sp.maxLife) * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }, []);

  const stepAnimation = useCallback(
    function tick(ts) {
      const s = stateRef.current;
      if (!s.ready || s.reducedMotion) {
        s.rafId = 0;
        return;
      }

      if (!s.lastTs) s.lastTs = ts;
      const dtMs = Math.min(50, Math.max(0, ts - s.lastTs));
      s.lastTs = ts;

      const diff = s.target - s.progress;
      if (Math.abs(diff) > 0.0005) {
        const step =
          diff > 0
            ? dtMs / BURN_DURATION_MS
            : -(dtMs / RESTORE_DURATION_MS);
        if (Math.abs(diff) <= Math.abs(step)) {
          s.progress = s.target;
        } else {
          s.progress += step;
        }
      } else {
        s.progress = s.target;
      }

      renderCanvasFrame(s.progress, ts * 0.001, dtMs * 0.001, diff > 0);

      const keepCanvas = s.progress > 0.0005 || s.sparks.length > 0;
      setCanvasActive(keepCanvas);

      const needsMoreFrames =
        Math.abs(s.target - s.progress) > 0.0005 ||
        s.sparks.length > 0 ||
        (s.progress > 0.001 && s.progress < 0.999);

      if (needsMoreFrames) {
        s.rafId = window.requestAnimationFrame(tick);
      } else {
        s.rafId = 0;
        s.lastTs = 0;
      }
    },
    [renderCanvasFrame]
  );

  const ensureLoop = useCallback(() => {
    const s = stateRef.current;
    if (!s.ready || s.reducedMotion) return;
    if (!s.rafId) {
      s.lastTs = 0;
      s.rafId = window.requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  useEffect(() => {
    const s = stateRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reducedMotion = mq.matches;
    const onMqChange = (e) => {
      s.reducedMotion = e.matches;
    };
    mq.addEventListener("change", onMqChange);

    let cancelled = false;
    let imgObj = null;

    const rebuildBuffer = () => {
      if (cancelled || !imgObj || !wrapRef.current || !canvasRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;

      const aspect = rect.height / rect.width;
      const w = Math.max(240, Math.min(MAX_BUF_WIDTH, Math.round(rect.width)));
      const h = Math.max(300, Math.round(w * aspect));

      const canvas = canvasRef.current;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        setFallbackMode(true);
        return;
      }

      try {
        drawCoverImage(ctx, imgObj, w, h);
        const snap = ctx.getImageData(0, 0, w, h);
        const fields = buildBurnFields(w, h);
        s.w = w;
        s.h = h;
        s.srcPixels = new Uint8ClampedArray(snap.data);
        s.outImageData = ctx.createImageData(w, h);
        s.burnMap = fields.burnMap;
        s.detailNoise = fields.detailNoise;
        s.ready = true;
        renderCanvasFrame(s.progress, performance.now() * 0.001, 0, false);
      } catch {
        setFallbackMode(true);
        s.ready = false;
      }
    };

    const img = new window.Image();
    if (/^https?:\/\//i.test(baseSrc)) {
      img.crossOrigin = "anonymous";
    }
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      imgObj = img;
      rebuildBuffer();
    };
    img.onerror = () => {
      if (!cancelled) setFallbackMode(true);
    };
    img.src = baseSrc;

    const ro = new ResizeObserver(() => {
      if (imgObj) rebuildBuffer();
    });
    if (wrapRef.current) ro.observe(wrapRef.current);

    return () => {
      cancelled = true;
      mq.removeEventListener("change", onMqChange);
      ro.disconnect();
      if (s.rafId) {
        window.cancelAnimationFrame(s.rafId);
        s.rafId = 0;
      }
    };
  }, [baseSrc, renderCanvasFrame]);

  const setBurnState = useCallback(
    (active) => {
      stateRef.current.target = active ? 1 : 0;
      setIsBurning(active);
      ensureLoop();
    },
    [ensureLoop]
  );

  const handlePointerDown = (e) => {
    lastPointerTypeRef.current = e.pointerType || "mouse";
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    setBurnState(true);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === "touch") return;
    setBurnState(false);
  };

  const handleClick = () => {
    if (lastPointerTypeRef.current !== "touch") return;
    setBurnState(!isBurning);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setBurnState(!isBurning);
    }
  };

  const hideStaticBase = !fallbackMode && canvasActive;

  return (
    <div
      ref={wrapRef}
      className={`${styles.portraitWrap} ${isBurning ? styles.portraitBurning : ""} ${fallbackMode ? styles.portraitFallback : ""}`}
      tabIndex={0}
      role="img"
      aria-label={`${alt} — hover to burn into dark rain illustration`}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.portraitStage}>
        <img
          src={revealSrc}
          alt=""
          width={600}
          height={750}
          loading="eager"
          decoding="async"
          aria-hidden="true"
          className={styles.portraitReveal}
        />

        <img
          src={baseSrc}
          alt={alt}
          width={600}
          height={750}
          loading="eager"
          decoding="async"
          className={`${styles.portraitBase} ${hideStaticBase ? styles.portraitBaseHidden : ""}`}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`${styles.burnCanvas} ${canvasActive ? styles.burnCanvasVisible : ""}`}
        />
      </div>
    </div>
  );
}
