"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

const STORAGE_KEY = "pizzahub-theme";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("pizzahub-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("pizzahub-theme-change", callback);
  };
}

function getSnapshot() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "dark" ? "dark" : "light";
}

function getServerSnapshot() {
  return "light";
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event("pizzahub-theme-change"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
