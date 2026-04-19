import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCartStore } from '../../store/cartStore';
import { CartItemCard } from '../../components/order/CartItem';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuthStore } from '../../store/authStore';

export default function Cart() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, toggleUsePoints, usePoints, setOrderNote, orderNote, total, itemCount } = useCartStore();
  const user = useAuthStore(s => s.user);

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const pointsDiscount = usePoints ? 8.5 : 0;
  const serviceFee = 5;

  if (items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sepetim</Text>
        </View>
        <EmptyState
          icon="cafe-outline"
          title="Sepetiniz boş"
          description="Favorilerinizi sepete ekleyerek siparişinize başlayın"
          actionLabel="Menüye Git"
          onAction={() => router.push('/(tabs)/menu')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sepetim</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{itemCount} ürün</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {items.map(item => (
          <CartItemCard
            key={item.id}
            item={item}
            onRemove={() => removeItem(item.id)}
            onQuantityChange={(qty) => updateQuantity(item.id, qty)}
          />
        ))}

        {/* Order note */}
        <View style={styles.noteBox}>
          <Text style={styles.noteLabel}>Sipariş Notu</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Özel istek veya allerji bilgisi..."
            placeholderTextColor="#6B6B6B"
            multiline
            value={orderNote}
            onChangeText={setOrderNote}
          />
        </View>

        {/* Points toggle */}
        {user && user.points > 0 && (
          <Pressable style={styles.pointsRow} onPress={toggleUsePoints}>
            <View>
              <Text style={styles.pointsTitle}>Puan Kullan</Text>
              <Text style={styles.pointsSub}>{user.points} Çekirdeğin var — ₺8.50 indirim</Text>
            </View>
            <View style={[styles.toggle, usePoints && styles.toggleOn]}>
              <View style={[styles.toggleThumb, usePoints && styles.toggleThumbOn]} />
            </View>
          </Pressable>
        )}

        {/* Price breakdown */}
        <View style={styles.priceBox}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Ara Toplam</Text>
            <Text style={styles.priceValue}>₺{subtotal.toFixed(0)}</Text>
          </View>
          {usePoints && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: '#7A8C6E' }]}>Çekirdek İndirimi</Text>
              <Text style={[styles.priceValue, { color: '#7A8C6E' }]}>-₺{pointsDiscount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Servis Ücreti</Text>
            <Text style={styles.priceValue}>₺{serviceFee.toFixed(0)}</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Toplam</Text>
            <Text style={styles.totalValue}>₺{total.toFixed(0)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button onPress={() => router.push('/checkout')} fullWidth size="lg">
          Ödemeye Geç — ₺{total.toFixed(0)}
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#FFFFFF' },
  headerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 28, color: '#2C1810' },
  badge: { backgroundColor: '#C4622D22', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#C4622D' },
  noteBox: { backgroundColor: '#FAF6EE', borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1.5, borderColor: '#E8DCC8' },
  noteLabel: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#2C1810', marginBottom: 8 },
  noteInput: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#1A1A1A', minHeight: 60 },
  pointsRow: { backgroundColor: '#FAF6EE', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, borderWidth: 1.5, borderColor: '#E8DCC8' },
  pointsTitle: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#2C1810' },
  pointsSub: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  toggle: { width: 48, height: 28, borderRadius: 14, backgroundColor: '#E8DCC8', padding: 2 },
  toggleOn: { backgroundColor: '#7A8C6E' },
  toggleThumb: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF' },
  toggleThumbOn: { transform: [{ translateX: 20 }] },
  priceBox: { backgroundColor: '#FAF6EE', borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  priceLabel: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B' },
  priceValue: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#2C1810' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E8DCC8', paddingTop: 10, marginTop: 4, marginBottom: 0 },
  totalLabel: { fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#2C1810' },
  totalValue: { fontFamily: 'DMSans_700Bold', fontSize: 18, color: '#C4622D' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', padding: 20, paddingBottom: 32, borderTopWidth: 1, borderTopColor: '#E8DCC8' },
});
