/**
 * Builds the single SVG path used by NavMountainLine: a naturally flowing line that runs from the
 * end of the logo text, over the Arunachala mountain (centred in the gap), and on to the menu.
 *
 * The mountain is traced from public/images/pages/menu/arunachala_lineart.png. It is stored in
 * unit coordinates (x runs 0 to 1 across the mountain, y is measured down from its left foot, in
 * the same unit) and is scaled by ONE factor in both directions, so it can never be distorted.
 * Each row is one cubic Bezier segment: [c1x, c1y, c2x, c2y, x, y].
 */
const MOUNTAIN: ReadonlyArray<readonly [number, number, number, number, number, number]> = [
  [0.0038, -0.001, 0.0153, -0.0037, 0.0229, -0.0058],
  [0.0305, -0.008, 0.0382, -0.0108, 0.0458, -0.0129],
  [0.0534, -0.0151, 0.0611, -0.0162, 0.0687, -0.0186],
  [0.0763, -0.021, 0.084, -0.024, 0.0916, -0.0274],
  [0.0992, -0.0308, 0.1069, -0.0325, 0.1145, -0.0389],
  [0.1221, -0.0453, 0.1298, -0.0578, 0.1374, -0.0659],
  [0.145, -0.074, 0.1527, -0.0839, 0.1603, -0.0874],
  [0.1679, -0.091, 0.1756, -0.0902, 0.1832, -0.0871],
  [0.1908, -0.084, 0.1985, -0.074, 0.2061, -0.069],
  [0.2137, -0.064, 0.2214, -0.0598, 0.229, -0.057],
  [0.2366, -0.0541, 0.2443, -0.0534, 0.2519, -0.052],
  [0.2595, -0.0506, 0.2672, -0.0489, 0.2748, -0.0488],
  [0.2824, -0.0487, 0.2901, -0.0499, 0.2977, -0.0515],
  [0.3053, -0.0531, 0.313, -0.0558, 0.3206, -0.0584],
  [0.3282, -0.061, 0.3359, -0.0641, 0.3435, -0.0671],
  [0.3511, -0.0701, 0.3588, -0.0733, 0.3664, -0.0766],
  [0.374, -0.0798, 0.3817, -0.083, 0.3893, -0.0866],
  [0.3969, -0.0902, 0.4046, -0.094, 0.4122, -0.0983],
  [0.4198, -0.1025, 0.4275, -0.1073, 0.4351, -0.1122],
  [0.4427, -0.1171, 0.4504, -0.1209, 0.458, -0.1278],
  [0.4656, -0.1348, 0.4733, -0.1442, 0.4809, -0.1538],
  [0.4885, -0.1634, 0.4962, -0.1778, 0.5038, -0.1855],
  [0.5115, -0.1933, 0.5191, -0.1966, 0.5267, -0.2003],
  [0.5344, -0.2039, 0.542, -0.2046, 0.5496, -0.2074],
  [0.5573, -0.2103, 0.5649, -0.2138, 0.5725, -0.2173],
  [0.5802, -0.2207, 0.5878, -0.2256, 0.5954, -0.2282],
  [0.6031, -0.2308, 0.6107, -0.2331, 0.6183, -0.2327],
  [0.626, -0.2323, 0.6336, -0.2295, 0.6412, -0.2257],
  [0.6489, -0.2218, 0.6565, -0.2135, 0.6641, -0.2096],
  [0.6718, -0.2056, 0.6794, -0.2039, 0.687, -0.2018],
  [0.6947, -0.1996, 0.7023, -0.1993, 0.7099, -0.1967],
  [0.7176, -0.194, 0.7252, -0.19, 0.7328, -0.1858],
  [0.7405, -0.1816, 0.7481, -0.1764, 0.7557, -0.1715],
  [0.7634, -0.1666, 0.771, -0.1615, 0.7786, -0.1565],
  [0.7863, -0.1515, 0.7939, -0.1469, 0.8015, -0.1415],
  [0.8092, -0.1362, 0.8168, -0.1305, 0.8244, -0.1245],
  [0.8321, -0.1184, 0.8397, -0.1113, 0.8473, -0.1051],
  [0.855, -0.0989, 0.8626, -0.0929, 0.8702, -0.0875],
  [0.8779, -0.082, 0.8855, -0.0773, 0.8931, -0.0724],
  [0.9008, -0.0676, 0.9084, -0.0629, 0.916, -0.0583],
  [0.9237, -0.0537, 0.9313, -0.0493, 0.9389, -0.0448],
  [0.9466, -0.0403, 0.9542, -0.0348, 0.9618, -0.0313],
  [0.9695, -0.0278, 0.9784, -0.026, 0.9847, -0.0237],
  [0.9911, -0.0214, 0.9975, -0.0185, 1.0, -0.0175]
];

export interface MountainLineSpec {
  /** Width of the area the line may use, in px. */
  width: number;
  /** y where the line leaves the logo text (the middle of its lowercase letters). */
  startY: number;
  /** y of the mountain's feet. */
  lineY: number;
  /** y where the line arrives at the menu. */
  endY: number;
  /** Width of the mountain itself, in px. */
  mountainWidth: number;
  /** How far the gentle waves may drift above or below the line, in px. */
  wave: number;
}

export interface MountainLine {
  d: string;
  /** Left and right foot of the mountain, in px, for tests and debugging. */
  mountain: { x0: number; x1: number; peakY: number; footY: number };
  /** Highest and lowest y reached by the whole path (control points included), for tests. */
  yRange: [number, number];
}

const f = (n: number) => Math.round(n * 100) / 100;

// Fixed wave patterns (not random, so the line looks the same on every load and never jumps).
const LEAD_WAVE = [0.9, -0.8, 0.7, -0.9, 0.8, -0.7];
const RUN_WAVE = [-0.8, 0.9, -0.7, 0.8, -0.9, 0.7];
const X_JITTER = [0.0, 0.07, -0.06, 0.05, -0.04, 0.06];
const WAVELENGTH = 78; // roughly one hill-and-valley every 2 x this many px

/**
 * A smooth curve from (xA, yA) to (xB, yB) that drifts gently up and down on the way, leaving A
 * with slope slopeA and arriving at B with slope slopeB (slope = dy/dx). Returns cubic segments.
 */
function flowingSide(
  xA: number, yA: number, slopeA: number,
  xB: number, yB: number, slopeB: number,
  wave: number, pattern: number[]
): { segs: string[]; ys: number[] } {
  const len = xB - xA;
  if (len < 1) return { segs: [], ys: [] };
  const n = Math.max(1, Math.round(len / WAVELENGTH));
  const amp = wave * Math.min(1, len / 110);

  // anchor points along the way; the first and last are fixed, the ones between drift a little
  const xs: number[] = [xA];
  const ys: number[] = [yA];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    xs.push(xA + len * t + (X_JITTER[i % X_JITTER.length] * len) / n);
    // fade the drift out near both ends so the joins stay calm
    const fade = Math.min(1, Math.min(t, 1 - t) * 3);
    ys.push(yA + (yB - yA) * t + amp * pattern[(i - 1) % pattern.length] * fade);
  }
  xs.push(xB);
  ys.push(yB);

  // slopes: ends are given, the points between use the neighbours (smooth, no kinks)
  const m = ys.map((_, i) => {
    if (i === 0) return slopeA;
    if (i === ys.length - 1) return slopeB;
    return (ys[i + 1] - ys[i - 1]) / (xs[i + 1] - xs[i - 1]);
  });

  const segs: string[] = [];
  for (let i = 0; i < xs.length - 1; i++) {
    const dx = (xs[i + 1] - xs[i]) / 3;
    segs.push(
      `C${f(xs[i] + dx)} ${f(ys[i] + m[i] * dx)} ${f(xs[i + 1] - dx)} ${f(ys[i + 1] - m[i + 1] * dx)} ${f(xs[i + 1])} ${f(ys[i + 1])}`
    );
  }
  return { segs, ys };
}

export function buildMountainLine({ width, startY, lineY, endY, mountainWidth, wave }: MountainLineSpec): MountainLine {
  const s = mountainWidth;
  const x0 = (width - s) / 2; // left foot: the mountain is centred in the gap
  const first = MOUNTAIN[0];
  const last = MOUNTAIN[MOUNTAIN.length - 1];
  const x1 = x0 + s * last[4]; // right foot
  const y1 = lineY + s * last[5]; // the right foot sits a hair higher than the left

  // slopes of the mountain where the line joins it, so each join is smooth
  const slopeIn = first[1] / first[0];
  const slopeOut = (last[5] - last[3]) / (last[4] - last[2]);

  const lead = flowingSide(0, startY, 0, x0, lineY, slopeIn, wave, LEAD_WAVE);
  const run = flowingSide(x1, y1, slopeOut, width, endY, 0, wave, RUN_WAVE);

  const parts: string[] = [`M0 ${f(startY)}`, ...lead.segs];
  let peakY = lineY;
  let minY = Math.min(startY, lineY, endY, ...lead.ys, ...run.ys);
  const maxY = Math.max(startY, lineY, endY, ...lead.ys, ...run.ys);
  for (const seg of MOUNTAIN) {
    parts.push(
      `C${f(x0 + s * seg[0])} ${f(lineY + s * seg[1])} ${f(x0 + s * seg[2])} ${f(lineY + s * seg[3])} ${f(x0 + s * seg[4])} ${f(lineY + s * seg[5])}`
    );
    peakY = Math.min(peakY, lineY + s * Math.min(seg[1], seg[3], seg[5]));
  }
  minY = Math.min(minY, peakY);
  parts.push(...run.segs);

  return { d: parts.join(''), mountain: { x0, x1, peakY, footY: lineY }, yRange: [minY, maxY] };
}

/** Height of the mountain as a fraction of its width (from the traced outline). */
const MOUNTAIN_ASPECT = 0.2331;

/**
 * Mountain width for a given free width. It is about 40% of the free width, but never so large
 * that the mountain is taller than about a quarter of the header (so it can't be clipped at the
 * top), and never smaller than 40px (less if the space is tiny).
 */
export function mountainWidthFor(slotWidth: number, headerHeight: number): number {
  const byHeight = (headerHeight * 0.26) / MOUNTAIN_ASPECT;
  return Math.max(Math.min(slotWidth * 0.4, byHeight, 150), Math.min(40, slotWidth - 16));
}
