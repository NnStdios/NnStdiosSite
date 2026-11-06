/**
 * Outline of the NnStdios "NN" logo, taken from the front face of the logo
 * in NnStudios.blend (9 x 5 units there). Stems are 0.2 wide and each diagonal
 * meets the stems exactly at their corners.
 * Units: height 1, width 1.8, y pointing up. Shared by the SVG logo and
 * the 3D hero model so both always match.
 */
export const NN_WIDTH = 1.8
export const NN_HEIGHT = 1

export const NN_POINTS: [number, number][] = [
  [0, 0],
  [0, 1],
  [0.2, 1],
  [0.8, 0.25],
  [0.8, 1],
  [1, 1],
  [1.6, 0.25],
  [1.6, 1],
  [1.8, 1],
  [1.8, 0],
  [1.6, 0],
  [1, 0.75],
  [1, 0],
  [0.8, 0],
  [0.2, 0.75],
  [0.2, 0],
]

/** SVG path in a 180 x 100 box. */
export const NN_SVG_PATH = 'M' + NN_POINTS.map(([x, y]) => `${+(x * 100).toFixed(2)} ${+((1 - y) * 100).toFixed(2)}`).join('L') + 'Z'
