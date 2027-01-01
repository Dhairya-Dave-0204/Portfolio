import { useSyncExternalStore } from "react";
const getTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}
function toggleTheme() {
  const { dataset } = document.documentElement;
  dataset.theme = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.theme = dataset.theme;
  } catch {}
}
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  return { theme, toggleTheme };
}
