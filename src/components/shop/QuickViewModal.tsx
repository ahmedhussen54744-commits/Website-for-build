import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
  Linking,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { Product } from '@/types';
import { PriceDisplay } from './PriceDisplay';

interface QuickViewModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  visible,
  product,
  onClose,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  if (!product) return null;

  const getStockInfo = () => {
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

  const stock = getStockInfo();

  const handleBuyNow = () => {
    if (product.meta._product_buy_url) {
      Linking.openURL(product.meta._product_buy_url);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.content, { backgroundColor: theme.colors.card }]}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={[styles.closeText, { color: theme.colors.text }]}>X</Text>
          </TouchableOpacity>
          <Image
            source={{ uri: `https://infobd.online/wp-json/wp/v2/media/${product.featured_media}` }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.info}>
            <Text
              style={[styles.title, { color: theme.colors.text, fontSize: 16 * scale }]}
              numberOfLines={2}
            >
              {product.title.rendered}
            </Text>
            <PriceDisplay
              price={String(product.meta._product_price)}
              salePrice={product.meta._product_sale_price ? String(product.meta._product_sale_price) : undefined}
            />
            <View style={[styles.stockBadge, { backgroundColor: stock.color + '20' }]}>
              <Text style={[styles.stockText, { color: stock.color, fontSize: 12 * scale }]}>
                {stock.label}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.buyButton, { backgroundColor: theme.colors.primary }]}
              onPress={handleBuyNow}
              activeOpacity={0.8}
            >
              <Text style={[styles.buyText, { fontSize: 14 * scale }]}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: SCREEN_WIDTH - 48,
    borderRadius: 16,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  image: {
    width: '100%',
    height: 200,
  },
  info: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontWeight: '700',
  },
  stockBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stockText: {
    fontWeight: '600',
  },
  buyButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buyText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
