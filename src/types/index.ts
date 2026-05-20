export interface Post {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  author: number;
  featured_media: number;
  categories: number[];
  tags: number[];
  meta: {
    _infobd_views: number;
    _infobd_likes: number;
    _infobd_breaking: boolean;
    _infobd_trending: boolean;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
  parent: number;
}

export interface Game {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  featured_media: number;
  meta: {
    _game_score: number;
    _game_developer: string;
    _game_release: string;
    _game_sysreq: string;
  };
  game_genre: number[];
  game_platform: number[];
}

export interface GameGenre {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface GamePlatform {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface Product {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  meta: {
    _product_price: number;
    _product_sale_price: number;
    _product_sku: string;
    _product_stock: 'instock' | 'outofstock' | 'preorder';
    _product_buy_url: string;
  };
  product_cat: number[];
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface Author {
  id: number;
  name: string;
  description: string;
  avatar_urls: {
    '24': string;
    '48': string;
    '96': string;
  };
}

export interface MediaItem {
  id: number;
  source_url: string;
  media_details: {
    width: number;
    height: number;
    sizes: {
      thumbnail?: { source_url: string; width: number; height: number };
      medium?: { source_url: string; width: number; height: number };
      large?: { source_url: string; width: number; height: number };
      full?: { source_url: string; width: number; height: number };
    };
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  totalPages: number;
  total: number;
}
