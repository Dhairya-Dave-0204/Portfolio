// The theme lives on <html data-theme>, set before first paint by index.html, so there is no React state to sync.
function toggleTheme() {
  const { dataset } = document.documentElement
  dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    localStorage.theme = dataset.theme
  } catch {}
}
export const useTheme = () => ({ toggleTheme })
