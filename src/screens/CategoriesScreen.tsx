import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { fetchCategories } from '@/services/api';
import { getCategoryColor } from '@/constants/colors';
import { Category } from '@/types';

export const CategoriesScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = (category: Category) => {
    navigation.navigate('CategoryPosts', {
      categoryId: category.id,
      categoryName: category.name,
    });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const color = getCategoryColor(item.slug);
          return (
            <TouchableOpacity
              style={[
                styles.card,
                {
                  backgroundColor: color + '15',
                  borderColor: color + '40',
                },
              ]}
              onPress={() => handleCategoryPress(item)}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.name, { color: color, fontSize: 15 * scale }]}
                numberOfLines={2}
              >
                {item.name}
              </Text>
              <Text style={[styles.count, { color: theme.colors.textMuted, fontSize: 12 * scale }]}>
                {item.count} {t('posts')}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 12,
  },
  card: {
    flex: 1,
    margin: 6,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 100,
  },
  name: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  count: {
    fontWeight: '500',
  },
});
