import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AVATAR_OPTIONS } from '../utils/userProfile';

export default function ProfileModal({ visible, profile, onClose, onSave }) {
  const [name, setName] = useState(profile?.name || 'Little Champ');
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.avatar || 'girl1');

  useEffect(() => {
    if (visible && profile) {
      setName(profile.name || 'Little Champ');
      setSelectedAvatar(profile.avatar || 'girl1');
    }
  }, [visible, profile]);

  const handleSave = () => {
    const trimmed = name.trim() || 'Little Champ';
    onSave({ name: trimmed, avatar: selectedAvatar });
    onClose();
  };

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Learner Profile 🎒</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Nickname (Optional) ✏️</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Little Champ"
            placeholderTextColor="#94A3B8"
            maxLength={20}
            autoCapitalize="words"
          />
          <Text style={styles.privacyHint}>
            🔒 Stored only on this device. Optional &amp; never shared.
          </Text>

          <Text style={styles.label}>Choose your Avatar 🎨</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.avatarRow}
          >
            {AVATAR_OPTIONS.map((av) => {
              const isSelected = selectedAvatar === av.id;
              return (
                <TouchableOpacity
                  key={av.id}
                  style={[styles.avatarBtn, isSelected && styles.avatarBtnSelected]}
                  onPress={() => setSelectedAvatar(av.id)}
                >
                  {av.emoji === 'photo' ? (
                    <Image
                      source={require('../../assets/icon.png')}
                      style={styles.avatarImg}
                    />
                  ) : (
                    <Text style={styles.avatarEmoji}>{av.emoji}</Text>
                  )}
                  <Text style={[styles.avatarLabel, isSelected && styles.avatarLabelSelected]}>
                    {av.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.skipBtn} onPress={onClose}>
              <Text style={styles.skipBtnText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save &amp; Start ⭐</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1E1B4B',
  },
  closeBtn: {
    padding: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    color: '#475569',
    marginBottom: 8,
    marginTop: 10,
  },
  privacyHint: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 6,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  avatarRow: {
    gap: 12,
    paddingVertical: 8,
  },
  avatarBtn: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    minWidth: 70,
  },
  avatarBtnSelected: {
    borderColor: '#4F46E5',
    backgroundColor: '#EEF2FF',
    transform: [{ scale: 1.05 }],
  },
  avatarImg: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  avatarEmoji: {
    fontSize: 32,
  },
  avatarLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 4,
  },
  avatarLabelSelected: {
    color: '#4F46E5',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  skipBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  skipBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#475569',
  },
  saveBtn: {
    flex: 2,
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});

