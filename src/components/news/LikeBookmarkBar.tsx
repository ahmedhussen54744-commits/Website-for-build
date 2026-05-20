import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';
import { addLike, removeLike, getLikes, addBookmark, removeBookmark, getBookmarks } from '@/services/storage';

interface LikeBookmarkBarProps {
  postId: number;
  initialLikes: number;
}

export const LikeBookmarkBar: React.FC<LikeBookmarkBarProps> = ({
  postId,
  initialLikes,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [likeCount, setLikeCount] = useState<number>(initialLikes);

  useEffect(() => {
    checkStates();
  }, [postId]);

  const checkStates = async () => {
    const likes = await getLikes();
    const bookmarks = await getBookmarks();
    setIsLiked(likes.includes(postId));
    setIsBookmarked(bookmarks.includes(postId));
    if (likes.includes(postId)) {
      setLikeCount(initialLikes + 1);
    }
  };

  const handleLikeToggle = async () => {
    if (isLiked) {
      await removeLike(postId);
      setIsLiked(false);
      setLikeCount(initialLikes);
    } else {
      await addLike(postId);
      setIsLiked(true);
      setLikeCount(initialLikes + 1);
    }
  };

  const handleBookmarkToggle = async () => {
    if (isBookmarked) {
      await removeBookmark(postId);
      setIsBookmarked(false);
    } else {
      await addBookmark(postId);
      setIsBookmarked(true);
    }
  };

  return (
    <View style={[styles.container, { borderColor: theme.colors.border }]}>
      <TouchableOpacity
        style={styles.button}
        onPress={handleLikeToggle}
        activeOpacity={0.7}
      >
        <Text style={[styles.icon, { color: isLiked ? theme.colors.primary : theme.colors.textMuted }]}>
          {isLiked ? '\u2764' : '\u2661'}
        </Text>
        <Text style={[styles.count, { color: theme.colors.textSecondary, fontSize: 13 * scale }]}>
          {likeCount}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={handleBookmarkToggle}
        activeOpacity={0.7}
      >
        <Text style={[styles.icon, { color: isBookmarked ? theme.colors.gold : theme.colors.textMuted }]}>
          {isBookmarked ? '\u2605' : '\u2606'}
        </Text>
        <Text style={[styles.label, { color: theme.colors.textSecondary, fontSize: 13 * scale }]}>
          {isBookmarked ? 'Saved' : 'Save'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginVertical: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    fontSize: 22,
  },
  count: {
    fontWeight: '500',
  },
  label: {
    fontWeight: '500',
  },
});
