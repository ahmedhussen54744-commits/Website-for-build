import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

export interface NotificationNavigationInfo {
  postId?: number;
  gameId?: number;
  productId?: number;
}

/**
 * Register for push notifications. Requests permission and returns the Expo push token.
 */
export async function registerForPushNotifications(): Promise<string | null> {
  let token: string | null = null;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return null;
  }

  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  const tokenResponse = await Notifications.getExpoPushTokenAsync({
    projectId,
  });
  token = tokenResponse.data;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#ff2d55',
    });
  }

  return token;
}

/**
 * Configure how notifications appear when the app is in the foreground.
 */
export function setupNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
}

/**
 * Extract navigation info from a notification response (when user taps a notification).
 */
export function handleNotificationResponse(
  response: Notifications.NotificationResponse
): NotificationNavigationInfo {
  const data = response.notification.request.content.data;

  const result: NotificationNavigationInfo = {};

  if (data?.postId) {
    result.postId = Number(data.postId);
  }

  if (data?.gameId) {
    result.gameId = Number(data.gameId);
  }

  if (data?.productId) {
    result.productId = Number(data.productId);
  }

  return result;
}
