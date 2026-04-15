import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const getAccentColor = () => {
    switch (theme) {
      case 'cyberpunk': return '#ff00ea';
      case 'lofi': return '#f28482';
      case 'retro': return '#ffb703';
      case 'dark':
      default: return '#3b82f6';
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, getAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};
