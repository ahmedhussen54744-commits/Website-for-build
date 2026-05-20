export type RootTabParamList = {
  HomeTab: undefined;
  CategoriesTab: undefined;
  GamesTab: undefined;
  ShopTab: undefined;
  SettingsTab: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  PostDetail: { postId: number };
  CategoryPosts: { categoryId: number; categoryName: string };
  Search: undefined;
  WebView: { url: string; title?: string };
};

export type CategoriesStackParamList = {
  Categories: undefined;
  CategoryPosts: { categoryId: number; categoryName: string };
  PostDetail: { postId: number };
};

export type GamesStackParamList = {
  GamesList: undefined;
  GameDetail: { gameId: number };
};

export type ShopStackParamList = {
  ProductsList: undefined;
  ProductDetail: { productId: number };
};

export type SettingsStackParamList = {
  Settings: undefined;
  About: undefined;
  Bookmarks: undefined;
  Wishlist: undefined;
};
