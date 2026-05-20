import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { useWishlist } from '@/hooks/useWishlist';
import { fetchProduct } from '@/services/api';
import { Product } from '@/types';
import { PriceDisplay } from '@/components/shop/PriceDisplay';

export const WishlistScreen: React.FC = () => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { wishlist, removeFromWishlist, loading: wishlistLoading } = useWishlist();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadWishlistedProducts();
  }, [wishlist]);

  const loadWishlistedProducts = async () => {
    if (wishlistLoading) return;
    setLoading(true);
    try {
      const productPromises = wishlist.map((id) => fetchProduct(id).catch(() => null));
      const results = await Promise.all(productPromises);
      setProducts(results.filter((p): p is Product => p !== null));
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId: number) => {
    await removeFromWishlist(productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const navigateToProduct = (productId: number) => {
    navigation.navigate('ProductDetail', { productId });
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.emptyIcon, { color: theme.colors.textMuted }]}>{'\u2661'}</Text>
        <Text style={[styles.emptyText, { color: theme.colors.textMuted, fontSize: 16 * scale }]}>
          {t('no_wishlist')}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.itemContainer, { backgroundColor: theme.colors.card, ...theme.shadows.sm }]}>
            <TouchableOpacity
              style={styles.itemContent}
              onPress={() => navigateToProduct(item.id)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${item.featured_media}` }}
                style={styles.thumbnail}
                resizeMode="cover"
              />
              <View style={styles.info}>
                <Text
                  style={[styles.title, { color: theme.colors.text, fontSize: 14 * scale }]}
                  numberOfLines={2}
                >
                  {item.title.rendered}
                </Text>
                <PriceDisplay
                  price={String(item.meta._product_price)}
                  salePrice={item.meta._product_sale_price ? String(item.meta._product_sale_price) : undefined}
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.deleteButton, { backgroundColor: theme.colors.error }]}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteText}>X</Text>
            </TouchableOpacity>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontWeight: '500',
  },
  list: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 70,
    height: 70,
  },
  info: {
    flex: 1,
    padding: 10,
    gap: 6,
  },
  title: {
    fontWeight: '600',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deleteText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});
