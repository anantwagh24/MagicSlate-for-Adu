import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { speakText } from '../utils/speech';

export default function HomeScreen({ onNavigate, profile, onOpenProfile }) {
  const childName = profile?.name || 'Little Champ';
  const childAvatar = profile?.avatar || 'girl1';

  const menuItems = [
    {
      id: 'hindi',
      title: 'हिंदी वर्णमाला',
      subtitle: 'स्वर, व्यंजन व संयुक्त अक्षर (५२ वर्ण)',
      emoji: '🌺',
      gradient: '#F43F5E',
      lightBg: '#FFE4E6',
      badge: '५२ वर्णमाला',
      onPress: () => {
        speakText('हिंदी वर्णमाला', 'hi');
        onNavigate('hindi-list');
      },
    },
    {
      id: 'barakhadi',
      title: 'हिंदी बारहखड़ी',
      subtitle: 'क, का, कि, की — मात्रा अभ्यास',
      emoji: '🪷',
      gradient: '#DB2777',
      lightBg: '#FCE7F3',
      badge: '१२ मात्राएँ',
      onPress: () => {
        speakText('हिंदी बारहखड़ी', 'hi');
        onNavigate('barakhadi');
      },
    },
    {
      id: 'english',
      title: 'English Alphabets',
      subtitle: 'Learn & Trace A to Z with Phonics',
      emoji: '🔤',
      gradient: '#3B82F6',
      lightBg: '#DBEAFE',
      badge: 'A - Z (Phonics)',
      onPress: () => {
        speakText('English Alphabets', 'en');
        onNavigate('english-list');
      },
    },
    {
      id: 'numbers',
      title: 'Numbers 1 to 100',
      subtitle: 'Count, Trace & Learn Numbers',
      emoji: '🔢',
      gradient: '#10B981',
      lightBg: '#D1FAE5',
      badge: '1 - 100',
      onPress: () => {
        speakText('Numbers 1 to 100', 'en');
        onNavigate('numbers-list', { mode: 'english' });
      },
    },
    {
      id: 'number-spellings',
      title: 'Number Spellings (1 to 100)',
      subtitle: 'Learn & Trace 1-ONE, 2-TWO up to 100',
      emoji: '✍️',
      gradient: '#8B5CF6',
      lightBg: '#F3E8FF',
      badge: 'ONE to 100',
      onPress: () => {
        speakText('Number Spellings 1 to 100', 'en');
        onNavigate('number-spellings');
      },
    },
    {
      id: 'hindi-numbers',
      title: 'हिंदी गिनती १ से १००',
      subtitle: 'हिंदी अंक लिखें और बोलें',
      emoji: '🚩',
      gradient: '#F59E0B',
      lightBg: '#FEF3C7',
      badge: '१ - १००',
      onPress: () => {
        speakText('हिंदी गिनती एक से सौ', 'hi');
        onNavigate('numbers-list', { mode: 'hindi' });
      },
    },
    {
      id: 'tables',
      title: 'Tables 1–20 • पहाड़े',
      subtitle: 'Multiplication Tables in English & Hindi',
      emoji: '✖️',
      gradient: '#0284C7',
      lightBg: '#E0F2FE',
      badge: '1st – 4th Std',
      onPress: () => {
        speakText('Tables 1 to 20', 'en');
        onNavigate('tables');
      },
    },
    {
      id: 'vocabulary',
      title: 'Picture Words • शब्द ज्ञान',
      subtitle: 'Fruits, Animals, Colors & More',
      emoji: '🦁',
      gradient: '#0D9488',
      lightBg: '#CCFBF1',
      badge: 'English + हिंदी',
      onPress: () => {
        speakText('Picture Words in English and Hindi', 'en');
        onNavigate('vocabulary');
      },
    },
    {
      id: 'balloon-game',
      title: 'Balloon Pop Game',
      subtitle: 'Pop the right letters and numbers!',
      emoji: '🎈',
      gradient: '#EC4899',
      lightBg: '#FCE7F3',
      badge: 'Fun Game ⭐',
      onPress: () => {
        speakText('Balloon Pop Game! Pop the right balloon!', 'en');
        onNavigate('balloon-game');
      },
    },
    {
      id: 'picture-match',
      title: 'Picture Match Quiz',
      subtitle: 'Match pictures, count & spell!',
      emoji: '🧩',
      gradient: '#F97316',
      lightBg: '#FFEDD5',
      badge: 'Quiz 🏆',
      onPress: () => {
        speakText('Picture Match Quiz', 'en');
        onNavigate('picture-match');
      },
    },
    {
      id: 'freedraw',
      title: 'Magic Drawing Pad',
      subtitle: 'Color, Doodle & Practice Freestyle',
      emoji: '🎨',
      gradient: '#8B5CF6',
      lightBg: '#EDE9FE',
      badge: 'Free Paint',
      onPress: () => {
        speakText('Magic Drawing Pad', 'en');
        onNavigate('freedraw');
      },
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Playful Welcome Header with Child's Profile */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
              onPress={onOpenProfile}
            >
              {childAvatar === 'photo' ? (
                <Image
                  source={require('../../assets/icon.png')}
                  style={styles.avatarPhoto}
                />
              ) : (
                <View style={styles.avatarEmojiBox}>
                  <Text style={styles.avatarEmojiText}>
                    {childAvatar === 'boy1'
                      ? '👦🏻'
                      : childAvatar === 'boy2'
                      ? '👦🏽'
                      : childAvatar === 'girl2'
                      ? '👧🏽'
                      : childAvatar === 'lion'
                      ? '🦁'
                      : childAvatar === 'panda'
                      ? '🐼'
                      : childAvatar === 'unicorn'
                      ? '🦄'
                      : childAvatar === 'butterfly'
                      ? '🦋'
                      : childAvatar === 'star'
                      ? '⭐'
                      : '👧🏻'}
                  </Text>
                </View>
              )}
              <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.greeting}>Hello {childName}! ✨</Text>
                  <Ionicons name="pencil" size={14} color="#EC4899" />
                </View>
                <Text style={styles.appTitle}>Magic Slate 🎒</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.soundButton}
              onPress={() => speakText(`Welcome ${childName}! Let us learn and practice together!`, 'en')}
            >
              <Ionicons name="volume-high" size={24} color="#6366F1" />
            </TouchableOpacity>
          </View>
          <Text style={styles.appSubtitle}>Tap a fun subject below to start tracing!</Text>
        </View>

        {/* Motivational Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>⭐</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Practice makes you shine!</Text>
            <Text style={styles.bannerSubtitle}>Trace with your finger and listen to sounds</Text>
          </View>
          <Text style={styles.bannerEmoji}>🎈</Text>
        </View>

        {/* Categories Menu */}
        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.88}
              style={[styles.card, { borderColor: item.gradient }]}
              onPress={item.onPress}
            >
              <View style={[styles.emojiCircle, { backgroundColor: item.lightBg }]}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
              </View>

              <View style={styles.cardInfo}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <View style={[styles.badge, { backgroundColor: item.lightBg }]}>
                    <Text style={[styles.badgeText, { color: item.gradient }]}>{item.badge}</Text>
                  </View>
                </View>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>

              <View style={[styles.arrowCircle, { backgroundColor: item.gradient }]}>
                <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '800',
    color: '#EC4899',
  },
  avatarPhoto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2.5,
    borderColor: '#F472B6',
  },
  avatarEmojiBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#F472B6',
  },
  avatarEmojiText: {
    fontSize: 32,
  },
  soundButton: {
    backgroundColor: '#EEF2FF',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1E1B4B',
    letterSpacing: -0.5,
  },
  appSubtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
  },
  banner: {
    backgroundColor: '#FFFBEB',
    borderWidth: 2,
    borderColor: '#FDE68A',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  bannerEmoji: {
    fontSize: 28,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#92400E',
  },
  bannerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B45309',
    marginTop: 2,
  },
  menuGrid: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  emojiCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardEmoji: {
    fontSize: 30,
  },
  cardInfo: {
    flex: 1,
    marginRight: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1E293B',
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

