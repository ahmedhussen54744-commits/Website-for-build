import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FontSizeContextType {
  scale: number;
  increase: () => void;
  decrease: () => void;
  reset: () => void;
}

const FontSizeContext = createContext<FontSizeContextType>({
  scale: 1.0,
  increase: () => {},
  decrease: () => {},
  reset: () => {},
});

const FONT_SCALE_STORAGE_KEY = 'font_scale';
const MIN_SCALE = 0.8;
const MAX_SCALE = 1.4;
const STEP = 0.1;

interface FontSizeProviderProps {
  children: ReactNode;
}

export const FontSizeProvider: React.FC<FontSizeProviderProps> = ({ children }) => {
  const [scale, setScale] = useState<number>(1.0);

  useEffect(() => {
    loadFontScale();
  }, []);

  const loadFontScale = async () => {
    try {
      const stored = await AsyncStorage.getItem(FONT_SCALE_STORAGE_KEY);
      if (stored !== null) {
        const parsed = parseFloat(stored);
        if (!isNaN(parsed) && parsed >= MIN_SCALE && parsed <= MAX_SCALE) {
          setScale(parsed);
        }
      }
    } catch (error) {
      // Default scale on error
    }
  };

  const persistScale = async (newScale: number) => {
    try {
      await AsyncStorage.setItem(FONT_SCALE_STORAGE_KEY, newScale.toString());
    } catch (error) {
      // Silently fail on storage error
    }
  };

  const increase = () => {
    const newScale = Math.min(MAX_SCALE, Math.round((scale + STEP) * 10) / 10);
    setScale(newScale);
    persistScale(newScale);
  };

  const decrease = () => {
    const newScale = Math.max(MIN_SCALE, Math.round((scale - STEP) * 10) / 10);
    setScale(newScale);
    persistScale(newScale);
  };

  const reset = () => {
    setScale(1.0);
    persistScale(1.0);
  };

  return (
    <FontSizeContext.Provider value={{ scale, increase, decrease, reset }}>
      {children}
    </FontSizeContext.Provider>
  );
};

export const useFontSize = (): FontSizeContextType => {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error('useFontSize must be used within a FontSizeProvider');
  }
  return context;
};

export default FontSizeContext;
