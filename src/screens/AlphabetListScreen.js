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
  hindiVowels,
  hindiAyogvah,
  hindiConsonants,
  hindiSanyuktAndExtra,
  allHindiLetters,
} from '../data/hindiLetters';
import { speakText } from '../utils/speech';

export default function AlphabetListScreen({ type = 'english', onSelectLetter, onBack }) {
  const isHindi = type === 'hindi';

  // Tabs
  const [englishCase, setEnglishCase] = useState('upper'); // 'upper' | 'lower'
  const [hindiCategory, setHindiCategory] = useState('all'); // 'all' | 'vowels' | 'ayogvah' | 'consonants' | 'sanyukt'

  let data = [];
  if (isHindi) {
    if (hindiCategory === 'vowels') data = hindiVowels;
    else if (hindiCategory === 'ayogvah') data = hindiAyogvah;
    else if (hindiCategory === 'consonants') data = hindiConsonants;
    else if (hindiCategory === 'sanyukt') data = hindiSanyuktAndExtra;
    else data = allHindiLetters;
  } else {
    data = englishLetters;
  }

  const handleCardPress = (item, index) => {
    const char = isHindi
      ? item.char
      : englishCase === 'upper'
      ? item.char
      : item.lower;

    onSelectLetter({
      ...item,
      displayChar: char,
      type: isHindi ? 'hindi' : 'english',
      itemsList: data.map((d) => ({
        ...d,
        displayChar: isHindi ? d.char : englishCase === 'upper' ? d.char : d.lower,
        type: isHindi ? 'hindi' : 'english',
      })),
      initialIndex: index,
    });
  };

  const renderCard = ({ item, index }) => {
    const char = isHindi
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
            onPress={() => speakText(item.phonetic || char, isHindi ? 'hi' : 'en')}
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
            {isHindi ? 'हिंदी वर्णमाला' : 'English Alphabets'}
          </Text>
          <Text style={styles.pageSubtitle}>
            {isHindi ? 'अक्षर पर दबाएं और लिखने का अभ्यास करें' : 'Tap any letter to trace & learn'}
          </Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabBarWrapper}>
        {isHindi ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.hindiTabsScroll}
            contentContainerStyle={styles.hindiTabsContent}
          >
            <TouchableOpacity
              style={[styles.scrollTab, hindiCategory === 'all' && styles.tabActive]}
              onPress={() => setHindiCategory('all')}
            >
              <Text
                style={[
                  styles.tabText,
                  hindiCategory === 'all' && styles.tabTextActive,
                ]}
              >
                🌸 सभी (५२)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, hindiCategory === 'vowels' && styles.tabActive]}
              onPress={() => setHindiCategory('vowels')}
            >
              <Text
                style={[
                  styles.tabText,
                  hindiCategory === 'vowels' && styles.tabTextActive,
                ]}
              >
                🔤 स्वर (११)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, hindiCategory === 'ayogvah' && styles.tabActive]}
              onPress={() => setHindiCategory('ayogvah')}
            >
              <Text
                style={[
                  styles.tabText,
                  hindiCategory === 'ayogvah' && styles.tabTextActive,
                ]}
              >
                🪷 अयोगवाह (२)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, hindiCategory === 'consonants' && styles.tabActive]}
              onPress={() => setHindiCategory('consonants')}
            >
              <Text
                style={[
                  styles.tabText,
                  hindiCategory === 'consonants' && styles.tabTextActive,
                ]}
              >
                ✍️ व्यंजन (३३)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.scrollTab, hindiCategory === 'sanyukt' && styles.tabActive]}
              onPress={() => setHindiCategory('sanyukt')}
            >
              <Text
                style={[
                  styles.tabText,
                  hindiCategory === 'sanyukt' && styles.tabTextActive,
                ]}
              >
                ⭐ संयुक्त व अतिरिक्त (६)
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
  hindiTabsScroll: {
    height: 52,
    maxHeight: 52,
    flexGrow: 0,
    flexShrink: 0,
  },
  hindiTabsContent: {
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

