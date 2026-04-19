import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { products } from '../../data/products';
import { ProductCard } from '../../components/product/ProductCard';

export default function Home() {
  const router = useRouter();
  const user = useAuthStore(s => s.user);
  const addItem = useCartStore(s => s.addItem);
  const [refreshing, setRefreshing] = React.useState(false);

  const firstName = user?.name.split(' ')[0] ?? 'Misafir';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar';

  const favoriteProducts = products.filter(p => p.category === 'kahve').slice(0, 4);
  const todayProducts = products.filter(p => p.category === 'soguk' || p.category === 'ozel').slice(0, 3);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  const quickAdd = (product: typeof products[0]) => {
    addItem(product, { size: product.sizes[0]?.label ?? '', temperature: 'Sıcak', milk: 'Normal', syrups: [], sugarLevel: '%50' });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable style={styles.locationRow}>
          <Ionicons name="location-outline" size={18} color="#C4622D" />
          <Text style={styles.locationText}>Kadıköy Şubesi</Text>
          <Ionicons name="chevron-down" size={14} color="#2C1810" />
        </Pressable>
        <Pressable style={styles.bellBtn}>
          <Ionicons name="notifications-outline" size={22} color="#2C1810" />
          <View style={styles.bellDot} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#C4622D" />}
      >
        {/* Greeting */}
        <View style={styles.greetSection}>
          <Text style={styles.greetText}>{greeting}, {firstName} ☕</Text>
          <Text style={styles.greetSub}>Bugün ne içmek istersin?</Text>
        </View>

        {/* Campaign Banners */}
        <Text style={styles.sectionTitle}>Kampanyalar</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 20 }}>
          {[
            { bg: '#C4622D', title: 'Hafta Sonu Özel', sub: 'Tüm içeceklerde %20 indirim!' },
            { bg: '#2C1810', title: 'Yeni: Fıstık Ezmeli', sub: 'Latte artık menümüzde 🥜' },
            { bg: '#7A8C6E', title: 'Çekirdek Günleri', sub: '2x puan kazan, daha hızlı ilerle ⭐' },
          ].map((banner, i) => (
            <Pressable key={i} style={[styles.banner, { backgroundColor: banner.bg }]}>
              <Text style={styles.bannerTitle}>{banner.title}</Text>
              <Text style={styles.bannerSub}>{banner.sub}</Text>
              <View style={styles.bannerCta}>
                <Text style={styles.bannerCtaText}>Keşfet →</Text>
              </View>
            </Pressable>
          ))}
          <View style={{ width: 20 }} />
        </ScrollView>

        {/* Favorites */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Favorilerin</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 20 }}>
          {favoriteProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onPress={() => router.push(`/product/${p.id}`)}
              onAddToCart={() => quickAdd(p)}
              variant="compact"
            />
          ))}
          <View style={{ width: 8 }} />
        </ScrollView>

        {/* Today's suggestions */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Bugünün Önerileri</Text>
        <View style={styles.gridRow}>
          {todayProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onPress={() => router.push(`/product/${p.id}`)}
              onAddToCart={() => quickAdd(p)}
              variant="grid"
            />
          ))}
        </View>

        {/* Event card */}
        <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Etkinlikler & Atölyeler</Text>
        <Pressable style={styles.eventCard}>
          <View style={styles.eventLeft}>
            <Text style={styles.eventEmoji}>🎨</Text>
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>Latte Art Atölyesi</Text>
            <Text style={styles.eventDate}>25 Mayıs, Cumartesi · 14:00</Text>
            <Text style={styles.eventMeta}>Kadıköy Şubesi · 12 katılımcı</Text>
          </View>
          <Pressable style={styles.eventBtn}>
            <Text style={styles.eventBtnText}>Bilet Al</Text>
          </Pressable>
        </Pressable>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: '#FFFFFF' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810' },
  bellBtn: { position: 'relative', padding: 4 },
  bellDot: { position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: 4, backgroundColor: '#C4622D' },
  greetSection: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 16, marginBottom: 8 },
  greetText: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 22, color: '#2C1810' },
  greetSub: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B', marginTop: 4 },
  sectionTitle: { fontFamily: 'DMSans_700Bold', fontSize: 17, color: '#2C1810', paddingHorizontal: 20, marginBottom: 12 },
  banner: { width: 270, height: 148, borderRadius: 18, padding: 20, marginRight: 12, justifyContent: 'space-between' },
  bannerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 18, color: '#F5ECD7' },
  bannerSub: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: 'rgba(245,236,215,0.8)', lineHeight: 20 },
  bannerCta: { alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14, backgroundColor: 'rgba(245,236,215,0.2)', borderWidth: 1, borderColor: 'rgba(245,236,215,0.4)' },
  bannerCtaText: { fontFamily: 'DMSans_700Bold', fontSize: 12, color: '#F5ECD7' },
  gridRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 15 },
  eventCard: { marginHorizontal: 20, backgroundColor: '#FAF6EE', borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1.5, borderColor: '#E8DCC8' },
  eventLeft: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#7A8C6E22', alignItems: 'center', justifyContent: 'center' },
  eventEmoji: { fontSize: 26 },
  eventInfo: { flex: 1 },
  eventTitle: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810' },
  eventDate: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', marginTop: 2 },
  eventMeta: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  eventBtn: { backgroundColor: '#7A8C6E', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  eventBtnText: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#FFFFFF' },
});
