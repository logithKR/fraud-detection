import { create } from 'zustand';

export type Theme = 'light';

interface ThemeState {
  theme: Theme;
}

const applyThemeToDOM = () => {
  localStorage.setItem('theme', 'light');
  document.documentElement.setAttribute('data-theme', 'light');
  document.body.setAttribute('data-theme', 'light');
  document.documentElement.classList.remove('dark');
};

applyThemeToDOM();

export const useThemeStore = create<ThemeState>(() => ({
  theme: 'light',
}));
