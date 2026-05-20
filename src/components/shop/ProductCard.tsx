import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { Product } from '@/types';
import { PriceDisplay } from './PriceDisplay';
import { WishlistButton } from './WishlistButton';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onLongPress: () => void;
  isWishlisted: boolean;
  onWishlistToggle: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onLongPress,
  isWishlisted,
  onWishlistToggle,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  const getStockBadge = () => {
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

  const stock = getStockBadge();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: theme.colors.card, ...theme.shadows.sm }]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${product.featured_media}` }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.wishlistContainer}>
          <WishlistButton isActive={isWishlisted} onToggle={onWishlistToggle} />
        </View>
      </View>
      <View style={styles.content}>
        <Text
          style={[styles.title, { color: theme.colors.text, fontSize: 13 * scale }]}
          numberOfLines={2}
        >
          {product.title.rendered}
        </Text>
        <PriceDisplay
          price={String(product.meta._product_price)}
          salePrice={product.meta._product_sale_price ? String(product.meta._product_sale_price) : undefined}
        />
        <View style={[styles.stockBadge, { backgroundColor: stock.color + '20' }]}>
          <Text style={[styles.stockText, { color: stock.color, fontSize: 10 * scale }]}>
            {stock.label}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 12,
    margin: 6,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 140,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  content: {
    padding: 10,
  },
  title: {
    fontWeight: '600',
    marginBottom: 6,
  },
  stockBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginTop: 6,
  },
  stockText: {
    fontWeight: '600',
  },
});
