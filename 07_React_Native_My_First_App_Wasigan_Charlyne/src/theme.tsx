import React, { createContext, useContext, useMemo, useState } from "react";

export type ThemeMode = "light" | "dark";

export interface AppTheme {
  mode: ThemeMode;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  primary: string;
  accent: string;
  border: string;
}

const lightTheme: AppTheme = {
  mode: "light",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceAlt: "#F1F5F9",
  text: "#0F172A",
  textSecondary: "#475569",
  primary: "#2563EB",
  accent: "#E11D48",
  border: "#E2E8F0",
};

const darkTheme: AppTheme = {
  mode: "dark",
  background: "#0B1120",
  surface: "#1E293B",
  surfaceAlt: "#334155",
  text: "#F8FAFC",
  textSecondary: "#94A3B8",
  primary: "#60A5FA",
  accent: "#FB7185",
  border: "#334155",
};

interface ThemeContextValue {
  theme: AppTheme;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<ThemeMode>("light");

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: mode === "dark" ? darkTheme : lightTheme,
      isDark: mode === "dark",
      toggleTheme: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
      setThemeMode: setMode,
    }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
};