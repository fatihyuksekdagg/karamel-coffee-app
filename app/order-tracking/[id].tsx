import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useOrderStore, OrderStatus } from '../../store/orderStore';
import { OrderStatusStepper } from '../../components/order/OrderStatusStepper';

const STATUS_STEPS: OrderStatus[] = ['received', 'preparing', 'ready', 'delivered'];

export default function OrderTracking() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { activeOrder, orderHistory, updateOrderStatus } = useOrderStore();

  const order = activeOrder ?? orderHistory.find(o => o.orderNo === id || o.id === id);
  const [currentStep, setCurrentStep] = useState(order ? STATUS_STEPS.indexOf(order.status) : 0);
  const [minutesLeft, setMinutesLeft] = useState(order?.estimatedMinutes ?? 10);
  const [canCancel, setCanCancel] = useState(true);

  useEffect(() => {
    const cancelTimer = setTimeout(() => setCanCancel(false), 120000);

    const progressTimer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 3) {
          const next = prev + 1;
          if (order) updateOrderStatus(order.id, STATUS_STEPS[next]);
          return next;
        }
        clearInterval(progressTimer);
        return prev;
      });
      setMinutesLeft(m => Math.max(0, m - 2));
    }, 8000);

    return () => { clearTimeout(cancelTimer); clearInterval(progressTimer); };
  }, []);

  if (!order) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={styles.emptyText}>Sipariş bulunamadı</Text>
        <Pressable onPress={() => router.back()}><Text style={styles.backLink}>← Geri Dön</Text></Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#F5ECD7" />
        </Pressable>
        <Text style={styles.headerTitle}>Sipariş Takip</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Countdown card */}
      <View style={styles.countdownCard}>
        <Text style={styles.countdown}>~{minutesLeft} dk</Text>
        <Text style={styles.statusLabel}>
          {currentStep === 0 && 'Siparişin Alındı'}
          {currentStep === 1 && 'Siparişin Hazırlanıyor'}
          {currentStep === 2 && 'Siparişin Hazır!'}
          {currentStep === 3 && 'Teslim Edildi 🎉'}
        </Text>
        <Text style={styles.orderNo}>Sipariş #{order.orderNo}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Status stepper */}
        <View style={styles.stepperCard}>
          <OrderStatusStepper
            currentStep={currentStep}
            timestamps={['Az önce', currentStep >= 1 ? 'Şu an' : null, null, null]}
          />
        </View>

        {/* Barista card */}
        {currentStep === 1 && (
          <View style={styles.baristaCard}>
            <View style={styles.baristaAvatar}>
              <Text style={styles.baristaEmoji}>👩‍🍳</Text>
            </View>
            <Text style={styles.baristaText}>Siparişini <Text style={{ fontFamily: 'DMSans_700Bold' }}>Elif</Text> hazırlıyor</Text>
          </View>
        )}

        {/* Store info */}
        <View style={styles.storeCard}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={32} color="#6B6B6B" />
            <Text style={styles.mapText}>Harita</Text>
          </View>
          <View style={styles.storeInfo}>
            <Text style={styles.storeName}>Karamel Kadıköy</Text>
            <Text style={styles.storeAddr}>Moda Cad. No:42, Kadıköy</Text>
            <Pressable style={styles.directionsBtn}>
              <Ionicons name="navigate-outline" size={16} color="#C4622D" />
              <Text style={styles.directionsBtnText}>Yol Tarifi Al</Text>
            </Pressable>
          </View>
        </View>

        {canCancel && currentStep < 2 && (
          <Pressable style={styles.cancelLink}>
            <Text style={styles.cancelText}>Siparişi İptal Et</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#2C1810' },
  headerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 18, color: '#F5ECD7' },
  countdownCard: { backgroundColor: '#2C1810', paddingHorizontal: 24, paddingBottom: 32, alignItems: 'center' },
  countdown: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 64, color: '#F5ECD7', lineHeight: 76 },
  statusLabel: { fontFamily: 'DMSans_500Medium', fontSize: 16, color: '#D4A96A', marginBottom: 8 },
  orderNo: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: 'rgba(245,236,215,0.5)' },
  stepperCard: { backgroundColor: '#FAF6EE', borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  baristaCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#FAF6EE', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  baristaAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#D4A96A22', alignItems: 'center', justifyContent: 'center' },
  baristaEmoji: { fontSize: 26 },
  baristaText: { fontFamily: 'DMSans_400Regular', fontSize: 15, color: '#2C1810', flex: 1 },
  storeCard: { flexDirection: 'row', gap: 14, backgroundColor: '#FAF6EE', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  mapPlaceholder: { width: 80, height: 80, borderRadius: 12, backgroundColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center' },
  mapText: { fontFamily: 'DMSans_400Regular', fontSize: 11, color: '#6B6B6B', marginTop: 4 },
  storeInfo: { flex: 1 },
  storeName: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810' },
  storeAddr: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', marginTop: 4, marginBottom: 10 },
  directionsBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  directionsBtnText: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#C4622D' },
  cancelLink: { alignItems: 'center', paddingVertical: 12 },
  cancelText: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#C0392B' },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: 16, color: '#6B6B6B', marginBottom: 16 },
  backLink: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#C4622D' },
});
