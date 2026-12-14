"use client";

import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useHasMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function useLocalValue<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved) as T;
    } catch {
      // Server rendering or storage disabled.
    }
    return initial;
  });
  const mounted = useHasMounted();
  function save(next: T) {
    setValue(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      window.dispatchEvent(new Event("skillbridge-storage-error"));
    }
  }
  return [mounted ? value : initial, save] as const;
}
