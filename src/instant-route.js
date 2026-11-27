"use client";

import { useSyncExternalStore } from "react";

let target = null;
let armed = false;
const listeners = new Set();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function beginInstant(href) {
  armed = true;
  target = href;
  emit();
}

export function clearInstant() {
  if (!target) return;
  target = null;
  emit();
}

export function useInstantRoute() {
  const pending = useSyncExternalStore(subscribe, () => target, () => null);
  const active = useSyncExternalStore(subscribe, () => armed, () => false);
  return { pending, active };
}
