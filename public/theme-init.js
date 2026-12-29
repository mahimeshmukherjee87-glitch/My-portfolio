try {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // Keep the default theme if browser storage is unavailable.
}
