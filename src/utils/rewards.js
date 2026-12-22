import AsyncStorage from '@react-native-async-storage/async-storage';

const REWARDS_KEY = '@foraditi_rewards_v1';

export const STICKERS_LIST = [
  { id: 'star', emoji: '⭐', name: 'Super Star', reqStars: 1 },
  { id: 'unicorn', emoji: '🦄', name: 'Magical Unicorn', reqStars: 5 },
  { id: 'crown', emoji: '👑', name: 'Princess Crown', reqStars: 10 },
  { id: 'teddy', emoji: '🧸', name: 'Cute Teddy', reqStars: 15 },
  { id: 'rainbow', emoji: '🌈', name: 'Rainbow Cloud', reqStars: 20 },
  { id: 'elephant', emoji: '🐘', name: 'Baby Elephant', reqStars: 25 },
  { id: 'butterfly', emoji: '🦋', name: 'Flutter Butterfly', reqStars: 30 },
  { id: 'kitten', emoji: '🐱', name: 'Playful Kitten', reqStars: 35 },
  { id: 'rocket', emoji: '🚀', name: 'Space Rocket', reqStars: 40 },
  { id: 'icecream', emoji: '🍦', name: 'Sweet Ice Cream', reqStars: 45 },
  { id: 'trophy', emoji: '🏆', name: 'Champion Trophy', reqStars: 50 },
];

export async function loadRewards() {
  try {
    const raw = await AsyncStorage.getItem(REWARDS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Error reading rewards', e);
  }
  return { stars: 3 };
}

export async function addStarsToStorage(amount = 1) {
  try {
    const current = await loadRewards();
    const updated = { ...current, stars: (current.stars || 0) + amount };
    await AsyncStorage.setItem(REWARDS_KEY, JSON.stringify(updated));
    return updated.stars;
  } catch (e) {
    console.warn('Error saving stars', e);
    return 1;
  }
}

