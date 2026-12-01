/* ==========================================================================
   ARCHITA PANDEY // DIMENSION AP-18 INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. RICK & MORTY PORTAL GUN WEB AUDIO SYNTHESIZER
     ======================================================================== */
  const SciFiAudio = (() => {
    let ctx = null;
    let enabled = false;

    const ensureCtx = () => {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    };

    const setEnabled = (val) => {
      enabled = Boolean(val);
      if (enabled) ensureCtx();
      const btn = document.getElementById('audio-toggle-btn');
      const label = document.getElementById('audio-toggle-label');
      if (btn && label) {
        btn.setAttribute('aria-pressed', String(enabled));
        btn.classList.toggle('active', enabled);
        label.textContent = enabled ? 'AUDIO: ON' : 'AUDIO: OFF';
      }
    };

    // Authentic Rick & Morty Portal Gun: trigger zap + sub-rift thump + bubbly liquid pops + swirling vortex
    const playPortalWarp = (durationScale = 1) => {
      if (!enabled) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;

      // 1) Portal Gun trigger chirp-zap (2100Hz -> 240Hz)
      const zap = ac.createOscillator();
      const zapMod = ac.createOscillator();
      const zapModGain = ac.createGain();
      const zapGain = ac.createGain();
      zap.type = 'sawtooth';
      zap.frequency.setValueAtTime(2100, now);
      zap.frequency.exponentialRampToValueAtTime(240, now + 0.19);
      zapMod.type = 'sine';
      zapMod.frequency.setValueAtTime(55, now);
      zapModGain.gain.setValueAtTime(180, now);
      zapMod.connect(zapModGain);
      zapModGain.connect(zap.frequency);
      zapGain.gain.setValueAtTime(0.2, now);
      zapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
      zap.connect(zapGain);
      zapGain.connect(ac.destination);
      zap.start(now);
      zapMod.start(now);
      zap.stop(now + 0.22);
      zapMod.stop(now + 0.22);

      // 2) Sub-rift tear thump (125Hz -> 48Hz)
      const thump = ac.createOscillator();
      const thumpGain = ac.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(125, now + 0.04);
      thump.frequency.exponentialRampToValueAtTime(48, now + 0.45);
      thumpGain.gain.setValueAtTime(0.001, now);
      thumpGain.gain.linearRampToValueAtTime(0.24, now + 0.08);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      thump.connect(thumpGain);
      thumpGain.connect(ac.destination);
      thump.start(now + 0.04);
      thump.stop(now + 0.5);

      // 3) Signature wet bubbly portal-fluid droplet pops
      const bubbleCount = Math.round(16 * durationScale);
      for (let b = 0; b < bubbleCount; b++) {
        const t0 = now + 0.06 + b * (0.062 * durationScale) + Math.random() * 0.025;
        const bOsc = ac.createOscillator();
        const bGain = ac.createGain();
        const startF = 240 + Math.random() * 680;
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(startF, t0);
        bOsc.frequency.exponentialRampToValueAtTime(startF * (1.45 + Math.random() * 0.6), t0 + 0.055);
        bGain.gain.setValueAtTime(0.001, t0);
        bGain.gain.linearRampToValueAtTime(0.075, t0 + 0.012);
        bGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.07);
        bOsc.connect(bGain);
        bGain.connect(ac.destination);
        bOsc.start(t0);
        bOsc.stop(t0 + 0.075);
      }

      // 4) Swirling chorus plasma drone + swept bandpass vortex noise
      const dur = 1.25 * durationScale;
      const carrier = ac.createOscillator();
      const carrier2 = ac.createOscillator();
      const mod = ac.createOscillator();
      const modGain = ac.createGain();
      const filter = ac.createBiquadFilter();
      const swirlGain = ac.createGain();

      carrier.type = 'sawtooth';
      carrier2.type = 'triangle';
      carrier.frequency.setValueAtTime(115, now + 0.05);
      carrier.frequency.exponentialRampToValueAtTime(420, now + dur * 0.35);
      carrier.frequency.exponentialRampToValueAtTime(140, now + dur);
      carrier2.frequency.setValueAtTime(119, now + 0.05);
      carrier2.frequency.exponentialRampToValueAtTime(432, now + dur * 0.35);
      carrier2.frequency.exponentialRampToValueAtTime(144, now + dur);

      mod.type = 'sine';
      mod.frequency.setValueAtTime(22, now);
      mod.frequency.linearRampToValueAtTime(9, now + dur);
      modGain.gain.setValueAtTime(80, now);
      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      modGain.connect(carrier2.frequency);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(380, now);
      filter.frequency.exponentialRampToValueAtTime(2200, now + dur * 0.4);
      filter.frequency.exponentialRampToValueAtTime(360, now + dur);
      filter.Q.value = 3.8;

      swirlGain.gain.setValueAtTime(0.001, now);
      swirlGain.gain.linearRampToValueAtTime(0.17, now + 0.14);
      swirlGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      carrier.connect(filter);
      carrier2.connect(filter);
      filter.connect(swirlGain);
      swirlGain.connect(ac.destination);

      carrier.start(now + 0.05);
      carrier2.start(now + 0.05);
      mod.start(now + 0.05);
      carrier.stop(now + dur + 0.03);
      carrier2.stop(now + dur + 0.03);
      mod.stop(now + dur + 0.03);

      // 5) Effervescent portal noise whoosh
      const bufSize = Math.floor(ac.sampleRate * dur);
      const noiseBuf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const out = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) out[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource();
      noise.buffer = noiseBuf;
      const nFilter = ac.createBiquadFilter();
      nFilter.type = 'bandpass';
      nFilter.frequency.setValueAtTime(420, now);
      nFilter.frequency.exponentialRampToValueAtTime(1850, now + dur * 0.38);
      nFilter.frequency.exponentialRampToValueAtTime(320, now + dur);
      nFilter.Q.value = 2.4;
      const nGain = ac.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.12, now + 0.12);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(ac.destination);
      noise.start(now);
      noise.stop(now + dur + 0.02);
    };

    const playDimensionHop = () => playPortalWarp(0.55);

    const playJumpBlip = (freq = 520) => {
      if (!enabled) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.55, now + 0.09);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    };

    const playSingularityPulse = () => {
      if (!enabled) return;
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      [95, 190, 380, 760].forEach((f, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'sawtooth';
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.5, now + 0.78);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.84);
      });
    };

    return {
      isEnabled: () => enabled,
      setEnabled,
      playPortalWarp,
      playDimensionHop,
      playJumpBlip,
      playSingularityPulse
    };
  })();

  /* ========================================================================
     1B. ORGANIC RICK & MORTY SWIRLING PORTAL CANVAS RENDERER
     ======================================================================== */
  const initRMPortalCanvas = (canvasId, speedBoost = 1) => {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const baseR = w * 0.42;

    const blobs = Array.from({ length: 28 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 28,
      dist: (0.18 + (i % 7) * 0.11) * baseR,
      size: 4 + (i % 5) * 3.2,
      speed: (0.015 + (i % 4) * 0.008) * speedBoost,
      color: i % 3 === 0 ? '#e6ff8a' : i % 3 === 1 ? '#39FF14' : '#0f5c1a'
    }));

    let t = 0;
    const drawFrame = () => {
      t += 0.045 * speedBoost;
      ctx.clearRect(0, 0, w, h);

      // Outer toxic halo
      const outerGrad = ctx.createRadialGradient(cx, cy, baseR * 0.5, cx, cy, baseR * 1.15);
      outerGrad.addColorStop(0, 'rgba(182, 255, 0, 0.75)');
      outerGrad.addColorStop(0.65, 'rgba(57, 255, 20, 0.42)');
      outerGrad.addColorStop(1, 'rgba(57, 255, 20, 0)');
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Wobbly organic portal perimeter
      ctx.save();
      ctx.beginPath();
      const steps = 90;
      for (let i = 0; i <= steps; i++) {
        const a = (Math.PI * 2 * i) / steps;
        const wobble =
          Math.sin(a * 5 + t * 1.4) * 6 +
          Math.cos(a * 9 - t * 2.1) * 4 +
          Math.sin(a * 3 + t * 0.8) * 5;
        const r = baseR + wobble;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR);
      coreGrad.addColorStop(0, '#f4ffb8');
      coreGrad.addColorStop(0.28, '#B6FF00');
      coreGrad.addColorStop(0.62, '#39FF14');
      coreGrad.addColorStop(0.88, '#177526');
      coreGrad.addColorStop(1, '#083311');
      ctx.fillStyle = coreGrad;
      ctx.fill();
      ctx.clip();

      // Rotating dark emerald & bright acid swirl arms
      for (let arm = 0; arm < 6; arm++) {
        ctx.beginPath();
        const baseArm = (Math.PI * 2 * arm) / 6 + t * 0.75;
        for (let s = 0; s <= 32; s++) {
          const frac = s / 32;
          const r = frac * baseR * 1.05;
          const a = baseArm + frac * 3.1;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = arm % 2 === 0 ? 'rgba(10, 62, 18, 0.72)' : 'rgba(232, 255, 130, 0.65)';
        ctx.lineWidth = arm % 2 === 0 ? 11 : 6;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Floating organic portal fluid globules
      blobs.forEach((b) => {
        b.angle += b.speed;
        const bx = cx + Math.cos(b.angle) * (b.dist + Math.sin(t + b.angle) * 5);
        const by = cy + Math.sin(b.angle) * (b.dist + Math.cos(t + b.angle) * 5);
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(bx, by, b.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      if (!prefersReducedMotion) requestAnimationFrame(drawFrame);
    };
    drawFrame();
  };

  initRMPortalCanvas('rm-portal-canvas', 1);
  initRMPortalCanvas('warp-portal-canvas', 2.4);

  /* ========================================================================
     2. HYPERSPACE STARFIELD + PORTAL BURST FX CANVASES
     ======================================================================== */
  let starWarpLevel = 0;
  const triggerStarWarp = () => {
    starWarpLevel = 1;
  };

  const initCosmicCanvas = () => {
    const canvas = document.getElementById('cosmic-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const colors = ['#B6FF00', '#39FF14', '#53F6FF', '#9B70FF', '#E8ECE7'];
    const count = Math.min(Math.floor((w * h) / 14000), 115);
    const stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      c: colors[Math.floor(Math.random() * colors.length)],
      a: Math.random() * 0.6 + 0.25
    }));

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      starWarpLevel *= 0.94;
      if (starWarpLevel < 0.01) starWarpLevel = 0;

      stars.forEach((s) => {
        if (starWarpLevel > 0.02) {
          const dx = s.x - cx;
          const dy = s.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const push = (1 + dist * 0.045) * starWarpLevel;
          const nx = s.x + (dx / dist) * push;
          const ny = s.y + (dy / dist) * push;

          ctx.globalAlpha = Math.min(1, s.a + starWarpLevel * 0.5);
          ctx.strokeStyle = s.c;
          ctx.lineWidth = s.r * 1.25;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(nx + (dx / dist) * 26 * starWarpLevel, ny + (dy / dist) * 26 * starWarpLevel);
          ctx.stroke();

          s.x = nx;
          s.y = ny;
          if (s.x < 0 || s.x > w || s.y < 0 || s.y > h) {
            s.x = cx + (Math.random() - 0.5) * w * 0.35;
            s.y = cy + (Math.random() - 0.5) * h * 0.35;
          }
        } else {
          s.x = (s.x + s.vx + w) % w;
          s.y = (s.y + s.vy + h) % h;
          ctx.globalAlpha = s.a;
          ctx.fillStyle = s.c;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
  };

  // Sci-fi Portal Burst / Singularity Effect
  const triggerSciFiAnomaly = (mode = 'portal-burst') => {
    const canvas = document.getElementById('fx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const particles = [];
    const rings = [];

    const palette = mode === 'singularity'
      ? ['#9B70FF', '#53F6FF', '#B6FF00']
      : ['#B6FF00', '#6EFF7A', '#53F6FF'];

    for (let i = 0; i < 95; i++) {
      const angle = (Math.PI * 2 * i) / 95 + Math.random() * 0.2;
      const speed = Math.random() * 7 + 2.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle,
        spin: mode === 'singularity' ? 0.08 : 0.03,
        size: Math.random() * 3.5 + 1.5,
        alpha: 1,
        color: palette[i % palette.length]
      });
    }

    for (let r = 0; r < 4; r++) {
      rings.push({ radius: 14 + r * 18, alpha: 0.9, speed: 6 + r * 2, color: palette[r % palette.length] });
    }

    SciFiAudio.playSingularityPulse();

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      rings.forEach((rg) => {
        rg.radius += rg.speed;
        rg.alpha *= 0.95;
        ctx.save();
        ctx.globalAlpha = Math.max(rg.alpha, 0);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, rg.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      particles.forEach((p) => {
        if (mode === 'singularity') {
          const dx = p.x - cx;
          const dy = p.y - cy;
          p.x = cx + dx * Math.cos(p.spin) - dy * Math.sin(p.spin) + p.vx * 0.55;
          p.y = cy + dx * Math.sin(p.spin) + dy * Math.cos(p.spin) + p.vy * 0.55;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.98;
          p.vy *= 0.98;
        }
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;

      if (frame < 75) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    animate();
  };

  /* ========================================================================
     3. HIGH-CLARITY FACE HALFTONE MATRIX RENDERER (#about-matrix-canvas)
     ======================================================================== */
  const renderMatrixPortrait = (canvasId, imgSrc, renderMode = 'halftone') => {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;

    const drawFallbackMatrix = () => {
      ctx.fillStyle = '#040805';
      ctx.fillRect(0, 0, size, size);
      const step = 6;
      for (let y = 3; y < size; y += step) {
        for (let x = 3; x < size; x += step) {
          const d = Math.hypot(x - size / 2, y - size / 2);
          const norm = Math.max(0, 1 - d / (size * 0.52));
          if (norm > 0.08) {
            ctx.fillStyle = norm > 0.65 ? '#B6FF00' : norm > 0.35 ? '#39FF14' : '#53F6FF';
            ctx.beginPath();
            ctx.arc(x, y, norm * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const img = new Image();
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const octx = off.getContext('2d');

      // Tight face-centered square crop on Archita (left-middle of uploaded photo)
      const sSide = Math.round(Math.min(img.width, img.height) * 0.34);
      const sx = Math.max(0, Math.round(img.width * 0.045));
      const sy = Math.max(0, Math.round(img.height * 0.345));
      octx.drawImage(img, sx, sy, sSide, sSide, 0, 0, size, size);

      const imgData = octx.getImageData(0, 0, size, size);
      const pixels = imgData.data;

      // Measure dynamic range in the central face region so skin & glasses separate cleanly
      let minLum = 1;
      let maxLum = 0;
      for (let y = Math.round(size * 0.25); y < Math.round(size * 0.78); y += 2) {
        for (let x = Math.round(size * 0.25); x < Math.round(size * 0.75); x += 2) {
          const idx = (y * size + x) * 4;
          const l = (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255;
          if (l < minLum) minLum = l;
          if (l > maxLum) maxLum = l;
        }
      }
      const span = Math.max(0.22, maxLum - minLum);

      // Build green-graded phosphor copy for photo / subtle underlayer
      const graded = octx.createImageData(size, size);
      for (let i = 0; i < pixels.length; i += 4) {
        const raw = (0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]) / 255;
        const norm = Math.pow(Math.min(1, Math.max(0, (raw - minLum * 0.85) / span)), 0.78);
        graded.data[i] = Math.round(norm * 182);
        graded.data[i + 1] = Math.round(25 + norm * 230);
        graded.data[i + 2] = Math.round(norm * 45);
        graded.data[i + 3] = 255;
      }
      octx.putImageData(graded, 0, 0);

      ctx.fillStyle = '#040805';
      ctx.fillRect(0, 0, size, size);

      if (renderMode === 'photo') {
        ctx.drawImage(off, 0, 0);
        return;
      }

      // Faint phosphor silhouette underlayer makes glasses, eyes & expression unmistakably legible
      ctx.save();
      ctx.globalAlpha = 0.34;
      ctx.drawImage(off, 0, 0);
      ctx.restore();

      const step = 4;
      for (let y = 2; y < size; y += step) {
        for (let x = 2; x < size; x += step) {
          const i = (y * size + x) * 4;
          const raw = (0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]) / 255;
          const lum = Math.pow(Math.min(1, Math.max(0, (raw - minLum * 0.85) / span)), 0.78);

          if (lum > 0.05) {
            if (lum > 0.78) ctx.fillStyle = '#ebffad';
            else if (lum > 0.54) ctx.fillStyle = '#B6FF00';
            else if (lum > 0.32) ctx.fillStyle = '#39FF14';
            else ctx.fillStyle = '#146e2a';

            const radius = Math.max(0.55, lum * (step * 0.5));
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };
    img.onerror = drawFallbackMatrix;
    img.src = imgSrc;
  };

  renderMatrixPortrait('about-matrix-canvas', 'assets/archita-portrait.jpg', 'halftone');

  document.querySelectorAll('.matrix-src-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.matrix-src-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMatrixPortrait('about-matrix-canvas', 'assets/archita-portrait.jpg', btn.dataset.render || 'halftone');
      SciFiAudio.playJumpBlip(640);
    });
  });

  /* ========================================================================
     4. INTERDIMENSIONAL BOOT PORTAL & WHOLE-SITE WARP TRANSITIONS
     ======================================================================== */
  const bootPortal = document.getElementById('boot-portal');
  const warpOverlay = document.getElementById('warp-overlay');
  const warpReadout = document.getElementById('warp-readout');

  const triggerWarpTo = (targetSelector, label = 'TUNNELING TO DIMENSION AP-18...') => {
    triggerStarWarp();
    if (warpOverlay && warpReadout) {
      warpReadout.textContent = label;
      warpOverlay.classList.add('active');
      SciFiAudio.playDimensionHop();
      setTimeout(() => {
        warpOverlay.classList.remove('active');
        const el = document.querySelector(targetSelector);
        if (el) {
          el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }, 360);
    }
  };

  const enterDimension = (withAudio) => {
    SciFiAudio.setEnabled(withAudio);
    if (withAudio) SciFiAudio.playPortalWarp(1);
    triggerStarWarp();
    document.body.classList.remove('portal-locked');
    if (bootPortal) bootPortal.classList.add('dismissed');
    triggerSciFiAnomaly('portal-burst');
  };

  document.getElementById('enter-portal-btn')?.addEventListener('click', () => enterDimension(true));
  document.getElementById('enter-silent-btn')?.addEventListener('click', () => enterDimension(false));
  document.getElementById('boot-vortex-trigger')?.addEventListener('click', () => enterDimension(true));
  document.getElementById('boot-vortex-trigger')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterDimension(true);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && bootPortal && !bootPortal.classList.contains('dismissed')) {
      enterDimension(true);
    }
  });

  document.getElementById('reopen-portal-btn')?.addEventListener('click', () => {
    SciFiAudio.playPortalWarp(0.8);
    triggerStarWarp();
    document.body.classList.add('portal-locked');
    bootPortal?.classList.remove('dismissed');
  });

  document.getElementById('audio-toggle-btn')?.addEventListener('click', () => {
    const next = !SciFiAudio.isEnabled();
    SciFiAudio.setEnabled(next);
    if (next) SciFiAudio.playJumpBlip(580);
  });

  /* ========================================================================
     5. SCROLL PROGRESS, PORTAL-WARP NAV & DIMENSIONAL MATERIALIZATION
     ======================================================================== */
  const progressBar = document.getElementById('scroll-progress-bar');
  const sections = document.querySelectorAll('main section[id]');

  const updateScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.width = `${docH > 0 ? (scrollTop / docH) * 100 : 0}%`;
    }

    const probe = scrollTop + 160;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const h = sec.offsetHeight;
      if (probe >= top && probe < top + h) {
        document.querySelectorAll('.nav-link').forEach((lnk) => {
          lnk.classList.toggle('active', lnk.getAttribute('href') === `#${sec.id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // Mobile Nav Drawer
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  });

  // Portal-warp transitions on all section navigation links
  document.querySelectorAll('.nav-link, .mobile-nav-link, #brand-home-link, #back-to-top').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const dimLabel = link.dataset.dimName || `PORTAL JUMP // ${href.slice(1).toUpperCase()}`;
        triggerWarpTo(href, `TUNNELING TO ${dimLabel}...`);
      }
      if (mobileDrawer?.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  });

  // Dimensional Scroll Materialization across all sections & cards
  const initScrollMaterialize = () => {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.hud-panel, .solo-card, .timeline-node');
    els.forEach((el) => el.classList.add('dim-reveal'));
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    els.forEach((el) => obs.observe(el));
  };
  initScrollMaterialize();

  /* ========================================================================
     6. POEMS ARCHIVE TABS
     ======================================================================== */
  const POEMS = [
    {
      title: 'Parijat on my desk',
      body: `Some things that were living
Are now dead,
Some thoughts that I would say
Are now just voices in my head,
Some things that never should’ve end,
Now stay dug under my keep,
Was it time or was it me
Who couldn’t favour for sunshine’s reap.
The grass once laid freshly cut.
Now dry in the battered backyard
As the new season for the new and endless lease
Comes along to an end.
And rise some parijats I’d seen smelled of hope and peace.
Now reek of reality as they lay sullen on foreign wood.
But somehow still warm as fleece
But I wouldn’t be sure if it were just needles stabbed in hay,
For time was the sundial
And I, was its tray.`,
      note: 'Original verse · Archita Pandey'
    },
    {
      title: 'Never Stop Learning',
      body: `You may grow old and trembling in your anatomies,
You may lie awake at night listening to the
disorder of your veins or views,
You may see the world you had being
eaten alive or stale away,
Or being devastated by evil lunatics,
Or know your honour trampled in the sewers of baser minds.
There is only thing left then- to learn.
Learn why the world wags and what wags it.
The only thing I claim notary is that
The mind can never exhaust, never alienate,
Never be tortured by, never fear or distrust,
And never dream of regretting.
And if it does believe your heart to be in meddles.
Ones that need to be untwined,
How that must be solved that’s upto you,
But be or not be, live along or learn
While you do.`,
      note: '(Adapted verse from The Once and Future King by T. H. White)'
    },
    {
      title: 'there’s bakers next door.',
      body: `flour seeps through the vents of
my apartment, treacles and treats are
alluring my dogs and leashes aren’t
enough for them anymore
as the caramel draws them out
full of chatter and cheer that i silently
appreciate, as i knit another blanket to
toss on my couch
for the idyllic snowy
weeks,
snow angeling by the crackling fire
who knew of tradition- of love, and
customs, adapting as the leaves fall and
embracing as boughs sink to hug white, cushy blankets?
see, romeo & juliet were foretold in the stars,
no? their paths intertwined like lattice
crust over a cherry filling, sweet and
sticky and blissful like my mama’s pies
far away in new orleans
and perhaps the bakers weren’t written by sparkly strings
in the skies above, but they were in my heart
over a wintery harvest of baked goods
and hot mugs of full-affection.`,
      note: '(Christmas treat from my side · More to publish in upcoming Art Blog website project)'
    }
  ];

  const poemTitleEl = document.getElementById('poem-title');
  const poemBodyEl = document.getElementById('poem-body');
  const poemNoteEl = document.getElementById('poem-note');

  const showPoem = (idx) => {
    const p = POEMS[idx] || POEMS[0];
    if (poemTitleEl) poemTitleEl.textContent = p.title;
    if (poemBodyEl) poemBodyEl.textContent = p.body;
    if (poemNoteEl) poemNoteEl.textContent = p.note;
  };
  showPoem(0);

  document.querySelectorAll('.poem-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.poem-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      showPoem(Number(tab.dataset.poem));
      SciFiAudio.playJumpBlip(540);
    });
  });

  /* ========================================================================
     7. INTERACTIVE TECH STACK CONSTELLATION GRAPH (ALL REPOSITORIES)
     ======================================================================== */
  const STACK_DATA = {
    hub: {
      id: 'hub',
      label: '@architacode8',
      x: 240,
      y: 190,
      r: 30,
      color: '#B6FF00',
      summary: 'All 67 public repositories + 4 upstream open-source repositories. Click any outer language or tool node to filter projects and pull requests built with that stack.',
      items: [
        { name: 'GitHub Profile (@architacode8)', tag: '67 REPOS', url: 'https://github.com/architacode8' },
        { name: 'S-AI-Projects/first-contributions (10 PRs)', tag: 'R03-T031..T040', url: 'https://github.com/S-AI-Projects/first-contributions/pulls' },
        { name: 'SuraagSIH (Team Syndicate IX)', tag: 'SIH / VANGUARDS', url: 'https://github.com/anuradhaagaur/SuraagSIH' },
        { name: 'packwise-ai (Aavran AI 2.0)', tag: 'DEPLOYED', url: 'https://github.com/anuradhaagaur/packwise-ai' }
      ]
    },
    html: {
      id: 'html',
      label: 'HTML5',
      x: 110,
      y: 78,
      r: 24,
      color: '#53F6FF',
      summary: '33 repositories on @architacode8 plus 22 unified HTML pages in AIverse PR #69.',
      items: [
        { name: 'p3-llm-playground', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/p3-llm-playground' },
        { name: 'p4-perplexity-engine', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/p4-perplexity-engine' },
        { name: 'p2-llm-pipeline', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/p2-llm-pipeline' },
        { name: 'p1_ggl_search_compare', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/p1_ggl_search_compare' },
        { name: 'searchengine-optimization-game', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/searchengine-optimization-game' },
        { name: 'Hand-to-Emoji-App & Selfie-Part-2', tag: 'GH PAGES', url: 'https://github.com/architacode8/Hand-to-Emoji-App' },
        { name: 'AIverse PR #69 (22 HTML pages)', tag: 'OSS MERGED', url: 'https://github.com/siddhitripathi25/AIverse/pull/69' }
      ]
    },
    js: {
      id: 'js',
      label: 'JavaScript',
      x: 370,
      y: 78,
      r: 24,
      color: '#B6FF00',
      summary: '15 repositories plus critical bug fixes and dynamic navigation PRs across open-source projects.',
      items: [
        { name: 'code-roller-website PR #63, #66, #67', tag: 'OSS MERGED', url: 'https://github.com/Prabhav1437/code-roller-website/pull/66' },
        { name: 'AIverse PR #69 (courses.js, nav.js, script.js)', tag: 'OSS MERGED', url: 'https://github.com/siddhitripathi25/AIverse/pull/69' },
        { name: 'NovaStudios PR #165 (main.js, skiplink.js)', tag: 'OSS MERGED', url: 'https://github.com/kartikktripathi/NovaStudios/pull/165' },
        { name: 'AI-DJ-MUSIC-WEBAPP', tag: 'GH PAGES', url: 'https://github.com/architacode8/AI-DJ-MUSIC-WEBAPP' },
        { name: 'AI-Ping-Pong', tag: 'GH PAGES', url: 'https://github.com/architacode8/AI-Ping-Pong' },
        { name: 'Word-quiz', tag: 'VERCEL LIVE', url: 'https://github.com/architacode8/Word-quiz' },
        { name: 'AI-Object-Finder & AI-BABY-SURVEILLANCE', tag: 'GH PAGES', url: 'https://github.com/architacode8/AI-Object-Finder' }
      ]
    },
    ts: {
      id: 'ts',
      label: 'TypeScript',
      x: 410,
      y: 215,
      r: 22,
      color: '#53F6FF',
      summary: 'React + TypeScript + Vite team hackathon architectures and MBRDI conceptual modeling.',
      items: [
        { name: 'SuraagSIH (React 19 + TypeScript + D3 + Three.js)', tag: 'VANGUARDS 3RD', url: 'https://github.com/anuradhaagaur/SuraagSIH' },
        { name: 'packwise-ai (React 18 + TS + Recharts + jsPDF)', tag: 'AAVRAN AI', url: 'https://github.com/anuradhaagaur/packwise-ai' },
        { name: 'PITSTOP.EV (Decision Modeling Concept)', tag: 'MBRDI', url: '#projects' }
      ]
    },
    python: {
      id: 'python',
      label: 'Python',
      x: 72,
      y: 215,
      r: 23,
      color: '#6EFF7A',
      summary: '6 solo Python repositories plus 10 automated Git-state verification suites (check.py & pytest) in S-AI-Projects/first-contributions.',
      items: [
        { name: 'first-contributions PR #62–#111 (check.py & pytest)', tag: '10 PRs', url: 'https://github.com/S-AI-Projects/first-contributions/pull/109' },
        { name: 'spacelaunch', tag: 'PYTHON', url: 'https://github.com/architacode8/spacelaunch' },
        { name: 'image-processing / flipimg / image-rotation / bw', tag: 'PYTHON', url: 'https://github.com/architacode8/image-processing' },
        { name: 'Covid-Stats', tag: 'PYTHON', url: 'https://github.com/architacode8/Covid-Stats' }
      ]
    },
    css: {
      id: 'css',
      label: 'CSS3',
      x: 120,
      y: 318,
      r: 20,
      color: '#9B70FF',
      summary: 'Responsive layouts, accessibility skip-link positioning, and cyber-themed UI styling.',
      items: [
        { name: 'NovaStudios PR #165 (global.css, navbar.css)', tag: 'OSS MERGED', url: 'https://github.com/kartikktripathi/NovaStudios/pull/165' },
        { name: 'AIverse PR #69 (style.css, responsive.css)', tag: 'OSS MERGED', url: 'https://github.com/siddhitripathi25/AIverse/pull/69' },
        { name: 'portfolio-mock', tag: 'CSS / UI', url: 'https://github.com/architacode8/portfolio-mock' }
      ]
    },
    git: {
      id: 'git',
      label: 'Git / Docs',
      x: 240,
      y: 332,
      r: 22,
      color: '#B6FF00',
      summary: 'Reproducible Git internals documentation, workflow scenarios, and automated repository assertions.',
      items: [
        { name: 'S-AI-Projects/first-contributions (R03-T031..T040)', tag: '10 PRs', url: 'https://github.com/S-AI-Projects/first-contributions/pulls' },
        { name: 'architacode8/first-contributions-snai', tag: 'FORK', url: 'https://github.com/architacode8/first-contributions-snai' },
        { name: 'architacode8/minigit-snai', tag: 'FORK', url: 'https://github.com/architacode8/minigit-snai' }
      ]
    },
    data: {
      id: 'data',
      label: 'SQL / n8n / K8s',
      x: 362,
      y: 318,
      r: 21,
      color: '#9B70FF',
      summary: 'Supabase PostgreSQL/RLS, n8n workflow automation (Archon 3rd), Docker/Kubernetes & robotics.',
      items: [
        { name: 'packwise-ai (PostgreSQL / Supabase / RLS)', tag: 'PLPGSQL', url: 'https://github.com/anuradhaagaur/packwise-ai' },
        { name: 'Project Archon (n8n Challenge 3rd + Best Presentation)', tag: 'N8N', url: 'https://github.com/architacode8/Project-_Archon_p4' },
        { name: 'Tinkercad & Wokwi Robotics Prototypes', tag: 'HARDWARE', url: 'https://wokwi.com/makers/architap8' },
        { name: 'Hacktoberfest ’26 Kubernetes Booth Lead', tag: 'K8S', url: '#education' }
      ]
    }
  };

  const GRAPH_EDGES = [
    ['hub', 'html'], ['hub', 'js'], ['hub', 'ts'], ['hub', 'python'],
    ['hub', 'css'], ['hub', 'git'], ['hub', 'data'],
    ['html', 'css'], ['html', 'js'], ['js', 'ts'], ['python', 'git'], ['ts', 'data']
  ];

  const initStackGraph = () => {
    const edgesG = document.getElementById('graph-edges');
    const nodesG = document.getElementById('graph-nodes');
    const nameEl = document.getElementById('inspector-node-name');
    const countEl = document.getElementById('inspector-count');
    const sumEl = document.getElementById('inspector-summary');
    const listEl = document.getElementById('inspector-repo-list');
    if (!edgesG || !nodesG) return;

    const svgNS = 'http://www.w3.org/2000/svg';

    GRAPH_EDGES.forEach(([a, b]) => {
      const na = STACK_DATA[a];
      const nb = STACK_DATA[b];
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', na.x);
      line.setAttribute('y1', na.y);
      line.setAttribute('x2', nb.x);
      line.setAttribute('y2', nb.y);
      line.classList.add('graph-edge');
      line.dataset.a = a;
      line.dataset.b = b;
      edgesG.appendChild(line);
    });

    const selectNode = (id) => {
      const node = STACK_DATA[id];
      if (!node) return;

      document.querySelectorAll('.graph-node').forEach((g) => {
        g.classList.toggle('active', g.dataset.id === id);
      });
      document.querySelectorAll('.graph-edge').forEach((e) => {
        e.classList.toggle('active', e.dataset.a === id || e.dataset.b === id);
      });

      if (nameEl) nameEl.textContent = `NODE // ${node.label.toUpperCase()}`;
      if (countEl) countEl.textContent = `${node.items.length} LINKED ENTRIES`;
      if (sumEl) sumEl.textContent = node.summary;
      if (listEl) {
        listEl.innerHTML = '';
        node.items.forEach((item) => {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = item.url;
          if (item.url.startsWith('http')) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          a.innerHTML = `<span>${item.name}</span><span class="green-accent">${item.tag} &nearr;</span>`;
          li.appendChild(a);
          listEl.appendChild(li);
        });
      }
    };

    Object.values(STACK_DATA).forEach((node) => {
      const g = document.createElementNS(svgNS, 'g');
      g.classList.add('graph-node');
      g.dataset.id = node.id;
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Inspect ${node.label} repositories`);

      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', node.x);
      circle.setAttribute('cy', node.y);
      circle.setAttribute('r', node.r);
      circle.setAttribute('fill', 'rgba(17, 23, 25, 0.95)');
      circle.setAttribute('stroke', node.color);
      circle.setAttribute('stroke-width', '2');

      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', node.x);
      text.setAttribute('y', node.y + 4);
      text.setAttribute('text-anchor', 'middle');
      text.textContent = node.label;

      g.appendChild(circle);
      g.appendChild(text);

      const activate = () => {
        selectNode(node.id);
        SciFiAudio.playJumpBlip(620);
      };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });

      nodesG.appendChild(g);
    });

    selectNode('hub');
  };
  initStackGraph();

  /* ========================================================================
     8. SOLO PROJECTS CATEGORY FILTER
     ======================================================================== */
  document.querySelectorAll('.proj-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      document.querySelectorAll('.proj-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('#solo-projects-grid .solo-card').forEach((card) => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat);
      });
      SciFiAudio.playJumpBlip(480);
    });
  });

  /* ========================================================================
     9. RIGHT-SIDE DRAWERS: CYBER SHELL & ARCHITA.AI CHAT
     ======================================================================== */
  const shellDrawer = document.getElementById('cyber-shell-drawer');
  const llmDrawer = document.getElementById('llm-chat-drawer');
  const shellBtn = document.getElementById('shell-toggle-btn');
  const llmBtn = document.getElementById('llm-toggle-btn');

  const setDrawer = (drawer, btn, open) => {
    if (!drawer || !btn) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  shellBtn?.addEventListener('click', () => {
    const next = !shellDrawer.classList.contains('open');
    setDrawer(llmDrawer, llmBtn, false);
    setDrawer(shellDrawer, shellBtn, next);
    if (next) {
      SciFiAudio.playJumpBlip(560);
      document.getElementById('shell-input')?.focus();
    }
  });

  llmBtn?.addEventListener('click', () => {
    const next = !llmDrawer.classList.contains('open');
    setDrawer(shellDrawer, shellBtn, false);
    setDrawer(llmDrawer, llmBtn, next);
    if (next) {
      SciFiAudio.playJumpBlip(680);
      document.getElementById('llm-input')?.focus();
    }
  });

  document.getElementById('shell-close-btn')?.addEventListener('click', () => setDrawer(shellDrawer, shellBtn, false));
  document.getElementById('llm-close-btn')?.addEventListener('click', () => setDrawer(llmDrawer, llmBtn, false));

  // Cyber Shell Command Engine (sci-fi portal-burst / singularity)
  const shellOutput = document.getElementById('shell-output');
  const shellInput = document.getElementById('shell-input');

  const appendShell = (text, cls = '') => {
    if (!shellOutput) return;
    const div = document.createElement('div');
    div.className = `shell-line ${cls}`;
    div.textContent = text;
    shellOutput.appendChild(div);
    shellOutput.scrollTop = shellOutput.scrollHeight;
  };

  const FACTS = [
    'Octopuses have three hearts and copper-based blue blood (hemocyanin) suited for cold, low-oxygen depths.',
    'One day on Venus is longer than a Venusian year — it rotates backward in ~243 Earth days vs ~225 days to orbit the Sun.',
    'Neutron stars are so dense that a teaspoon of their matter would weigh roughly hundreds of millions of tons on Earth.',
    'Your DNA shares about 60% of its genes with a banana — biology loves reusing ancient cellular machinery.'
  ];

  const runShellCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    appendShell(`ap18> ${cmd}`, 'sys');
    const parts = cmd.toLowerCase().split(/\s+/);
    const base = parts[0];

    if (base === 'help') {
      appendShell('COMMANDS: whoami | dims | warp <section> | portal-burst | singularity | quantum-pulse | skills | prs | poems | facts | clear | exit', 'info');
    } else if (base === 'whoami') {
      appendShell('Archita Pandey (18) // B.Tech CSE (AI/ML) @ Newton School of Technology, ADYPU Pune (Batch of 2030). GitHub: @architacode8.');
    } else if (base === 'dims') {
      appendShell('SECTORS: about | skills | contributions | projects | education | contact', 'info');
    } else if (base === 'warp') {
      const target = parts[1];
      const valid = ['about', 'skills', 'contributions', 'projects', 'education', 'contact'];
      if (valid.includes(target)) {
        appendShell(`Engaging portal gun -> #${target}...`, 'info');
        triggerWarpTo(`#${target}`, `WARPING TO // ${target.toUpperCase()}`);
      } else {
        appendShell('Usage: warp <about|skills|contributions|projects|education|contact>', 'err');
      }
    } else if (base === 'portal-burst' || base === 'quantum-pulse') {
      appendShell('Initiating C-137 Quantum Portal Burst across viewport...', 'info');
      triggerSciFiAnomaly('portal-burst');
    } else if (base === 'singularity') {
      appendShell('Stabilizing swirling dimensional singularity rift...', 'info');
      triggerSciFiAnomaly('singularity');
    } else if (base === 'skills') {
      appendShell('Python, JavaScript, TypeScript, C++, HTML5, CSS3, React, PostgreSQL/Supabase, n8n, Git, Docker & Kubernetes (learning), Math & Physics.');
    } else if (base === 'prs') {
      appendShell('1) S-AI-Projects/first-contributions (#62..#111, R03-T031..T040)\n2) Prabhav1437/code-roller-website (#63, #66, #67)\n3) siddhitripathi25/AIverse (#69)\n4) kartikktripathi/NovaStudios (#165)', 'info');
    } else if (base === 'poems') {
      appendShell('01. Parijat on my desk | 02. Never Stop Learning | 03. there\'s bakers next door. (More coming in upcoming Art Blog project!)');
    } else if (base === 'facts') {
      appendShell(FACTS[Math.floor(Math.random() * FACTS.length)], 'info');
    } else if (base === 'clear') {
      if (shellOutput) shellOutput.innerHTML = '';
    } else if (base === 'exit') {
      setDrawer(shellDrawer, shellBtn, false);
    } else {
      appendShell(`Unknown command "${base}". Type "help" for valid directives.`, 'err');
    }
    SciFiAudio.playJumpBlip(500);
  };

  document.getElementById('shell-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!shellInput) return;
    runShellCommand(shellInput.value);
    shellInput.value = '';
  });

  document.querySelectorAll('.quick-cmd').forEach((btn) => {
    btn.addEventListener('click', () => runShellCommand(btn.dataset.cmd));
  });

  // Archita.AI Knowledge Base Chat
  const KB_ENTRIES = [
    {
      keys: ['career', 'goal', 'intern', 'internship', 'job', 'remote', 'objective', 'future', 'aim', 'work'],
      answer: 'Archita aims to make impactful contributions in AI, space & ML research, and sustainable technology projects. She is actively looking for remote internship and learning opportunities in software development and AI.'
    },
    {
      keys: ['education', 'college', 'university', 'school', 'degree', 'adypu', 'newton', 'nst', '2030', 'grade', '8th', '9th', '10th', '11th', '12th', 'jee', 'ryan', 'dps', 'delhi public'],
      answer: 'Archita (18) is in Semester 1 of B.Tech CSE (AI/ML) at Newton School of Technology, Ajeenkya D Y Patil University (Pune), started Aug 7, 2026 (Batch of 2030), studying math & physics for engineering and robotics. She completed 8th–10th grade at Ryan International School, Vasant Kunj, New Delhi (8th: School Tech Club Createch maintainer, 7th in ad making, Inter-Zonal Poetry winner, HTML/CSS; 9th: Dept. Minister of Info & Broadcasting, Hydroponics Club, ATAL Tinkering Lab circuits & Blender, Aspiring Author Award, NCO Bronze + Zonal Rank 26; 10th: Hydroponics Lead, Editorial Board Sub-Editor, Aspiring Author Award, ZEE MindWars Spelling Bee winner & GK runner-up, NCO School Winner + International Rank 101) and 11th–12th grade at Delhi Public School, Vasant Kunj (JEE prep, science & research, classical literature & philosophy, Python & PostgreSQL fundamentals).'
    },
    {
      keys: ['art', 'philosophy', 'book', 'books', 'play', 'plays', 'literature', 'read', 'reading', 'mind', 'curious', 'curiosity', 'one track'],
      answer: 'Archita is curious about everything and doesn\'t have a one-track mind, leading her to brainstorm and research across AI, robotics, astronomy, and literature. She reads philosophy and classic plays, viewing art as "an attempt to give form to things that occupy our minds but remain beyond our grasp." She believes we are defined not just by what we possess, but by what we spend our lives contemplating — and our greatest absences often become the subjects of our greatest creations.'
    },
    {
      keys: ['poem', 'poems', 'poetry', 'parijat', 'bakers', 'never stop learning', 'write', 'writing', 'blog'],
      answer: 'She has written three featured poems on this site: "Parijat on my desk", "Never Stop Learning" (adapted from T. H. White\'s The Once and Future King), and "there\'s bakers next door." (a warm winter Christmas piece). She also plans to publish more poetry and essays in an upcoming Art Blog website project.'
    },
    {
      keys: ['hobby', 'hobbies', 'karaoke', 'swim', 'swimming', 'run', 'running', 'music', 'film', 'movie', 'cartoon', 'humor', 'humour', 'fact', 'biology', 'space'],
      answer: 'Off-duty, Archita loves karaoke, swimming, running long distances, and analyzing music and films. She also brings random biology and space facts paired with an awkward sense of humor shaped by tons of cartoons and movies!'
    },
    {
      keys: ['open source', 'pr', 'pull request', 'first-contributions', 'code-roller', 'aiverse', 'novastudios', 'github', 'task'],
      answer: 'Her open-source PRs across 4 upstream repos: (1) S-AI-Projects/first-contributions — 10 PRs (#62–#111, Tasks R03-T031 to R03-T040) adding reproducible Git workflow guides + Python check.py/pytest suites; (2) Prabhav1437/code-roller-website — merged PRs #63 (contact form fix), #66 (timeUtils.js math/date fixes), #67 (validateEmail ReDoS fix & asset cleanup); (3) siddhitripathi25/AIverse — merged PR #69 unifying dynamic course dropdowns across 22 pages; (4) kartikktripathi/NovaStudios — merged PR #165 fixing accessibility skip-link strip positioning.'
    },
    {
      keys: ['project', 'suraag', 'aavran', 'packwise', 'pitstop', 'mbrdi', 'ev', 'hackathon', 'vanguard', 'archon', 'sih', 'hacktoberfest'],
      answer: 'Key team projects & hackathons: SURAAG AI (criminal network analysis & XAI platform — NST Vanguards 3rd Place as Team Syndicate IX & SIH\'26 Internal Selection), AAVRAN AI / Packwise AI 2.0 (13+ polymer sustainable packaging advisor with Supabase & jsPDF), and PITSTOP.EV for MBRDI (confidence-aware EV charging decision concept pitched at MBRDI Climate Tech Launchpad). She also placed 3rd overall & 3rd in the n8n challenge with Best Presentation at Project Archon, and served as a Kubernetes booth lead at Hacktoberfest \'26.'
    },
    {
      keys: ['skill', 'stack', 'tech', 'python', 'cpp', 'c++', 'docker', 'kubernetes', 'postgresql', 'n8n', 'robotics', 'tinkercad', 'wokwi'],
      answer: 'Her stack includes Python, HTML, CSS, JavaScript, TypeScript, C++ (learning/CP), n8n, PostgreSQL/Supabase (learning), Docker & Kubernetes (learning / Hacktoberfest\'26 booth lead), plus Tinkercad & Wokwi robotics/circuits and active membership in NST SDC & IRIS Robotics Club.'
    },
    {
      keys: ['contact', 'email', 'linkedin', 'reach', 'hire', 'handle'],
      answer: 'You can reach Archita at architapandey358@gmail.com, inspect her code on GitHub (@architacode8: github.com/architacode8), or connect on LinkedIn (linkedin.com/in/archita-pandey-5b5034414/).'
    }
  ];

  const llmMessages = document.getElementById('llm-messages');
  const llmInput = document.getElementById('llm-input');

  const replyLLM = (question) => {
    const q = question.trim();
    if (!q || !llmMessages) return;

    const userDiv = document.createElement('div');
    userDiv.className = 'llm-msg user';
    userDiv.innerHTML = `<div class="msg-meta">VISITOR</div><p></p>`;
    userDiv.querySelector('p').textContent = q;
    llmMessages.appendChild(userDiv);

    const lower = q.toLowerCase();
    let best = null;
    let bestScore = 0;
    KB_ENTRIES.forEach((entry) => {
      const score = entry.keys.reduce((acc, k) => acc + (lower.includes(k) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    const responseText = best
      ? best.answer
      : 'Archita Pandey (18) is a B.Tech CSE (AI/ML) student at Newton School of Technology, ADYPU Pune (Batch of 2030), interested in AI, robotics, astronomy, research, literature, and sustainable tech. Try asking about her education timeline, open-source PRs, Suraag/Aavran/Pitstop.ev projects, poems, art philosophy, or career goals!';

    const botDiv = document.createElement('div');
    botDiv.className = 'llm-msg bot';
    botDiv.innerHTML = `<div class="msg-meta">ARCHITA.AI // DIM-AP18</div><p></p>`;
    botDiv.querySelector('p').textContent = responseText;
    llmMessages.appendChild(botDiv);
    llmMessages.scrollTop = llmMessages.scrollHeight;
    SciFiAudio.playJumpBlip(660);
  };

  document.getElementById('llm-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!llmInput) return;
    replyLLM(llmInput.value);
    llmInput.value = '';
  });

  document.querySelectorAll('.llm-chip').forEach((chip) => {
    chip.addEventListener('click', () => replyLLM(chip.dataset.q));
  });

  /* ========================================================================
     10. COPY EMAIL & PROOF LIGHTBOX MODAL
     ======================================================================== */
  const copyBtn = document.getElementById('copy-email-btn');
  const emailSpan = document.getElementById('display-email');
  const copyBtnText = document.getElementById('copy-btn-text');
  const copyAlert = document.getElementById('copy-alert');

  copyBtn?.addEventListener('click', async () => {
    const email = emailSpan?.dataset.email || 'architapandey358@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      if (copyBtnText) copyBtnText.textContent = 'COPIED!';
      copyAlert?.classList.add('show');
      SciFiAudio.playJumpBlip(720);
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = 'COPY EMAIL';
        copyAlert?.classList.remove('show');
      }, 2400);
    } catch {
      if (copyBtnText) copyBtnText.textContent = 'COPY FAILED';
    }
  });

  // Lightbox Modal
  const lbModal = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('.lightbox-trigger').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lbModal || !lbImg || !lbCaption) return;
      lbImg.src = el.dataset.img;
      lbImg.alt = el.dataset.caption || 'Verification Proof';
      lbCaption.textContent = el.dataset.caption || '';
      lbModal.classList.add('open');
      lbModal.setAttribute('aria-hidden', 'false');
      SciFiAudio.playJumpBlip(600);
    });
  });

  const closeLightbox = () => {
    lbModal?.classList.remove('open');
    lbModal?.setAttribute('aria-hidden', 'true');
  };
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lbModal?.addEventListener('click', (e) => {
    if (e.target === lbModal) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawer(shellDrawer, shellBtn, false);
      setDrawer(llmDrawer, llmBtn, false);
    }
  });

  initCosmicCanvas();
});
