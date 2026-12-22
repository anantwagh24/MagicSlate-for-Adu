import AsyncStorage from '@react-native-async-storage/async-storage';

const PROFILE_KEY = '@magic_slate_profile_v1';

export const AVATAR_OPTIONS = [
  { id: 'girl1', emoji: '👧🏻', label: 'Girl' },
  { id: 'boy1', emoji: '👦🏻', label: 'Boy' },
  { id: 'girl2', emoji: '👧🏽', label: 'Little Girl' },
  { id: 'boy2', emoji: '👦🏽', label: 'Little Boy' },
  { id: 'lion', emoji: '🦁', label: 'Lion' },
  { id: 'panda', emoji: '🐼', label: 'Panda' },
  { id: 'unicorn', emoji: '🦄', label: 'Unicorn' },
  { id: 'butterfly', emoji: '🦋', label: 'Butterfly' },
  { id: 'star', emoji: '⭐', label: 'Star' },
];

export async function getUserProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Error reading profile', e);
  }
  return { name: 'Little Champ', avatar: 'star', isFirstTime: true };
}

export async function saveUserProfile(profile) {
  try {
    const cleanProfile = { ...profile, isFirstTime: false };
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(cleanProfile));
    return cleanProfile;
  } catch (e) {
    console.warn('Error saving profile', e);
    return profile;
  }
}
