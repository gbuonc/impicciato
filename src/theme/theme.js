export const THEME_STORAGE_KEY = 'impicciato-theme';
export const DEFAULT_THEME = 'moderno';

export const THEMES = [
  { id: 'editoriale', label: 'Editoriale' },
  { id: 'moderno', label: 'Moderno' },
  { id: 'cartellone', label: 'Cartellone' },
  { id: 'arcade', label: 'Arcade' }
];

export function isThemeId(value) {
  return THEMES.some((theme) => theme.id === value);
}

export function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(stored) ? stored : DEFAULT_THEME;
  } catch (err) {
    return DEFAULT_THEME;
  }
}

export function applyTheme(themeId) {
  const nextTheme = isThemeId(themeId) ? themeId : DEFAULT_THEME;
  document.documentElement.setAttribute('data-theme', nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (err) {
    // Il tema resta applicato anche se lo storage non e disponibile.
  }
  return nextTheme;
}
