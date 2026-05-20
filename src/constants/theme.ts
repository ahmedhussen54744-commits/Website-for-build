export interface Theme {
  dark: boolean;
  colors: {
    background: string;
    surface: string;
    card: string;
    primary: string;
    secondary: string;
    gold: string;
    success: string;
    warning: string;
    error: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    notification: string;
    tabBar: string;
    tabBarInactive: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  typography: {
    fontFamily: {
      bengali: string;
      english: string;
    };
    sizes: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      hero: number;
    };
  };
  shadows: {
    sm: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    md: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    lg: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
}

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0a0a1a',
    surface: '#1a1a2e',
    card: '#16213e',
    primary: '#ff2d55',
    secondary: '#00d4ff',
    gold: '#ffd60a',
    success: '#00c853',
    warning: '#ffab00',
    error: '#ff1744',
    text: '#ffffff',
    textSecondary: '#b0b0c0',
    textMuted: '#6c6c80',
    border: '#2a2a3e',
    notification: '#ff2d55',
    tabBar: '#0f0f24',
    tabBarInactive: '#6c6c80',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  typography: {
    fontFamily: {
      bengali: 'HindSiliguri_400Regular',
      english: 'Inter_400Regular',
    },
    sizes: {
      xs: 10,
      sm: 12,
      md: 14,
      lg: 16,
      xl: 20,
      xxl: 24,
      hero: 32,
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 8,
    },
  },
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#f8f9fa',
    surface: '#ffffff',
    card: '#ffffff',
    primary: '#ff2d55',
    secondary: '#00d4ff',
    gold: '#ffd60a',
    success: '#00c853',
    warning: '#ffab00',
    error: '#ff1744',
    text: '#1a1a2e',
    textSecondary: '#4a4a5a',
    textMuted: '#8c8c9a',
    border: '#e0e0e8',
    notification: '#ff2d55',
    tabBar: '#ffffff',
    tabBarInactive: '#8c8c9a',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  typography: {
    fontFamily: {
      bengali: 'HindSiliguri_400Regular',
      english: 'Inter_400Regular',
    },
    sizes: {
      xs: 10,
      sm: 12,
      md: 14,
      lg: 16,
      xl: 20,
      xxl: 24,
      hero: 32,
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
  },
};
