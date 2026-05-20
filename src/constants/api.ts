export const API_BASE_URL = 'https://infobd.online/wp-json/wp/v2';

export const ENDPOINTS = {
  posts: (page: number = 1, perPage: number = 10) =>
    `${API_BASE_URL}/posts?page=${page}&per_page=${perPage}&_embed`,

  post: (id: number) =>
    `${API_BASE_URL}/posts/${id}?_embed`,

  categories: () =>
    `${API_BASE_URL}/categories?per_page=100`,

  postsByCategory: (catId: number, page: number = 1, perPage: number = 10) =>
    `${API_BASE_URL}/posts?categories=${catId}&page=${page}&per_page=${perPage}&_embed`,

  search: (query: string, page: number = 1, perPage: number = 10) =>
    `${API_BASE_URL}/posts?search=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&_embed`,

  games: (page: number = 1, perPage: number = 10) =>
    `${API_BASE_URL}/infobd_game?page=${page}&per_page=${perPage}&_embed`,

  game: (id: number) =>
    `${API_BASE_URL}/infobd_game/${id}?_embed`,

  gameGenres: () =>
    `${API_BASE_URL}/game_genre?per_page=100`,

  gamePlatforms: () =>
    `${API_BASE_URL}/game_platform?per_page=100`,

  products: (page: number = 1, perPage: number = 10) =>
    `${API_BASE_URL}/infobd_product?page=${page}&per_page=${perPage}&_embed`,

  product: (id: number) =>
    `${API_BASE_URL}/infobd_product/${id}?_embed`,

  productCategories: () =>
    `${API_BASE_URL}/product_cat?per_page=100`,

  media: (id: number) =>
    `${API_BASE_URL}/media/${id}`,

  author: (id: number) =>
    `${API_BASE_URL}/users/${id}`,

  tags: (ids: number[]) =>
    `${API_BASE_URL}/tags?include=${ids.join(',')}`,
};

export const CUSTOM_META = {
  views: '_infobd_views',
  likes: '_infobd_likes',
  breaking: '_infobd_breaking',
  trending: '_infobd_trending',
  productPrice: '_product_price',
  productSalePrice: '_product_sale_price',
  productSku: '_product_sku',
  productStock: '_product_stock',
  productBuyUrl: '_product_buy_url',
  gameScore: '_game_score',
  gameDeveloper: '_game_developer',
  gameRelease: '_game_release',
  gameSysReq: '_game_sysreq',
} as const;

export const CURRENCY = {
  code: 'BDT',
  symbol: '\u09F3',
} as const;
