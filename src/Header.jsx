import React, { useEffect, useState } from "react";
import "./App.css";

const Header = () => {
  const storedTheme = localStorage.getItem("theme") || "light";
  const initialIsDarkMode = storedTheme === "dark";
  const [isDarkMode, setDarkMode] = useState(initialIsDarkMode);

  const toggleDarkMode = () => {
    const nextMode = !isDarkMode;
    setDarkMode(nextMode);
    const theme = nextMode ? "dark" : "light";
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  };

  useEffect(() => {
    document.body.setAttribute(
      "data-theme",
      initialIsDarkMode ? "dark" : "light"
    );
  }, [initialIsDarkMode]);

  return (
    <header>
      <a className="brand" href="/" aria-label="Counter home">
        <span className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span>Counter</span>
      </a>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleDarkMode}
        aria-label={`Switch to ${isDarkMode ? "light" : "dark"} theme`}
        aria-pressed={isDarkMode}
      >
        {isDarkMode ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 15.1A8.5 8.5 0 018.9 4a8.5 8.5 0 1011.1 11.1z" />
          </svg>
        )}
      </button>
    </header>
  );
};

export default Header;
