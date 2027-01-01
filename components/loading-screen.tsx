/**
 * The first thing people see on a slow connection. It covers the page until the
 * page's typeface has arrived, so nothing jumps, and it only draws itself if
 * that takes longer than a moment. It never holds the page back for more than
 * GIVE_UP. All times are in milliseconds. The look is at the top of app/home.css.
 *
 * This can't wait for React, so the script is part of the page itself. Without
 * JavaScript the screen never shows.
 */
const SCRIPT = `(() => {
  const page = document.documentElement;
  const DRAWN = 250, STAY = 900, LEAVE = 600, GIVE_UP = 3500;
  const start = performance.now();
  page.dataset.loading = "on";
  const leave = () => {
    if (page.dataset.loading !== "on") return;
    page.dataset.loading = "off";
    setTimeout(() => delete page.dataset.loading, LEAVE);
  };
  const ready = () => {
    const shown = performance.now() - start;
    setTimeout(leave, shown < DRAWN ? 0 : Math.max(0, STAY - shown));
  };
  const parsed = new Promise((done) =>
    document.addEventListener("DOMContentLoaded", done)
  );
  const font = getComputedStyle(document.body).fontFamily.split(",")[0];
  Promise.all([parsed, document.fonts.load("800 1em " + font)]).then(ready, leave);
  setTimeout(leave, GIVE_UP);
})()`;

const LoadingScreen = () => (
  <>
    <div className="loading" role="status">
      <p>Deploying Bhanu to your screen</p>
      <div className="loading-steps" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <b />
      </div>
    </div>
    <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
  </>
);

export default LoadingScreen;
