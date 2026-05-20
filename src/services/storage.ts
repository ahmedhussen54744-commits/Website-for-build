import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  bookmarks: 'user_bookmarks',
  wishlist: 'user_wishlist',
  likes: 'user_likes',
  compareList: 'user_compare_list',
} as const;

// Generic helpers for list-based storage
async function getList(key: string): Promise<number[]> {
  try {
    const stored = await AsyncStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  } catch {
    return [];
  }
}

async function addToList(key: string, id: number): Promise<number[]> {
  try {
    const list = await getList(key);
    if (!list.includes(id)) {
      list.unshift(id);
      await AsyncStorage.setItem(key, JSON.stringify(list));
    }
    return list;
  } catch {
    return [];
  }
}

async function removeFromList(key: string, id: number): Promise<number[]> {
  try {
    const list = await getList(key);
    const filtered = list.filter((item) => item !== id);
    await AsyncStorage.setItem(key, JSON.stringify(filtered));
    return filtered;
  } catch {
    return [];
  }
}

// Bookmarks
export const getBookmarks = (): Promise<number[]> => getList(KEYS.bookmarks);
export const addBookmark = (id: number): Promise<number[]> => addToList(KEYS.bookmarks, id);
export const removeBookmark = (id: number): Promise<number[]> => removeFromList(KEYS.bookmarks, id);

// Wishlist
export const getWishlist = (): Promise<number[]> => getList(KEYS.wishlist);
export const addToWishlist = (id: number): Promise<number[]> => addToList(KEYS.wishlist, id);
export const removeFromWishlist = (id: number): Promise<number[]> => removeFromList(KEYS.wishlist, id);

// Likes
export const getLikes = (): Promise<number[]> => getList(KEYS.likes);
export const addLike = (id: number): Promise<number[]> => addToList(KEYS.likes, id);
export const removeLike = (id: number): Promise<number[]> => removeFromList(KEYS.likes, id);

// Compare list
export const getCompareList = (): Promise<number[]> => getList(KEYS.compareList);
export const addToCompare = (id: number): Promise<number[]> => addToList(KEYS.compareList, id);
export const removeFromCompare = (id: number): Promise<number[]> => removeFromList(KEYS.compareList, id);

// Generic preferences
export const getPreference = async <T>(key: string, defaultValue: T): Promise<T> => {
  try {
    const stored = await AsyncStorage.getItem(`pref_${key}`);
    if (stored !== null) {
      return JSON.parse(stored) as T;
    }
    return defaultValue;
  } catch {
    return defaultValue;
  }
};

export const setPreference = async <T>(key: string, value: T): Promise<void> => {
  try {
    await AsyncStorage.setItem(`pref_${key}`, JSON.stringify(value));
  } catch {
    // Silently fail
  }
};
