import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from '../constants/theme';

const ThemeContext = createContext({
  ...lightTheme,
  isDarkMode: false,
  toggleDarkMode: () => {},
  setDarkMode: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load dark mode preference on mount
  useEffect(() => {
    loadDarkModePreference();
  }, []);

  const loadDarkModePreference = async () => {
    try {
      const stored = await AsyncStorage.getItem('darkModeEnabled');
      if (stored !== null) {
        const darkModeEnabled = JSON.parse(stored);
        setIsDarkMode(darkModeEnabled);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading dark mode preference:', error);
      setIsLoading(false);
    }
  };

  const setDarkMode = async (enabled) => {
    setIsDarkMode(enabled);
    try {
      await AsyncStorage.setItem('darkModeEnabled', JSON.stringify(enabled));
    } catch (error) {
      console.error('Error saving dark mode preference:', error);
    }
  };

  const toggleDarkMode = async () => {
    const newValue = !isDarkMode;
    await setDarkMode(newValue);
  };

  const currentTheme = isDarkMode ? darkTheme : lightTheme;

  const value = {
    ...currentTheme,
    isDarkMode,
    toggleDarkMode,
    setDarkMode,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;

