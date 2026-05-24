import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

const themes = {
  autumn: {
    bg: "#1b1410",
    panel: "#2a1d16",
    text: "#f5e6d3",
  },
  library: {
    bg: "#111418",
    panel: "#1c2128",
    text: "#e6e6e6",
  },
  candlelit: {
    bg: "#120d0a",
    panel: "#241910",
    text: "#f3d9b1",
  },
  moonlit: {
    bg: "#0b0f1a",
    panel: "#151c2b",
    text: "#d6e4ff",
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("autumn");

  useEffect(() => {
    document.body.style.background = themes[theme].bg;
    document.body.style.color = themes[theme].text;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

