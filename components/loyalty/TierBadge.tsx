import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TierBadgeProps {
  tier: 'bronze' | 'silver' | 'gold';
}

const tierConfig = {
  bronze: { label: 'Bronz Üye', color: '#8B5E3C', bg: '#D4A96A22', emoji: '🥉' },
  silver: { label: 'Gümüş Üye', color: '#6B6B6B', bg: '#6B6B6B22', emoji: '🥈' },
  gold: { label: 'Altın Üye', color: '#C4622D', bg: '#C4622D22', emoji: '🥇' },
};

export const TierBadge: React.FC<TierBadgeProps> = ({ tier }) => {
  const config = tierConfig[tier];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg, borderColor: config.color }]}>
      <Text style={styles.emoji}>{config.emoji}</Text>
      <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5,
  },
  emoji: { fontSize: 16 },
  label: { fontFamily: 'DMSans_700Bold', fontSize: 13 },
});
