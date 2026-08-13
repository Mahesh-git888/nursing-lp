"use client";

// Captures ad attribution on first paint so a lead submitted later in the
// session still carries the click id it arrived with.

import { useEffect } from "react";

import { captureAttributionFromUrl } from "@/lib/utm";

export function Attribution() {
  useEffect(() => {
    captureAttributionFromUrl();
  }, []);
  return null;
}
