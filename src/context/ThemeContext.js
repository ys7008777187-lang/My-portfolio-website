"use client";
import { createContext, useContext, useEffect, useCallback } from "react";
import { MotionConfig } from "framer-motion";

const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
    try {
      localStorage.removeItem("theme");
      localStorage.removeItem("theme_user_selected");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: "dark", toggleTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
