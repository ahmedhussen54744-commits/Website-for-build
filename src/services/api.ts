import { ENDPOINTS } from '@/constants/api';
import {
  Post,
  Category,
  Game,
  GameGenre,
  Product,
  ProductCategory,
  MediaItem,
  Author,
  Tag,
  PaginatedResponse,
} from '@/types';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new ApiError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status
      );
    }
    const data = await response.json();
    return data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network request failed', 0);
  }
}

async function fetchPaginated<T>(url: string): Promise<PaginatedResponse<T>> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new ApiError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status
      );
    }
    const data = await response.json();
    const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1', 10);
    const total = parseInt(response.headers.get('X-WP-Total') || '0', 10);
    return { data: data as T[], totalPages, total };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Network request failed', 0);
  }
}

export const fetchPosts = (page: number = 1, perPage: number = 10): Promise<PaginatedResponse<Post>> => {
  return fetchPaginated<Post>(ENDPOINTS.posts(page, perPage));
};

export const fetchPost = (id: number): Promise<Post> => {
  return fetchJson<Post>(ENDPOINTS.post(id));
};

export const fetchCategories = (): Promise<Category[]> => {
  return fetchJson<Category[]>(ENDPOINTS.categories());
};

export const fetchPostsByCategory = (
  catId: number,
  page: number = 1,
  perPage: number = 10
): Promise<PaginatedResponse<Post>> => {
  return fetchPaginated<Post>(ENDPOINTS.postsByCategory(catId, page, perPage));
};

export const searchPosts = (
  query: string,
  page: number = 1,
  perPage: number = 10
): Promise<PaginatedResponse<Post>> => {
  return fetchPaginated<Post>(ENDPOINTS.search(query, page, perPage));
};

export const fetchGames = (page: number = 1, perPage: number = 10): Promise<PaginatedResponse<Game>> => {
  return fetchPaginated<Game>(ENDPOINTS.games(page, perPage));
};

export const fetchGame = (id: number): Promise<Game> => {
  return fetchJson<Game>(ENDPOINTS.game(id));
};

export const fetchGameGenres = (): Promise<GameGenre[]> => {
  return fetchJson<GameGenre[]>(ENDPOINTS.gameGenres());
};

export const fetchProducts = (page: number = 1, perPage: number = 10): Promise<PaginatedResponse<Product>> => {
  return fetchPaginated<Product>(ENDPOINTS.products(page, perPage));
};

export const fetchProduct = (id: number): Promise<Product> => {
  return fetchJson<Product>(ENDPOINTS.product(id));
};

export const fetchProductCategories = (): Promise<ProductCategory[]> => {
  return fetchJson<ProductCategory[]>(ENDPOINTS.productCategories());
};

export const fetchMedia = (id: number): Promise<MediaItem> => {
  return fetchJson<MediaItem>(ENDPOINTS.media(id));
};

export const fetchAuthor = (id: number): Promise<Author> => {
  return fetchJson<Author>(ENDPOINTS.author(id));
};

export const fetchTrendingPosts = (page: number = 1): Promise<PaginatedResponse<Post>> => {
  const url = `${ENDPOINTS.posts(page, 10)}&meta_key=_infobd_trending&meta_value=1`;
  return fetchPaginated<Post>(url);
};

export const fetchBreakingNews = (): Promise<PaginatedResponse<Post>> => {
  const url = `${ENDPOINTS.posts(1, 5)}&meta_key=_infobd_breaking&meta_value=1`;
  return fetchPaginated<Post>(url);
};

export const fetchTags = (ids: number[]): Promise<Tag[]> => {
  if (ids.length === 0) return Promise.resolve([]);
  return fetchJson<Tag[]>(ENDPOINTS.tags(ids));
};
