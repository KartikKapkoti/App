import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_ID_KEY = 'accevate_user_id';
const TOKEN_KEY = 'accevate_token';

export async function saveUserId(userId: string): Promise<void> {
  await AsyncStorage.setItem(USER_ID_KEY, userId);
}

export async function getUserId(): Promise<string | null> {
  return AsyncStorage.getItem(USER_ID_KEY);
}

export async function saveToken(token: string): Promise<void> {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function clearAuth(): Promise<void> {
  await AsyncStorage.multiRemove([USER_ID_KEY, TOKEN_KEY]);
}

