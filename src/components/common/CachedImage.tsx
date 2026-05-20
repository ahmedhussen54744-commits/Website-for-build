import React, { useState } from 'react';
import { Image, View, ActivityIndicator, StyleSheet, ImageStyle, StyleProp } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface CachedImageProps {
  uri: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
}

export const CachedImage: React.FC<CachedImageProps> = ({
  uri,
  style,
  resizeMode = 'cover',
}) => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  if (error || !uri) {
    return (
      <View style={[styles.placeholder, { backgroundColor: theme.colors.surface }, style as any]}>
        <View style={styles.placeholderIcon}>
          <ActivityIndicator size="small" color={theme.colors.textMuted} />
        </View>
      </View>
    );
  }

  return (
    <View style={[style as any]}>
      {loading && (
        <View style={[styles.loadingOverlay, { backgroundColor: theme.colors.surface }]}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      )}
      <Image
        source={{ uri }}
        style={[styles.image, style]}
        resizeMode={resizeMode}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});
