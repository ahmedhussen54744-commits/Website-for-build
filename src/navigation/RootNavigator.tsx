import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslation } from '@/i18n';
import {
  RootTabParamList,
  HomeStackParamList,
  CategoriesStackParamList,
  GamesStackParamList,
  ShopStackParamList,
  SettingsStackParamList,
} from './types';

// Import actual screen components
import { HomeScreen } from '@/screens/HomeScreen';
import { PostDetailScreen } from '@/screens/PostDetailScreen';
import { CategoriesScreen } from '@/screens/CategoriesScreen';
import { CategoryPostsScreen } from '@/screens/CategoryPostsScreen';
import { GamesScreen } from '@/screens/GamesScreen';
import { GameDetailScreen } from '@/screens/GameDetailScreen';
import { ShopScreen } from '@/screens/ShopScreen';
import { ProductDetailScreen } from '@/screens/ProductDetailScreen';
import { SearchScreen } from '@/screens/SearchScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { BookmarksScreen } from '@/screens/BookmarksScreen';
import { WishlistScreen } from '@/screens/WishlistScreen';
import WebViewScreen from '@/screens/WebViewScreen';

// Stack Navigators
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const CategoriesStack = createNativeStackNavigator<CategoriesStackParamList>();
const GamesStack = createNativeStackNavigator<GamesStackParamList>();
const ShopStack = createNativeStackNavigator<ShopStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

const HomeStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: '' }} />
      <HomeStack.Screen name="CategoryPosts" component={CategoryPostsScreen} />
      <HomeStack.Screen name="Search" component={SearchScreen} />
      <HomeStack.Screen name="WebView" component={WebViewScreen} options={{ headerShown: false }} />
    </HomeStack.Navigator>
  );
};

const CategoriesStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <CategoriesStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <CategoriesStack.Screen name="Categories" component={CategoriesScreen} options={{ headerShown: false }} />
      <CategoriesStack.Screen name="CategoryPosts" component={CategoryPostsScreen} />
      <CategoriesStack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: '' }} />
    </CategoriesStack.Navigator>
  );
};

const GamesStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <GamesStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <GamesStack.Screen name="GamesList" component={GamesScreen} options={{ headerShown: false }} />
      <GamesStack.Screen name="GameDetail" component={GameDetailScreen} options={{ title: '' }} />
    </GamesStack.Navigator>
  );
};

const ShopStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <ShopStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <ShopStack.Screen name="ProductsList" component={ShopScreen} options={{ headerShown: false }} />
      <ShopStack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: '' }} />
    </ShopStack.Navigator>
  );
};

const SettingsStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <SettingsStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <SettingsStack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
      <SettingsStack.Screen name="Bookmarks" component={BookmarksScreen} />
      <SettingsStack.Screen name="Wishlist" component={WishlistScreen} />
    </SettingsStack.Navigator>
  );
};

// Bottom Tab Navigator
const Tab = createBottomTabNavigator<RootTabParamList>();

const TabIcon: React.FC<{ label: string; focused: boolean; color: string }> = ({ label, focused, color }) => {
  const icons: Record<string, string> = {
    HomeTab: '\uD83C\uDFE0',
    CategoriesTab: '\uD83D\uDCC1',
    GamesTab: '\uD83C\uDFAE',
    ShopTab: '\uD83D\uDED2',
    SettingsTab: '\u2699\uFE0F',
  };
  return (
    <Text style={{ fontSize: focused ? 24 : 20, opacity: focused ? 1 : 0.6 }}>
      {icons[label] || '\u25CF'}
    </Text>
  );
};

export const RootNavigator: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => (
          <TabIcon label={route.name} focused={focused} color={color} />
        ),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.colors.tabBar,
          borderTopColor: theme.colors.border,
          borderTopWidth: 0.5,
          paddingBottom: 4,
          paddingTop: 4,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ tabBarLabel: t('home') }}
      />
      <Tab.Screen
        name="CategoriesTab"
        component={CategoriesStackNavigator}
        options={{ tabBarLabel: t('categories') }}
      />
      <Tab.Screen
        name="GamesTab"
        component={GamesStackNavigator}
        options={{ tabBarLabel: t('games') }}
      />
      <Tab.Screen
        name="ShopTab"
        component={ShopStackNavigator}
        options={{ tabBarLabel: t('shop') }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackNavigator}
        options={{ tabBarLabel: t('settings') }}
      />
    </Tab.Navigator>
  );
};
