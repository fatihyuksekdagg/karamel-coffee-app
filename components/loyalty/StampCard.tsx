import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StampCardProps {
  stamps: number;
  total?: number;
}

export const StampCard: React.FC<StampCardProps> = ({ stamps, total = 6 }) => (
  <View style={styles.card}>
    <Text style={styles.title}>Damga Kartım</Text>
    <Text style={styles.subtitle}>{total} damgada 1 kahve bedava!</Text>
    <View style={styles.grid}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[styles.slot, i < stamps && styles.slotFilled]}>
          <Ionicons
            name={i < stamps ? 'cafe' : 'cafe-outline'}
            size={24}
            color={i < stamps ? '#F5ECD7' : '#D4A96A'}
          />
        </View>
      ))}
    </View>
    <Text style={styles.progress}>{stamps}/{total} damga toplandı</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FAF6EE', borderRadius: 20, padding: 20,
    borderWidth: 1.5, borderColor: '#E8DCC8', marginBottom: 16,
  },
  title: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 18, color: '#2C1810', marginBottom: 4 },
  subtitle: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 14 },
  slot: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center',
  },
  slotFilled: { backgroundColor: '#C4622D' },
  progress: { fontFamily: 'DMSans_500Medium', fontSize: 13, color: '#6B6B6B', textAlign: 'center' },
});
