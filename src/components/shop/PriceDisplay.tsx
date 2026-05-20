import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';

interface PriceDisplayProps {
  price: string;
  salePrice?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ price, salePrice }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  const hasSale = salePrice && parseFloat(salePrice) > 0 && salePrice !== price;

  return (
    <View style={styles.container}>
      {hasSale ? (
        <>
          <Text style={[styles.salePrice, { color: theme.colors.primary, fontSize: 16 * scale }]}>
            {'\u09F3'}{salePrice}
          </Text>
          <Text style={[styles.regularPrice, { color: theme.colors.textMuted, fontSize: 12 * scale }]}>
            {'\u09F3'}{price}
          </Text>
        </>
      ) : (
        <Text style={[styles.price, { color: theme.colors.text, fontSize: 16 * scale }]}>
          {'\u09F3'}{price}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  price: {
    fontWeight: '700',
  },
  salePrice: {
    fontWeight: '700',
  },
  regularPrice: {
    fontWeight: '400',
    textDecorationLine: 'line-through',
  },
});
