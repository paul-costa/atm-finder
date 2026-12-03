// costa: the page follows the visitor's system, dark first. A file of its own and loaded in <head>, before the
// first paint, because the Content-Security-Policy allows no inline script.
(() => {
  const light = matchMedia("(prefers-color-scheme: light)");
  const apply = () => (document.documentElement.dataset.theme = light.matches ? "light" : "dark");
  apply();
  light.addEventListener("change", () => {
    apply();
    window.dispatchEvent(new Event("costa-theme"));
  });
})();
