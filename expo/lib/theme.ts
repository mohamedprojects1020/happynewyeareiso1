import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#1a0509",
    foreground: "#f5e9d3",
    card: "#2e0a12",
    cardForeground: "#f5e9d3",
    primary: "#d6aa5c",
    primaryForeground: "#26080e",
    secondary: "#40101a",
    secondaryForeground: "#f5e9d3",
    muted: "#40101a",
    mutedForeground: "#d6c0a0",
    destructive: "#ffa08c",
    destructiveForeground: "#26080e",
    border: "#5a1e28",
    input: "#340c14",
  },
  dark: {
    background: "#1a0509",
    foreground: "#f5e9d3",
    card: "#2e0a12",
    cardForeground: "#f5e9d3",
    primary: "#d6aa5c",
    primaryForeground: "#26080e",
    secondary: "#40101a",
    secondaryForeground: "#f5e9d3",
    muted: "#40101a",
    mutedForeground: "#d6c0a0",
    destructive: "#ffa08c",
    destructiveForeground: "#26080e",
    border: "#5a1e28",
    input: "#340c14",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

// The gift's own colours for drawings, gradients and glows (the app is one dark appearance).
export const gift = {
  ink: "#120306",
  brown: "#241008",
  wineDeep: "#2a070d",
  wine: "#4a0a14",
  burgundy: "#6e1220",
  burgundyBright: "#8f1c2e",
  gold: "#d6aa5c",
  goldBright: "#f3d58e",
  goldDeep: "#a8782f",
  cream: "#f5e9d3",
  creamSoft: "#d6c0a0",
  rose: "#ff9aa8",
  glass: "rgba(245,233,211,0.06)",
  glassEdge: "rgba(214,170,92,0.35)",
  veil: "rgba(18,3,6,0.72)",
} as const;

// Loaded in app/index.tsx: Marcellus for English display, Cinzel for timer figures, Aref Ruqaa for the letter, Amiri for the poem.
export const fonts = {
  display: "Marcellus_400Regular",
  // Lining figures of even height for the timers; Marcellus has old-style ones.
  figure: "Cinzel_500Medium",
  letter: "ArefRuqaa_400Regular",
  letterBold: "ArefRuqaa_700Bold",
  poem: "Amiri_400Regular",
  poemBold: "Amiri_700Bold",
} as const;
