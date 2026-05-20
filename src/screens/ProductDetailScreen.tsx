import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Dimensions,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { useTranslation } from '@/i18n';
import { fetchProduct } from '@/services/api';
import { Product } from '@/types';
import { useWishlist } from '@/hooks/useWishlist';
import { PriceDisplay } from '@/components/shop/PriceDisplay';
import { WishlistButton } from '@/components/shop/WishlistButton';
import RenderHtml from 'react-native-render-html';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const ProductDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const { productId } = route.params;
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const { t } = useTranslation();
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const data = await fetchProduct(productId);
      setProduct(data);
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = () => {
    if (product?.meta._product_buy_url) {
      Linking.openURL(product.meta._product_buy_url);
    }
  };

  const handleWishlistToggle = async () => {
    if (!product) return;
    if (isWishlisted(product.id)) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product.id);
    }
  };

  const getStockInfo = () => {
    if (!product) return { label: '', color: '' };
    switch (product.meta._product_stock) {
      case 'instock':
        return { label: 'In Stock', color: theme.colors.success };
      case 'outofstock':
        return { label: 'Out of Stock', color: theme.colors.error };
      case 'preorder':
        return { label: 'Pre-order', color: theme.colors.warning };
      default:
        return { label: 'Unknown', color: theme.colors.textMuted };
    }
  };

  if (loading || !product) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const stock = getStockInfo();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Product Image */}
      <Image
        source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${product.featured_media}` }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        {/* Title & SKU */}
        <Text style={[styles.title, { color: theme.colors.text, fontSize: 20 * scale }]}>
          {product.title.rendered}
        </Text>
        {product.meta._product_sku && (
          <Text style={[styles.sku, { color: theme.colors.textMuted, fontSize: 12 * scale }]}>
            SKU: {product.meta._product_sku}
          </Text>
        )}

        {/* Price */}
        <View style={styles.priceRow}>
          <PriceDisplay
            price={String(product.meta._product_price)}
            salePrice={product.meta._product_sale_price ? String(product.meta._product_sale_price) : undefined}
          />
        </View>

        {/* Stock Badge */}
        <View style={[styles.stockBadge, { backgroundColor: stock.color + '20' }]}>
          <Text style={[styles.stockText, { color: stock.color, fontSize: 13 * scale }]}>
            {stock.label}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.buyButton, { backgroundColor: theme.colors.primary }]}
            onPress={handleBuyNow}
            activeOpacity={0.8}
          >
            <Text style={[styles.buyText, { fontSize: 15 * scale }]}>
              {t('buy_now')}
            </Text>
          </TouchableOpacity>
          <WishlistButton
            isActive={isWishlisted(product.id)}
            onToggle={handleWishlistToggle}
          />
        </View>

        {/* Compare Button */}
        <TouchableOpacity
          style={[styles.compareButton, { borderColor: theme.colors.border }]}
          activeOpacity={0.7}
        >
          <Text style={[styles.compareText, { color: theme.colors.textSecondary, fontSize: 13 * scale }]}>
            + Compare
          </Text>
        </TouchableOpacity>

        {/* Description */}
        <View style={styles.description}>
          <RenderHtml
            contentWidth={SCREEN_WIDTH - 32}
            source={{ html: product.content.rendered }}
            baseStyle={{
              color: theme.colors.text,
              fontSize: 14 * scale,
              lineHeight: 22 * scale,
            }}
            tagsStyles={{
              p: { marginBottom: 10 },
              a: { color: theme.colors.secondary },
            }}
          />
        </View>
      </View>
    </ScrollView>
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
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 16,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  sku: {
    marginBottom: 12,
  },
  priceRow: {
    marginVertical: 12,
  },
  stockBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 16,
  },
  stockText: {
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  buyButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  compareButton: {
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 20,
  },
  compareText: {
    fontWeight: '600',
  },
  description: {
    marginTop: 8,
  },
});
