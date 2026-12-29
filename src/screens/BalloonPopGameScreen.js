import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { englishLetters } from '../data/englishLetters';
import { allHindiLetters } from '../data/hindiLetters';
import { numbersData } from '../data/numbersData';
import { speakText } from '../utils/speech';

const { width, height } = Dimensions.get('window');

const BALLOON_COLORS = [
  '#EF4444', // Red
  '#F97316', // Orange
  '#F59E0B', // Amber
  '#10B981', // Green
  '#06B6D4', // Cyan
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#EC4899', // Pink
];

export default function BalloonPopGameScreen({ onBack, onAddStar, childName = 'Little Champ' }) {
  const [gameMode, setGameMode] = useState('hindi'); // 'hindi' | 'english' | 'numbers'
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [currentTarget, setCurrentTarget] = useState(null);
  const [balloons, setBalloons] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [popFeedback, setPopFeedback] = useState(null);

  // Generate round
  const generateNewRound = (mode = gameMode) => {
    let pool = [];
    if (mode === 'hindi') {
      pool = allHindiLetters
        .filter((h) => !h.skipQuiz)
        .map((m) => ({
          display: m.char,
          spoken: m.phonetic || m.char,
          lang: 'hi',
        }));
    } else if (mode === 'english') {
      pool = englishLetters.map(e => ({
        display: e.char,
        spoken: `${e.char} for ${e.word}`,
        lang: 'en'
      }));
    } else {
      // Numbers (first 30 for fun speed)
      pool = numbersData.slice(0, 30).map(n => ({
        display: String(n.value),
        spoken: `${n.value}, ${n.englishName}`,
        lang: 'en'
      }));
    }

    // Pick 1 target and 3 distractors
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const target = shuffled[0];
    const options = shuffled.slice(0, 4).sort(() => 0.5 - Math.random());

    const generatedBalloons = options.map((opt, idx) => ({
      ...opt,
      id: `${opt.display}-${idx}-${Date.now()}`,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      isTarget: opt.display === target.display,
      size: 96,
    }));

    setCurrentTarget(target);
    setBalloons(generatedBalloons);

    // Speak prompt
    setTimeout(() => {
      if (mode === 'hindi') {
        speakText(`${childName}, '${target.display}' वाला गुब्बारा फोड़ो!`, 'hi');
      } else if (mode === 'numbers') {
        speakText(`${childName}, pop number ${target.display}!`, 'en');
      } else {
        speakText(`${childName}, pop letter ${target.display}!`, 'en');
      }
    }, 200);
  };

  useEffect(() => {
    generateNewRound(gameMode);
  }, [gameMode]);

  const handlePop = (balloon) => {
    if (balloon.isTarget) {
      // Success!
      setPopFeedback({ text: 'POP! 💥 ⭐', color: '#10B981' });
      setScore(prev => prev + 1);
      setStreak(prev => {
        const next = prev + 1;
        if (next % 5 === 0) {
          setShowCelebration(true);
        }
        return next;
      });
      if (onAddStar) onAddStar();

      const praises = gameMode === 'hindi'
        ? [`शाबाश ${childName}!`, 'बहुत बढ़िया!', `बहुत खूब ${childName}!`, 'वाह! बिल्कुल सही!']
        : [`Superb ${childName}!`, 'Yay! You got it!', `Great job ${childName}!`, 'Awesome pop!'];
      const randomPraise = praises[Math.floor(Math.random() * praises.length)];

      let advanced = false;
      const advanceToNext = () => {
        if (!advanced) {
          advanced = true;
          setPopFeedback(null);
          generateNewRound();
        }
      };

      speakText(randomPraise, gameMode === 'hindi' ? 'hi' : 'en', advanceToNext);
      setTimeout(advanceToNext, 2500);
    } else {
      // Wrong balloon
      setPopFeedback({ text: 'Oops! Try again! 🎈', color: '#EF4444' });
      speakText(
        gameMode === 'hindi' ? 'अरे! फिर से कोशिश करो!' : 'Oops, try again!',
        gameMode === 'hindi' ? 'hi' : 'en'
      );
      setTimeout(() => {
        setPopFeedback(null);
      }, 900);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>

        {/* Mode Selector */}
        <View style={styles.modeTabs}>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'hindi' && styles.modeTabActive]}
            onPress={() => setGameMode('hindi')}
          >
            <Text style={[styles.modeTabText, gameMode === 'hindi' && styles.modeTabTextActive]}>
              🌺 हिंदी
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'english' && styles.modeTabActive]}
            onPress={() => setGameMode('english')}
          >
            <Text style={[styles.modeTabText, gameMode === 'english' && styles.modeTabTextActive]}>
              🔤 ABC
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeTab, gameMode === 'numbers' && styles.modeTabActive]}
            onPress={() => setGameMode('numbers')}
          >
            <Text style={[styles.modeTabText, gameMode === 'numbers' && styles.modeTabTextActive]}>
              🔢 123
            </Text>
          </TouchableOpacity>
        </View>

        {/* Score Badge */}
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreStar}>⭐</Text>
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {/* Target Mission Banner */}
      <View style={styles.missionCard}>
        <Text style={styles.missionSub}>
          {gameMode === 'hindi'
            ? 'नीचे दिए अक्षर वाला गुब्बारा फोड़ो 🎈:'
            : 'Find & pop the balloon with 🎈:'}
        </Text>
        <TouchableOpacity
          style={styles.targetLetterCircle}
          onPress={() => {
            if (currentTarget) {
              speakText(
                gameMode === 'hindi'
                  ? `'${currentTarget.display}' खोजो`
                  : `Find letter ${currentTarget.display}`,
                gameMode === 'hindi' ? 'hi' : 'en'
              );
            }
          }}
        >
          <Text style={styles.targetLetterText}>
            {currentTarget?.display || '?'}
          </Text>
          <Ionicons name="volume-high" size={20} color="#4F46E5" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>

      {/* Pop Feedback Toast */}
      {popFeedback && (
        <View style={[styles.feedbackToast, { backgroundColor: popFeedback.color }]}>
          <Text style={styles.feedbackToastText}>{popFeedback.text}</Text>
        </View>
      )}

      {/* Balloons Sky Field */}
      <View style={styles.skyField}>
        <View style={styles.balloonGrid}>
          {balloons.map((b) => (
            <TouchableOpacity
              key={b.id}
              activeOpacity={0.7}
              onPress={() => handlePop(b)}
              style={styles.balloonWrapper}
            >
              <View style={[styles.balloonBody, { backgroundColor: b.color }]}>
                {/* Light highlight reflection */}
                <View style={styles.balloonGloss} />
                <Text style={styles.balloonChar}>{b.display}</Text>
              </View>
              {/* Balloon knot & string */}
              <View style={[styles.balloonKnot, { backgroundColor: b.color }]} />
              <View style={styles.balloonString} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Refresh / Repeat Audio Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.repeatSoundBtn}
          onPress={() => {
            if (currentTarget) {
              speakText(
                gameMode === 'hindi'
                  ? `'${currentTarget.display}' वाला गुब्बारा फोड़ो!`
                  : `Pop letter ${currentTarget.display}!`,
                gameMode === 'hindi' ? 'hi' : 'en'
              );
            }
          }}
        >
          <Ionicons name="volume-high" size={22} color="#FFFFFF" />
          <Text style={styles.repeatSoundText}>
            {gameMode === 'hindi' ? 'फिर से सुनें 🔊' : 'Listen Again 🔊'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipBtn} onPress={() => generateNewRound()}>
          <Ionicons name="refresh" size={20} color="#475569" />
          <Text style={styles.skipBtnText}>Next Round ⏩</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E0F2FE', // cheerful sky blue
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#BAE6FD',
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabs: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#F1F5F9',
    padding: 4,
    borderRadius: 16,
  },
  modeTab: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  modeTabActive: {
    backgroundColor: '#3B82F6',
  },
  modeTabText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
  },
  modeTabTextActive: {
    color: '#FFFFFF',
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
  missionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  missionSub: {
    fontSize: 14,
    color: '#0369A1',
    fontWeight: '700',
    marginBottom: 6,
  },
  targetLetterCircle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingVertical: 6,
    paddingHorizontal: 24,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#C7D2FE',
  },
  targetLetterText: {
    fontSize: 34,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  feedbackToast: {
    position: 'absolute',
    top: 140,
    alignSelf: 'center',
    zIndex: 99,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  feedbackToastText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  skyField: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  balloonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    gap: 16,
  },
  balloonWrapper: {
    alignItems: 'center',
    width: '42%',
    marginVertical: 8,
  },
  balloonBody: {
    width: 108,
    height: 128,
    borderRadius: 54,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
    position: 'relative',
  },
  balloonGloss: {
    position: 'absolute',
    top: 14,
    left: 20,
    width: 24,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    transform: [{ rotate: '-25deg' }],
  },
  balloonChar: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  balloonKnot: {
    width: 14,
    height: 8,
    borderRadius: 4,
    marginTop: -2,
  },
  balloonString: {
    width: 2,
    height: 28,
    backgroundColor: '#94A3B8',
  },
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  repeatSoundBtn: {
    flex: 1,
    backgroundColor: '#6366F1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    gap: 8,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  repeatSoundText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  skipBtn: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    gap: 6,
  },
  skipBtnText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '800',
  },
});

