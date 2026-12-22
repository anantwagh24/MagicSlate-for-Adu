import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DrawingCanvas from '../components/DrawingCanvas';
import ColorPicker, { CRAYON_COLORS } from '../components/ColorPicker';
import { speakText } from '../utils/speech';

export default function FreeDrawScreen({ onBack }) {
  const [selectedColor, setSelectedColor] = useState(CRAYON_COLORS[6].hex); // Pink
  const [strokeWidth, setStrokeWidth] = useState(16);
  const [isEraser, setIsEraser] = useState(false);
  const [clearTrigger, setClearTrigger] = useState(0);
  const [sparklesEnabled, setSparklesEnabled] = useState(false); // Plain style by default!

  const handleClear = () => {
    setClearTrigger((prev) => prev + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.screenTitle}>Magic Doodle Pad 🎨</Text>
          <Text style={styles.screenSubtitle}>Draw whatever you imagine!</Text>
        </View>

        <TouchableOpacity
          style={styles.soundButton}
          onPress={() => speakText('Great job drawing! Keep practicing!', 'en')}
        >
          <Ionicons name="sparkles" size={20} color="#8B5CF6" />
        </TouchableOpacity>
      </View>

      {/* Main Canvas */}
      <View style={styles.canvasContainer}>
        <DrawingCanvas
          templateText=""
          color={selectedColor}
          strokeWidth={strokeWidth}
          isEraser={isEraser}
          clearTrigger={clearTrigger}
          sparklesEnabled={sparklesEnabled}
        />
      </View>

      {/* Color and Tool Palette */}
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3E8FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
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
  titleContainer: {
    alignItems: 'center',
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#581C87',
  },
  screenSubtitle: {
    fontSize: 12,
    color: '#7E22CE',
    fontWeight: '600',
  },
  soundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#D8B4FE',
  },
  canvasContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  bottomControls: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});

