import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

import AlphabetGame from './src/games/AlphabetGame';
import NumberGame from './src/games/NumberGame';
import ColorGame from './src/games/ColorGame';
import AnimalGame from './src/games/AnimalGame';
import { GAMES } from './src/data';

export default function App() {
  const [activeGame, setActiveGame] = useState(null);
  const [score, setScore] = useState(0);

  function addScore(pts) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setScore((s) => s + pts);
  }

  function goHome() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveGame(null);
  }

  const currentGameInfo = GAMES.find((g) => g.id === activeGame);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />

      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        {activeGame && (
          <TouchableOpacity onPress={goHome} style={styles.backBtn}>
            <Text style={styles.backText}>← กลับ</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.headerEmoji}>🌈</Text>
        <Text style={styles.headerTitle}>เกมเรียนรู้เด็กอนุบาล</Text>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreText}>⭐ คะแนน: {score}</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        {!activeGame ? (
          <>
            <Text style={styles.subTitle}>เลือกหมวดที่อยากเรียน! 🎯</Text>
            <View style={styles.grid}>
              {GAMES.map((game) => (
                <TouchableOpacity
                  key={game.id}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    setActiveGame(game.id);
                  }}
                  activeOpacity={0.85}
                  style={styles.gameCardWrapper}
                >
                  <LinearGradient colors={game.colors} style={styles.gameCard}>
                    <Text style={styles.gameEmoji}>{game.emoji}</Text>
                    <Text style={styles.gameLabel}>{game.label}</Text>
                    <Text style={styles.gameSub}>{game.sub}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>

            {score > 0 && (
              <LinearGradient colors={['#667eea', '#764ba2']} style={styles.scoreboard}>
                <Text style={styles.scoreboardTitle}>🏆 คะแนนรวม</Text>
                <Text style={styles.scoreboardNum}>{score}</Text>
                <Text style={styles.stars}>
                  {'⭐'.repeat(Math.min(Math.floor(score / 10), 10))}
                </Text>
              </LinearGradient>
            )}
          </>
        ) : (
          <View style={styles.gameArea}>
            <Text style={styles.gameTitle}>
              {currentGameInfo?.emoji} {currentGameInfo?.sub}
            </Text>
            {activeGame === 'alphabet' && <AlphabetGame onScore={addScore} />}
            {activeGame === 'numbers' && <NumberGame onScore={addScore} />}
            {activeGame === 'colors' && <ColorGame onScore={addScore} />}
            {activeGame === 'animals' && <AnimalGame onScore={addScore} />}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f4ff' },
  header: {
    paddingTop: 16, paddingBottom: 28,
    paddingHorizontal: 20, alignItems: 'center',
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
    elevation: 10,
  },
  backBtn: {
    position: 'absolute', left: 16, top: 16,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 12, paddingVertical: 8, paddingHorizontal: 14,
  },
  backText: { color: 'white', fontSize: 16, fontWeight: '700' },
  headerEmoji: { fontSize: 36, marginBottom: 4 },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: '900', letterSpacing: 0.5 },
  scoreBadge: {
    marginTop: 10, backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 30, paddingVertical: 6, paddingHorizontal: 18,
  },
  scoreText: { color: 'white', fontSize: 17, fontWeight: '700' },
  content: { padding: 20, paddingBottom: 40 },
  subTitle: { textAlign: 'center', fontSize: 18, color: '#888', marginBottom: 20 },
  grid: {
    flexDirection: 'row', flexWrap: 'wrap',
    gap: 14, justifyContent: 'center',
  },
  gameCardWrapper: { width: '46%' },
  gameCard: {
    borderRadius: 28, padding: 24,
    alignItems: 'center', elevation: 8,
    shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 12,
  },
  gameEmoji: { fontSize: 48, marginBottom: 6 },
  gameLabel: { color: 'white', fontSize: 22, fontWeight: '900' },
  gameSub: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 4 },
  scoreboard: {
    marginTop: 28, borderRadius: 24, padding: 24,
    alignItems: 'center', elevation: 8,
  },
  scoreboardTitle: { color: 'white', fontSize: 22, fontWeight: '800' },
  scoreboardNum: { color: 'white', fontSize: 52, fontWeight: '900', lineHeight: 60 },
  stars: { fontSize: 20, marginTop: 4 },
  gameArea: { paddingTop: 8 },
  gameTitle: {
    textAlign: 'center', fontSize: 22, fontWeight: '800',
    color: '#555', marginBottom: 20,
  },
});
