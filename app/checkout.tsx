import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';

type Step = 1 | 2 | 3;
type DeliveryMethod = 'pickup' | 'table';

const BRANCHES = ['Kadıköy', 'Beşiktaş', 'Şişli', 'Ümraniye', 'Bağcılar'];
const CARDS = [
  { id: '1', label: '•••• 4242', type: 'Visa' },
  { id: '2', label: '•••• 8833', type: 'Mastercard' },
];

export default function Checkout() {
  const router = useRouter();
  const { items, total, usePoints, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();
  const { user } = useAuthStore();

  const [step, setStep] = useState<Step>(1);
  const [delivery, setDelivery] = useState<DeliveryMethod>('pickup');
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [tableNo, setTableNo] = useState('');
  const [note, setNote] = useState('');
  const [selectedCard, setSelectedCard] = useState(CARDS[0].id);
  const [pointsToggle, setPointsToggle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderNo, setOrderNo] = useState('');

  const checkScale = useSharedValue(0);
  const checkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }] }));

  const handleConfirm = async () => {
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    await new Promise(r => setTimeout(r, 1200));
    const card = CARDS.find(c => c.id === selectedCard);
    const order = createOrder(items, total, delivery, {
      tableNumber: delivery === 'table' ? tableNo : undefined,
      branchId: delivery === 'pickup' ? branch : undefined,
      paymentMethod: card?.label ?? 'Kart',
    });
    clearCart();
    setOrderNo(order.orderNo);
    setLoading(false);
    setSuccess(true);
    checkScale.value = withSpring(1, { damping: 10, stiffness: 120 });
  };

  if (success) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <Animated.View style={[styles.successCircle, checkStyle]}>
          <Ionicons name="checkmark" size={60} color="#F5ECD7" />
        </Animated.View>
        <Text style={styles.successTitle}>Siparişin Alındı! 🎉</Text>
        <Text style={styles.successOrderNo}>{orderNo}</Text>
        <Text style={styles.successEta}>Tahmini süre: 10–12 dakika</Text>
        <View style={{ width: '100%', gap: 12, marginTop: 32 }}>
          <Button onPress={() => router.push(`/order-tracking/${orderNo}`)} fullWidth size="lg" variant="secondary">
            Siparişini Takip Et
          </Button>
          <Button onPress={() => router.replace('/(tabs)')} fullWidth size="lg" variant="ghost">
            Ana Sayfaya Dön
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  const StepIndicator = () => (
    <View style={styles.stepRow}>
      {[1, 2, 3].map(s => (
        <React.Fragment key={s}>
          <View style={[styles.stepDot, step >= s && styles.stepDotActive]}>
            <Text style={[styles.stepNum, step >= s && styles.stepNumActive]}>{s}</Text>
          </View>
          {s < 3 && <View style={[styles.stepLine, step > s && styles.stepLineActive]} />}
        </React.Fragment>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <View style={styles.header}>
        <Pressable onPress={() => step > 1 ? setStep(s => (s - 1) as Step) : router.back()}>
          <Ionicons name="arrow-back" size={22} color="#2C1810" />
        </Pressable>
        <Text style={styles.headerTitle}>Ödeme</Text>
        <View style={{ width: 22 }} />
      </View>

      <StepIndicator />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* STEP 1 */}
        {step === 1 && (
          <View>
            <Text style={styles.stepTitle}>Teslimat Yöntemi</Text>
            {[
              { key: 'pickup', emoji: '🏃', label: 'Hazır Al', desc: 'Şubeden gel, sıra beklemeden al' },
              { key: 'table', emoji: '🪑', label: 'Masa Servisi', desc: 'Yerine otur, biz getirelim' },
            ].map(opt => (
              <Pressable
                key={opt.key}
                style={[styles.deliveryCard, delivery === opt.key && styles.deliveryCardActive]}
                onPress={() => setDelivery(opt.key as DeliveryMethod)}
              >
                <Text style={styles.deliveryEmoji}>{opt.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.deliveryLabel}>{opt.label}</Text>
                  <Text style={styles.deliveryDesc}>{opt.desc}</Text>
                </View>
                {delivery === opt.key && <Ionicons name="checkmark-circle" size={22} color="#C4622D" />}
              </Pressable>
            ))}

            {delivery === 'pickup' && (
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Şube Seç</Text>
                {BRANCHES.map(b => (
                  <Pressable key={b} style={[styles.branchRow, branch === b && styles.branchRowActive]} onPress={() => setBranch(b)}>
                    <Ionicons name="storefront-outline" size={18} color={branch === b ? '#C4622D' : '#6B6B6B'} />
                    <Text style={[styles.branchText, branch === b && styles.branchTextActive]}>Karamel {b}</Text>
                    {branch === b && <Ionicons name="checkmark" size={16} color="#C4622D" />}
                  </Pressable>
                ))}
              </View>
            )}

            {delivery === 'table' && (
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Masa Numaranız</Text>
                <TextInput
                  style={styles.tableInput}
                  placeholder="Örn: 7"
                  placeholderTextColor="#6B6B6B"
                  value={tableNo}
                  onChangeText={setTableNo}
                  keyboardType="numeric"
                />
              </View>
            )}

            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Sipariş Notu</Text>
              <TextInput
                style={[styles.tableInput, { height: 80 }]}
                placeholder="Özel istek..."
                placeholderTextColor="#6B6B6B"
                value={note}
                onChangeText={setNote}
                multiline
              />
            </View>
          </View>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <View>
            <Text style={styles.stepTitle}>Ödeme Yöntemi</Text>
            {CARDS.map(card => (
              <Pressable
                key={card.id}
                style={[styles.cardRow, selectedCard === card.id && styles.cardRowActive]}
                onPress={() => setSelectedCard(card.id)}
              >
                <Ionicons name="card-outline" size={22} color={selectedCard === card.id ? '#C4622D' : '#6B6B6B'} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardLabel}>{card.label}</Text>
                  <Text style={styles.cardType}>{card.type}</Text>
                </View>
                <View style={[styles.radioOuter, selectedCard === card.id && styles.radioOuterActive]}>
                  {selectedCard === card.id && <View style={styles.radioInner} />}
                </View>
              </Pressable>
            ))}
            <Pressable style={styles.addCardRow}>
              <Ionicons name="add-circle-outline" size={20} color="#C4622D" />
              <Text style={styles.addCardText}>Yeni Kart Ekle</Text>
            </Pressable>

            <View style={styles.quickPay}>
              <Pressable style={styles.quickPayBtn}>
                <Ionicons name={Platform.OS === 'ios' ? 'logo-apple' : 'logo-google'} size={20} color="#1A1A1A" />
                <Text style={styles.quickPayText}>{Platform.OS === 'ios' ? 'Apple Pay' : 'Google Pay'}</Text>
              </Pressable>
            </View>

            {user && (
              <Pressable style={styles.pointsToggleRow} onPress={() => setPointsToggle(v => !v)}>
                <View>
                  <Text style={styles.pointsToggleTitle}>Puan Kullan</Text>
                  <Text style={styles.pointsToggleSub}>{user.points} Çekirdeğin var — ₺8.50 indirim</Text>
                </View>
                <View style={[styles.toggle, pointsToggle && styles.toggleOn]}>
                  <View style={[styles.toggleThumb, pointsToggle && styles.toggleThumbOn]} />
                </View>
              </Pressable>
            )}

            <View style={styles.priceBox}>
              <View style={styles.priceRow}><Text style={styles.priceLabel}>Ara Toplam</Text><Text style={styles.priceVal}>₺{(total - 5).toFixed(0)}</Text></View>
              {pointsToggle && <View style={styles.priceRow}><Text style={[styles.priceLabel, { color: '#7A8C6E' }]}>Puan İndirimi</Text><Text style={[styles.priceVal, { color: '#7A8C6E' }]}>-₺8.50</Text></View>}
              <View style={styles.priceRow}><Text style={styles.priceLabel}>Servis Ücreti</Text><Text style={styles.priceVal}>₺5</Text></View>
              <View style={[styles.priceRow, { borderTopWidth: 1, borderTopColor: '#E8DCC8', paddingTop: 10 }]}>
                <Text style={styles.totalLabel}>Toplam</Text>
                <Text style={styles.totalVal}>₺{(total - (pointsToggle ? 8.5 : 0)).toFixed(0)}</Text>
              </View>
            </View>
          </View>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <View>
            <Text style={styles.stepTitle}>Sipariş Özeti</Text>
            {items.map(item => (
              <View key={item.id} style={styles.summaryItem}>
                <Text style={styles.summaryEmoji}>{item.product.emoji}</Text>
                <Text style={styles.summaryName}>{item.product.name} x{item.quantity}</Text>
                <Text style={styles.summaryPrice}>₺{(item.unitPrice * item.quantity).toFixed(0)}</Text>
              </View>
            ))}
            <View style={styles.summaryMeta}>
              <Text style={styles.metaLabel}>Teslimat</Text>
              <Text style={styles.metaValue}>{delivery === 'pickup' ? `Hazır Al · ${branch}` : `Masa Servisi · Masa ${tableNo}`}</Text>
            </View>
            <View style={styles.summaryMeta}>
              <Text style={styles.metaLabel}>Ödeme</Text>
              <Text style={styles.metaValue}>{CARDS.find(c => c.id === selectedCard)?.label} {CARDS.find(c => c.id === selectedCard)?.type}</Text>
            </View>
            <View style={[styles.summaryMeta, { borderBottomWidth: 0 }]}>
              <Text style={styles.totalLabel}>Toplam</Text>
              <Text style={styles.totalVal}>₺{total.toFixed(0)}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step < 3 ? (
          <Button onPress={() => setStep(s => (s + 1) as Step)} fullWidth size="lg">
            Devam Et →
          </Button>
        ) : (
          <Button onPress={handleConfirm} loading={loading} fullWidth size="lg">
            Siparişi Onayla — ₺{total.toFixed(0)}
          </Button>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#FFFFFF' },
  headerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 20, color: '#2C1810' },
  stepRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, backgroundColor: '#FFFFFF', gap: 0 },
  stepDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center' },
  stepDotActive: { backgroundColor: '#C4622D' },
  stepNum: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#6B6B6B' },
  stepNumActive: { color: '#F5ECD7' },
  stepLine: { flex: 1, height: 2, backgroundColor: '#E8DCC8', maxWidth: 60 },
  stepLineActive: { backgroundColor: '#C4622D' },
  stepTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 22, color: '#2C1810', marginBottom: 20 },
  deliveryCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: 16, borderWidth: 2, borderColor: '#E8DCC8', backgroundColor: '#FAF6EE', marginBottom: 12 },
  deliveryCardActive: { borderColor: '#C4622D', backgroundColor: '#C4622D11' },
  deliveryEmoji: { fontSize: 32 },
  deliveryLabel: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810' },
  deliveryDesc: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', marginTop: 2 },
  inputSection: { marginTop: 20 },
  inputLabel: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#2C1810', marginBottom: 10 },
  branchRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, backgroundColor: '#FAF6EE', borderWidth: 1.5, borderColor: '#E8DCC8', marginBottom: 8 },
  branchRowActive: { borderColor: '#C4622D', backgroundColor: '#C4622D11' },
  branchText: { flex: 1, fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#6B6B6B' },
  branchTextActive: { color: '#C4622D', fontFamily: 'DMSans_700Bold' },
  tableInput: { backgroundColor: '#FAF6EE', borderRadius: 12, borderWidth: 1.5, borderColor: '#E8DCC8', padding: 14, fontFamily: 'DMSans_400Regular', fontSize: 15, color: '#1A1A1A' },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14, borderWidth: 1.5, borderColor: '#E8DCC8', backgroundColor: '#FAF6EE', marginBottom: 10 },
  cardRowActive: { borderColor: '#C4622D' },
  cardLabel: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#1A1A1A' },
  cardType: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center' },
  radioOuterActive: { borderColor: '#C4622D' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#C4622D' },
  addCardRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14 },
  addCardText: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#C4622D' },
  quickPay: { marginTop: 8, marginBottom: 16 },
  quickPayBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 48, borderRadius: 12, borderWidth: 1.5, borderColor: '#E8DCC8', backgroundColor: '#FFFFFF' },
  quickPayText: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#1A1A1A' },
  pointsToggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#FAF6EE', borderRadius: 14, borderWidth: 1.5, borderColor: '#E8DCC8', marginBottom: 16 },
  pointsToggleTitle: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#2C1810' },
  pointsToggleSub: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  toggle: { width: 48, height: 28, borderRadius: 14, backgroundColor: '#E8DCC8', padding: 2 },
  toggleOn: { backgroundColor: '#7A8C6E' },
  toggleThumb: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF' },
  toggleThumbOn: { transform: [{ translateX: 20 }] },
  priceBox: { backgroundColor: '#FAF6EE', borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  priceLabel: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B' },
  priceVal: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#2C1810' },
  totalLabel: { fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#2C1810' },
  totalVal: { fontFamily: 'DMSans_700Bold', fontSize: 18, color: '#C4622D' },
  summaryItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#E8DCC8' },
  summaryEmoji: { fontSize: 24 },
  summaryName: { flex: 1, fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#1A1A1A' },
  summaryPrice: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#C4622D' },
  summaryMeta: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E8DCC8' },
  metaLabel: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B' },
  metaValue: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#2C1810' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', padding: 20, paddingBottom: 36, borderTopWidth: 1, borderTopColor: '#E8DCC8' },
  successCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#7A8C6E', alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  successTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 28, color: '#2C1810', textAlign: 'center', marginBottom: 12 },
  successOrderNo: { fontFamily: 'DMSans_700Bold', fontSize: 18, color: '#C4622D', marginBottom: 8 },
  successEta: { fontFamily: 'DMSans_400Regular', fontSize: 15, color: '#6B6B6B' },
});
