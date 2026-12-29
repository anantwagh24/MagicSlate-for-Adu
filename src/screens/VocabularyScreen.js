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
import { vocabCategories } from '../data/vocabularyData';
import { speakText } from '../utils/speech';

export default function VocabularyScreen({ onSelectWord, onBack }) {
  const [selectedCatId, setSelectedCatId] = useState(vocabCategories[0].id);

  const currentCat =
    vocabCategories.find((c) => c.id === selectedCatId) || vocabCategories[0];

  const handleTraceWord = (item, index, lang) => {
    const isHi = lang === 'hi';
    const wordText = isHi ? item.hindi : item.english.toUpperCase();

    onSelectWord({
      ...item,
      displayChar: wordText,
      word: isHi ? item.english : item.hindi,
      phonetic: isHi ? item.hindi : item.english,
      type: isHi ? 'vocab-hi' : 'vocab-en',
      itemsList: currentCat.items.map((w) => ({
        ...w,
        displayChar: isHi ? w.hindi : w.english.toUpperCase(),
        word: isHi ? w.english : w.hindi,
        phonetic: isHi ? w.hindi : w.english,
        type: isHi ? 'vocab-hi' : 'vocab-en',
      })),
      initialIndex: index,
    });
  };

  const renderCard = ({ item, index }) => (
    <View style={styles.card}>
      <Text style={styles.emoji}>{item.emoji}</Text>

      {/* English Word Row */}
      <TouchableOpacity
        style={styles.wordRow}
        onPress={() => speakText(item.english, 'en')}
      >
        <Text style={styles.englishText} numberOfLines={1}>
          {item.english}
        </Text>
        <Ionicons name="volume-medium" size={18} color="#4F46E5" />
      </TouchableOpacity>

      {/* Hindi Word Row */}
      <TouchableOpacity
        style={[styles.wordRow, styles.hindiRow]}
        onPress={() => speakText(item.hindi, 'hi')}
      >
        <Text style={styles.hindiText} numberOfLines={1}>
          {item.hindi}
        </Text>
        <Ionicons name="volume-medium" size={18} color="#DB2777" />
      </TouchableOpacity>

      {/* Trace Actions */}
      <View style={styles.traceBtnsRow}>
        <TouchableOpacity
          style={styles.traceBtnEn}
          onPress={() => handleTraceWord(item, index, 'en')}
        >
          <Text style={styles.traceBtnEnText}>ABC ✍️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.traceBtnHi}
          onPress={() => handleTraceWord(item, index, 'hi')}
        >
          <Text style={styles.traceBtnHiText}>हिंदी ✍️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.pageTitle}>Picture Words • शब्द ज्ञान</Text>
          <Text style={styles.pageSubtitle}>
            Tap word to listen in English &amp; Hindi
          </Text>
        </View>
      </View>

      {/* Category Pills */}
      <View style={styles.tabBarWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {vocabCategories.map((cat) => {
            const active = cat.id === selectedCatId;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.catPill,
                  active && { backgroundColor: cat.color, borderColor: cat.color },
                ]}
                onPress={() => setSelectedCatId(cat.id)}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>
                  {cat.emoji} {cat.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* 2-Column Grid */}
      <FlatList
        data={currentCat.items}
        renderItem={renderCard}
        keyExtractor={(item) => `${currentCat.id}-${item.english}`}
        numColumns={2}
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
    color: '#1E1B4B',
  },
  pageSubtitle: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  tabBarWrapper: {
    height: 58,
    maxHeight: 58,
    flexGrow: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    justifyContent: 'center',
  },
  tabsContent: {
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 10,
  },
  catPill: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  catTextActive: {
    color: '#FFFFFF',
  },
  gridContent: {
    padding: 14,
    paddingBottom: 32,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 14,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  wordRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEF2FF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 6,
  },
  hindiRow: {
    backgroundColor: '#FDF2F8',
  },
  englishText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E1B4B',
    flex: 1,
    marginRight: 4,
  },
  hindiText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#831843',
    flex: 1,
    marginRight: 4,
  },
  traceBtnsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
    width: '100%',
  },
  traceBtnEn: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
  },
  traceBtnEnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  traceBtnHi: {
    flex: 1,
    backgroundColor: '#DB2777',
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'center',
  },
  traceBtnHiText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
});
