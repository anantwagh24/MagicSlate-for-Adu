import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, PanResponder, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function DrawingCanvas({
  templateText,
  color = '#FF4081',
  strokeWidth = 16,
  isEraser = false,
  onStrokeDrawn,
  clearTrigger,
  sparklesEnabled = false, // Plain clean drawing by default!
}) {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const currentPathRef = useRef([]);
  const currentColorRef = useRef(color);
  const currentWidthRef = useRef(strokeWidth);
  const isEraserRef = useRef(isEraser);
  const sparklesEnabledRef = useRef(sparklesEnabled);

  useEffect(() => {
    currentColorRef.current = color;
  }, [color]);

  useEffect(() => {
    currentWidthRef.current = strokeWidth;
  }, [strokeWidth]);

  useEffect(() => {
    isEraserRef.current = isEraser;
  }, [isEraser]);

  useEffect(() => {
    sparklesEnabledRef.current = sparklesEnabled;
    if (!sparklesEnabled) {
      setSparkles([]);
    }
  }, [sparklesEnabled]);

  // Clear when trigger changes or letter changes
  useEffect(() => {
    setPaths([]);
    setCurrentPath([]);
    setSparkles([]);
  }, [clearTrigger, templateText]);

  const addSparkle = (x, y) => {
    if (!sparklesEnabledRef.current) return;
    const id = `${Date.now()}-${Math.random()}`;
    const size = Math.floor(Math.random() * 14) + 14;
    const icons = ['✨', '⭐', '🌟'];
    const icon = icons[Math.floor(Math.random() * icons.length)];

    setSparkles((prev) => [
      ...prev.slice(-6),
      { id, x: x - size / 2, y: y - size / 2, size, icon },
    ]);

    // Automatically remove sparkle after 500ms so it doesn't clutter the letter
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 500);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const newPoint = { x: locationX, y: locationY };
        currentPathRef.current = [newPoint];
        setCurrentPath([newPoint]);
        if (sparklesEnabledRef.current) {
          addSparkle(locationX, locationY);
        }
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        const newPoint = { x: locationX, y: locationY };
        currentPathRef.current = [...currentPathRef.current, newPoint];
        setCurrentPath([...currentPathRef.current]);

        if (sparklesEnabledRef.current && currentPathRef.current.length % 8 === 0) {
          addSparkle(locationX, locationY);
        }
      },
      onPanResponderRelease: () => {
        if (currentPathRef.current.length > 0) {
          const completedPath = {
            points: currentPathRef.current,
            color: isEraserRef.current ? '#FFFFFF' : currentColorRef.current,
            strokeWidth: isEraserRef.current ? currentWidthRef.current * 2 : currentWidthRef.current,
          };
          setPaths((prev) => [...prev, completedPath]);
          currentPathRef.current = [];
          setCurrentPath([]);
          if (onStrokeDrawn) {
            onStrokeDrawn();
          }
        }
      },
    })
  ).current;

  // Convert array of points to smooth SVG path
  const pointsToSvgPath = (points) => {
    if (!points || points.length === 0) return '';
    if (points.length === 1) {
      return `M ${points[0].x} ${points[0].y} L ${points[0].x + 0.1} ${points[0].y + 0.1}`;
    }
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  };

  // Dynamic large font size so letters & words fill the canvas and are easy to trace
  const getTemplateFontSize = (text) => {
    if (!text) return 285;
    const str = String(text);
    const lines = str.split('\n');
    // Count base characters (ignoring Devanagari matra/virama combining marks so 'कि'/'क्ष' stay large)
    const visualLen = (line) =>
      line.replace(/[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963\u094D]/g, '').length;
    const maxLineLen = Math.max(...lines.map(visualLen));

    // 3 or more lines (e.g. '21\nTWENTY-\nONE')
    if (lines.length >= 3) {
      if (maxLineLen <= 5) return 64;
      if (maxLineLen <= 8) return 52;
      return 44;
    }

    // Single letter/number/akshara
    if (lines.length === 1 && maxLineLen <= 1) return 270; // 'A', 'क', 'कि', '4'
    if (lines.length === 1 && maxLineLen === 2) return 215; // '10', '99', 'क्ष', 'अं'

    // 2 lines (e.g. '1\nONE', '2\nTWO', '10\nTEN') or 1-line multi-character
    if (maxLineLen <= 3) return lines.length > 1 ? 110 : 145; // '1\nONE', 'सेब'
    if (maxLineLen <= 4) return lines.length > 1 ? 95 : 120; // '4\nFOUR', 'कमल'
    if (maxLineLen <= 5) return lines.length > 1 ? 82 : 100; // '3\nTHREE', 'APPLE'
    if (maxLineLen <= 7) return lines.length > 1 ? 68 : 82; // '16\nSIXTEEN', '20\nTWENTY'
    return lines.length > 1 ? 52 : 62; // '17\nSEVENTEEN'
  };

const fontSize = getTemplateFontSize(templateText);
  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      {/* Background Guided Template Letter */}
      {templateText ? (
        <View style={styles.templateContainer} pointerEvents="none">
          <Text
            style={[
              styles.templateText,
              {
                fontSize,
                lineHeight: Math.round(fontSize * 1.2),
              },
            ]}
          >
            {templateText}
          </Text>
          <Text style={styles.guideHint}>Trace along the dotted letter!</Text>
        </View>
      ) : null}

      {/* SVG Canvas for finger drawing (Clean & crisp) */}
      <Svg style={StyleSheet.absoluteFill}>
        {paths.map((p, idx) => (
          <Path
            key={`path-${idx}`}
            d={pointsToSvgPath(p.points)}
            stroke={p.color}
            strokeWidth={p.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        ))}
        {currentPath.length > 0 && (
          <Path
            d={pointsToSvgPath(currentPath)}
            stroke={isEraser ? '#FFFFFF' : color}
            strokeWidth={isEraser ? strokeWidth * 2 : strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        )}
      </Svg>

      {/* Sparkles Overlay (only if enabled & temporary) */}
      {sparklesEnabled &&
        sparkles.map((s) => (
          <View
            key={s.id}
            pointerEvents="none"
            style={[styles.sparkle, { left: s.x, top: s.y }]}
          >
            <Text style={{ fontSize: s.size }}>{s.icon}</Text>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 4,
    borderColor: '#E0E7FF',
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  templateContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.28,
  },
  templateText: {
    fontWeight: '900',
    color: '#3B82F6',
    textAlign: 'center',
    letterSpacing: 2,
    textShadowColor: 'rgba(59, 130, 246, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  guideHint: {
    position: 'absolute',
    bottom: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#6366F1',
    letterSpacing: 0.5,
  },
  sparkle: {
    position: 'absolute',
  },
});
