import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { englishLetters } from '../data/englishLetters';
import {
  marathiVowels,
  marathiSwaradi,
  marathiConsonants,
  marathiSpecialConsonants,
  allMarathiLetters,
} from '../data/marathiLetters';
import { speakText } from '../utils/speech';

export default function AlphabetListScreen({ type = 'english', onSelectLetter, onBack }) {
  const isMarathi = type === 'marathi';

  // Tabs
  const [englishCase, setEnglishCase] = useState('upper'); // 'upper' | 'lower'
  const [marathiCategory, setMarathiCategory] = useState('all'); // 'all' | 'vowels' | 'swaradi' | 'consonants' | 'special'

  let data = [];
  if (isMarathi) {
    if (marathiCategory === 'vowels') data = marathiVowels;
    else if (marathiCategory === 'swaradi') data = marathiSwaradi;
    else if (marathiCategory === 'consonants') data = marathiConsonants;
    else if (marathiCategory === 'special') data = marathiSpecialConsonants;
    else data = allMarathiLetters;
  } else {
    data = englishLetters;
  }

  const handleCardPress = (item, index) => {
    const char = isMarathi
      ? item.char
      : englishCase === 'upper'
      ? item.char
      : item.lower;

    onSelectLetter({
      ...item,
      displayChar: char,
      type: isMarathi ? 'marathi' : 'english',
      itemsList: data.map((d) => ({
        ...d,
        displayChar: isMarathi ? d.char : englishCase === 'upper' ? d.char : d.lower,
        type: isMarathi ? 'marathi' : 'english',
      })),
      initialIndex: index,
    });
  };

  const renderCard = ({ item, index }) => {
    const char = isMarathi
      ? item.char
      : englishCase === 'upper'
      ? item.char
      : item.lower;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => handleCardPress(item, index)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.emojiText}>{item.emoji}</Text>
          <TouchableOpacity
            style={styles.speakerBtn}
            onPress={() => speakText(item.phonetic || char, isMarathi ? 'mr' : 'en')}
          >
            <Ionicons name="volume-medium" size={18} color="#6366F1" />
          </TouchableOpacity>
        </View>

        <Text style={styles.charText}>{char}</Text>
        <Text style={styles.wordText} numberOfLines={1}>
          {item.word}
        </Text>

        <View style={styles.tracePrompt}>
          <Text style={styles.tracePromptText}>Trace ✍️</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.pageTitle}>
            {isMarathi ? 'मराठी मुळाक्षरे' : 'English Alphabets'}
          </Text>
          <Text style={styles.pageSubtitle}>
            {isMarathi ? 'अक्षरावर दाबा आणि गिरवा' : 'Tap any letter to trace & learn'}
          </Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabBarWrapper}>
        {isMarathi ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.marathiTabsScroll}
            contentContainerStyle={styles.marathiTabsContent}
          >
            <TouchableOpacity
              style={[styles.scrollTab, marathiCategory === 'all' && styles.tabActive]}
              onPress={() => setMarathiCategory('all')}
            >
              <Text
                style={[
                  styles.tabText,
                  marathiCategory === 'all' && styles.tabTextActive,
                ]}
              >
                🌸 सर्व (५२)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, marathiCategory === 'vowels' && styles.tabActive]}
              onPress={() => setMarathiCategory('vowels')}
            >
              <Text
                style={[
                  styles.tabText,
                  marathiCategory === 'vowels' && styles.tabTextActive,
                ]}
              >
                🔤 स्वर (१४)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, marathiCategory === 'swaradi' && styles.tabActive]}
              onPress={() => setMarathiCategory('swaradi')}
            >
              <Text
                style={[
                  styles.tabText,
                  marathiCategory === 'swaradi' && styles.tabTextActive,
                ]}
              >
                🪷 स्वरादी (२)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, marathiCategory === 'consonants' && styles.tabActive]}
              onPress={() => setMarathiCategory('consonants')}
            >
              <Text
                style={[
                  styles.tabText,
                  marathiCategory === 'consonants' && styles.tabTextActive,
                ]}
              >
                ✍️ व्यंजने (३४)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, marathiCategory === 'special' && styles.tabActive]}
              onPress={() => setMarathiCategory('special')}
            >
              <Text
                style={[
                  styles.tabText,
                  marathiCategory === 'special' && styles.tabTextActive,
                ]}
              >
                ⭐ विशेष संयुक्त (२)
              </Text>
            </TouchableOpacity>
          </ScrollView>
        ) : (
          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[styles.tab, englishCase === 'upper' && styles.tabActive]}
              onPress={() => setEnglishCase('upper')}
            >
              <Text style={[styles.tabText, englishCase === 'upper' && styles.tabTextActive]}>
                🔠 Capital Letters (A - Z)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, englishCase === 'lower' && styles.tabActive]}
              onPress={() => setEnglishCase('lower')}
            >
              <Text style={[styles.tabText, englishCase === 'lower' && styles.tabTextActive]}>
                🔡 Small Letters (a - z)
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Grid of Letters */}
      <FlatList
        data={data}
        renderItem={renderCard}
        keyExtractor={(item, index) => `${item.char}-${index}`}
        numColumns={3}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
  },
  pageSubtitle: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  tabBarWrapper: {
    height: 62,
    maxHeight: 62,
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    justifyContent: 'center',
  },
  marathiTabsScroll: {
    height: 52,
    maxHeight: 52,
    flexGrow: 0,
    flexShrink: 0,
  },
  marathiTabsContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    height: 52,
  },
  scrollTab: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 21,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 12,
    height: 52,
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  tab: {
    flex: 1,
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 21,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4338CA',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.2,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  gridContent: {
    padding: 16,
    paddingBottom: 40,
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 20,
  },
  speakerBtn: {
    padding: 2,
  },
  charText: {
    fontSize: 40,
    fontWeight: '900',
    color: '#1E1B4B',
    marginVertical: 4,
  },
  wordText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
  },
  tracePrompt: {
    marginTop: 6,
    backgroundColor: '#EEF2FF',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  tracePromptText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#6366F1',
  },
});

