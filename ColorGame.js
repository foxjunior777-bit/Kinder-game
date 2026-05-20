import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLOR_DATA } from '../data';

export default function ColorGame({ onScore }) {
  const [question, setQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);

  function newRound() {
    const q = COLOR_DATA[Math.floor(Math.random() * COLOR_DATA.length)];
    const wrong = COLOR_DATA.filter(c => c.name !== q.name)
      .sort(() => Math.random() - 0.5).slice(0, 2);
    setOptions([q, ...wrong].sort(() => Math.random() - 0.5));
    setQuestion(q);
    setSelected(null);
    setCorrect(null);
  }

  useEffect(() => { newRound(); }, []);

  function pick(color) {
    if (selected) return;
    const isCorrect = color.name === question.name;
    setSelected(color.name);
    setCorrect(isCorrect);
    if (isCorrect) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onScore(10);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    setTimeout(newRound, 1400);
  }

  if (!question) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>สีไหนที่แสดงอยู่? 🎨</Text>

      {/* Color Circle */}
      <View style={[styles.circle, { backgroundColor: question.hex, shadowColor: question.hex }]}>
        <Text style={styles.circleEmoji}>{question.emoji}</Text>
      </View>

      {/* Options */}
      <View style={styles.options}>
        {options.map((color) => {
          let bg = 'white';
          let border = '#eee';
          let txtColor = '#333';
          if (selected === color.name) {
            bg = correct ? '#2ED573' : '#FF4757';
            border = bg;
            txtColor = 'white';
          }
          return (
            <TouchableOpacity
              key={color.name}
              onPress={() => pick(color)}
              style={[styles.optionBtn, { backgroundColor: bg, borderColor: border }]}
            >
              <Text style={styles.optionEmoji}>{color.emoji}</Text>
              <Text style={[styles.optionText, { color: txtColor }]}>{color.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selected && (
        <Text style={styles.result}>
          {correct ? '🌟 ถูกต้อง! เก่งมาก!' : `❌ คือสี${question.name} นะ!`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: 10 },
  hint: { fontSize: 16, color: '#888', marginBottom: 20 },
  circle: {
    width: 150, height: 150, borderRadius: 75,
    justifyContent: 'center', alignItems: 'center',
    elevation: 12, shadowOpacity: 0.5, shadowRadius: 20,
    marginBottom: 28,
  },
  circleEmoji: { fontSize: 60 },
  options: { flexDirection: 'row', gap: 12, flexWrap: 'wrap', justifyContent: 'center' },
  optionBtn: {
    borderWidth: 3, borderRadius: 20,
    paddingVertical: 16, paddingHorizontal: 22,
    alignItems: 'center', minWidth: 100,
    elevation: 4,
  },
  optionEmoji: { fontSize: 28 },
  optionText: { fontSize: 18, fontWeight: '800', marginTop: 4 },
  result: { marginTop: 20, fontSize: 20, fontWeight: '700', color: '#444' },
});
