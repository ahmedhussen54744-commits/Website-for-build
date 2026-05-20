import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { GameGenre } from '@/types';

interface GenreFilterProps {
  genres: GameGenre[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

export const GenreFilter: React.FC<GenreFilterProps> = ({
  genres,
  selectedId,
  onSelect,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={[
          styles.chip,
          {
            backgroundColor: selectedId === null ? theme.colors.primary : theme.colors.surface,
            borderColor: selectedId === null ? theme.colors.primary : theme.colors.border,
          },
        ]}
        onPress={() => onSelect(null)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.chipText,
            {
              color: selectedId === null ? '#ffffff' : theme.colors.textSecondary,
              fontSize: 13 * scale,
            },
          ]}
        >
          {t('all')}
        </Text>
      </TouchableOpacity>
      {genres.map((genre) => (
        <TouchableOpacity
          key={genre.id}
          style={[
            styles.chip,
            {
              backgroundColor: selectedId === genre.id ? theme.colors.primary : theme.colors.surface,
              borderColor: selectedId === genre.id ? theme.colors.primary : theme.colors.border,
            },
          ]}
          onPress={() => onSelect(genre.id)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.chipText,
              {
                color: selectedId === genre.id ? '#ffffff' : theme.colors.textSecondary,
                fontSize: 13 * scale,
              },
            ]}
          >
            {genre.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontWeight: '600',
  },
});
