import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { products, categories } from '../../data/products';
import { ProductCard } from '../../components/product/ProductCard';
import { useCartStore } from '../../store/cartStore';

export default function Menu() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const { addItem, itemCount, total } = useCartStore();

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  const quickAdd = (product: typeof products[0]) => {
    addItem(product, { size: product.sizes[0]?.label ?? '', temperature: 'Sıcak', milk: 'Normal', syrups: [], sugarLevel: '%50' });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menü</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#6B6B6B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Menüde ara..."
            placeholderTextColor="#6B6B6B"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color="#6B6B6B" />
            </Pressable>
          )}
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {categories.map(cat => (
            <Pressable
              key={cat.id}
              onPress={() => setActiveCategory(cat.id)}
              style={[styles.pill, activeCategory === cat.id && styles.pillActive]}
            >
              <Text style={[styles.pillText, activeCategory === cat.id && styles.pillTextActive]}>
                {cat.label}
              </Text>
            </Pressable>
          ))}
          <View style={{ width: 8 }} />
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 16, paddingBottom: itemCount > 0 ? 100 : 24 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item.id}`)}
            onAddToCart={() => quickAdd(item)}
            variant="list"
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>☕</Text>
            <Text style={styles.emptyText}>Ürün bulunamadı</Text>
          </View>
        }
      />

      {itemCount > 0 && (
        <Pressable style={styles.cartBar} onPress={() => router.push('/(tabs)/cart')}>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{itemCount}</Text>
          </View>
          <Text style={styles.cartBarText}>Sepete Git</Text>
          <Text style={styles.cartBarPrice}>₺{total.toFixed(0)}</Text>
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  headerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 28, color: '#2C1810', marginBottom: 14 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#F5ECD7', borderRadius: 12, paddingHorizontal: 14, height: 44,
  },
  searchInput: { flex: 1, fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#1A1A1A' },
  pill: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    borderWidth: 1.5, borderColor: '#E8DCC8', backgroundColor: 'transparent',
  },
  pillActive: { backgroundColor: '#C4622D', borderColor: '#C4622D' },
  pillText: { fontFamily: 'DMSans_500Medium', fontSize: 13, color: '#6B6B6B' },
  pillTextActive: { color: '#F5ECD7' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyEmoji: { fontSize: 60, marginBottom: 16 },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: 16, color: '#6B6B6B' },
  cartBar: {
    position: 'absolute', bottom: 90, left: 20, right: 20,
    backgroundColor: '#C4622D', borderRadius: 16, height: 56,
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, gap: 12,
  },
  cartBadge: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(245,236,215,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  cartBadgeText: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#F5ECD7' },
  cartBarText: { flex: 1, fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#F5ECD7' },
  cartBarPrice: { fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#F5ECD7' },
});
