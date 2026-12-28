import { useEffect, useRef } from 'react';

interface OrganicTreeCanvasProps {
  skipIntro: boolean;
  onIntroComplete: () => void;
}

interface TreeParticle {
  x: number;
  y: number;
  z: number;
  // Normalized radial distance from living heart (0..1) for pulse-driven emergence
  dist: number;
  // Soft inward/outward radial offset before coalescing
  ox: number;
  oy: number;
  oz: number;
  size: number;
  alpha: number;
  soft: boolean;
  phase: number;
  driftAmp: number;
  layer: 'trunk' | 'root' | 'branch' | 'canopy';
}

interface BranchSegment {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  width: number;
  alpha: number;
  distStart: number;
  distEnd: number;
  kind: 'trunk' | 'root' | 'branch';
}

interface DustParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  speedY: number;
  phase: number;
}

// Deterministic Mulberry32 PRNG for a balanced, sculptural oak-dome silhouette
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HEART = { x: 0, y: 0.42, z: 0 };

function buildOakDomeTree() {
  const rng = createRng(20260719);
  const particles: TreeParticle[] = [];
  const segments: BranchSegment[] = [];

  const normDist = (x: number, y: number, z: number) => {
    const raw = Math.hypot((x - HEART.x) * 0.88, (y - HEART.y) * 1.05, z - HEART.z);
    return Math.min(1, raw / 1.18);
  };

  const pushParticle = (
    x: number,
    y: number,
    z: number,
    size: number,
    alpha: number,
    soft: boolean,
    layer: TreeParticle['layer'],
  ) => {
    const dx = x - HEART.x;
    const dy = y - HEART.y;
    const dz = z - HEART.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    // Gentle curved arrival offset before the pulse locks each particle into form
    const offsetMag = 0.06 + rng() * 0.14;
    particles.push({
      x,
      y,
      z,
      dist: normDist(x, y, z),
      ox: (dx / len) * offsetMag + (rng() - 0.5) * 0.05,
      oy: (dy / len) * offsetMag + (rng() - 0.5) * 0.04,
      oz: (dz / len) * offsetMag,
      size,
      alpha,
      soft,
      phase: rng() * Math.PI * 2,
      driftAmp: layer === 'canopy' ? 0.0085 : layer === 'root' ? 0.0028 : 0.0022,
      layer,
    });
  };

  const scatterAlongSegment = (
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    radius: number,
    count: number,
    sizeBase: number,
    sizeVar: number,
    alphaBase: number,
    alphaVar: number,
    softProb: number,
    layer: TreeParticle['layer'],
  ) => {
    for (let k = 0; k < count; k++) {
      const t = rng();
      const ang = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * radius;
      const px = x1 + (x2 - x1) * t + Math.cos(ang) * r;
      const py = y1 + (y2 - y1) * t + (rng() - 0.5) * radius * 0.45;
      const pz = z1 + (z2 - z1) * t + Math.sin(ang) * r;
      pushParticle(px, py, pz, sizeBase + rng() * sizeVar, alphaBase + rng() * alphaVar, rng() < softProb, layer);
    }
  };

  // --- 1. TAPERED ORGANIC TRUNK (y: -0.02 -> 0.44, flared collar r=0.088 -> r=0.042) ---
  const trunkSteps = 22;
  let tx = 0;
  let ty = -0.02;
  let tz = 0;
  for (let i = 0; i < trunkSteps; i++) {
    const u = i / (trunkSteps - 1);
    const nextY = -0.02 + u * 0.46;
    const nextX = Math.sin(u * Math.PI * 1.15) * 0.022;
    const nextZ = Math.cos(u * Math.PI * 0.9) * 0.014 - 0.008;
    const flare = Math.pow(1 - u, 2.3) * 0.046;
    const radius = 0.042 + flare;

    segments.push({
      x1: tx,
      y1: ty,
      z1: tz,
      x2: nextX,
      y2: nextY,
      z2: nextZ,
      width: 6.2 * (1 - u * 0.42),
      alpha: 0.34 - u * 0.06,
      distStart: normDist(tx, ty, tz),
      distEnd: normDist(nextX, nextY, nextZ),
      kind: 'trunk',
    });

    scatterAlongSegment(tx, ty, tz, nextX, nextY, nextZ, radius, 38, 1.0, 1.6, 0.24, 0.42, 0.45, 'trunk');
    tx = nextX;
    ty = nextY;
    tz = nextZ;
  }

  // Subtle twisted bark light veins running up the trunk into the crown
  for (let v = 0; v < 7; v++) {
    const startAng = (v / 7) * Math.PI * 2;
    let vx = Math.cos(startAng) * 0.072;
    let vy = -0.03;
    let vz = Math.sin(startAng) * 0.062;
    for (let s = 1; s <= 12; s++) {
      const u = s / 12;
      const ny = -0.03 + u * 0.47;
      const ang = startAng + u * 0.55;
      const nr = 0.036 + Math.pow(1 - u, 2.2) * 0.04;
      const nx = Math.sin(u * Math.PI * 1.15) * 0.022 + Math.cos(ang) * nr;
      const nz = Math.cos(u * Math.PI * 0.9) * 0.014 - 0.008 + Math.sin(ang) * nr * 0.88;
      segments.push({
        x1: vx,
        y1: vy,
        z1: vz,
        x2: nx,
        y2: ny,
        z2: nz,
        width: 1.05 * (1 - u * 0.25),
        alpha: 0.2,
        distStart: normDist(vx, vy, vz),
        distEnd: normDist(nx, ny, nz),
        kind: 'trunk',
      });
      vx = nx;
      vy = ny;
      vz = nz;
    }
  }

  // --- 2. SPREADING ROOT NETWORK (10 primary roots fanning widely into 2-3 sub-generations) ---
  const growRoot = (
    x: number,
    y: number,
    z: number,
    yaw: number,
    pitch: number,
    length: number,
    depth: number,
  ) => {
    const steps = depth === 0 ? 6 : 4;
    let cx = x;
    let cy = y;
    let cz = z;
    let ang = yaw;
    let p = pitch;

    for (let i = 0; i < steps; i++) {
      const segLen = length / steps;
      ang += (rng() - 0.5) * 0.34;
      // Gently arc outward horizontally then curl subtly downward at root tips
      p = Math.max(-0.46, Math.min(0.05, p - 0.04 + (rng() - 0.48) * 0.14));
      const horiz = Math.cos(p) * segLen;
      const nx = cx + Math.cos(ang) * horiz;
      const ny = cy + Math.sin(p) * segLen;
      const nz = cz + Math.sin(ang) * horiz;
      const taper = 1 - i / (steps + 1.2);
      const radius = Math.max(0.005, (depth === 0 ? 0.026 : depth === 1 ? 0.013 : 0.006) * taper);

      segments.push({
        x1: cx,
        y1: cy,
        z1: cz,
        x2: nx,
        y2: ny,
        z2: nz,
        width: Math.max(0.45, (depth === 0 ? 2.8 : depth === 1 ? 1.4 : 0.72) * taper),
        alpha: depth === 0 ? 0.3 : depth === 1 ? 0.2 : 0.12,
        distStart: normDist(cx, cy, cz),
        distEnd: normDist(nx, ny, nz),
        kind: 'root',
      });

      const pCount = depth === 0 ? 11 : depth === 1 ? 6 : 3;
      scatterAlongSegment(
        cx,
        cy,
        cz,
        nx,
        ny,
        nz,
        radius,
        pCount,
        depth === 0 ? 1.0 : 0.8,
        1.1,
        depth === 0 ? 0.28 : 0.18,
        0.28,
        0.55,
        'root',
      );

      if (depth < 2 && i >= 1 && rng() > 0.34) {
        const side = rng() > 0.5 ? 1 : -1;
        growRoot(
          nx,
          ny,
          nz,
          ang + side * (0.34 + rng() * 0.44),
          p - 0.05 - rng() * 0.1,
          length * (0.58 + rng() * 0.16),
          depth + 1,
        );
      }

      cx = nx;
      cy = ny;
      cz = nz;
    }
  };

  const rootCount = 10;
  for (let i = 0; i < rootCount; i++) {
    const baseAng = (i / rootCount) * Math.PI * 2 + (rng() - 0.5) * 0.25;
    growRoot(
      Math.cos(baseAng) * 0.055,
      0.015,
      Math.sin(baseAng) * 0.052,
      baseAng,
      -0.16 - rng() * 0.14,
      0.38 + rng() * 0.26,
      0,
    );
  }

  // Soft low elliptical collar mist under the roots
  for (let i = 0; i < 120; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = 0.05 + Math.pow(rng(), 1.35) * 0.56;
    pushParticle(
      Math.cos(ang) * rad,
      -0.055 + (rng() - 0.5) * 0.06,
      Math.sin(ang) * rad * 0.8,
      1.1 + rng() * 2.0,
      0.08 + rng() * 0.16,
      true,
      'root',
    );
  }

  // --- 3. WIDE, FULL OAK-DOME BRANCHING CANOPY ---
  const addOakFoliageCluster = (
    cx: number,
    cy: number,
    cz: number,
    count: number,
    rx: number,
    ry: number,
  ) => {
    for (let i = 0; i < count; i++) {
      const u = rng();
      const v = rng();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      // Fuller soft dome distribution favoring outer leaf shell for sculpted volume
      const rad = 0.2 + Math.pow(rng(), 0.52) * 0.8;
      const px = cx + Math.sin(phi) * Math.cos(theta) * rx * rad;
      const py = cy + Math.cos(phi) * ry * rad;
      const pz = cz + Math.sin(phi) * Math.sin(theta) * rx * 0.88 * rad;
      const isSpark = rng() > 0.84;
      pushParticle(
        px,
        py,
        pz,
        isSpark ? 2.2 + rng() * 1.9 : 0.85 + rng() * 1.3,
        isSpark ? 0.42 + rng() * 0.36 : 0.16 + rng() * 0.36,
        rng() > 0.38,
        'canopy',
      );
    }
  };

  // Subdivided curved branch generator so primary, secondary & tertiary limbs read organically
  const growBranch = (
    x: number,
    y: number,
    z: number,
    dx: number,
    dy: number,
    dz: number,
    length: number,
    depth: number,
    maxDepth: number,
  ) => {
    const norm = Math.hypot(dx, dy, dz) || 1;
    const ndx = dx / norm;
    const ndy = dy / norm;
    const ndz = dz / norm;

    const midCurve = (rng() - 0.5) * 0.045;
    const mx = x + ndx * length * 0.52 + midCurve;
    const my = y + ndy * length * 0.52 + 0.018 * (depth < 2 ? 1 : 0.5);
    const mz = z + ndz * length * 0.52 + (rng() - 0.5) * 0.035;

    const ex = x + ndx * length;
    const ey = y + ndy * length;
    const ez = z + ndz * length;

    const w1 = Math.max(0.45, 4.1 * Math.pow(0.64, depth));
    const w2 = Math.max(0.4, w1 * 0.78);
    // Keep branching veins distinctly luminous so anatomy weaves cleanly through the foliage
    const segAlpha = Math.max(0.14, 0.36 * Math.pow(0.84, depth));

    segments.push({
      x1: x,
      y1: y,
      z1: z,
      x2: mx,
      y2: my,
      z2: mz,
      width: w1,
      alpha: segAlpha,
      distStart: normDist(x, y, z),
      distEnd: normDist(mx, my, mz),
      kind: 'branch',
    });
    segments.push({
      x1: mx,
      y1: my,
      z1: mz,
      x2: ex,
      y2: ey,
      z2: ez,
      width: w2,
      alpha: segAlpha * 0.92,
      distStart: normDist(mx, my, mz),
      distEnd: normDist(ex, ey, ez),
      kind: 'branch',
    });

    const pRadius = Math.max(0.006, 0.028 * Math.pow(0.66, depth));
    const pCount = Math.max(4, Math.round(16 * Math.pow(0.75, depth)));
    scatterAlongSegment(x, y, z, mx, my, mz, pRadius, Math.ceil(pCount * 0.5), 0.95, 1.15, 0.24, 0.38, 0.5, 'branch');
    scatterAlongSegment(mx, my, mz, ex, ey, ez, pRadius * 0.85, Math.ceil(pCount * 0.5), 0.9, 1.1, 0.22, 0.36, 0.5, 'branch');

    if (depth >= maxDepth) {
      // Wide oak leaf cloud clusters (rx > ry)
      addOakFoliageCluster(ex, ey + 0.015, ez, 24, 0.19, 0.105);
      return;
    }

    if (depth >= maxDepth - 1) {
      addOakFoliageCluster(ex, ey + 0.01, ez, 12, 0.15, 0.088);
    }

    const childCount = depth === 0 ? 3 : depth === 1 ? 2 : rng() > 0.25 ? 2 : 1;
    const yawBase = Math.atan2(ndz, ndx);

    for (let c = 0; c < childCount; c++) {
      const spreadYaw =
        childCount === 1
          ? (rng() - 0.5) * 0.45
          : (c - (childCount - 1) / 2) * (0.78 + rng() * 0.34) + (rng() - 0.5) * 0.22;
      const newYaw = yawBase + spreadYaw;
      // Encourage wider horizontal dome arching rather than narrow upward cone
      const maxLift = depth >= 2 ? 0.68 : 0.78;
      const lift = Math.max(0.1, Math.min(maxLift, ndy * 0.72 + (rng() - 0.38) * 0.34));
      const horiz = Math.sqrt(Math.max(0.22, 1 - lift * lift * 0.78));
      const cdx = Math.cos(newYaw) * horiz;
      const cdz = Math.sin(newYaw) * horiz;
      const nextLen = length * (0.68 + rng() * 0.12);
      growBranch(ex, ey, ez, cdx, lift, cdz, nextLen, depth + 1, maxDepth);
    }
  };

  // Crown base anchored at top of trunk
  const crownX = tx;
  const crownY = ty - 0.015;
  const crownZ = tz;

  // 7 sweeping primary boughs shaping a broad, noble oak dome:
  // 2 wide-spreading lower lateral limbs, 3 mid arching limbs, 2 upper crown limbs
  const boughs = [
    { yaw: Math.PI + 0.18, elev: 0.36, len: 0.37, depth: 3 },  // Left low wide bough
    { yaw: -0.14, elev: 0.39, len: 0.36, depth: 3 },           // Right low wide bough
    { yaw: Math.PI * 0.72, elev: 0.58, len: 0.32, depth: 3 },  // Front-left mid
    { yaw: Math.PI * 0.26, elev: 0.56, len: 0.32, depth: 3 },  // Front-right mid
    { yaw: -Math.PI * 0.62, elev: 0.6, len: 0.31, depth: 3 },  // Back mid
    { yaw: Math.PI * 1.18, elev: 0.84, len: 0.29, depth: 3 },  // Upper-left crown
    { yaw: -Math.PI * 0.35, elev: 0.88, len: 0.28, depth: 3 }, // Upper-right crown
  ];

  for (const b of boughs) {
    const yaw = b.yaw + (rng() - 0.5) * 0.12;
    const dx = Math.cos(yaw) * Math.cos(b.elev);
    const dy = Math.sin(b.elev);
    const dz = Math.sin(yaw) * Math.cos(b.elev);
    growBranch(crownX, crownY, crownZ, dx, dy, dz, b.len + rng() * 0.04, 0, b.depth);
  }

  // Broad dome canopy haze (width ~ 1.4x height) to give lush silhouette cohesion
  for (let i = 0; i < 420; i++) {
    const u = rng();
    const v = rng();
    const theta = u * 2 * Math.PI;
    const phi = Math.acos(2 * v - 1);
    const rad = 0.22 + Math.pow(rng(), 0.56) * 0.78;
    const px = Math.sin(phi) * Math.cos(theta) * rad * 0.88;
    const py = 0.78 + Math.cos(phi) * rad * 0.41;
    const pz = Math.sin(phi) * Math.sin(theta) * rad * 0.72;
    pushParticle(px, py, pz, 0.9 + rng() * 2.1, 0.06 + rng() * 0.16, true, 'canopy');
  }

  // Restrained, quiet slow-drifting ambient dust (~72 particles)
  const dust: DustParticle[] = [];
  for (let i = 0; i < 72; i++) {
    dust.push({
      x: (rng() - 0.5) * 3.2,
      y: -0.45 + rng() * 2.2,
      z: (rng() - 0.5) * 1.9,
      size: 0.9 + rng() * 1.6,
      alpha: 0.07 + rng() * 0.18,
      speedY: 0.004 + rng() * 0.009,
      phase: rng() * Math.PI * 2,
    });
  }

  return { particles, segments, dust };
}

function createGlowSprite(size: number, innerStop: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(innerStop, 'rgba(255, 255, 255, 0.78)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.22)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export function OrganicTreeCanvas({ skipIntro, onIntroComplete }: OrganicTreeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onIntroComplete);

  useEffect(() => {
    onCompleteRef.current = onIntroComplete;
  }, [onIntroComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Standard 2D context avoids Safari alpha:false compositing quirks
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const shouldSkip = skipIntro || prefersReduced;

    const { particles, segments, dust } = buildOakDomeTree();
    const softSprite = createGlowSprite(32, 0.22);
    const crispSprite = createGlowSprite(14, 0.44);

    let cssW = 1280;
    let cssH = 720;
    let dpr = 1;

    const resize = () => {
      cssW = window.innerWidth || document.documentElement.clientWidth || 1280;
      cssH = window.innerHeight || document.documentElement.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
    };

    resize();
    window.addEventListener('resize', resize);
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', resize);
    }

    // Subtle gentle pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / Math.max(1, cssW) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, cssH) - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const INTRO_DURATION = 2.5; // seconds
    // Initialize on first RAF frame to prevent Safari negative (now - startTime) NaN values
    let startTime: number | null = null;
    let rafId = 0;

    if (shouldSkip && !completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current();
    }

    const drawFrame = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsedSec = Math.max(0, (now - startTime) / 1000);
      const introProgress = shouldSkip ? 1 : Math.max(0, Math.min(1, elapsedSec / INTRO_DURATION));

      if (!completedRef.current && introProgress >= 1) {
        completedRef.current = true;
        onCompleteRef.current();
      }

      // Smooth cubic ease for the expanding radial pulse (0.0s -> 2.1s)
      const pulseT = shouldSkip ? 1 : Math.max(0, Math.min(1, elapsedSec / 2.1));
      const waveRadius = 1 - Math.pow(1 - pulseT, 2.6);
      const settledEase = 1 - Math.pow(1 - introProgress, 3);

      // Gentle meditative breathing sway
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      const motionT = prefersReduced ? 0 : elapsedSec;
      const rotY = Math.sin(motionT * 0.19) * 0.16 + pointer.x * 0.1 * settledEase + motionT * 0.018;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const rotX = 0.09 + pointer.y * 0.035 * settledEase;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Generous centered framing with unobstructed obsidian negative space
      const isMobile = cssW < 768;
      const isPortraitTablet = !isMobile && cssW < 1024 && cssH > cssW;
      const treeScale = Math.max(
        60,
        isMobile
          ? Math.min(cssW * 0.56, cssH * 0.34)
          : isPortraitTablet
            ? Math.min(cssW * 0.44, cssH * 0.36)
            : Math.min(cssH * 0.43, cssW * 0.34),
      );
      const originX = cssW * 0.5;
      const originY = isMobile ? cssH * 0.67 : isPortraitTablet ? cssH * 0.68 : cssH * 0.72;
      const focal = 3.4;

      const project = (x: number, y: number, z: number) => {
        const rx = x * cosY - z * sinY;
        const rz0 = x * sinY + z * cosY;
        const ry = y * cosX - rz0 * sinX;
        const rz = y * sinX + rz0 * cosX;
        const persp = focal / (focal + rz + 0.9);
        return {
          px: originX + rx * treeScale * persp,
          py: originY - ry * treeScale * persp,
          persp,
          depth: rz,
        };
      };

      // --- 1) Pure Obsidian Backdrop ---
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cssW, cssH);

      // Heart position in screen space (center of radial pulse emergence)
      const heartScreen = project(HEART.x, HEART.y, HEART.z);

      // Soft ambient dome aura behind settled crown
      const crownAura = ctx.createRadialGradient(
        originX,
        originY - treeScale * 0.64,
        0,
        originX,
        originY - treeScale * 0.64,
        Math.max(1, treeScale * 1.18),
      );
      crownAura.addColorStop(0, `rgba(255, 255, 255, ${(0.105 * settledEase).toFixed(4)})`);
      crownAura.addColorStop(0.5, `rgba(255, 255, 255, ${(0.032 * settledEase).toFixed(4)})`);
      crownAura.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = crownAura;
      ctx.fillRect(0, 0, cssW, cssH);

      // Whisper-soft elliptical ground light beneath root collar
      const rootGlow = ctx.createRadialGradient(
        originX,
        originY + treeScale * 0.14,
        0,
        originX,
        originY + treeScale * 0.14,
        Math.max(1, treeScale * 0.82),
      );
      rootGlow.addColorStop(0, `rgba(255, 255, 255, ${(0.088 * settledEase).toFixed(4)})`);
      rootGlow.addColorStop(0.6, 'rgba(255, 255, 255, 0.02)');
      rootGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = rootGlow;
      ctx.fillRect(0, 0, cssW, cssH);

      // --- 2) Soft Luminous White Radial Energy Pulse (0.0s -> 2.3s) ---
      if (!shouldSkip && introProgress < 1) {
        const pulseFade = Math.sin(Math.min(1, introProgress / 0.96) * Math.PI);
        const outerR = Math.max(24, waveRadius * treeScale * 1.48);

        // Central soft birth glow
        const seedAlpha = Math.pow(1 - introProgress, 1.8) * 0.68;
        const seedOuterR = Math.max(1, treeScale * (0.28 + waveRadius * 0.42));
        const seedGrad = ctx.createRadialGradient(
          heartScreen.px,
          heartScreen.py,
          0,
          heartScreen.px,
          heartScreen.py,
          seedOuterR,
        );
        seedGrad.addColorStop(0, `rgba(255, 255, 255, ${seedAlpha.toFixed(3)})`);
        seedGrad.addColorStop(0.42, `rgba(255, 255, 255, ${(seedAlpha * 0.25).toFixed(3)})`);
        seedGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = seedGrad;
        ctx.fillRect(0, 0, cssW, cssH);

        // Delicate expanding radial energy ring
        const ringAlpha = pulseFade * 0.34;
        const ringInnerR = Math.max(0, outerR - 46);
        const ringOuterR = Math.max(ringInnerR + 1, outerR + 28);
        const ringGrad = ctx.createRadialGradient(
          heartScreen.px,
          heartScreen.py,
          ringInnerR,
          heartScreen.px,
          heartScreen.py,
          ringOuterR,
        );
        ringGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        ringGrad.addColorStop(0.62, `rgba(255, 255, 255, ${ringAlpha.toFixed(3)})`);
        ringGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = ringGrad;
        ctx.fillRect(0, 0, cssW, cssH);
      }

      // --- 3) Intricate Branching & Root Light Filaments (Grow outward with pulse) ---
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      const waveHead = shouldSkip ? 2 : waveRadius * 1.18;

      for (let i = 0; i < segments.length; i++) {
        const s = segments[i];
        const minD = Math.min(s.distStart, s.distEnd);
        const maxD = Math.max(s.distStart, s.distEnd);
        if (!shouldSkip && waveHead < minD) continue;

        const span = Math.max(0.04, maxD - minD);
        const segProgress = shouldSkip ? 1 : Math.min(1, (waveHead - minD) / span);
        // Subtle glow crest as wavefront passes
        const crest = shouldSkip ? 0 : Math.max(0, 1 - Math.abs(waveHead - maxD) / 0.16) * 0.25;

        const fromIsCloser = s.distStart <= s.distEnd;
        const sx = fromIsCloser ? s.x1 : s.x2;
        const sy = fromIsCloser ? s.y1 : s.y2;
        const sz = fromIsCloser ? s.z1 : s.z2;
        const ex = fromIsCloser ? s.x2 : s.x1;
        const ey = fromIsCloser ? s.y2 : s.y1;
        const ez = fromIsCloser ? s.z2 : s.z1;

        const gx = sx + (ex - sx) * segProgress;
        const gy = sy + (ey - sy) * segProgress;
        const gz = sz + (ez - sz) * segProgress;

        const p1 = project(sx, sy, sz);
        const p2 = project(gx, gy, gz);
        // Subtle 3D depth shading: closer limbs shine crisper
        const depthShade = Math.max(0.4, Math.min(1.18, p1.persp * 1.08));
        const finalAlpha = Math.min(
          0.9,
          (s.alpha + crest) * depthShade * (0.3 + 0.7 * segProgress),
        );

        ctx.strokeStyle = `rgba(255, 255, 255, ${finalAlpha.toFixed(3)})`;
        ctx.lineWidth = s.width * p1.persp * (isMobile ? 0.85 : 1);
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();
      }

      // --- 4) Soft Luminous Micro-Particles with 3D Depth Shading ---
      const breathPhase = motionT * 0.7;
      const breathScale = 1 + Math.sin(breathPhase) * 0.008;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const localT = shouldSkip
          ? 1
          : Math.max(0, Math.min(1, (waveHead - pt.dist + 0.08) / 0.34));
        if (localT <= 0.005) continue;

        const ease = 1 - Math.pow(1 - localT, 3);
        const remain = 1 - ease;
        // Brief silky brightness shimmer as the energy pulse coalesces the particle
        const crest = shouldSkip ? 0 : Math.sin(localT * Math.PI) * 0.28;

        const floatY = Math.sin(motionT * 0.62 + pt.phase) * pt.driftAmp;
        const floatX = Math.cos(motionT * 0.48 + pt.phase * 1.2) * pt.driftAmp * 0.65;

        const x = (pt.x + pt.ox * remain + floatX) * breathScale;
        const y = pt.y + pt.oy * remain + floatY;
        const z = (pt.z + pt.oz * remain) * breathScale;

        const proj = project(x, y, z);
        if (proj.px < -28 || proj.px > cssW + 28 || proj.py < -28 || proj.py > cssH + 28) continue;

        // Subtle 3D depth + upper canopy directional light shading
        const heightLight =
          pt.layer === 'canopy'
            ? 0.8 + Math.max(0, Math.min(0.32, (pt.y - 0.48) * 0.42))
            : 0.94;
        const depthShade = Math.max(0.34, Math.min(1.12, (1.14 - proj.depth * 0.5) * heightLight));
        const twinkle = 0.88 + 0.12 * Math.sin(motionT * 1.2 + pt.phase * 1.9);
        const a = Math.min(1, (pt.alpha * depthShade * twinkle + crest) * ease);

        const drawSize =
          pt.size * proj.persp * (pt.soft ? 3.25 : 2.1) * (isMobile ? 0.84 : 1) * (0.75 + 0.25 * ease);

        ctx.globalAlpha = a;
        ctx.drawImage(
          pt.soft ? softSprite : crispSprite,
          proj.px - drawSize * 0.5,
          proj.py - drawSize * 0.5,
          drawSize,
          drawSize,
        );
      }

      // --- 5) Quiet Slow-Drifting Ambient Particles ---
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const dy = ((d.y + motionT * d.speedY + 0.45) % 2.2) - 0.45;
        const dx = d.x + Math.sin(motionT * 0.2 + d.phase) * 0.06;
        const proj = project(dx, dy, d.z);
        if (proj.px < -20 || proj.px > cssW + 20 || proj.py < -20 || proj.py > cssH + 20) continue;
        const tw = 0.5 + 0.5 * Math.sin(motionT * 0.9 + d.phase);
        ctx.globalAlpha = d.alpha * tw * settledEase;
        const s = d.size * proj.persp * 2.2;
        ctx.drawImage(softSprite, proj.px - s * 0.5, proj.py - s * 0.5, s, s);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      // Soft obsidian edge vignette
      const vigInner = Math.max(0, Math.min(cssW, cssH) * 0.3);
      const vigOuter = Math.max(vigInner + 1, Math.max(cssW, cssH) * 0.76);
      const vig = ctx.createRadialGradient(
        cssW * 0.5,
        cssH * 0.5,
        vigInner,
        cssW * 0.5,
        cssH * 0.5,
        vigOuter,
      );
      vig.addColorStop(0, 'rgba(5, 5, 5, 0)');
      vig.addColorStop(1, 'rgba(5, 5, 5, 0.52)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, cssW, cssH);
    };

    const render = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(render);
    };

    // Paint frame 0 synchronously so the canvas is never blank, then start continuous RAF loop
    drawFrame(performance.now());
    rafId = requestAnimationFrame(render);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        resize();
        drawFrame(performance.now());
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (vv) {
        vv.removeEventListener('resize', resize);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [skipIntro]);

  return (
    <canvas
      ref={canvasRef}
      id="organic-tree-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full bg-[#050505]"
    />
  );
}
