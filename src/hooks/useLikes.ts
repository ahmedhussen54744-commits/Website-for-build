import { useState, useEffect, useCallback } from 'react';
import { getLikes, addLike, removeLike } from '@/services/storage';

interface UseLikesResult {
  likes: number[];
  addLike: (id: number) => Promise<void>;
  isLiked: (id: number) => boolean;
  getLikeCount: (id: number, initialCount: number) => number;
  loading: boolean;
}

export function useLikes(): UseLikesResult {
  const [likes, setLikes] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadLikes();
  }, []);

  const loadLikes = async () => {
    setLoading(true);
    try {
      const data = await getLikes();
      setLikes(data);
    } catch (error) {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  const add = useCallback(async (id: number) => {
    const updated = await addLike(id);
    setLikes(updated);
  }, []);

  const isLiked = useCallback(
    (id: number) => likes.includes(id),
    [likes]
  );

  const getLikeCount = useCallback(
    (id: number, initialCount: number) => {
      return likes.includes(id) ? initialCount + 1 : initialCount;
    },
    [likes]
  );

  return {
    likes,
    addLike: add,
    isLiked,
    getLikeCount,
    loading,
  };
}
