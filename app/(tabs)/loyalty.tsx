import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { StampCard } from '../../components/loyalty/StampCard';
import { TierBadge } from '../../components/loyalty/TierBadge';

const REWARDS = [
  { id: '1', emoji: '☕', name: 'Ücretsiz Kahve', points: 500, available: true },
  { id: '2', emoji: '🥐', name: 'Ücretsiz Kruvasan', points: 200, available: true },
  { id: '3', emoji: '🧇', name: 'Ücretsiz Waffle', points: 800, available: false },
  { id: '4', emoji: '🎁', name: 'Sürpriz Hediye', points: 1500, available: false },
];

const TRANSACTIONS = [
  { id: '1', date: '18 Nisan', desc: 'Signature Latte siparişi', points: +90, earn: true },
  { id: '2', date: '16 Nisan', desc: 'Ücretsiz Kruvasan kullanıldı', points: -200, earn: false },
  { id: '3', date: '12 Nisan', desc: 'Cold Brew siparişi', points: +100, earn: true },
  { id: '4', date: '10 Nisan', desc: 'Çekirdek Günleri 2x bonus', points: +90, earn: true },
  { id: '5', date: '5 Nisan', desc: 'Flat White siparişi', points: +95, earn: true },
];

export default function Loyalty() {
  const user = useAuthStore(s => s.user);
  const points = user?.points ?? 0;
  const stamps = user?.stamps ?? 0;
  const tier = user?.tier ?? 'bronze';

  const nextTierPoints = tier === 'bronze' ? 500 : tier === 'silver' ? 2000 : 5000;
  const progress = Math.min(points / nextTierPoints, 1);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Points header card */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.pointsNumber}>{points}</Text>
              <Text style={styles.pointsLabel}>Çekirdeğin</Text>
            </View>
            <TierBadge tier={tier} />
          </View>

          {/* Progress ring (simplified bar) */}
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {tier !== 'gold'
                ? `Altın üye olmana ${nextTierPoints - points} Çekirdek kaldı`
                : 'Tebrikler! En yüksek seviyedesin 🏆'}
            </Text>
          </View>
        </View>

        <View style={{ padding: 20 }}>
          {/* Stamp card */}
          <StampCard stamps={stamps} />

          {/* Tier benefits */}
          <View style={styles.tierCard}>
            <Text style={styles.cardTitle}>Üyelik Avantajları</Text>
            {[
              '☕ Her siparişte %10 Çekirdek puan',
              '🎂 Doğum günü sürprizi',
              '⚡ Öncelikli sipariş hakkı',
              '🎁 Özel üye kampanyaları',
            ].map((b, i) => (
              <Text key={i} style={styles.bulletItem}>{b}</Text>
            ))}
          </View>

          {/* Available rewards */}
          <Text style={styles.sectionTitle}>Kullanılabilir Ödüller</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 24 }}>
            {REWARDS.map(r => (
              <View key={r.id} style={[styles.rewardCard, !r.available && styles.rewardDisabled]}>
                <Text style={styles.rewardEmoji}>{r.emoji}</Text>
                <Text style={styles.rewardName}>{r.name}</Text>
                <Text style={styles.rewardPoints}>{r.points} ⭐</Text>
                <Pressable
                  style={[styles.rewardBtn, !r.available && styles.rewardBtnDisabled]}
                  disabled={!r.available || points < r.points}
                >
                  <Text style={[styles.rewardBtnText, !r.available && { color: '#6B6B6B' }]}>
                    {points >= r.points ? 'Kullan' : 'Yetersiz'}
                  </Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>

          {/* Transaction history */}
          <Text style={styles.sectionTitle}>İşlem Geçmişi</Text>
          {TRANSACTIONS.map(t => (
            <View key={t.id} style={styles.txRow}>
              <View style={[styles.txIcon, { backgroundColor: t.earn ? '#7A8C6E22' : '#C0392B22' }]}>
                <Ionicons name={t.earn ? 'arrow-up' : 'arrow-down'} size={16} color={t.earn ? '#7A8C6E' : '#C0392B'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.txDesc}>{t.desc}</Text>
                <Text style={styles.txDate}>{t.date}</Text>
              </View>
              <Text style={[styles.txPoints, { color: t.earn ? '#7A8C6E' : '#C0392B' }]}>
                {t.earn ? '+' : ''}{t.points} ⭐
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerCard: { backgroundColor: '#2C1810', padding: 24, paddingBottom: 28 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  pointsNumber: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 52, color: '#F5ECD7' },
  pointsLabel: { fontFamily: 'DMSans_400Regular', fontSize: 16, color: '#D4A96A', marginTop: -4 },
  progressSection: {},
  progressBar: { height: 8, backgroundColor: 'rgba(245,236,215,0.2)', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: '#C4622D', borderRadius: 4 },
  progressText: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#D4A96A' },
  cardTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 18, color: '#2C1810', marginBottom: 14 },
  tierCard: { backgroundColor: '#FAF6EE', borderRadius: 20, padding: 20, marginBottom: 24, borderWidth: 1.5, borderColor: '#E8DCC8' },
  bulletItem: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#2C1810', marginBottom: 8, lineHeight: 22 },
  sectionTitle: { fontFamily: 'DMSans_700Bold', fontSize: 17, color: '#2C1810', marginBottom: 14 },
  rewardCard: { width: 140, backgroundColor: '#FAF6EE', borderRadius: 16, padding: 16, marginRight: 12, alignItems: 'center', borderWidth: 1.5, borderColor: '#E8DCC8' },
  rewardDisabled: { opacity: 0.6 },
  rewardEmoji: { fontSize: 36, marginBottom: 10 },
  rewardName: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#2C1810', textAlign: 'center', marginBottom: 4 },
  rewardPoints: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginBottom: 12 },
  rewardBtn: { backgroundColor: '#C4622D', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  rewardBtnDisabled: { backgroundColor: '#E8DCC8' },
  rewardBtnText: { fontFamily: 'DMSans_700Bold', fontSize: 12, color: '#F5ECD7' },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E8DCC8' },
  txIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  txDesc: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#1A1A1A' },
  txDate: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  txPoints: { fontFamily: 'DMSans_700Bold', fontSize: 14 },
});
