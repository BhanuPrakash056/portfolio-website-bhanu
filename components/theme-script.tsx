import { THEME_COLOR, THEME_KEY } from "@/lib/theme";

/** Picks the theme before anything is drawn, so the page never flashes. */
const SCRIPT = `(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const colors = ${JSON.stringify(THEME_COLOR)};
  const apply = () => {
    let choice;
    try {
      choice = localStorage.getItem("${THEME_KEY}");
    } catch {}
    const theme = colors[choice] ? choice : dark.matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = colors[theme];
  };
  apply();
  dark.addEventListener("change", apply);
  addEventListener("storage", apply);
})()`;

const ThemeScript = () => (
  <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
);

export default ThemeScript;
