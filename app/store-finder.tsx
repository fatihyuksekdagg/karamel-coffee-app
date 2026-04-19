import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, FlatList, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { stores, Store } from '../data/stores';

const { height } = Dimensions.get('window');
const FEATURES: Record<string, { icon: string; label: string }> = {
  parking: { icon: '🅿️', label: 'Otopark' },
  wifi: { icon: '📶', label: 'WiFi' },
  seating: { icon: '🪑', label: 'Oturma' },
  accessible: { icon: '♿', label: 'Erişim' },
};

export default function StoreFinder() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedStore, setSelectedStore] = useState<Store>(stores[0]);

  const filtered = stores.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#2C1810' }}>
      {/* Map placeholder */}
      <View style={styles.mapArea}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#2C1810" />
        </Pressable>

        {/* Map visual placeholder */}
        <View style={styles.mapGrid}>
          {Array.from({ length: 80 }).map((_, i) => (
            <View key={i} style={styles.mapCell} />
          ))}
        </View>

        {/* Store markers */}
        {stores.map((store, i) => (
          <Pressable
            key={store.id}
            style={[styles.marker, { top: 80 + i * 40, left: 60 + (i % 3) * 100 }]}
            onPress={() => setSelectedStore(store)}
          >
            <Ionicons name="cafe" size={14} color="#F5ECD7" />
          </Pressable>
        ))}

        {/* Search bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color="#6B6B6B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Şube veya mahalle ara..."
            placeholderTextColor="#6B6B6B"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Bottom sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.sheetHandle} />

        {/* Selected store */}
        <View style={styles.featuredStore}>
          <View style={styles.storeHeader}>
            <View>
              <Text style={styles.storeName}>{selectedStore.name}</Text>
              <Text style={styles.storeAddr}>{selectedStore.address}</Text>
            </View>
            <View style={[styles.openBadge, !selectedStore.isOpen && styles.closedBadge]}>
              <Text style={[styles.openText, !selectedStore.isOpen && styles.closedText]}>
                {selectedStore.isOpen ? 'Açık' : 'Kapalı'}
              </Text>
            </View>
          </View>

          <View style={styles.storeMetaRow}>
            <Ionicons name="location-outline" size={14} color="#6B6B6B" />
            <Text style={styles.storeMeta}>{selectedStore.distance}</Text>
            <Ionicons name="time-outline" size={14} color="#6B6B6B" />
            <Text style={styles.storeMeta}>{selectedStore.hours}</Text>
          </View>

          <View style={styles.featuresRow}>
            {selectedStore.features.map(f => (
              <View key={f} style={styles.featureBadge}>
                <Text style={styles.featureIcon}>{FEATURES[f].icon}</Text>
                <Text style={styles.featureLabel}>{FEATURES[f].label}</Text>
              </View>
            ))}
          </View>

          <Pressable style={styles.orderBtn}>
            <Text style={styles.orderBtnText}>Bu Şubeden Sipariş Ver</Text>
          </Pressable>
        </View>

        {/* Other stores */}
        <Text style={styles.otherTitle}>Diğer Şubeler</Text>
        <FlatList
          data={filtered.filter(s => s.id !== selectedStore.id)}
          keyExtractor={s => s.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Pressable style={styles.storeRow} onPress={() => setSelectedStore(item)}>
              <View style={styles.storeIconWrap}>
                <Ionicons name="cafe-outline" size={20} color="#C4622D" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.storeRowName}>{item.name}</Text>
                <Text style={styles.storeRowDist}>{item.distance}</Text>
              </View>
              <View style={[styles.smallBadge, !item.isOpen && styles.smallBadgeClosed]}>
                <Text style={[styles.smallBadgeText, !item.isOpen && { color: '#C0392B' }]}>
                  {item.isOpen ? 'Açık' : 'Kapalı'}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#E8DCC8', position: 'relative', overflow: 'hidden' },
  backBtn: { position: 'absolute', top: 16, left: 16, zIndex: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: '#FAF6EE', alignItems: 'center', justifyContent: 'center' },
  mapGrid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row', flexWrap: 'wrap' },
  mapCell: { width: '10%', height: 50, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.08)' },
  marker: { position: 'absolute', width: 32, height: 32, borderRadius: 16, backgroundColor: '#C4622D', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  searchBar: { position: 'absolute', top: 16, left: 70, right: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, paddingHorizontal: 14, height: 44, gap: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  searchInput: { flex: 1, fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#1A1A1A' },
  bottomSheet: { backgroundColor: '#FAF6EE', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: height * 0.55 },
  sheetHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: '#E8DCC8', alignSelf: 'center', marginBottom: 20 },
  featuredStore: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, marginBottom: 16, borderWidth: 1.5, borderColor: '#E8DCC8' },
  storeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  storeName: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 17, color: '#2C1810' },
  storeAddr: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 3, maxWidth: 220 },
  openBadge: { backgroundColor: '#7A8C6E22', borderWidth: 1.5, borderColor: '#7A8C6E', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  closedBadge: { backgroundColor: '#C0392B22', borderColor: '#C0392B' },
  openText: { fontFamily: 'DMSans_700Bold', fontSize: 12, color: '#7A8C6E' },
  closedText: { color: '#C0392B' },
  storeMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
  storeMeta: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B' },
  featuresRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 14 },
  featureBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F5ECD7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  featureIcon: { fontSize: 13 },
  featureLabel: { fontFamily: 'DMSans_400Regular', fontSize: 11, color: '#2C1810' },
  orderBtn: { backgroundColor: '#C4622D', borderRadius: 14, height: 46, alignItems: 'center', justifyContent: 'center' },
  orderBtnText: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#F5ECD7' },
  otherTitle: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810', marginBottom: 12 },
  storeRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E8DCC8' },
  storeIconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#C4622D11', alignItems: 'center', justifyContent: 'center' },
  storeRowName: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#2C1810' },
  storeRowDist: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B' },
  smallBadge: { backgroundColor: '#7A8C6E22', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  smallBadgeClosed: { backgroundColor: '#C0392B22' },
  smallBadgeText: { fontFamily: 'DMSans_700Bold', fontSize: 11, color: '#7A8C6E' },
});
