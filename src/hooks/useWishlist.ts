import { useState, useEffect, useCallback } from 'react';
import { getWishlist, addToWishlist, removeFromWishlist } from '@/services/storage';

interface UseWishlistResult {
  wishlist: number[];
  addToWishlist: (id: number) => Promise<void>;
  removeFromWishlist: (id: number) => Promise<void>;
  isWishlisted: (id: number) => boolean;
  loading: boolean;
}

export function useWishlist(): UseWishlistResult {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    setLoading(true);
    try {
      const data = await getWishlist();
      setWishlist(data);
    } catch (error) {
      // Silently fail
    } finally {
      setLoading(false);
    }
  };

  const add = useCallback(async (id: number) => {
    const updated = await addToWishlist(id);
    setWishlist(updated);
  }, []);

  const remove = useCallback(async (id: number) => {
    const updated = await removeFromWishlist(id);
    setWishlist(updated);
  }, []);

  const isWishlisted = useCallback(
    (id: number) => wishlist.includes(id),
    [wishlist]
  );

  return {
    wishlist,
    addToWishlist: add,
    removeFromWishlist: remove,
    isWishlisted,
    loading,
  };
}
