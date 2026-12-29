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
import {
  barakhadiBaseConsonants,
  getBarakhadiForConsonant,
} from '../data/hindiLetters';
import { speakText } from '../utils/speech';

export default function BarakhadiScreen({ onSelectSyllable, onBack }) {
  const [selectedConsonant, setSelectedConsonant] = useState('क');

  const syllables = getBarakhadiForConsonant(selectedConsonant);

  const handleCardPress = (item, index) => {
    onSelectSyllable({
      ...item,
      displayChar: item.char,
      word: `${item.base} + ${item.matraLabel}`,
      emoji: '🌺',
      type: 'barakhadi',
      itemsList: syllables.map((s) => ({
        ...s,
        displayChar: s.char,
        word: `${s.base} + ${s.matraLabel}`,
        emoji: '🌺',
        type: 'barakhadi',
      })),
      initialIndex: index,
    });
  };

  const handleReadAll = () => {
    const fullRow = syllables.map((s) => s.char).join(', ');
    speakText(fullRow, 'hi');
  };

  const renderCard = ({ item, index }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => handleCardPress(item, index)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.matraBadge}>{item.matraLabel}</Text>
        <TouchableOpacity
          style={styles.speakerBtn}
          onPress={() => speakText(item.char, 'hi')}
        >
          <Ionicons name="volume-medium" size={18} color="#DB2777" />
        </TouchableOpacity>
      </View>

      <Text style={styles.charText}>{item.char}</Text>

      <View style={styles.tracePrompt}>
        <Text style={styles.tracePromptText}>Trace ✍️</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.pageTitle}>हिंदी बारहखड़ी</Text>
          <Text style={styles.pageSubtitle}>क, का, कि, की — मात्रा अभ्यास</Text>
        </View>
        <TouchableOpacity style={styles.readAllBtn} onPress={handleReadAll}>
          <Ionicons name="volume-high" size={18} color="#FFFFFF" />
          <Text style={styles.readAllText}>सभी सुनें</Text>
        </TouchableOpacity>
      </View>

      {/* Consonant Selector Bar */}
      <View style={styles.tabBarWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {barakhadiBaseConsonants.map((c) => {
            const active = selectedConsonant === c;
            return (
              <TouchableOpacity
                key={c}
                style={[styles.consonantPill, active && styles.consonantPillActive]}
                onPress={() => {
                  setSelectedConsonant(c);
                  speakText(c, 'hi');
                }}
              >
                <Text
                  style={[
                    styles.consonantText,
                    active && styles.consonantTextActive,
                  ]}
                >
                  {c}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* 12 Matra Grid */}
      <FlatList
        data={syllables}
        renderItem={renderCard}
        keyExtractor={(item) => item.char}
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
    backgroundColor: '#FDF2F8',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#FBCFE8',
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
    fontSize: 21,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  pageSubtitle: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  readAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#DB2777',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  readAllText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  tabBarWrapper: {
    height: 62,
    maxHeight: 62,
    flexGrow: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#FCE7F3',
    justifyContent: 'center',
  },
  tabsContent: {
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 8,
  },
  consonantPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FDF2F8',
    borderWidth: 2,
    borderColor: '#FBCFE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  consonantPillActive: {
    backgroundColor: '#DB2777',
    borderColor: '#BE185D',
  },
  consonantText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#831843',
  },
  consonantTextActive: {
    color: '#FFFFFF',
  },
  gridContent: {
    padding: 14,
    paddingBottom: 32,
  },
  columnWrapper: {
    gap: 10,
    marginBottom: 10,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#FCE7F3',
  },
  cardHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  matraBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9D174D',
    backgroundColor: '#FCE7F3',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  speakerBtn: {
    padding: 4,
    backgroundColor: '#FDF2F8',
    borderRadius: 12,
  },
  charText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#1E1B4B',
    marginVertical: 6,
  },
  tracePrompt: {
    backgroundColor: '#FDF2F8',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  tracePromptText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#DB2777',
  },
});
