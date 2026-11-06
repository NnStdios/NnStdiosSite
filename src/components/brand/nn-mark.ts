/**
 * Outline of the NnStdios "NN" logo, traced from the original 3D render.
 * Units: height 1, width 1.8, y pointing up. Shared by the SVG logo and
 * the 3D hero model so both always match.
 */
export const NN_WIDTH = 1.8
export const NN_HEIGHT = 1

export const NN_POINTS: [number, number][] = [
  [0, 0],
  [0, 1],
  [0.15, 1],
  [0.79, 0.302],
  [0.79, 1],
  [0.94, 1],
  [1.58, 0.302],
  [1.58, 1],
  [1.8, 1],
  [1.8, 0],
  [1.6197, 0],
  [1.01, 0.665],
  [1.01, 0],
  [0.8297, 0],
  [0.22, 0.665],
  [0.22, 0],
]

/** SVG path in a 180 x 100 box. */
export const NN_SVG_PATH = 'M' + NN_POINTS.map(([x, y]) => `${+(x * 100).toFixed(2)} ${+((1 - y) * 100).toFixed(2)}`).join('L') + 'Z'
