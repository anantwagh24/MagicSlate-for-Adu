import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { englishLetters } from '../data/englishLetters';
import { allHindiLetters } from '../data/hindiLetters';
import { numbersData } from '../data/numbersData';
import { speakText } from '../utils/speech';
import { playPopSound, playSuccessChime } from '../utils/soundEffects';

export default function PictureMatchGameScreen({
  onBack,
  onAddStar,
  childName = 'Little Champ',
}) {
  // Modes: 'hindi' | 'english' | 'counting' | 'spelling'
  const [gameMode, setGameMode] = useState('hindi');
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  // Interactive Tap-to-Pop Counting state
  const [poppedIndices, setPoppedIndices] = useState([]);

  const generateQuestion = (mode = gameMode) => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setPoppedIndices([]);

    if (mode === 'hindi') {
      const allH = allHindiLetters.filter((h) => !h.skipQuiz);
      const shuffled = [...allH].sort(() => 0.5 - Math.random());
      const target = shuffled[0];
      const distractors = shuffled.slice(1, 4);
      const options = [target, ...distractors].sort(() => 0.5 - Math.random());

      const q = {
        prompt: `चित्र पहचानो: ${target.word}`,
        imageEmoji: target.emoji,
        correctChar: target.char,
        word: target.word,
        options: options.map((o) => o.char),
        spoken: `यह चित्र किसका है? ${target.word}. पहला अक्षर कौन सा है?`,
        lang: 'hi',
      };
      setCurrentQuestion(q);
      speakText(q.spoken, 'hi');
    } else if (mode === 'english') {
      const shuffled = [...englishLetters].sort(() => 0.5 - Math.random());
      const target = shuffled[0];
      const distractors = shuffled.slice(1, 4);
      const options = [target, ...distractors].sort(() => 0.5 - Math.random());

      const q = {
        prompt: `What starts with this? ${target.word}`,
        imageEmoji: target.emoji,
        correctChar: target.char,
        word: target.word,
        options: options.map((o) => o.char),
        spoken: `Look at the ${target.word}. Which letter does it start with?`,
        lang: 'en',
      };
      setCurrentQuestion(q);
      speakText(q.spoken, 'en');
    } else if (mode === 'counting') {
      // Interactive Counting 1 to 10
      const count = Math.floor(Math.random() * 9) + 1; // 1 to 9
      const icons = ['🌸', '🎈', '⭐', '🍎', '🚗', '🍓', '🍭', '🦋'];
      const chosenIcon = icons[Math.floor(Math.random() * icons.length)];

      const itemsList = Array.from({ length: count }, (_, i) => ({
        id: i,
        icon: chosenIcon,
      }));

      // Options
      const optSet = new Set([count]);
      while (optSet.size < 4) {
        optSet.add(Math.floor(Math.random() * 10) + 1);
      }
      const options = Array.from(optSet).sort(() => 0.5 - Math.random());

      const q = {
        prompt: 'Count the items! Tap each to pop 🎈',
        itemsList: itemsList,
        icon: chosenIcon,
        isInteractiveCount: true,
        correctChar: String(count),
        word: `${count} items`,
        options: options.map(String),
        spoken: `How many ${chosenIcon} do you see? Tap each one to count and pop!`,
        lang: 'en',
      };
      setCurrentQuestion(q);
      speakText(q.spoken, 'en');
    } else if (mode === 'spelling') {
      // Numbers 1 to 100 Spellings Quiz
      // 50% numbers 1-20 (foundations), 50% numbers 21-100
      const isTeens = Math.random() < 0.5;
      const min = isTeens ? 1 : 21;
      const max = isTeens ? 20 : 100;
      const num = Math.floor(Math.random() * (max - min + 1)) + min;
      const targetItem = numbersData[num - 1];

      // 60% digit prompt -> spellings options, 40% spelling prompt -> digits options
      const isDigitPrompt = Math.random() < 0.6;

      if (isDigitPrompt) {
        // Prompt: Number digit (e.g. "7") -> options are spellings ("SEVEN", "SIX", ...)
        const optSet = new Set([targetItem.capitalSpelling]);
        while (optSet.size < 4) {
          const rand = Math.floor(Math.random() * 100);
          optSet.add(numbersData[rand].capitalSpelling);
        }
        const options = Array.from(optSet).sort(() => 0.5 - Math.random());

        const q = {
          prompt: `What is the spelling of ${targetItem.value}?`,
          displayContent: String(targetItem.value),
          isSpellingMode: true,
          isDigitPrompt: true,
          correctChar: targetItem.capitalSpelling,
          word: targetItem.capitalSpelling,
          options: options,
          spoken: `What is the spelling of number ${targetItem.value}? Can you find it?`,
          lang: 'en',
        };
        setCurrentQuestion(q);
        speakText(q.spoken, 'en');
      } else {
        // Prompt: Spelling (e.g. "TWELVE") -> options are digits ("12", "20", ...)
        const optSet = new Set([String(targetItem.value)]);
        while (optSet.size < 4) {
          const rand = Math.floor(Math.random() * 100) + 1;
          optSet.add(String(rand));
        }
        const options = Array.from(optSet).sort(() => 0.5 - Math.random());

        const q = {
          prompt: `Which number is "${targetItem.capitalSpelling}"?`,
          displayContent: targetItem.capitalSpelling,
          isSpellingMode: true,
          isDigitPrompt: false,
          correctChar: String(targetItem.value),
          word: `${targetItem.value} (${targetItem.capitalSpelling})`,
          options: options,
          spoken: `Which number is ${targetItem.capitalSpelling}?`,
          lang: 'en',
        };
        setCurrentQuestion(q);
        speakText(q.spoken, 'en');
      }
    }
  };

  useEffect(() => {
    generateQuestion(gameMode);
  }, [gameMode]);

  // Tap-to-Pop individual items when counting
  const handleItemPop = (index) => {
    if (poppedIndices.includes(index)) return;
    const nextList = [...poppedIndices, index];
    setPoppedIndices(nextList);
    const countNumber = nextList.length;

    playPopSound(countNumber);

    if (countNumber === currentQuestion.itemsList.length) {
      playSuccessChime();
      speakText(`All ${countNumber}! Now pick ${countNumber} below!`, 'en');
    }
  };

  const handleSelectOption = (opt) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(opt);

    const isMatch = opt === currentQuestion.correctChar;
    setIsCorrect(isMatch);

    if (isMatch) {
      setScore((prev) => prev + 1);
      playSuccessChime();
      if (onAddStar) onAddStar();

      const praises =
        gameMode === 'hindi'
          ? [
              `शाबाश ${childName}! बिल्कुल सही उत्तर!`,
              `बहुत बढ़िया ${childName}! एकदम सही!`,
              `वाह! बहुत होशियार हो तुम ${childName}!`,
              'कमाल कर दिया! सही जवाब!',
            ]
          : [
              `Super job ${childName}! That is right!`,
              `Brilliant ${childName}! You got it!`,
              'Awesome work! Exactly right!',
              'Fantastic! Great job!',
            ];
      const praise = praises[Math.floor(Math.random() * praises.length)];

      let advanced = false;
      const advanceToNext = () => {
        if (!advanced) {
          advanced = true;
          generateQuestion();
        }
      };

      speakText(praise, gameMode === 'hindi' ? 'hi' : 'en', advanceToNext);
      setTimeout(advanceToNext, 2200);
    } else {
      speakText(
        gameMode === 'hindi' ? 'नहीं, फिर से कोशिश करो!' : 'Oops, try again!',
        gameMode === 'hindi' ? 'hi' : 'en'
      );
      setTimeout(() => {
        setSelectedAnswer(null);
        setIsCorrect(null);
      }, 1000);
    }
  };

  // Dynamic font size for option cards
  const getOptionFontSize = (text) => {
    const len = String(text).length;
    if (len <= 2) return 42;
    if (len <= 5) return 22;
    if (len <= 8) return 17;
    return 14;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>

        <View style={styles.topTitleBox}>
          <Text style={styles.topTitle}>Quiz & Match ⭐</Text>
        </View>

        {/* Score Badge */}
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreStar}>⭐</Text>
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {/* Mode Tabs Bar */}
      <View style={styles.modeTabsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.modeTabsContent}
        >
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'hindi' && styles.modeTabActive]}
            onPress={() => setGameMode('hindi')}
          >
            <Text
              style={[
                styles.modeTabText,
                gameMode === 'hindi' && styles.modeTabTextActive,
              ]}
            >
              🌸 हिंदी चित्र
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'english' && styles.modeTabActive]}
            onPress={() => setGameMode('english')}
          >
            <Text
              style={[
                styles.modeTabText,
                gameMode === 'english' && styles.modeTabTextActive,
              ]}
            >
              🔤 ABC Picture
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'counting' && styles.modeTabActive]}
            onPress={() => setGameMode('counting')}
          >
            <Text
              style={[
                styles.modeTabText,
                gameMode === 'counting' && styles.modeTabTextActive,
              ]}
            >
              🔢 गिनती (Count)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'spelling' && styles.modeTabActive]}
            onPress={() => setGameMode('spelling')}
          >
            <Text
              style={[
                styles.modeTabText,
                gameMode === 'spelling' && styles.modeTabTextActive,
              ]}
            >
              🔠 123 Spelling
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Main Question Card */}
      <View style={styles.container}>
        <View style={styles.questionCard}>
          <Text style={styles.promptText}>{currentQuestion?.prompt}</Text>

          {/* Interactive Tap-to-Pop Counting View */}
          {currentQuestion?.isInteractiveCount ? (
            <View style={styles.countingSection}>
              <View style={styles.countingGrid}>
                {currentQuestion.itemsList.map((item, idx) => {
                  const isPopped = poppedIndices.includes(idx);
                  const orderNum = poppedIndices.indexOf(idx) + 1;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      activeOpacity={0.7}
                      style={[
                        styles.countItemBtn,
                        isPopped && styles.countItemPopped,
                      ]}
                      onPress={() => handleItemPop(idx)}
                    >
                      <Text
                        style={[
                          styles.countItemEmoji,
                          isPopped && styles.countItemEmojiPopped,
                        ]}
                      >
                        {item.icon}
                      </Text>
                      {isPopped && (
                        <View style={styles.countBadge}>
                          <Text style={styles.countBadgeText}>{orderNum}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Progress Banner */}
              <View style={styles.countProgressBanner}>
                <Text style={styles.countProgressText}>
                  {poppedIndices.length === 0
                    ? '👆 Tap each item to count & pop!'
                    : poppedIndices.length === currentQuestion.itemsList.length
                    ? `🎉 You popped all ${poppedIndices.length}! Pick answer below:`
                    : `Popped: ${poppedIndices.length} of ${currentQuestion.itemsList.length} ✨`}
                </Text>
              </View>
            </View>
          ) : currentQuestion?.isSpellingMode ? (
            /* Spelling Mode Display */
            <View style={styles.spellingDisplayBox}>
              <Text
                style={
                  currentQuestion.isDigitPrompt
                    ? styles.spellingBigDigit
                    : styles.spellingBigWord
                }
              >
                {currentQuestion.displayContent}
              </Text>
            </View>
          ) : (
            /* Normal Picture Display */
            <View style={styles.emojiContainer}>
              <Text style={styles.questionEmoji}>
                {currentQuestion?.imageEmoji}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.listenBtn}
            onPress={() => {
              if (currentQuestion) {
                speakText(currentQuestion.spoken, currentQuestion.lang);
              }
            }}
          >
            <Ionicons name="volume-high" size={20} color="#4F46E5" />
            <Text style={styles.listenBtnText}>
              {gameMode === 'hindi' ? 'प्रश्न सुनें 🔊' : 'Listen Question 🔊'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 4 Big Choices */}
        <View style={styles.optionsGrid}>
          {currentQuestion?.options.map((opt, idx) => {
            const isPicked = selectedAnswer === opt;
            const isThisCorrect = opt === currentQuestion.correctChar;

            let cardStyle = styles.optionCard;
            if (isPicked) {
              cardStyle = isThisCorrect
                ? styles.optionCardCorrect
                : styles.optionCardWrong;
            }

            return (
              <TouchableOpacity
                key={`${opt}-${idx}`}
                activeOpacity={0.8}
                style={[styles.optionCardBase, cardStyle]}
                onPress={() => handleSelectOption(opt)}
              >
                <Text
                  style={[
                    styles.optionText,
                    { fontSize: getOptionFontSize(opt) },
                  ]}
                  numberOfLines={2}
                >
                  {opt}
                </Text>
                {isPicked && isThisCorrect && (
                  <View style={styles.resultBadgeSuccess}>
                    <Text style={styles.resultBadgeText}>⭐ Yes!</Text>
                  </View>
                )}
                {isPicked && !isThisCorrect && (
                  <View style={styles.resultBadgeWrong}>
                    <Text style={styles.resultBadgeText}>❌ Try again</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF7ED',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#FED7AA',
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitleBox: {
    alignItems: 'center',
  },
  topTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 1.5,
    borderColor: '#FDE68A',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 18,
    gap: 4,
  },
  scoreStar: {
    fontSize: 18,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#B45309',
  },
  modeTabsWrapper: {
    height: 56,
    maxHeight: 56,
    flexGrow: 0,
    flexShrink: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#FED7AA',
    justifyContent: 'center',
  },
  modeTabsContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    height: 48,
  },
  modeTab: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabActive: {
    backgroundColor: '#EA580C',
    borderColor: '#C2410C',
    shadowColor: '#EA580C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  modeTabText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#475569',
  },
  modeTabTextActive: {
    color: '#FFFFFF',
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    paddingVertical: 16,
    paddingHorizontal: 14,
    alignItems: 'center',
    shadowColor: '#EA580C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#FFEDD5',
  },
  promptText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#9A3412',
    marginBottom: 6,
    textAlign: 'center',
  },
  emojiContainer: {
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  questionEmoji: {
    fontSize: 74,
  },
  countingSection: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 4,
  },
  countingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
    maxWidth: 340,
  },
  countItemBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F8FAFC',
    borderWidth: 2.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  countItemPopped: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    transform: [{ scale: 1.08 }],
  },
  countItemEmoji: {
    fontSize: 32,
  },
  countItemEmojiPopped: {
    opacity: 0.9,
  },
  countBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#10B981',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    elevation: 4,
  },
  countBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  countProgressBanner: {
    marginTop: 6,
    backgroundColor: '#FEF3C7',
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  countProgressText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B45309',
    textAlign: 'center',
  },
  spellingDisplayBox: {
    minHeight: 90,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  spellingBigDigit: {
    fontSize: 68,
    fontWeight: '900',
    color: '#7C3AED',
  },
  spellingBigWord: {
    fontSize: 32,
    fontWeight: '900',
    color: '#7C3AED',
    textAlign: 'center',
  },
  listenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 18,
    gap: 6,
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
    marginTop: 6,
  },
  listenBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4F46E5',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  optionCardBase: {
    width: '48%',
    height: 96,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#E2E8F0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    position: 'relative',
    paddingHorizontal: 8,
  },
  optionText: {
    fontWeight: '900',
    color: '#1E293B',
    textAlign: 'center',
  },
  optionCardCorrect: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
    transform: [{ scale: 1.04 }],
  },
  optionCardWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  resultBadgeSuccess: {
    position: 'absolute',
    bottom: 5,
    backgroundColor: '#10B981',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  resultBadgeWrong: {
    position: 'absolute',
    bottom: 5,
    backgroundColor: '#EF4444',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  resultBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
});
