import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const CRAYON_COLORS = [
  { name: 'Red', hex: '#EF4444' },
  { name: 'Orange', hex: '#F97316' },
  { name: 'Yellow', hex: '#EAB308' },
  { name: 'Green', hex: '#22C55E' },
  { name: 'Sky Blue', hex: '#0EA5E9' },
  { name: 'Indigo', hex: '#6366F1' },
  { name: 'Purple', hex: '#A855F7' },
  { name: 'Pink', hex: '#EC4899' },
  { name: 'Brown', hex: '#854D0E' },
  { name: 'Teal', hex: '#14B8A6' },
  { name: 'Dark', hex: '#1E293B' },
];

export default function ColorPicker({
  selectedColor,
  onSelectColor,
  isEraser,
  onToggleEraser,
  onClear,
  strokeWidth,
  onChangeStrokeWidth,
  sparklesEnabled = false,
  onToggleSparkles,
}) {
  return (
    <View style={styles.container}>
      {/* Colors Row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CRAYON_COLORS.map((c) => {
          const isSelected = !isEraser && selectedColor === c.hex;
          return (
            <TouchableOpacity
              key={c.hex}
              activeOpacity={0.8}
              onPress={() => onSelectColor(c.hex)}
              style={[
                styles.colorCircle,
                { backgroundColor: c.hex },
                isSelected && styles.colorCircleSelected,
              ]}
            >
              {isSelected && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Tools Row: Stroke Sizes, Style Toggle (Plain / Stars), Eraser, Clear */}
      <View style={styles.toolsRow}>
        {/* Brush Size Picker */}
        <View style={styles.sizeSelector}>
          {[10, 16, 24].map((size) => (
            <TouchableOpacity
              key={size}
              onPress={() => onChangeStrokeWidth(size)}
              style={[
                styles.sizeBtn,
                strokeWidth === size && styles.sizeBtnActive,
              ]}
            >
              <View
                style={[
                  styles.sizeDot,
                  {
                    width: size / 1.3,
                    height: size / 1.3,
                    borderRadius: size / 2,
                    backgroundColor: strokeWidth === size ? '#4F46E5' : '#94A3B8',
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Action Tools */}
        <View style={styles.actionsGroup}>
          {/* Plain / Stars Style Customization Toggle */}
          {onToggleSparkles && (
            <TouchableOpacity
              style={[styles.toolBtn, sparklesEnabled && styles.sparkleBtnActive]}
              onPress={onToggleSparkles}
            >
              <Ionicons
                name={sparklesEnabled ? 'sparkles' : 'pencil'}
                size={16}
                color={sparklesEnabled ? '#D97706' : '#475569'}
              />
              <Text
                style={[
                  styles.toolBtnText,
                  sparklesEnabled && styles.sparkleBtnTextActive,
                ]}
              >
                {sparklesEnabled ? 'Stars ✨' : 'Plain ✏️'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Eraser */}
          <TouchableOpacity
            style={[styles.toolBtn, isEraser && styles.toolBtnActive]}
            onPress={onToggleEraser}
          >
            <Ionicons
              name={isEraser ? 'color-wand' : 'color-wand-outline'}
              size={16}
              color={isEraser ? '#FFFFFF' : '#475569'}
            />
            <Text style={[styles.toolBtnText, isEraser && styles.toolBtnTextActive]}>
              {isEraser ? 'Drawing' : 'Eraser'}
            </Text>
          </TouchableOpacity>

          {/* Clear */}
          <TouchableOpacity style={styles.clearBtn} onPress={onClear}>
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
            <Text style={styles.clearBtnText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  scrollContent: {
    paddingVertical: 4,
    alignItems: 'center',
    gap: 10,
  },
  colorCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  colorCircleSelected: {
    borderColor: '#1E293B',
    transform: [{ scale: 1.15 }],
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  toolsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  sizeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sizeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EDF2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeBtnActive: {
    backgroundColor: '#EEF2FF',
    borderWidth: 2,
    borderColor: '#6366F1',
  },
  sizeDot: {},
  actionsGroup: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    gap: 4,
  },
  toolBtnActive: {
    backgroundColor: '#EC4899',
  },
  sparkleBtnActive: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
  },
  sparkleBtnTextActive: {
    color: '#B45309',
  },
  toolBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  toolBtnTextActive: {
    color: '#FFFFFF',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    gap: 4,
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EF4444',
  },
});
