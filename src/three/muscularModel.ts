import * as THREE from 'three';

export type MuscleZoneId =
  | 'chest'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'back'
  | 'core'
  | 'quadriceps'
  | 'hamstrings'
  | 'calves';

export type BodyPartTag =
  | MuscleZoneId
  | 'head'
  | 'neck'
  | 'forearms'
  | 'shorts'
  | 'shoes'
  | 'neutral';

export const MUSCLE_ZONE_INDEX: Record<BodyPartTag, number> = {
  neutral: 0,
  chest: 1,
  shoulders: 2,
  biceps: 3,
  triceps: 4,
  back: 5,
  core: 6,
  quadriceps: 7,
  hamstrings: 8,
  calves: 9,
  head: 10,
  neck: 11,
  forearms: 12,
  shorts: 13,
  shoes: 14,
};

// Smooth minimum (quadratic polynomial) for organic muscle blending
function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

// Smooth subtraction
function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): number {
  const x = (px - cx) / rx;
  const y = (py - cy) / ry;
  const z = (pz - cz) / rz;
  const k0 = Math.sqrt(x * x + y * y + z * z);
  if (k0 < 1e-6) return -Math.min(rx, ry, rz);
  const x1 = x / rx;
  const y1 = y / ry;
  const z1 = z / rz;
  const k1 = Math.sqrt(x1 * x1 + y1 * y1 + z1 * z1);
  return (k0 * (k0 - 1.0)) / Math.max(k1, 1e-6);
}

function sdRotatedEllipsoid(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
  rotZ: number,
  rotY = 0
): number {
  let x = px - cx;
  const y = py - cy;
  let z = pz - cz;

  if (rotY !== 0) {
    const cyr = Math.cos(rotY);
    const syr = Math.sin(rotY);
    const nx = x * cyr - z * syr;
    const nz = x * syr + z * cyr;
    x = nx;
    z = nz;
  }

  let ryLocal = y;
  if (rotZ !== 0) {
    const czr = Math.cos(rotZ);
    const szr = Math.sin(rotZ);
    const nx = x * czr + y * szr;
    const ny = -x * szr + y * czr;
    x = nx;
    ryLocal = ny;
  }

  return sdEllipsoid(x, ryLocal, z, 0, 0, 0, rx, ry, rz);
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  ra: number,
  rb: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / baDot));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  const r = ra + (rb - ra) * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

function sdBox(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const dx = Math.abs(px - cx) - bx;
  const dy = Math.abs(py - cy) - by;
  const dz = Math.abs(pz - cz) - bz;
  const ox = Math.max(dx, 0);
  const oy = Math.max(dy, 0);
  const oz = Math.max(dz, 0);
  return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(dx, dy, dz), 0) - r;
}

interface SdfEvaluation {
  dist: number;
  tag: BodyPartTag;
  seamGlow: number;
}

/**
 * Evaluates the anatomical signed distance field modeled on the MUSCLETROOP 3D turnaround sheet.
 * Coordinates span roughly y in [-1.74, +1.84], symmetric across x = 0.
 */
function evaluateAthleteSdf(x: number, y: number, z: number): SdfEvaluation {
  const ax = Math.abs(x);

  // 1. HEAD & SCULPTED HAIR (Refined heroic proportions)
  const cranium = sdEllipsoid(x, y, z, 0, 1.62, -0.015, 0.106, 0.135, 0.122);
  const jaw = sdEllipsoid(x, y, z, 0, 1.50, 0.024, 0.078, 0.088, 0.096);
  const nose = sdCapsule(x, y, z, 0, 1.57, 0.102, 0, 1.515, 0.126, 0.014, 0.017);
  const brow = sdEllipsoid(ax, y, z, 0.038, 1.59, 0.10, 0.038, 0.016, 0.02);
  const hairTop = sdEllipsoid(x, y, z, 0, 1.71, -0.01, 0.115, 0.08, 0.132);
  const hairFront = sdRotatedEllipsoid(x, y, z, 0.01, 1.738, 0.04, 0.10, 0.048, 0.078, 0.08);
  const ear = sdEllipsoid(ax, y, z, 0.108, 1.565, -0.015, 0.014, 0.036, 0.024);

  let dHead = smin(cranium, jaw, 0.035);
  dHead = smin(dHead, nose, 0.014);
  dHead = smin(dHead, brow, 0.014);
  dHead = smin(dHead, ear, 0.012);
  const dHair = smin(hairTop, hairFront, 0.028);
  dHead = smin(dHead, dHair, 0.018);

  // 2. NECK & NATURAL SLOPING TRAPS
  const neckCol = sdCapsule(x, y, z, 0, 1.24, -0.01, 0, 1.47, -0.005, 0.072, 0.064);
  const sterno = sdCapsule(ax, y, z, 0.062, 1.43, 0.012, 0.016, 1.20, 0.082, 0.020, 0.014);
  const dNeck = smin(neckCol, sterno, 0.022);

  const upperTrap = sdCapsule(ax, y, z, 0.055, 1.33, -0.045, 0.34, 1.12, -0.03, 0.052, 0.040);
  const midTrap = sdEllipsoid(ax, y, z, 0.09, 1.07, -0.095, 0.10, 0.15, 0.072);
  const dTraps = smin(upperTrap, midTrap, 0.04);

  // 3. TORSO CORE STRUCTURE + CHEST + ABS + BACK LATS
  const upperRibcage = sdEllipsoid(x, y, z, 0, 0.90, -0.005, 0.27, 0.25, 0.16);
  const waistCore = sdEllipsoid(x, y, z, 0, 0.44, 0.005, 0.20, 0.30, 0.138);
  const pelvisCore = sdEllipsoid(x, y, z, 0, 0.14, 0.0, 0.22, 0.18, 0.145);
  let dTorso = smin(upperRibcage, waistCore, 0.12);
  dTorso = smin(dTorso, pelvisCore, 0.09);

  // Pectorals (thick broad plates with sharp sternal & lower-pec definition)
  const pecMain = sdRotatedEllipsoid(ax, y, z, 0.165, 0.96, 0.128, 0.155, 0.118, 0.088, 0.12, -0.22);
  const pecUpper = sdRotatedEllipsoid(ax, y, z, 0.14, 1.07, 0.098, 0.135, 0.052, 0.065, -0.08, -0.18);
  let dChest = smin(pecMain, pecUpper, 0.038);
  // Crisp sternum groove
  const sternalSplit = sdBox(x, y, z, 0, 0.95, 0.205, 0.009, 0.16, 0.055, 0.006);
  dChest = smax(dChest, -sternalSplit, 0.015);

  // 6-Pack Rectus Abdominis + Obliques + Serratus
  const ab1 = sdEllipsoid(ax, y, z, 0.052, 0.72, 0.154, 0.046, 0.054, 0.036);
  const ab2 = sdEllipsoid(ax, y, z, 0.050, 0.59, 0.157, 0.045, 0.054, 0.036);
  const ab3 = sdEllipsoid(ax, y, z, 0.047, 0.45, 0.150, 0.044, 0.056, 0.035);
  const ab4 = sdEllipsoid(ax, y, z, 0.040, 0.30, 0.136, 0.042, 0.068, 0.034);
  let dAbs = smin(ab1, ab2, 0.018);
  dAbs = smin(dAbs, ab3, 0.018);
  dAbs = smin(dAbs, ab4, 0.022);
  const oblique = sdRotatedEllipsoid(ax, y, z, 0.192, 0.46, 0.068, 0.058, 0.18, 0.082, -0.18);
  const serratus = sdRotatedEllipsoid(ax, y, z, 0.215, 0.73, 0.07, 0.055, 0.10, 0.065, -0.25);
  const dCore = smin(dAbs, smin(oblique, serratus, 0.03), 0.032);

  // Back Lats, Rhomboids, Rear Delts, Erectors
  const latWing = sdRotatedEllipsoid(ax, y, z, 0.235, 0.80, -0.055, 0.115, 0.22, 0.095, -0.32, 0.25);
  const latLower = sdRotatedEllipsoid(ax, y, z, 0.17, 0.56, -0.075, 0.088, 0.16, 0.075, -0.2);
  const erector = sdCapsule(ax, y, z, 0.058, 0.30, -0.105, 0.062, 0.78, -0.11, 0.046, 0.048);
  let dBack = smin(dTraps, smin(latWing, latLower, 0.055), 0.055);
  dBack = smin(dBack, erector, 0.04);
  const spineCut = sdBox(x, y, z, 0, 0.72, -0.165, 0.012, 0.48, 0.045, 0.008);
  dBack = smax(dBack, -spineCut, 0.02);

  // 4. SHOULDERS (3-Head Capped Deltoids)
  const deltFront = sdRotatedEllipsoid(ax, y, z, 0.375, 1.00, 0.052, 0.092, 0.118, 0.092, -0.2);
  const deltSide = sdRotatedEllipsoid(ax, y, z, 0.415, 1.00, -0.005, 0.102, 0.132, 0.095, -0.22);
  const deltRear = sdRotatedEllipsoid(ax, y, z, 0.375, 0.99, -0.068, 0.088, 0.11, 0.085, -0.16);
  const dShoulders = smin(deltSide, smin(deltFront, deltRear, 0.045), 0.045);

  // 5. ARMS (Biceps, Triceps, Forearms, Hands)
  const armBone = sdCapsule(ax, y, z, 0.42, 0.94, 0.0, 0.52, 0.46, 0.01, 0.078, 0.064);
  const bicepPeak = sdRotatedEllipsoid(ax, y, z, 0.468, 0.71, 0.056, 0.068, 0.145, 0.068, -0.19);
  const dBiceps = smin(armBone, bicepPeak, 0.025);

  const tricepLong = sdRotatedEllipsoid(ax, y, z, 0.462, 0.74, -0.048, 0.065, 0.145, 0.065, -0.18);
  const tricepLat = sdRotatedEllipsoid(ax, y, z, 0.495, 0.74, -0.032, 0.058, 0.125, 0.058, -0.2);
  const dTriceps = smin(tricepLong, tricepLat, 0.028);

  const forearmBone = sdCapsule(ax, y, z, 0.52, 0.46, 0.01, 0.60, 0.02, 0.072, 0.064, 0.040);
  const brachio = sdRotatedEllipsoid(ax, y, z, 0.548, 0.34, 0.042, 0.068, 0.135, 0.064, -0.16);
  const hand = sdRotatedEllipsoid(ax, y, z, 0.608, -0.08, 0.082, 0.038, 0.082, 0.050, -0.1);
  const thumb = sdCapsule(ax, y, z, 0.58, -0.02, 0.11, 0.57, -0.09, 0.125, 0.016, 0.013);
  const dForearms = smin(smin(forearmBone, brachio, 0.03), smin(hand, thumb, 0.018), 0.025);

  // 6. GLUTES & FORM-FITTING ATHLETIC SHORTS (organic tailored silhouette, zero boxy edges)
  const waistband = sdEllipsoid(x, y, z, 0, 0.17, 0.0, 0.215, 0.055, 0.145);
  const hipWrap = sdEllipsoid(x, y, z, 0, 0.04, 0.0, 0.232, 0.145, 0.152);
  const glutes = sdEllipsoid(ax, y, z, 0.105, -0.01, -0.085, 0.118, 0.14, 0.115);
  const thighWrap = sdCapsule(ax, y, z, 0.135, 0.04, 0.0, 0.162, -0.23, 0.008, 0.134, 0.122);
  const dShorts = smin(smin(waistband, hipWrap, 0.035), smin(glutes, thighWrap, 0.04), 0.035);

  // 7. QUADRICEPS & HAMSTRINGS
  const thighCore = sdCapsule(ax, y, z, 0.155, -0.06, 0.0, 0.172, -0.84, 0.015, 0.126, 0.082);
  const vastusLat = sdRotatedEllipsoid(ax, y, z, 0.215, -0.45, 0.015, 0.086, 0.255, 0.098, -0.04);
  const rectusFem = sdEllipsoid(ax, y, z, 0.155, -0.43, 0.068, 0.074, 0.25, 0.080);
  const vastusMed = sdEllipsoid(ax, y, z, 0.105, -0.68, 0.058, 0.058, 0.105, 0.066);
  const dQuads = smin(thighCore, smin(vastusLat, smin(rectusFem, vastusMed, 0.03), 0.035), 0.04);

  const hamCore = sdEllipsoid(ax, y, z, 0.165, -0.46, -0.058, 0.092, 0.25, 0.088);
  const dHamstrings = hamCore;

  // 8. KNEES, CALVES & SNEAKERS
  const knee = sdEllipsoid(ax, y, z, 0.172, -0.85, 0.022, 0.066, 0.075, 0.068);
  const shin = sdCapsule(ax, y, z, 0.172, -0.86, 0.01, 0.175, -1.58, 0.0, 0.066, 0.048);
  const calfInner = sdEllipsoid(ax, y, z, 0.145, -1.11, -0.052, 0.052, 0.148, 0.064);
  const calfOuter = sdEllipsoid(ax, y, z, 0.202, -1.08, -0.046, 0.048, 0.142, 0.060);
  const dCalves = smin(shin, smin(calfInner, calfOuter, 0.028), 0.035);

  // Training sneakers
  const shoeUpper = sdCapsule(ax, y, z, 0.175, -1.62, -0.02, 0.175, -1.67, 0.14, 0.056, 0.050);
  const shoeSole = sdBox(ax, y, z, 0.175, -1.71, 0.065, 0.062, 0.026, 0.125, 0.014);
  const dShoes = smin(shoeUpper, shoeSole, 0.015);

  // Combine whole figure with smooth anatomical transitions
  let dAll = dTorso;
  dAll = smin(dAll, dNeck, 0.045);
  dAll = smin(dAll, dHead, 0.025);
  dAll = smin(dAll, dChest, 0.028);
  dAll = smin(dAll, dCore, 0.025);
  dAll = smin(dAll, dBack, 0.032);
  dAll = smin(dAll, dShoulders, 0.035);
  dAll = smin(dAll, dBiceps, 0.028);
  dAll = smin(dAll, dTriceps, 0.028);
  dAll = smin(dAll, dForearms, 0.032);
  dAll = smin(dAll, dShorts, 0.015);
  dAll = smin(dAll, dQuads, 0.025);
  dAll = smin(dAll, dHamstrings, 0.032);
  dAll = smin(dAll, knee, 0.04);
  dAll = smin(dAll, dCalves, 0.03);
  dAll = smin(dAll, dShoes, 0.018);

  // Classify dominant anatomical tag & muscle-seam glow
  const candidates: Array<{ d: number; tag: BodyPartTag }> = [
    { d: dHead, tag: 'head' },
    { d: dNeck, tag: 'neck' },
    { d: dChest, tag: 'chest' },
    { d: dCore, tag: 'core' },
    { d: dBack, tag: 'back' },
    { d: dShoulders, tag: 'shoulders' },
    { d: dBiceps, tag: 'biceps' },
    { d: dTriceps, tag: 'triceps' },
    { d: dForearms, tag: 'forearms' },
    { d: dShorts, tag: 'shorts' },
    { d: dQuads, tag: 'quadriceps' },
    { d: dHamstrings, tag: 'hamstrings' },
    { d: dCalves, tag: 'calves' },
    { d: dShoes, tag: 'shoes' },
  ];

  // Sort closest two distances to detect muscle boundary crevices for lime energy lines
  let bestD = Infinity;
  let secondD = Infinity;
  let bestTag: BodyPartTag = 'neutral';

  for (const c of candidates) {
    if (c.d < bestD) {
      secondD = bestD;
      bestD = c.d;
      bestTag = c.tag;
    } else if (c.d < secondD) {
      secondD = c.d;
    }
  }

  // Refine front vs back classification on torso & thighs so anterior/posterior selection is exact
  if (bestTag === 'core' && z < -0.02) bestTag = 'back';
  if (bestTag === 'chest' && z < 0.0) bestTag = 'back';
  if (bestTag === 'biceps' && z < -0.01) bestTag = 'triceps';
  if (bestTag === 'triceps' && z > 0.015) bestTag = 'biceps';
  if (bestTag === 'quadriceps' && z < -0.025) bestTag = 'hamstrings';
  if (bestTag === 'hamstrings' && z > 0.02) bestTag = 'quadriceps';
  if (y < -0.26 && y > -0.78 && z > 0.0 && bestTag === 'shorts') bestTag = 'quadriceps';
  if (y <= -1.68 && bestTag === 'shoes') bestTag = 'shoes';

  // Muscle separation seam factor (delicate organic lime veins along major anatomy seams)
  const seamDiff = Math.abs(secondD - bestD);
  const seamBase = Math.max(0, 1 - seamDiff / 0.018);
  const wave =
    Math.sin(x * 32 + Math.sin(y * 14) * 2.4) *
    Math.cos(y * 24 + z * 20) *
    0.5 +
    0.5;
  const isVeinZone =
    bestTag !== 'head' &&
    bestTag !== 'shorts' &&
    bestTag !== 'shoes' &&
    bestTag !== 'neck';
  const seamGlow = isVeinZone ? Math.pow(seamBase, 2.4) * Math.pow(wave, 1.4) * 0.85 : 0;

  return { dist: dAll, tag: bestTag, seamGlow };
}

function computeSdfNormal(x: number, y: number, z: number): THREE.Vector3 {
  const eps = 0.008;
  const dx = evaluateAthleteSdf(x + eps, y, z).dist - evaluateAthleteSdf(x - eps, y, z).dist;
  const dy = evaluateAthleteSdf(x, y + eps, z).dist - evaluateAthleteSdf(x, y - eps, z).dist;
  const dz = evaluateAthleteSdf(x, y, z + eps).dist - evaluateAthleteSdf(x, y, z - eps).dist;
  return new THREE.Vector3(dx, dy, dz).normalize();
}

export interface BuiltAthleteMeshData {
  geometry: THREE.BufferGeometry;
  particleSamples: Array<{
    pos: THREE.Vector3;
    normal: THREE.Vector3;
    isLime: boolean;
  }>;
}

let cachedAthleteData: BuiltAthleteMeshData | null = null;

/**
 * Extracts a smooth, watertight 3D Surface-Nets mesh from the anatomical SDF once and caches it.
 * Includes custom vertex attributes:
 *  - aMuscleTag (float 0..14) for interactive muscle-group highlighting
 *  - aSeamGlow (float 0..1) for electric-lime vein & muscle-striation highlights
 */
export function getAthleteMeshData(): BuiltAthleteMeshData {
  if (cachedAthleteData) return cachedAthleteData;

  const nx = 54;
  const ny = 104;
  const nz = 34;

  const minX = -0.78;
  const maxX = 0.78;
  const minY = -1.78;
  const maxY = 1.88;
  const minZ = -0.34;
  const maxZ = 0.34;

  const dx = (maxX - minX) / (nx - 1);
  const dy = (maxY - minY) / (ny - 1);
  const dz = (maxZ - minZ) / (nz - 1);

  const gridSize = nx * ny * nz;
  const field = new Float32Array(gridSize);

  const idx = (ix: number, iy: number, iz: number) => ix + nx * (iy + ny * iz);

  for (let iz = 0; iz < nz; iz++) {
    const z = minZ + iz * dz;
    for (let iy = 0; iy < ny; iy++) {
      const y = minY + iy * dy;
      for (let ix = 0; ix < nx; ix++) {
        const x = minX + ix * dx;
        field[idx(ix, iy, iz)] = evaluateAthleteSdf(x, y, z).dist;
      }
    }
  }

  // Surface Nets: place one vertex inside each active voxel cube (where corners cross 0)
  const cellVertexIndex = new Int32Array(gridSize).fill(-1);
  const positions: number[] = [];

  const cornerOffsets = [
    [0, 0, 0],
    [1, 0, 0],
    [0, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ];

  const cubeEdges = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [0, 2],
    [1, 3],
    [4, 6],
    [5, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];

  for (let iz = 0; iz < nz - 1; iz++) {
    for (let iy = 0; iy < ny - 1; iy++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        let mask = 0;
        const vals = new Float32Array(8);
        for (let c = 0; c < 8; c++) {
          const ox = ix + cornerOffsets[c][0];
          const oy = iy + cornerOffsets[c][1];
          const oz = iz + cornerOffsets[c][2];
          const v = field[idx(ox, oy, oz)];
          vals[c] = v;
          if (v < 0) mask |= 1 << c;
        }

        if (mask === 0 || mask === 255) continue;

        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let crossings = 0;

        for (let e = 0; e < 12; e++) {
          const a = cubeEdges[e][0];
          const b = cubeEdges[e][1];
          const va = vals[a];
          const vb = vals[b];
          if ((va < 0) === (vb < 0)) continue;

          const t = va / (va - vb);
          const ax = ix + cornerOffsets[a][0];
          const ay = iy + cornerOffsets[a][1];
          const az = iz + cornerOffsets[a][2];
          const bx = ix + cornerOffsets[b][0];
          const by = iy + cornerOffsets[b][1];
          const bz = iz + cornerOffsets[b][2];

          sumX += minX + (ax + (bx - ax) * t) * dx;
          sumY += minY + (ay + (by - ay) * t) * dy;
          sumZ += minZ + (az + (bz - az) * t) * dz;
          crossings++;
        }

        const vIdx = positions.length / 3;
        cellVertexIndex[idx(ix, iy, iz)] = vIdx;
        positions.push(sumX / crossings, sumY / crossings, sumZ / crossings);
      }
    }
  }

  const indices: number[] = [];

  // Emit quads (split into 2 triangles) for every active grid edge crossing 0
  for (let iz = 1; iz < nz - 1; iz++) {
    for (let iy = 1; iy < ny - 1; iy++) {
      for (let ix = 1; ix < nx - 1; ix++) {
        const v0 = field[idx(ix, iy, iz)];

        // X-aligned edge (ix -> ix+1)
        const vx = field[idx(ix + 1, iy, iz)];
        if ((v0 < 0) !== (vx < 0)) {
          const a = cellVertexIndex[idx(ix, iy - 1, iz - 1)];
          const b = cellVertexIndex[idx(ix, iy, iz - 1)];
          const c = cellVertexIndex[idx(ix, iy, iz)];
          const d = cellVertexIndex[idx(ix, iy - 1, iz)];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (v0 < 0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }

        // Y-aligned edge (iy -> iy+1)
        const vy = field[idx(ix, iy + 1, iz)];
        if ((v0 < 0) !== (vy < 0)) {
          const a = cellVertexIndex[idx(ix - 1, iy, iz - 1)];
          const b = cellVertexIndex[idx(ix - 1, iy, iz)];
          const c = cellVertexIndex[idx(ix, iy, iz)];
          const d = cellVertexIndex[idx(ix, iy, iz - 1)];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (v0 < 0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }

        // Z-aligned edge (iz -> iz+1)
        const vz = field[idx(ix, iy, iz + 1)];
        if ((v0 < 0) !== (vz < 0)) {
          const a = cellVertexIndex[idx(ix - 1, iy - 1, iz)];
          const b = cellVertexIndex[idx(ix, iy - 1, iz)];
          const c = cellVertexIndex[idx(ix, iy, iz)];
          const d = cellVertexIndex[idx(ix - 1, iy, iz)];
          if (a >= 0 && b >= 0 && c >= 0 && d >= 0) {
            if (v0 < 0) {
              indices.push(a, b, c, a, c, d);
            } else {
              indices.push(a, c, b, a, d, c);
            }
          }
        }
      }
    }
  }

  // Light Laplacian smoothing (2 passes) to eliminate voxel faceting while preserving anatomy
  const vCount = positions.length / 3;
  const neighbors: Set<number>[] = Array.from({ length: vCount }, () => new Set<number>());
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i];
    const b = indices[i + 1];
    const c = indices[i + 2];
    neighbors[a].add(b);
    neighbors[a].add(c);
    neighbors[b].add(a);
    neighbors[b].add(c);
    neighbors[c].add(a);
    neighbors[c].add(b);
  }

  const tempPos = new Float32Array(positions.length);
  for (let pass = 0; pass < 2; pass++) {
    const factor = pass === 0 ? 0.38 : -0.18; // Taubin-style shrink-expand avoids volume loss
    for (let v = 0; v < vCount; v++) {
      const nSet = neighbors[v];
      if (nSet.size === 0) {
        tempPos[v * 3] = positions[v * 3];
        tempPos[v * 3 + 1] = positions[v * 3 + 1];
        tempPos[v * 3 + 2] = positions[v * 3 + 2];
        continue;
      }
      let sx = 0;
      let sy = 0;
      let sz = 0;
      nSet.forEach((n) => {
        sx += positions[n * 3];
        sy += positions[n * 3 + 1];
        sz += positions[n * 3 + 2];
      });
      const inv = 1 / nSet.size;
      tempPos[v * 3] = positions[v * 3] + (sx * inv - positions[v * 3]) * factor;
      tempPos[v * 3 + 1] = positions[v * 3 + 1] + (sy * inv - positions[v * 3 + 1]) * factor;
      tempPos[v * 3 + 2] = positions[v * 3 + 2] + (sz * inv - positions[v * 3 + 2]) * factor;
    }
    for (let i = 0; i < tempPos.length; i++) {
      positions[i] = tempPos[i];
    }
  }

  // Analytical SDF normals, UV coordinates (cylindrical), muscle tags & seam glow
  const normals = new Float32Array(vCount * 3);
  const uvs = new Float32Array(vCount * 2);
  const muscleTags = new Float32Array(vCount);
  const seamGlows = new Float32Array(vCount);
  const particleSamples: BuiltAthleteMeshData['particleSamples'] = [];

  for (let v = 0; v < vCount; v++) {
    const px = positions[v * 3];
    const py = positions[v * 3 + 1];
    const pz = positions[v * 3 + 2];

    const n = computeSdfNormal(px, py, pz);
    normals[v * 3] = n.x;
    normals[v * 3 + 1] = n.y;
    normals[v * 3 + 2] = n.z;

    uvs[v * 2] = Math.atan2(px, pz) / (Math.PI * 2) + 0.5;
    uvs[v * 2 + 1] = (py - minY) / (maxY - minY);

    const evalRes = evaluateAthleteSdf(px, py, pz);
    muscleTags[v] = MUSCLE_ZONE_INDEX[evalRes.tag];
    seamGlows[v] = evalRes.seamGlow;

    if (v % 11 === 0) {
      particleSamples.push({
        pos: new THREE.Vector3(px, py, pz),
        normal: n.clone(),
        isLime: evalRes.seamGlow > 0.36 || v % 33 === 0,
      });
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('aMuscleTag', new THREE.Float32BufferAttribute(muscleTags, 1));
  geometry.setAttribute('aSeamGlow', new THREE.Float32BufferAttribute(seamGlows, 1));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();

  cachedAthleteData = { geometry, particleSamples };
  return cachedAthleteData;
}

let cachedBumpTex: THREE.CanvasTexture | null = null;

/**
 * Generates a fine micro-striation / metallic obsidian bump texture for realistic skin & muscle grain.
 */
export function getAthleteBumpTexture(): THREE.CanvasTexture {
  if (cachedBumpTex) return cachedBumpTex;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const d = imgData.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const striation = Math.sin(x * 0.45 + Math.sin(y * 0.14) * 2.5) * 18;
        const grain = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1) * 22;
        const val = Math.max(0, Math.min(255, Math.round(128 + striation + grain)));
        d[idx] = val;
        d[idx + 1] = val;
        d[idx + 2] = val;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 6);
  cachedBumpTex = tex;
  return tex;
}

/**
 * Creates a physical dark-metallic obsidian material with custom shader injection:
 *  - Shorts & hair rendered matte obsidian charcoal
 *  - Bare sculpted musculature rendered brushed dark gunmetal with specular highlights
 *  - Electric-lime (#C6FF36) energy veins along muscle crevices
 *  - Optional highlighted MuscleZoneId glow (used in MuscleExplorer Front & Back 3D views)
 */
export function createAthleteMaterial(options?: {
  activeMuscle?: MuscleZoneId | null;
  veinIntensity?: number;
}): {
  material: THREE.MeshPhysicalMaterial;
  uniforms: {
    uActiveMuscle: { value: number };
    uVeinIntensity: { value: number };
    uTime: { value: number };
  };
} {
  const uniforms = {
    uActiveMuscle: {
      value: options?.activeMuscle ? MUSCLE_ZONE_INDEX[options.activeMuscle] : -1,
    },
    uVeinIntensity: { value: options?.veinIntensity ?? 1.0 },
    uTime: { value: 0 },
  };

  const bumpMap = getAthleteBumpTexture();

  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#3B424F'),
    metalness: 0.62,
    roughness: 0.34,
    clearcoat: 0.28,
    clearcoatRoughness: 0.38,
    bumpMap,
    bumpScale: 0.012,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uActiveMuscle = uniforms.uActiveMuscle;
    shader.uniforms.uVeinIntensity = uniforms.uVeinIntensity;
    shader.uniforms.uTime = uniforms.uTime;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aMuscleTag;
        attribute float aSeamGlow;
        varying float vMuscleTag;
        varying float vSeamGlow;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vMuscleTag = aMuscleTag;
        vSeamGlow = aSeamGlow;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uActiveMuscle;
        uniform float uVeinIntensity;
        uniform float uTime;
        varying float vMuscleTag;
        varying float vSeamGlow;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Darker matte tone for shorts (13) and hair (10) and shoes (14)
        if (abs(vMuscleTag - 13.0) < 0.4 || abs(vMuscleTag - 10.0) < 0.4) {
          diffuseColor.rgb *= 0.26;
        } else if (abs(vMuscleTag - 14.0) < 0.4) {
          diffuseColor.rgb *= 0.36;
        }
        // Highlight selected anatomical muscle zone in MuscleExplorer with sculpted lime contrast
        if (uActiveMuscle > 0.5 && abs(vMuscleTag - uActiveMuscle) < 0.4) {
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.776, 1.0, 0.212), 0.65);
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 limeColor = vec3(0.776, 1.0, 0.212);
        float pulse = 0.85 + 0.15 * sin(uTime * 2.2);
        totalEmissiveRadiance += limeColor * vSeamGlow * 0.45 * uVeinIntensity * pulse;
        if (uActiveMuscle > 0.5 && abs(vMuscleTag - uActiveMuscle) < 0.4) {
          totalEmissiveRadiance += limeColor * (0.28 + vSeamGlow * 0.22) * pulse;
        }`
      );
  };

  material.customProgramCacheKey = () => 'muscletroop-athlete-mat-v1';

  return { material, uniforms };
}

/**
 * Classifies a 3D hit point on the mesh into the matching MuscleZoneId for interactive click/hover.
 */
export function classifyMuscleAtPoint(
  point: THREE.Vector3,
  view: 'front' | 'back'
): MuscleZoneId | null {
  const { x, y, z } = point;
  const ax = Math.abs(x);

  // Legs
  if (y < -0.92 && y > -1.56) {
    return 'calves';
  }
  if (y <= -0.22 && y >= -0.92) {
    return view === 'front' ? 'quadriceps' : 'hamstrings';
  }

  // Arms
  if (ax > 0.41 && y > 0.44 && y < 0.96) {
    return view === 'front' ? 'biceps' : 'triceps';
  }

  // Shoulders
  if (ax > 0.30 && y >= 0.88 && y <= 1.18) {
    return 'shoulders';
  }

  // Torso
  if (view === 'front') {
    if (y >= 0.80 && y <= 1.16 && ax <= 0.32 && z > -0.02) return 'chest';
    if (y >= 0.22 && y < 0.82 && ax <= 0.28) return 'core';
  } else {
    if (y >= 0.24 && y <= 1.32 && ax <= 0.36) return 'back';
  }

  return null;
}
