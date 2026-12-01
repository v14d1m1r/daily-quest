// Apply the selected theme before rendering to prevent light flashes in dark mode.
(() => {
  let saved;
  try {
    saved = localStorage.getItem("daily-quest-theme");
  } catch {}
  const theme =
    saved === "light" || saved === "dark"
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#151c20" : "#f6f7f9");
})();
