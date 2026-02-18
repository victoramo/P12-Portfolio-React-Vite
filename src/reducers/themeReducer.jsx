import { createSlice } from "@reduxjs/toolkit";

/**
 * ✅ Thèmes de base
 * (j'ai corrigé les commentaires incohérents : tes couleurs sont plutôt "bleu", pas orange)
 */
export const darkTheme = {
  // Core Colors
  primaryColor: "#1068f4",
  secondary: "#063cbc",

  // Backgrounds
  bg: "#121212",
  cardBg: "#1E1E1E",
  cardSecondary: "#252525",

  // Text
  text: "#F5F5F5",
  summeryText: "#B0B0B0",
  headingText: "#FFFFFF",

  // Accents
  accentGreen: "#10B981",
  accentBlue: "#3B82F6",
  accentGold: "#FBBF24",
  accentRed: "#EF4444",
  tooltipText: "#FFFFFF",

  // Borders & Dividers
  border: "#333333",
  borderLight: "#404040",
  borderHighlight: "#4A4A4A",

  // States
  hover: "#3B82F6",
  active: "#1068f4",
  disabled: "#3D3D3D",

  // Specials
  overlay: "rgba(0,0,0,0.7)",
  shadow: "rgba(0,0,0,0.5)",
};

export const lightTheme = {
  // Core Colors
  primaryColor: "#1068f4",
  secondary: "#063cbc",

  // Backgrounds
  bg: "#F8FAFC",
  cardBg: "#FFFFFF",
  cardSecondary: "#F1F5F9",

  // Text
  text: "#1E293B",
  summeryText: "#64748B",
  headingText: "#0F172A",

  // Accents
  accentGreen: "#059669",
  accentBlue: "#2563EB",
  accentGold: "#D97706",
  accentRed: "#DC2626",
  tooltipText: "#FFFFFF",

  // Borders & Dividers
  border: "#E2E8F0",
  borderLight: "#CBD5E1",
  borderHighlight: "#94A3B8",

  // States
  hover: "#2563EB",
  active: "#1068f4",
  disabled: "#E2E8F0",

  // Specials
  overlay: "rgba(255,255,255,0.7)",
  shadow: "rgba(0,0,0,0.1)",
};

/* -----------------------------
   ✅ Storage helpers (safe)
------------------------------ */
const isBrowser = () => typeof window !== "undefined" && typeof localStorage !== "undefined";

const safeGet = (key) => {
  if (!isBrowser()) return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, value) => {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
};

const safeJsonParse = (value, fallback = null) => {
  if (!value) return fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

/* -----------------------------
   ✅ Initial State
------------------------------ */
const getInitialState = () => {
  const storedTheme = safeGet("theme") || "dark";
  const storedCustomTheme = safeJsonParse(safeGet("customTheme"), null);

  // merge custom theme with darkTheme to avoid missing keys
  const mergedCustom = storedCustomTheme ? { ...darkTheme, ...storedCustomTheme } : { ...darkTheme };

  const theme =
    storedTheme === "light" || storedTheme === "custom" || storedTheme === "dark"
      ? storedTheme
      : "dark";

  const themeColors =
    theme === "light" ? lightTheme : theme === "custom" ? mergedCustom : darkTheme;

  return {
    theme,          // "dark" | "light" | "custom"
    themeColors,    // active theme object

    // ✅ OPTION: expose presets (utile si ton Header.jsx les sélectionne)
    darkTheme,
    lightTheme,
  };
};

const initialState = getInitialState();

/* -----------------------------
   ✅ Slice
------------------------------ */
const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setDarkTheme: (state) => {
      state.theme = "dark";
      state.themeColors = darkTheme;
      safeSet("theme", "dark");
    },

    setLightTheme: (state) => {
      state.theme = "light";
      state.themeColors = lightTheme;
      safeSet("theme", "light");
    },

    setCustomTheme: (state, action) => {
      // ✅ merge to avoid missing keys
      const merged = { ...darkTheme, ...(action.payload || {}) };

      state.theme = "custom";
      state.themeColors = merged;

      safeSet("theme", "custom");
      safeSet("customTheme", JSON.stringify(merged));
    },

    // ✅ optionnel: reset custom to default dark theme
    resetCustomTheme: (state) => {
      state.theme = "dark";
      state.themeColors = darkTheme;

      safeSet("theme", "dark");
      safeSet("customTheme", JSON.stringify(darkTheme));
    },
  },
});

export const { setDarkTheme, setLightTheme, setCustomTheme, resetCustomTheme } =
  themeSlice.actions;

export default themeSlice.reducer;
