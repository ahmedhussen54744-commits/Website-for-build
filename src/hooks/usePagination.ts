import { useState, useCallback } from 'react';
import { PaginatedResponse } from '@/types';

interface UsePaginationResult<T> {
  data: T[];
  loading: boolean;
  refreshing: boolean;
  loadMore: () => void;
  refresh: () => void;
  hasMore: boolean;
}

export function usePagination<T>(
  fetchFn: (page: number) => Promise<PaginatedResponse<T>>
): UsePaginationResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchData = useCallback(
    async (pageNum: number, isRefresh: boolean = false) => {
      if (loading) return;

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const response = await fetchFn(pageNum);
        if (isRefresh) {
          setData(response.data);
        } else {
          setData((prev) => (pageNum === 1 ? response.data : [...prev, ...response.data]));
        }
        setTotalPages(response.totalPages);
        setHasMore(pageNum < response.totalPages);
        setPage(pageNum);
      } catch (error) {
        // Handle error silently
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetchFn, loading]
  );

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchData(page + 1);
    }
  }, [loading, hasMore, page, fetchData]);

  const refresh = useCallback(() => {
    setPage(1);
    setHasMore(true);
    fetchData(1, true);
  }, [fetchData]);

  return { data, loading, refreshing, loadMore, refresh, hasMore };
}
