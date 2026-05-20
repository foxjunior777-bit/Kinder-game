import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { ALPHABET_DATA } from '../data';

export default function AlphabetGame({ onScore }) {
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const scaleAnim = new Animated.Value(1);
  const item = ALPHABET_DATA[current];

  function reveal() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1.05, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    setRevealed(true);
  }

  function next() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onScore(10);
    setRevealed(false);
    setCurrent((c) => (c + 1) % ALPHABET_DATA.length);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>แตะตัวอักษรเพื่อดูคำ! 👆</Text>

      <TouchableOpacity onPress={reveal} activeOpacity={0.9}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <LinearGradient
            colors={revealed ? ['#667eea', '#764ba2'] : ['#f5576c', '#f093fb']}
            style={styles.card}
          >
            <Text style={styles.letter}>{item.letter}</Text>
            {revealed && (
              <View style={styles.revealBox}>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <Text style={styles.word}>{item.word}</Text>
                <Text style={styles.phonetic}>{item.sound}</Text>
              </View>
            )}
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>

      {revealed && (
        <TouchableOpacity onPress={next} style={styles.nextBtn}>
          <LinearGradient colors={['#f9ca24', '#f0932b']} style={styles.nextGrad}>
            <Text style={styles.nextText}>ถัดไป →</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Dots */}
      <View style={styles.dots}>
        {ALPHABET_DATA.map((_, i) => (
          <View key={i} style={[styles.dot, i === current && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: 10 },
  hint: { fontSize: 16, color: '#888', fontFamily: 'System', marginBottom: 16 },
  card: {
    width: 300, borderRadius: 32, padding: 40,
    alignItems: 'center', elevation: 10,
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 20,
  },
  letter: { fontSize: 100, color: 'white', fontWeight: '900' },
  revealBox: { alignItems: 'center', marginTop: 16 },
  emoji: { fontSize: 60 },
  word: { fontSize: 28, color: 'white', fontWeight: '800', marginTop: 8 },
  phonetic: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  nextBtn: { marginTop: 24 },
  nextGrad: { borderRadius: 50, paddingVertical: 14, paddingHorizontal: 40 },
  nextText: { color: 'white', fontSize: 20, fontWeight: '800' },
  dots: { flexDirection: 'row', gap: 8, marginTop: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#ddd' },
  dotActive: { backgroundColor: '#f5576c' },
});
