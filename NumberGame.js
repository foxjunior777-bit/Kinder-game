import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { NUMBER_DATA } from '../data';

export default function NumberGame({ onScore }) {
  const [current, setCurrent] = useState(0);
  const [counted, setCounted] = useState(false);
  const item = NUMBER_DATA[current];

  function handleCount() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCounted(true);
  }

  function next() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onScore(10);
    setCounted(false);
    setCurrent((c) => (c + 1) % NUMBER_DATA.length);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>นับสิ่งของ แล้วแตะตัวเลข! 🔢</Text>

      <LinearGradient colors={['#a8edea', '#fed6e3']} style={styles.card}>
        {/* Items */}
        <View style={styles.itemsRow}>
          {item.items.map((e, i) => (
            <Text key={i} style={styles.itemEmoji}>{e}</Text>
          ))}
        </View>

        {/* Big Number */}
        <TouchableOpacity onPress={handleCount}>
          <Text style={[styles.bigNum, counted && styles.bigNumCorrect]}>
            {item.num}
          </Text>
        </TouchableOpacity>

        {counted && (
          <Text style={styles.praise}>🎉 เก่งมาก! นับถูกต้องแล้ว!</Text>
        )}
      </LinearGradient>

      {counted && (
        <TouchableOpacity onPress={next} style={styles.nextBtn}>
          <LinearGradient colors={['#2ED573', '#17c0eb']} style={styles.nextGrad}>
            <Text style={styles.nextText}>ถัดไป →</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: 10 },
  hint: { fontSize: 16, color: '#888', marginBottom: 16 },
  card: {
    width: 300, borderRadius: 32, padding: 32,
    alignItems: 'center', elevation: 8,
  },
  itemsRow: {
    flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'center', gap: 10, minHeight: 80,
  },
  itemEmoji: { fontSize: 44 },
  bigNum: {
    fontSize: 100, fontWeight: '900', color: '#667eea',
    marginTop: 16, lineHeight: 110,
  },
  bigNumCorrect: { color: '#2ED573' },
  praise: { fontSize: 18, color: '#555', marginTop: 8, textAlign: 'center' },
  nextBtn: { marginTop: 24 },
  nextGrad: { borderRadius: 50, paddingVertical: 14, paddingHorizontal: 40 },
  nextText: { color: 'white', fontSize: 20, fontWeight: '800' },
});
