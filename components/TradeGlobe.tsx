"use client";

import { useSyncExternalStore } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/reduced-motion";
import { CORRIDOR_ENDS } from "@/lib/site-config";
import {
  graticulePaths,
  greatCircle,
  project,
  toPathData,
  type GlobeView,
} from "@/lib/geo";

/**
 * Viewed from above the North Pacific so both ends of the corridor sit on
 * the visible hemisphere. With true geography, Canada lands on the
 * right of the disc and India on the left.
 */
const GLOBE_VIEW: GlobeView = { center: { lat: 50, lon: 162.5 }, radius: 150, cx: 200, cy: 200 };
const ROUTE_SAMPLES = 80;
/** Return lane bows south of the great circle so the two directions read as separate lanes. */
const RETURN_LANE_BOW_DEG = -9;
const ROUTE_TRAVEL_SECONDS = 6;
/** Gap in SVG units between a marker and its country label. */
const LABEL_GAP = 20;

const { canada, india } = CORRIDOR_ENDS;
const OUTBOUND_PATH = toPathData(
  greatCircle(canada, india, ROUTE_SAMPLES).map((point) => project(point, GLOBE_VIEW)),
);
const RETURN_PATH = toPathData(
  greatCircle(india, canada, ROUTE_SAMPLES, RETURN_LANE_BOW_DEG).map((point) =>
    project(point, GLOBE_VIEW),
  ),
);
const GRATICULE = graticulePaths(GLOBE_VIEW);
const CANADA_POINT = project(canada, GLOBE_VIEW);
const INDIA_POINT = project(india, GLOBE_VIEW);

/** Subscribes a callback to changes in the user's reduced-motion preference. */
function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

/** Reads the user's current reduced-motion preference. */
function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** Server has no media-query access, so default to the animated (non-reduced) state. */
function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Orthographic globe with the Canada to India trade routes, labelled by
 * country only. Every marker, graticule line and route is projected from
 * real latitude/longitude, and
 * routes follow the true great circle, so lines always end on their
 * markers. Moving parcels are dropped for users who prefer reduced motion;
 * CSS removes the marker pulse for them.
 */
export function TradeGlobe() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const { cx, cy, radius } = GLOBE_VIEW;

  return (
    <svg
      viewBox="-30 20 460 370"
      className="h-auto w-full"
      role="img"
      aria-label={`Globe showing the great-circle trade route between ${canada.label} and ${india.label}`}
    >
      <defs>
        <radialGradient id="globeSphere" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="var(--paper)" />
          <stop offset="70%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--accent-tint)" />
        </radialGradient>
        <radialGradient id="globeShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-deep)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent-deep)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="graticuleFade" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
        </radialGradient>
        <mask id="graticuleMask">
          <circle cx={cx} cy={cy} r={radius} fill="url(#graticuleFade)" />
        </mask>
        <linearGradient id="routeStroke" gradientUnits="userSpaceOnUse" x1={CANADA_POINT.x} y1={CANADA_POINT.y} x2={INDIA_POINT.x} y2={INDIA_POINT.y}>
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--accent-deep)" />
        </linearGradient>
      </defs>

      <ellipse cx={cx} cy={cy + radius + 18} rx={radius * 0.8} ry="10" fill="url(#globeShadow)" />
      <circle cx={cx} cy={cy} r={radius} fill="url(#globeSphere)" />
      <g fill="none" className="stroke-accent-deep" strokeOpacity="0.14" strokeWidth="0.5" mask="url(#graticuleMask)">
        {GRATICULE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={radius} fill="none" className="stroke-accent-deep" strokeOpacity="0.35" strokeWidth="0.75" />

      <path d={RETURN_PATH} fill="none" className="stroke-ink" strokeOpacity="0.18" strokeWidth="1" />
      <path d={OUTBOUND_PATH} fill="none" stroke="url(#routeStroke)" strokeWidth="1.75" strokeLinecap="round" />

      {!reducedMotion && (
        <>
          <circle r="3" className="fill-accent">
            <animateMotion dur={`${ROUTE_TRAVEL_SECONDS}s`} repeatCount="indefinite" path={OUTBOUND_PATH} />
          </circle>
          <circle r="2.5" className="fill-ink" fillOpacity="0.55">
            <animateMotion
              dur={`${ROUTE_TRAVEL_SECONDS}s`}
              begin={`${ROUTE_TRAVEL_SECONDS / 2}s`}
              repeatCount="indefinite"
              path={RETURN_PATH}
            />
          </circle>
        </>
      )}

      {[CANADA_POINT, INDIA_POINT].map((point, i) => (
        <g key={`${point.x}-${point.y}`}>
          <circle
            cx={point.x}
            cy={point.y}
            r="5"
            fill="none"
            className="marker-ping stroke-accent"
            strokeWidth="0.75"
            style={{ animationDelay: `${i * 1.3}s` }}
          />
          <circle cx={point.x} cy={point.y} r="6" className="fill-paper stroke-accent" strokeWidth="1" />
          <circle cx={point.x} cy={point.y} r="2.5" className="fill-accent" />
        </g>
      ))}

      <g className="fill-ink font-label" fontSize="10" letterSpacing="3" fontWeight="700">
        <text x={CANADA_POINT.x + LABEL_GAP} y={CANADA_POINT.y + 3.5}>
          {canada.label.toUpperCase()}
        </text>
        <text x={INDIA_POINT.x - LABEL_GAP} y={INDIA_POINT.y + 3.5} textAnchor="end">
          {india.label.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}
