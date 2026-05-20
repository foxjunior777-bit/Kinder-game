import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { ANIMAL_DATA } from '../data';

export default function AnimalGame({ onScore }) {
  const [current, setCurrent] = useState(0);
  const [showSound, setShowSound] = useState(false);
  const item = ANIMAL_DATA[current];

  function reveal() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowSound(true);
  }

  function next() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onScore(10);
    setShowSound(false);
    setCurrent((c) => (c + 1) % ANIMAL_DATA.length);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>แตะสัตว์เพื่อฟังเสียง! 🔊</Text>

      <TouchableOpacity onPress={reveal} activeOpacity={0.85}>
        <LinearGradient colors={['#ffecd2', '#fcb69f']} style={styles.card}>
          <Text style={styles.animalEmoji}>{item.emoji}</Text>
          <Text style={styles.animalName}>{item.name}</Text>
          {showSound && (
            <View style={styles.soundBubble}>
              <Text style={styles.soundText}>🔊 {item.sound}</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>

      {showSound && (
        <TouchableOpacity onPress={next} style={styles.nextBtn}>
          <LinearGradient colors={['#fcb69f', '#ffecd2']} style={styles.nextGrad}>
            <Text style={styles.nextText}>ถัดไป →</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}

      <View style={styles.dots}>
        {ANIMAL_DATA.map((_, i) => (
          <View key={i} style={[styles.dot, i === current && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: 10 },
  hint: { fontSize: 16, color: '#888', marginBottom: 16 },
  card: {
    width: 300, borderRadius: 32, padding: 36,
    alignItems: 'center', elevation: 8,
  },
  animalEmoji: { fontSize: 100 },
  animalName: { fontSize: 32, fontWeight: '900', color: '#5c4033', marginTop: 12 },
  soundBubble: {
    marginTop: 14, backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: 20, paddingVertical: 10, paddingHorizontal: 20,
  },
  soundText: { fontSize: 22, fontWeight: '700', color: '#f5576c' },
  nextBtn: { marginTop: 24 },
  nextGrad: { borderRadius: 50, paddingVertical: 14, paddingHorizontal: 40 },
  nextText: { color: '#5c4033', fontSize: 20, fontWeight: '800' },
  dots: { flexDirection: 'row', gap: 8, marginTop: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#ddd' },
  dotActive: { backgroundColor: '#fcb69f' },
});
