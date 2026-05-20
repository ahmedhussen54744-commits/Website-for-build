import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { fetchProducts, fetchProductCategories } from '@/services/api';
import { Product, ProductCategory } from '@/types';
import { useWishlist } from '@/hooks/useWishlist';
import { ProductCard } from '@/components/shop/ProductCard';
import { QuickViewModal } from '@/components/shop/QuickViewModal';
import { ErrorView } from '@/components/common/ErrorView';

export const ShopScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsRes, catsData] = await Promise.all([
        fetchProducts(1),
        fetchProductCategories(),
      ]);
      setProducts(productsRes.data);
      setCategories(catsData);
      setHasMore(1 < productsRes.totalPages);
      setPage(1);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setSelectedCategory(null);
    setRefreshing(false);
  };

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const response = await fetchProducts(nextPage);
      setProducts((prev) => [...prev, ...response.data]);
      setPage(nextPage);
      setHasMore(nextPage < response.totalPages);
    } catch (err) {
      setError('Failed to load more products');
    } finally {
      setLoadingMore(false);
    }
  };

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.product_cat.includes(selectedCategory))
    : products;

  const handleWishlistToggle = async (productId: number) => {
    if (isWishlisted(productId)) {
      await removeFromWishlist(productId);
    } else {
      await addToWishlist(productId);
    }
  };

  const navigateToProduct = (productId: number) => {
    navigation.navigate('ProductDetail', { productId });
  };

  if (error && !loading) {
    return <ErrorView message={error} onRetry={loadInitialData} />;
  }

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Category Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
      >
        <TouchableOpacity
          style={[
            styles.tab,
            {
              backgroundColor: selectedCategory === null ? theme.colors.primary : theme.colors.surface,
              borderColor: selectedCategory === null ? theme.colors.primary : theme.colors.border,
            },
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: selectedCategory === null ? '#ffffff' : theme.colors.textSecondary,
                fontSize: 13 * scale,
              },
            ]}
          >
            {t('all')}
          </Text>
        </TouchableOpacity>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.tab,
              {
                backgroundColor: selectedCategory === cat.id ? theme.colors.primary : theme.colors.surface,
                borderColor: selectedCategory === cat.id ? theme.colors.primary : theme.colors.border,
              },
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: selectedCategory === cat.id ? '#ffffff' : theme.colors.textSecondary,
                  fontSize: 13 * scale,
                },
              ]}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigateToProduct(item.id)}
            onLongPress={() => setQuickViewProduct(item)}
            isWishlisted={isWishlisted(item.id)}
            onWishlistToggle={() => handleWishlistToggle(item.id)}
          />
        )}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator color={theme.colors.primary} />
            </View>
          ) : null
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        visible={quickViewProduct !== null}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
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
  tabsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  tabText: {
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: 10,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
