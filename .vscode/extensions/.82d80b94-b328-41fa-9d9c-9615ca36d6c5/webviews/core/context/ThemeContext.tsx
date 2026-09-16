import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  setTheme: () => {},
});

const THEME_STORAGE_KEY = "getbot-theme";

function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Initialize from localStorage, fallback to light
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  // Sync theme to DOM and localStorage
  // This MUST be done manually because CSS cannot change HTML attributes
  // The CSS selector [data-theme="dark"] requires this attribute to exist
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    // Update DOM attributes (required for CSS selectors to work)
    root.setAttribute("data-theme", theme);
    body.setAttribute("data-theme", theme);

    // Update classes
    body.classList.remove("light-theme", "dark-theme");
    body.classList.add(`${theme}-theme`);

    // Persist preference
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.warn("Failed to save theme preference:", error);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

export default ThemeProvider;
