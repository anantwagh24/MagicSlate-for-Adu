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
  useEffect(() => {
    if (visible) {
      const complimentsEn = [
        `Super job ${childName}! You are amazing!`,
        `Great work ${childName}! Three stars for you!`,
        `Awesome tracing ${childName}! Keep it up!`,
        `Fantastic ${childName}! You learned it!`
      ];
      const complimentsMr = [
        `खूप छान ${childName}! खूप सुंदर लिहिलं!`,
        `शाब्बास ${childName}! मस्त काम केलं!`,
        `वा ${childName}! तीन चांदण्या मिळाल्या!`,
        `अप्रतिम ${childName}! खूप हुशार आहेस तू!`
      ];
      const list = language === 'mr' ? complimentsMr : complimentsEn;
      const praise = list[Math.floor(Math.random() * list.length)];
      speakText(praise, language);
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
            {language === 'mr' ? `शाब्बास ${childName}!` : `Awesome Job, ${childName}!`}
          </Text>
          <Text style={styles.subtitle}>
            {language === 'mr'
              ? `तू '${letter}' छान गिरवून पूर्ण केले!`
              : `You traced '${letter}' beautifully!`}
          </Text>

          <View style={styles.badgeContainer}>
            <Text style={styles.badgeLetter}>{letter}</Text>
            <Text style={styles.badgeSub}>Mastered! 🏆</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.retryBtn} onPress={onClose}>
              <Text style={styles.retryText}>
                {language === 'mr' ? 'पुन्हा करा 🔄' : 'Practice Again 🔄'}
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
                  {language === 'mr' ? 'पुढचे अक्षर ➡️' : 'Next Letter ➡️'}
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
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#475569',
  },
  nextBtn: {
    flex: 1,
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  nextText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});

