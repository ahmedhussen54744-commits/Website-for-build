import { useState, useEffect, useCallback } from 'react';
import { getBookmarks, addBookmark, removeBookmark } from '@/services/storage';

interface UseBookmarksResult {
  bookmarks: number[];
  addBookmark: (id: number) => Promise<void>;
  removeBookmark: (id: number) => Promise<void>;
  isBookmarked: (id: number) => boolean;
  loading: boolean;
}

export function useBookmarks(): UseBookmarksResult {
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    setLoading(true);
    try {
      const data = await getBookmarks();
      setBookmarks(data);
    } catch (error) {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  const add = useCallback(async (id: number) => {
    const updated = await addBookmark(id);
    setBookmarks(updated);
  }, []);

  const remove = useCallback(async (id: number) => {
    const updated = await removeBookmark(id);
    setBookmarks(updated);
  }, []);

  const isBookmarked = useCallback(
    (id: number) => bookmarks.includes(id),
    [bookmarks]
  );

  return {
    bookmarks,
    addBookmark: add,
    removeBookmark: remove,
    isBookmarked,
    loading,
  };
}
