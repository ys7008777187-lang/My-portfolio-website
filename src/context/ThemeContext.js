"use client";
import { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";

const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });
const THEME_EVENT = "portfolio-theme-change";

function subscribeTheme(callback) {
    window.addEventListener(THEME_EVENT, callback);
    window.addEventListener("storage", callback);
    return () => {
        window.removeEventListener(THEME_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}

function getThemeSnapshot() {
    try {
        const userSelected = localStorage.getItem("theme_user_selected");
        const savedTheme = localStorage.getItem("theme");
        if (userSelected === "true" && (savedTheme === "light" || savedTheme === "dark")) {
            return savedTheme;
        }
    } catch {
        // Ignore storage errors in restricted contexts
    }
    return "dark";
}

function getServerThemeSnapshot() {
    return "dark";
}

export function ThemeProvider({ children }) {
    const theme = useSyncExternalStore(
        subscribeTheme,
        getThemeSnapshot,
        getServerThemeSnapshot
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const toggleTheme = useCallback(() => {
        const current = getThemeSnapshot();
        const nextTheme = current === "dark" ? "light" : "dark";
        try {
            localStorage.setItem("theme", nextTheme);
            localStorage.setItem("theme_user_selected", "true");
        } catch {
            // Ignore storage errors in private/restricted mode
        }
        document.documentElement.setAttribute("data-theme", nextTheme);
        window.dispatchEvent(new Event(THEME_EVENT));
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
