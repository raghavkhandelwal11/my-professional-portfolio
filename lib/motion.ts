"use client";

import { useSyncExternalStore } from "react";

/**
 * One switch for all movement. The value lives on <html data-motion>, so CSS and
 * canvases read the same thing. lib/motion-script.ts sets it before first paint
 * from the saved choice, or else from the visitor's reduced-motion setting.
 */
const KEY = "motion";
const EVENT = "motionchange";

const read = () => document.documentElement.dataset.motion === "on";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export function useMotion() {
  return useSyncExternalStore(subscribe, read, () => false);
}

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private browsing: the choice still holds for this page.
  }
  window.dispatchEvent(new Event(EVENT));
}
