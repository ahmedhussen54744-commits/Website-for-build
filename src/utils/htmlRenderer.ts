import { Theme } from '@/constants/theme';

export interface HtmlRenderConfig {
  baseStyle: Record<string, any>;
  tagsStyles: Record<string, any>;
  classesStyles: Record<string, any>;
}

/**
 * Returns a configuration object for react-native-render-html
 * that respects the current theme and font scale settings.
 */
export function getHtmlRenderConfig(theme: Theme, fontScale: number): HtmlRenderConfig {
  const baseFontSize = 16 * fontScale;

  const baseStyle = {
    fontSize: baseFontSize,
    lineHeight: baseFontSize * 1.7,
    color: theme.colors.text,
    fontFamily: 'System',
  };

  const tagsStyles: Record<string, any> = {
    h1: {
      fontSize: baseFontSize * 2,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginVertical: 12,
      lineHeight: baseFontSize * 2 * 1.3,
    },
    h2: {
      fontSize: baseFontSize * 1.75,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginVertical: 10,
      lineHeight: baseFontSize * 1.75 * 1.3,
    },
    h3: {
      fontSize: baseFontSize * 1.5,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginVertical: 8,
      lineHeight: baseFontSize * 1.5 * 1.3,
    },
    h4: {
      fontSize: baseFontSize * 1.25,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginVertical: 6,
      lineHeight: baseFontSize * 1.25 * 1.3,
    },
    h5: {
      fontSize: baseFontSize * 1.1,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginVertical: 4,
      lineHeight: baseFontSize * 1.1 * 1.3,
    },
    h6: {
      fontSize: baseFontSize,
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
      marginVertical: 4,
      lineHeight: baseFontSize * 1.3,
    },
    p: {
      fontSize: baseFontSize,
      lineHeight: baseFontSize * 1.7,
      color: theme.colors.text,
      marginVertical: 8,
    },
    a: {
      color: theme.colors.primary,
      textDecorationLine: 'underline',
    },
    blockquote: {
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary,
      paddingLeft: 16,
      marginVertical: 12,
      fontStyle: 'italic',
      color: theme.colors.textSecondary,
      backgroundColor: theme.dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
      paddingVertical: 8,
    },
    pre: {
      backgroundColor: theme.dark ? '#1e1e2e' : '#f5f5f5',
      padding: 12,
      borderRadius: 8,
      overflow: 'hidden',
      marginVertical: 8,
    },
    code: {
      fontFamily: 'monospace',
      backgroundColor: theme.dark ? '#1e1e2e' : '#f5f5f5',
      color: theme.dark ? '#e0e0e0' : '#333333',
      fontSize: baseFontSize * 0.9,
      padding: 2,
      borderRadius: 4,
    },
    img: {
      maxWidth: '100%',
      borderRadius: 8,
      marginVertical: 8,
    },
    ul: {
      paddingLeft: 20,
      marginVertical: 8,
    },
    ol: {
      paddingLeft: 20,
      marginVertical: 8,
    },
    li: {
      fontSize: baseFontSize,
      lineHeight: baseFontSize * 1.7,
      color: theme.colors.text,
      marginVertical: 2,
    },
    table: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 4,
      marginVertical: 8,
    },
    th: {
      backgroundColor: theme.dark ? '#1e1e2e' : '#f0f0f0',
      padding: 8,
      borderWidth: 1,
      borderColor: theme.colors.border,
      fontWeight: 'bold',
    },
    td: {
      padding: 8,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    figure: {
      marginVertical: 12,
    },
    figcaption: {
      fontSize: baseFontSize * 0.85,
      color: theme.colors.textMuted,
      textAlign: 'center',
      marginTop: 4,
    },
    strong: {
      fontWeight: 'bold',
    },
    em: {
      fontStyle: 'italic',
    },
  };

  const classesStyles: Record<string, any> = {
    'wp-block-image': {
      marginVertical: 12,
    },
    'wp-caption': {
      marginVertical: 12,
    },
    'wp-caption-text': {
      fontSize: baseFontSize * 0.85,
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
  };

  return { baseStyle, tagsStyles, classesStyles };
}
