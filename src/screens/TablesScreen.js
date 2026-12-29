import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { toHindiDigits, numbersData } from '../data/numbersData';
import { speakText } from '../utils/speech';

const HINDI_MULTIPLIERS = [
  '',
  'एकम',
  'दूनी',
  'तिया',
  'चौके',
  'पंजे',
  'छक्के',
  'सत्ते',
  'अट्ठे',
  'नम्मा',
  'दहाम',
];

const ENGLISH_MULTIPLIERS = [
  '',
  'ones are',
  'twos are',
  'threes are',
  'fours are',
  'fives are',
  'sixes are',
  'sevens are',
  'eights are',
  'nines are',
  'tens are',
];

const ROW_COLORS = [
  '#EEF2FF',
  '#ECFDF5',
  '#FEF3C7',
  '#FCE7F3',
  '#E0F2FE',
];

export default function TablesScreen({ onBack }) {
  const [language, setLanguage] = useState('en'); // 'en' | 'hi'
  const [selectedTable, setSelectedTable] = useState(2);
  const [activeRow, setActiveRow] = useState(null);

  const isHindi = language === 'hi';
  const tablesList = Array.from({ length: 20 }, (_, i) => i + 1);
  const multipliers = Array.from({ length: 10 }, (_, i) => i + 1);

  const getSpokenLine = (tableNum, mult) => {
    const product = tableNum * mult;
    if (isHindi) {
      const baseName = numbersData[tableNum - 1]?.hindiName || String(tableNum);
      const prodName = numbersData[product - 1]?.hindiName || String(product);
      return `${baseName} ${HINDI_MULTIPLIERS[mult]} ${prodName}`;
    }
    return `${tableNum} ${ENGLISH_MULTIPLIERS[mult]} ${product}`;
  };

  const handleRowPress = (mult) => {
    setActiveRow(mult);
    speakText(getSpokenLine(selectedTable, mult), isHindi ? 'hi' : 'en');
  };

  const handleReadFullTable = () => {
    const fullText = multipliers
      .map((m) => getSpokenLine(selectedTable, m))
      .join('. ');
    speakText(fullText, isHindi ? 'hi' : 'en');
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
            {isHindi ? 'पहाड़े (१ से २०)' : 'Tables (1 to 20)'}
          </Text>
          <Text style={styles.pageSubtitle}>
            {isHindi ? 'सुनने के लिए किसी भी लाइन पर दबाएं' : 'Tap any row to listen aloud'}
          </Text>
        </View>
        <TouchableOpacity style={styles.readAllBtn} onPress={handleReadFullTable}>
          <Ionicons name="volume-high" size={18} color="#FFFFFF" />
          <Text style={styles.readAllText}>
            {isHindi ? 'पूरा सुनें' : 'Read All'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Language Toggle Tabs */}
      <View style={styles.langTabsWrapper}>
        <TouchableOpacity
          style={[styles.langTab, !isHindi && styles.langTabActive]}
          onPress={() => setLanguage('en')}
        >
          <Text style={[styles.langTabText, !isHindi && styles.langTabTextActive]}>
            🔤 English Tables
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.langTab, isHindi && styles.langTabActive]}
          onPress={() => setLanguage('hi')}
        >
          <Text style={[styles.langTabText, isHindi && styles.langTabTextActive]}>
            🇮🇳 हिंदी पहाड़े
          </Text>
        </TouchableOpacity>
      </View>

      {/* Number 1-20 Selector Pills */}
      <View style={styles.pillsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsContent}
        >
          {tablesList.map((num) => {
            const active = selectedTable === num;
            return (
              <TouchableOpacity
                key={num}
                style={[styles.tablePill, active && styles.tablePillActive]}
                onPress={() => {
                  setSelectedTable(num);
                  setActiveRow(null);
                  speakText(
                    isHindi ? `${numbersData[num - 1].hindiName} का पहाड़ा` : `Table of ${num}`,
                    isHindi ? 'hi' : 'en'
                  );
                }}
              >
                <Text
                  style={[
                    styles.tablePillText,
                    active && styles.tablePillTextActive,
                  ]}
                >
                  {isHindi ? toHindiDigits(num) : num}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Table Rows */}
      <ScrollView
        contentContainerStyle={styles.rowsContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tableHeadingCard}>
          <Text style={styles.tableHeadingText}>
            {isHindi
              ? `📘 ${numbersData[selectedTable - 1].hindiName} (${toHindiDigits(selectedTable)}) का पहाड़ा`
              : `📘 Multiplication Table of ${selectedTable}`}
          </Text>
        </View>

        {multipliers.map((mult, idx) => {
          const product = selectedTable * mult;
          const isHighlighted = activeRow === mult;
          const leftNum = isHindi ? toHindiDigits(selectedTable) : selectedTable;
          const midNum = isHindi ? toHindiDigits(mult) : mult;
          const rightNum = isHindi ? toHindiDigits(product) : product;

          return (
            <TouchableOpacity
              key={mult}
              activeOpacity={0.75}
              style={[
                styles.rowCard,
                { backgroundColor: ROW_COLORS[idx % ROW_COLORS.length] },
                isHighlighted && styles.rowCardActive,
              ]}
              onPress={() => handleRowPress(mult)}
            >
              <View style={styles.equationBox}>
                <Text style={styles.equationText}>
                  {leftNum}  ×  {midNum}  =  <Text style={styles.productText}>{rightNum}</Text>
                </Text>
                <Text style={styles.spokenSub}>{getSpokenLine(selectedTable, mult)}</Text>
              </View>
              <View style={styles.rowSpeaker}>
                <Ionicons name="volume-medium" size={22} color="#0284C7" />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#BAE6FD',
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
    color: '#0C4A6E',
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
    backgroundColor: '#0284C7',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  readAllText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  langTabsWrapper: {
    flexDirection: 'row',
    height: 54,
    maxHeight: 54,
    flexGrow: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
  },
  langTab: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  langTabActive: {
    backgroundColor: '#0284C7',
    borderColor: '#0369A1',
  },
  langTabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  langTabTextActive: {
    color: '#FFFFFF',
  },
  pillsWrapper: {
    height: 58,
    maxHeight: 58,
    flexGrow: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
    justifyContent: 'center',
  },
  pillsContent: {
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 8,
  },
  tablePill: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tablePillActive: {
    backgroundColor: '#0284C7',
    borderColor: '#0369A1',
  },
  tablePillText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0369A1',
  },
  tablePillTextActive: {
    color: '#FFFFFF',
  },
  rowsContainer: {
    padding: 16,
    paddingBottom: 36,
    gap: 10,
  },
  tableHeadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#BAE6FD',
    marginBottom: 4,
  },
  tableHeadingText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0C4A6E',
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  rowCardActive: {
    borderColor: '#0284C7',
    transform: [{ scale: 1.01 }],
  },
  equationBox: {
    flex: 1,
  },
  equationText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E293B',
  },
  productText: {
    color: '#0284C7',
  },
  spokenSub: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginTop: 2,
  },
  rowSpeaker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
