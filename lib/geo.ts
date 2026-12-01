/**
 * Orthographic globe maths for the trade-route illustration. Everything is
 * computed from real latitude/longitude, so markers, graticule and routes
 * always agree with each other and with the map.
 */

/** A point on Earth in decimal degrees (north and east positive). */
export interface LatLon {
  lat: number;
  lon: number;
}

/** A projected point in SVG user units. `visible` is false on the far hemisphere. */
export interface ProjectedPoint {
  x: number;
  y: number;
  visible: boolean;
}

/** Where the globe is viewed from and how large it is drawn. */
export interface GlobeView {
  center: LatLon;
  radius: number;
  cx: number;
  cy: number;
}

const DEG = Math.PI / 180;
const GRATICULE_STEP_DEG = 15;
const GRATICULE_SAMPLE_DEG = 2;
const GRATICULE_MAX_LAT = 75;

/**
 * Projects a point onto the globe's visible disc (orthographic projection).
 *
 * @param point - Latitude/longitude to project.
 * @param view - The globe's centre of view and drawing size.
 */
export function project(point: LatLon, view: GlobeView): ProjectedPoint {
  const phi = point.lat * DEG;
  const lambda = point.lon * DEG;
  const phi0 = view.center.lat * DEG;
  const lambda0 = view.center.lon * DEG;
  const dLambda = lambda - lambda0;

  const cosC =
    Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLambda);
  const x = view.radius * Math.cos(phi) * Math.sin(dLambda);
  const y =
    view.radius *
    (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLambda));

  return { x: view.cx + x, y: view.cy - y, visible: cosC > 0 };
}

/**
 * Turns projected points into SVG path data, lifting the pen wherever the
 * line passes behind the globe.
 *
 * @param points - Points in drawing order.
 */
export function toPathData(points: ProjectedPoint[]): string {
  const commands: string[] = [];
  let penDown = false;
  for (const point of points) {
    if (!point.visible) {
      penDown = false;
      continue;
    }
    commands.push(`${penDown ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`);
    penDown = true;
  }
  return commands.join(" ");
}

/**
 * Parallels and meridians every 15°, as SVG path data for the visible side.
 *
 * @param view - The globe view to draw for.
 */
export function graticulePaths(view: GlobeView): string[] {
  const paths: string[] = [];
  const range = (from: number, to: number, step: number) =>
    Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

  for (const lat of range(-GRATICULE_MAX_LAT, GRATICULE_MAX_LAT, GRATICULE_STEP_DEG)) {
    paths.push(
      toPathData(range(-180, 180, GRATICULE_SAMPLE_DEG).map((lon) => project({ lat, lon }, view))),
    );
  }
  for (const lon of range(-180, 180 - GRATICULE_STEP_DEG, GRATICULE_STEP_DEG)) {
    paths.push(
      toPathData(range(-88, 88, GRATICULE_SAMPLE_DEG).map((lat) => project({ lat, lon }, view))),
    );
  }
  return paths.filter((d) => d.length > 0);
}

type Vec3 = [number, number, number];

function toVector({ lat, lon }: LatLon): Vec3 {
  return [
    Math.cos(lat * DEG) * Math.cos(lon * DEG),
    Math.cos(lat * DEG) * Math.sin(lon * DEG),
    Math.sin(lat * DEG),
  ];
}

function toLatLon([x, y, z]: Vec3): LatLon {
  return { lat: Math.atan2(z, Math.hypot(x, y)) / DEG, lon: Math.atan2(y, x) / DEG };
}

/**
 * Points along the shortest route between two places (the great circle),
 * so the drawn route ends exactly on both markers.
 *
 * @param from - Start of the route.
 * @param to - End of the route.
 * @param samples - Number of segments.
 * @param bowDeg - Sideways offset in degrees at the midpoint, tapering to
 *   zero at both ends, used to draw a second, distinct lane.
 */
export function greatCircle(from: LatLon, to: LatLon, samples: number, bowDeg = 0): LatLon[] {
  const a = toVector(from);
  const b = toVector(to);
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);

  return Array.from({ length: samples + 1 }, (_, i) => {
    const t = i / samples;
    const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
    const s2 = Math.sin(t * omega) / Math.sin(omega);
    const point = toLatLon([s1 * a[0] + s2 * b[0], s1 * a[1] + s2 * b[1], s1 * a[2] + s2 * b[2]]);
    return { lat: point.lat + bowDeg * Math.sin(Math.PI * t), lon: point.lon };
  });
}
