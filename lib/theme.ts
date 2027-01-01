/** Where a visitor's own choice of theme is kept. Without one, the site follows
    their device. */
export const THEME_KEY = "site-theme";

export type Theme = "light" | "dark";

/** The colour around the page in phone browsers. Matches --background. */
export const THEME_COLOR: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#0e1022",
};
