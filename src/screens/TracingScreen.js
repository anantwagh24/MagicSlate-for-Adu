import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DrawingCanvas from '../components/DrawingCanvas';
import ColorPicker, { CRAYON_COLORS } from '../components/ColorPicker';
import CelebrationModal from '../components/CelebrationModal';
import { speakSpelling, speakText } from '../utils/speech';

export default function TracingScreen({
  item,
  onBack,
  onNavigateNext,
  onNavigatePrev,
  childName = 'Little Champ',
}) {
  const [itemsList, setItemsList] = useState(item.itemsList || [item]);
  const [currentIndex, setCurrentIndex] = useState(item.initialIndex ?? 0);
  const [selectedColor, setSelectedColor] = useState(CRAYON_COLORS[0].hex);
  const [strokeWidth, setStrokeWidth] = useState(16);
  const [isEraser, setIsEraser] = useState(false);
  const [clearTrigger, setClearTrigger] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [sparklesEnabled, setSparklesEnabled] = useState(false); // Plain style by default!
  const [spellingCasing, setSpellingCasing] = useState(item.casing || 'capital');

  const currentItem = itemsList[currentIndex] || item;
  const isHindi =
    currentItem.type === 'hindi' ||
    currentItem.type === 'hindi-number' ||
    currentItem.type === 'barakhadi' ||
    currentItem.type === 'vocab-hi';
  const isSpelling = currentItem.type === 'number-spelling';
  const activeSpelling = isSpelling
    ? spellingCasing === 'capital'
      ? (currentItem.capitalSpelling || String(currentItem.value))
      : (currentItem.smallSpelling || String(currentItem.value))
    : (currentItem.spellingWord || currentItem.englishName || '');
  const activeTemplate = isSpelling
    ? spellingCasing === 'capital'
      ? currentItem.capitalTemplate
      : currentItem.smallTemplate
    : currentItem.displayChar;
  // Canvas template: Number at top, and beneath the number is the spelling!
  const spellingCanvasTemplate = isSpelling
    ? `${currentItem.value}\n${activeTemplate}`
    : '';
  const letterHeading = isSpelling ? String(currentItem.value) : (currentItem.displayChar || currentItem.char);
  const subHeading = isSpelling ? activeSpelling : (currentItem.word || currentItem.name || '');

  // Sync state if new item is passed
  useEffect(() => {
    setItemsList(item.itemsList || [item]);
    setCurrentIndex(item.initialIndex ?? 0);
    setSpellingCasing(item.casing || 'capital');
    setClearTrigger((prev) => prev + 1);
  }, [item]);

  // Speak on entering or when letter changes
  useEffect(() => {
    playAudioPrompt();
  }, [currentIndex, spellingCasing]);

  const playAudioPrompt = () => {
    if (currentItem.type === 'number-spelling') {
      speakSpelling(currentItem.value, activeSpelling);
    } else if (currentItem.type === 'hindi' || currentItem.type === 'barakhadi') {
      speakText(currentItem.phonetic || currentItem.char, 'hi');
    } else if (currentItem.type === 'vocab-hi') {
      speakText(currentItem.phonetic || currentItem.displayChar, 'hi');
    } else if (currentItem.type === 'vocab-en') {
      speakText(currentItem.phonetic || currentItem.displayChar, 'en');
    } else if (currentItem.type === 'hindi-number') {
      speakText(`${currentItem.name}, ${currentItem.displayChar}`, 'hi');
    } else if (currentItem.type === 'english-number') {
      speakText(`${currentItem.name}, ${currentItem.value}`, 'en');
    } else {
      speakText(currentItem.phonetic || `${currentItem.displayChar} for ${currentItem.word}`, 'en');
    }
  };

  const handleNext = () => {
    if (currentIndex < itemsList.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setClearTrigger((prev) => prev + 1);
    } else {
      Alert.alert(
        'Congratulations! 🌟',
        isHindi ? `बधाई हो ${childName}! तुमने पूरा सेट पूरा कर लिया!` : `Hooray ${childName}! You finished the whole set!`
      );
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setClearTrigger((prev) => prev + 1);
    }
  };

  const handleClear = () => {
    setClearTrigger((prev) => prev + 1);
  };

  const handleToggleSpellingCase = (newCase) => {
    if (newCase === spellingCasing) return;
    setSpellingCasing(newCase);
    setClearTrigger((prev) => prev + 1);
  };



  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>

        {/* Info Capsule */}
        <TouchableOpacity style={styles.infoCapsule} onPress={playAudioPrompt}>
          <Text style={styles.capsuleEmoji}>{currentItem.emoji || currentItem.icon || '⭐'}</Text>
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.capsuleMain}>
              {letterHeading} {subHeading ? `• ${subHeading}` : ''}
            </Text>
            {currentItem.countString ? (
              <Text style={styles.capsuleCount}>{currentItem.countString}</Text>
            ) : null}
          </View>
          <Ionicons name="volume-high" size={22} color="#4F46E5" style={{ marginLeft: 6 }} />
        </TouchableOpacity>

        {/* Done / Star Reward Button */}
        <TouchableOpacity
          style={styles.starDoneBtn}
          onPress={() => setShowCelebration(true)}
        >
          <Ionicons name="star" size={20} color="#FFFFFF" />
          <Text style={styles.starDoneText}>Done!</Text>
        </TouchableOpacity>
      </View>

      {/* Case Toggle Sub-tabs: CAPITAL (ONE) / small (one) beneath number 1 */}
      {isSpelling && (
        <View style={styles.caseTabBar}>
          <TouchableOpacity
            style={[
              styles.caseTabBtn,
              spellingCasing === 'capital' && styles.caseTabBtnActive,
            ]}
            onPress={() => handleToggleSpellingCase('capital')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.caseTabText,
                spellingCasing === 'capital' && styles.caseTabTextActive,
              ]}
              numberOfLines={1}
            >
              🔠 CAPITAL ({currentItem.capitalSpelling})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.caseTabBtn,
              spellingCasing === 'small' && styles.caseTabBtnActive,
            ]}
            onPress={() => handleToggleSpellingCase('small')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.caseTabText,
                spellingCasing === 'small' && styles.caseTabTextActive,
              ]}
              numberOfLines={1}
            >
              🔡 small ({currentItem.smallSpelling})
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Main Canvas Tracing Area */}
      <View style={styles.canvasContainer}>
        {/* Previous Button Arrow */}
        {currentIndex > 0 && (
          <TouchableOpacity style={[styles.navArrow, styles.navArrowLeft]} onPress={handlePrev}>
            <Ionicons name="chevron-back" size={32} color="#4F46E5" />
          </TouchableOpacity>
        )}

        {/* Tracing Canvas */}
        <DrawingCanvas
          templateText={isSpelling ? spellingCanvasTemplate : letterHeading}
          color={selectedColor}
          strokeWidth={strokeWidth}
          isEraser={isEraser}
          clearTrigger={clearTrigger}
          sparklesEnabled={sparklesEnabled}
        />

        {/* Next Button Arrow */}
        {currentIndex < itemsList.length - 1 && (
          <TouchableOpacity style={[styles.navArrow, styles.navArrowRight]} onPress={handleNext}>
            <Ionicons name="chevron-forward" size={32} color="#4F46E5" />
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom Color & Tool Controls */}
      <View style={styles.bottomControls}>
        <ColorPicker
          selectedColor={selectedColor}
          onSelectColor={(hex) => {
            setSelectedColor(hex);
            setIsEraser(false);
          }}
          isEraser={isEraser}
          onToggleEraser={() => setIsEraser((prev) => !prev)}
          onClear={handleClear}
          strokeWidth={strokeWidth}
          onChangeStrokeWidth={setStrokeWidth}
          sparklesEnabled={sparklesEnabled}
          onToggleSparkles={() => setSparklesEnabled((prev) => !prev)}
        />
      </View>

      {/* Celebration Modal Pop-up */}
      <CelebrationModal
        visible={showCelebration}
        onClose={() => setShowCelebration(false)}
        letter={letterHeading}
        language={isHindi ? 'hi' : 'en'}
        onNext={currentIndex < itemsList.length - 1 ? handleNext : null}
        childName={childName}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  infoCapsule: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#C7D2FE',
    gap: 8,
    elevation: 2,
  },
  capsuleEmoji: {
    fontSize: 24,
  },
  capsuleMain: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  capsuleCount: {
    fontSize: 12,
    color: '#6366F1',
    fontWeight: '700',
  },
  starDoneBtn: {
    backgroundColor: '#F59E0B',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    elevation: 3,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  starDoneText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  canvasContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 8,
    position: 'relative',
  },
  navArrow: {
    position: 'absolute',
    top: '45%',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 2,
    borderColor: '#C7D2FE',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  navArrowLeft: {
    left: -12,
  },
  navArrowRight: {
    right: -12,
  },
  bottomControls: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  caseTabBar: {
    flexDirection: 'row',
    height: 44,
    maxHeight: 44,
    flexGrow: 0,
    paddingHorizontal: 16,
    marginBottom: 6,
    gap: 12,
    justifyContent: 'center',
  },
  caseTabBtn: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  caseTabBtnActive: {
    backgroundColor: '#6366F1',
    borderColor: '#4F46E5',
  },
  caseTabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  caseTabTextActive: {
    color: '#FFFFFF',
  },
});

