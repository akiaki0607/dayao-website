"use client";

import { useState, useEffect } from "react";

/**
 * Hook to detect when React hydration is complete
 * Returns true only after the component has mounted on the client
 *
 * This is useful for deferring non-critical scripts (like analytics)
 * until after the initial page is fully interactive
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
