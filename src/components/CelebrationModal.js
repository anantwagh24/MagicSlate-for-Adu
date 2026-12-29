import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { speakText } from '../utils/speech';

export default function CelebrationModal({
  visible,
  onClose,
  letter,
  language = 'en',
  onNext,
  childName = 'Little Champ',
}) {
  const isHindi = language === 'hi' || language === 'hi-IN';

  useEffect(() => {
    if (visible) {
      const complimentsEn = [
        `Super job ${childName}! You are amazing!`,
        `Great work ${childName}! Three stars for you!`,
        `Awesome tracing ${childName}! Keep it up!`,
        `Fantastic ${childName}! You learned it!`
      ];
      const complimentsHi = [
        `बहुत बढ़िया ${childName}! बहुत सुंदर लिखा!`,
        `शाब्बास ${childName}! कमाल कर दिया!`,
        `वाह ${childName}! तीन सितारे मिले!`,
        `अति सुंदर ${childName}! बहुत होशियार हो तुम!`
      ];
      const list = isHindi ? complimentsHi : complimentsEn;
      const praise = list[Math.floor(Math.random() * list.length)];
      speakText(praise, isHindi ? 'hi' : 'en');
    }
  }, [visible, childName]);

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.starsRow}>⭐ ⭐ ⭐</Text>
          <Text style={styles.emojiBanner}>🎉 🥳 🎈</Text>
          <Text style={styles.title}>
            {isHindi ? `शाब्बास ${childName}!` : `Awesome Job, ${childName}!`}
          </Text>
          <Text style={styles.subtitle}>
            {isHindi
              ? `तुमने '${letter}' बहुत सुंदर लिखा!`
              : `You traced '${letter}' beautifully!`}
          </Text>

          <View style={styles.badgeContainer}>
            <Text style={styles.badgeLetter}>{letter}</Text>
            <Text style={styles.badgeSub}>
              {isHindi ? 'शानदार! 🏆' : 'Mastered! 🏆'}
            </Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.retryBtn} onPress={onClose}>
              <Text style={styles.retryText}>
                {isHindi ? 'फिर से लिखें 🔄' : 'Practice Again 🔄'}
              </Text>
            </TouchableOpacity>

            {onNext ? (
              <TouchableOpacity
                style={styles.nextBtn}
                onPress={() => {
                  onClose();
                  onNext();
                }}
              >
                <Text style={styles.nextText}>
                  {isHindi ? 'अगला अक्षर ➡️' : 'Next Letter ➡️'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 4,
    borderColor: '#FEF08A',
  },
  starsRow: {
    fontSize: 34,
    marginBottom: 4,
    letterSpacing: 8,
  },
  emojiBanner: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1E1B4B',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 18,
    fontWeight: '600',
  },
  badgeContainer: {
    backgroundColor: '#EEF2FF',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 28,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#C7D2FE',
  },
  badgeLetter: {
    fontSize: 44,
    fontWeight: '900',
    color: '#4F46E5',
  },
  badgeSub: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6366F1',
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  retryBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  retryText: {
    color: '#334155',
    fontWeight: '700',
    fontSize: 14,
  },
  nextBtn: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
