/**
 * Builds the single SVG path used by NavMountainLine: the Arunachala mountain with a short line
 * running off each foot.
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
  /** x of the middle of the mountain. */
  centerX: number;
  /** y of the mountain's left foot. */
  footY: number;
  /** Width of the mountain itself, in px. */
  mountainWidth: number;
  /** Length of the short line either side of the mountain, in px. */
  tail: number;
}

const f = (n: number) => Math.round(n * 100) / 100;

export function buildMountainLine({ centerX, footY, mountainWidth: s, tail }: MountainLineSpec): string {
  const first = MOUNTAIN[0];
  const last = MOUNTAIN[MOUNTAIN.length - 1];
  const x0 = centerX - s / 2; // left foot
  const x1 = x0 + s * last[4]; // right foot
  const y1 = footY + s * last[5]; // the right foot sits a hair higher than the left

  // slopes of the mountain where the tails join it, so each join is smooth
  const slopeIn = first[1] / first[0];
  const slopeOut = (last[5] - last[3]) / (last[4] - last[2]);
  const third = tail / 3;

  const lead = `M${f(x0 - tail)} ${f(footY)}C${f(x0 - 2 * third)} ${f(footY)} ${f(x0 - third)} ${f(footY - slopeIn * third)} ${f(x0)} ${f(footY)}`;
  const mountain = MOUNTAIN.map(
    (seg) =>
      `C${f(x0 + s * seg[0])} ${f(footY + s * seg[1])} ${f(x0 + s * seg[2])} ${f(footY + s * seg[3])} ${f(x0 + s * seg[4])} ${f(footY + s * seg[5])}`
  ).join('');
  const run = `C${f(x1 + third)} ${f(y1 + slopeOut * third)} ${f(x1 + 2 * third)} ${f(y1)} ${f(x1 + tail)} ${f(y1)}`;

  return lead + mountain + run;
}

/** Height of the mountain as a fraction of its width (from the traced outline). */
export const MOUNTAIN_ASPECT = 0.2331;

/**
 * Mountain width for a given free width. It is about 40% of the free width, but never so large
 * that the mountain is taller than about a quarter of the header (so it can't be clipped at the
 * top), and never smaller than 40px (less if the space is tiny).
 */
export function mountainWidthFor(slotWidth: number, headerHeight: number): number {
  const byHeight = (headerHeight * 0.26) / MOUNTAIN_ASPECT;
  return Math.max(Math.min(slotWidth * 0.4, byHeight, 150), Math.min(40, slotWidth - 16));
}
