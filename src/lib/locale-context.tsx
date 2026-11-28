"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type SiteLocale = "id" | "en";

interface LocaleContextValue {
  locale: SiteLocale;
  setLocale: (next: SiteLocale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "id",
  setLocale: () => {},
});

const STORAGE_KEY = "visit_bantul_locale";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): SiteLocale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

function getServerSnapshot(): SiteLocale {
  return "id";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function setLocale(next: SiteLocale) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage availability error.
    }
    listeners.forEach((cb) => cb());
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useSiteLocale() {
  return useContext(LocaleContext);
}
