import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';

interface AuthorBoxProps {
  author: {
    name: string;
    description: string;
    avatar_url: string;
  };
}

export const AuthorBox: React.FC<AuthorBoxProps> = ({ author }) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <Image source={{ uri: author.avatar_url }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.text, fontSize: 15 * scale }]}>
          {author.name}
        </Text>
        <Text
          style={[styles.bio, { color: theme.colors.textSecondary, fontSize: 12 * scale }]}
          numberOfLines={3}
        >
          {author.description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontWeight: '700',
    marginBottom: 4,
  },
  bio: {
    lineHeight: 18,
  },
});
