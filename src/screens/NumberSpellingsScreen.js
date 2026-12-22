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
import { numbersData } from '../data/numbersData';
import { speakSpelling, speakText } from '../utils/speech';

export default function NumberSpellingsScreen({ onSelectSpelling, onBack }) {
  // Case Toggle: 'capital' (ONE) | 'small' (one)
  const [casing, setCasing] = useState('capital');

  // Range Filter: '1-20', '21-40', '41-60', '61-80', '81-100', 'all'
  const [selectedRange, setSelectedRange] = useState('1-20');

  const ranges = [
    { key: '1-20', label: '1 - 20', min: 1, max: 20 },
    { key: '21-40', label: '21 - 40', min: 21, max: 40 },
    { key: '41-60', label: '41 - 60', min: 41, max: 60 },
    { key: '61-80', label: '61 - 80', min: 61, max: 80 },
    { key: '81-100', label: '81 - 100', min: 81, max: 100 },
    { key: 'all', label: 'All (100)', min: 1, max: 100 },
  ];

  const currentRangeObj = ranges.find((r) => r.key === selectedRange) || ranges[0];
  const filteredData = numbersData.filter(
    (n) => n.value >= currentRangeObj.min && n.value <= currentRangeObj.max
  );

  const handleCardPress = (item, index) => {
    const isCap = casing === 'capital';
    const spelling = isCap ? item.capitalSpelling : item.smallSpelling;
    const template = isCap ? item.capitalTemplate : item.smallTemplate;

    onSelectSpelling({
      ...item,
      casing: casing,
      displayChar: `${item.value}\n${template}`,
      spellingWord: spelling,
      phonetic: `${item.value}, ${spelling}`,
      type: 'number-spelling',
      itemsList: filteredData.map((d) => ({
        ...d,
        casing: casing,
        displayChar: `${d.value}\n${isCap ? d.capitalTemplate : d.smallTemplate}`,
        spellingWord: isCap ? d.capitalSpelling : d.smallSpelling,
        phonetic: `${d.value}, ${isCap ? d.capitalSpelling : d.smallSpelling}`,
        type: 'number-spelling',
      })),
      initialIndex: index,
    });
  };

  const renderCard = ({ item, index }) => {
    const isCap = casing === 'capital';
    const spelling = isCap ? item.capitalSpelling : item.smallSpelling;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => handleCardPress(item, index)}
      >
        <View style={styles.cardTop}>
          <View style={styles.digitBadge}>
            <Text style={styles.digitBadgeText}>{item.value}</Text>
          </View>
          <TouchableOpacity
            style={styles.speakerBtn}
            onPress={() => speakSpelling(item.value, spelling)}
          >
            <Ionicons name="volume-medium" size={20} color="#8B5CF6" />
          </TouchableOpacity>
        </View>

        <Text style={styles.spellingText} numberOfLines={2}>
          {spelling}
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
          <Text style={styles.pageTitle}>Number Spellings (1 to 100)</Text>
          <Text style={styles.pageSubtitle}>Tap any number to trace its spelling</Text>
        </View>
      </View>

      {/* Case Toggle Sub-tabs */}
      <View style={styles.tabBarWrapper}>
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, casing === 'capital' && styles.tabActive]}
            onPress={() => setCasing('capital')}
          >
            <Text
              style={[styles.tabText, casing === 'capital' && styles.tabTextActive]}
            >
              🔠 CAPITAL (ONE)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, casing === 'small' && styles.tabActive]}
            onPress={() => setCasing('small')}
          >
            <Text
              style={[styles.tabText, casing === 'small' && styles.tabTextActive]}
            >
              🔡 small (one)
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Range Pills Horizontal Scroll */}
      <View style={styles.rangeScrollWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.rangeScrollContent}
        >
          {ranges.map((r) => {
            const isActive = selectedRange === r.key;
            return (
              <TouchableOpacity
                key={r.key}
                style={[styles.rangePill, isActive && styles.rangePillActive]}
                onPress={() => setSelectedRange(r.key)}
              >
                <Text
                  style={[
                    styles.rangePillText,
                    isActive && styles.rangePillTextActive,
                  ]}
                >
                  {r.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Grid of Number Spellings */}
      <FlatList
        data={filteredData}
        renderItem={renderCard}
        keyExtractor={(item) => `spell-${item.value}`}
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
    height: 58,
    maxHeight: 58,
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    justifyContent: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 12,
    height: 48,
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  tab: {
    flex: 1,
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#7C3AED',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.2,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  rangeScrollWrapper: {
    height: 58,
    maxHeight: 58,
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    justifyContent: 'center',
  },
  rangeScrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    height: 48,
  },
  rangePill: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangePillActive: {
    backgroundColor: '#6366F1',
    borderColor: '#4F46E5',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  rangePillText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  rangePillTextActive: {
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
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    minHeight: 125,
    justifyContent: 'space-between',
  },
  cardTop: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  digitBadge: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8B4FE',
  },
  digitBadgeText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#7E22CE',
  },
  speakerBtn: {
    padding: 2,
  },
  spellingText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E1B4B',
    marginVertical: 6,
    textAlign: 'center',
  },
  tracePrompt: {
    backgroundColor: '#F5F3FF',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  tracePromptText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#7C3AED',
  },
});

