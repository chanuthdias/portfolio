"use client";

import { useSyncExternalStore } from "react";

/** The year the site was built; used in the static HTML. */
const BUILD_YEAR = new Date().getFullYear();

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getBuildYear = () => BUILD_YEAR;

/**
 * Renders the current year. The static HTML contains the build year and the
 * browser swaps in the real current year, so it never goes stale.
 */
export function CurrentYear() {
  return <>{useSyncExternalStore(subscribe, getYear, getBuildYear)}</>;
}
