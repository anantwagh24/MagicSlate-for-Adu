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
import { speakText } from '../utils/speech';

export default function NumberListScreen({ mode = 'english', onSelectNumber, onBack }) {
  const isMarathi = mode === 'marathi';
  const [selectedRange, setSelectedRange] = useState('1-20');

  const ranges = [
    { label: isMarathi ? '१ - २०' : '1 - 20', min: 1, max: 20, key: '1-20' },
    { label: isMarathi ? '२१ - ४०' : '21 - 40', min: 21, max: 40, key: '21-40' },
    { label: isMarathi ? '४१ - ६०' : '41 - 60', min: 41, max: 60, key: '41-60' },
    { label: isMarathi ? '६१ - ८०' : '61 - 80', min: 61, max: 80, key: '61-80' },
    { label: isMarathi ? '८१ - १००' : '81 - 100', min: 81, max: 100, key: '81-100' },
    { label: isMarathi ? 'सर्व १-१००' : 'All 1-100', min: 1, max: 100, key: 'all' },
  ];

  const currentRangeObj = ranges.find((r) => r.key === selectedRange) || ranges[0];
  const filteredData = numbersData.filter(
    (n) => n.value >= currentRangeObj.min && n.value <= currentRangeObj.max
  );

  const handleCardPress = (item, index) => {
    const displayChar = isMarathi ? item.marathiDisplay : item.englishDisplay;

    onSelectNumber({
      ...item,
      displayChar,
      type: isMarathi ? 'marathi-number' : 'english-number',
      name: isMarathi ? item.marathiName : item.englishName,
      itemsList: filteredData.map((d) => ({
        ...d,
        displayChar: isMarathi ? d.marathiDisplay : d.englishDisplay,
        type: isMarathi ? 'marathi-number' : 'english-number',
        name: isMarathi ? d.marathiName : d.englishName,
      })),
      initialIndex: index,
    });
  };

  const renderCard = ({ item, index }) => {
    const displayNum = isMarathi ? item.marathiDisplay : item.englishDisplay;
    const name = isMarathi ? item.marathiName : item.englishName;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => handleCardPress(item, index)}
      >
        <View style={styles.cardTop}>
          <Text style={styles.iconBadge}>{item.icon}</Text>
          <TouchableOpacity
            style={styles.speakerBtn}
            onPress={() => {
              // Word first, then number: "one, 1" / "एक, १"
              const text = isMarathi ? `${name}, ${displayNum}` : `${name}, ${item.value}`;
              speakText(text, isMarathi ? 'mr' : 'en');
            }}
          >
            <Ionicons name="volume-medium" size={16} color="#10B981" />
          </TouchableOpacity>
        </View>

        <Text style={styles.numText}>{displayNum}</Text>
        <Text style={styles.nameText} numberOfLines={1}>
          {name}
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
            {isMarathi ? 'मराठी अंक (१ ते १००)' : 'Numbers (1 to 100)'}
          </Text>
          <Text style={styles.pageSubtitle}>
            {isMarathi ? 'अंकावर दाबा व गिरवा' : 'Tap any number to trace and practice'}
          </Text>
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
                <Text style={[styles.rangePillText, isActive && styles.rangePillTextActive]}>
                  {r.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Grid of Numbers */}
      <FlatList
        data={filteredData}
        renderItem={renderCard}
        keyExtractor={(item) => `num-${item.value}`}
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
  rangeScrollWrapper: {
    height: 62,
    maxHeight: 62,
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    justifyContent: 'center',
  },
  rangeScrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    height: 52,
  },
  rangePill: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 21,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangePillActive: {
    backgroundColor: '#10B981',
    borderColor: '#059669',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  rangePillText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.2,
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
  },
  cardTop: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBadge: {
    fontSize: 18,
  },
  speakerBtn: {
    padding: 2,
  },
  numText: {
    fontSize: 38,
    fontWeight: '900',
    color: '#065F46',
    marginVertical: 4,
  },
  nameText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
  },
  tracePrompt: {
    marginTop: 6,
    backgroundColor: '#D1FAE5',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  tracePromptText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#047857',
  },
});

