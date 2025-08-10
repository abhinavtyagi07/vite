import React, { createContext, useState, useEffect, useContext } from 'react';

// Create Context for Theme
const ThemeContext = createContext();

// ThemeProvider will wrap our app and provide the theme state
export const ThemeProvider = ({ children }) => {
  // Initialize the theme from sessionStorage (or default to 'light')
  const [theme, setTheme] = useState(() => {
    const isDarkTheme = sessionStorage.getItem('darkMode');
    return isDarkTheme ? isDarkTheme : 'true';
  });

  // Apply the theme to the document and save it to sessionStorage whenever it changes
  useEffect(() => {
    document.body.classList.toggle('dark', theme);
    sessionStorage.setItem('darkMode', theme);
  }, [theme]);

  // Function to toggle between light and dark theme
  const toggleTheme = () => {
    setTheme(prevTheme => !prevTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the Theme Context
export const useTheme = () => useContext(ThemeContext);
