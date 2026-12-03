import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pass, User } from '../types';

const USER_KEY = 'gony.user';
const PASSES_KEY = 'gony.passes';

export const getUser = async (): Promise<User | null> => {
  const raw = await AsyncStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
};

export const saveUser = async (user: User): Promise<void> => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(USER_KEY);
};

export const getPasses = async (): Promise<Pass[]> => {
  const raw = await AsyncStorage.getItem(PASSES_KEY);
  return raw ? (JSON.parse(raw) as Pass[]) : [];
};

export const savePass = async (pass: Pass): Promise<void> => {
  const passes = await getPasses();
  await AsyncStorage.setItem(PASSES_KEY, JSON.stringify([pass, ...passes]));
};
