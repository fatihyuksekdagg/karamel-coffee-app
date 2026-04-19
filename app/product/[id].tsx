import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { products } from '../../data/products';
import { useCartStore, CartCustomization } from '../../store/cartStore';
import { QuantityStepper } from '../../components/product/QuantityStepper';
import { Button } from '../../components/ui/Button';

const MILK_OPTIONS = ['Normal', 'Yulaf', 'Badem', 'Soya', 'Yok'];
const SYRUP_OPTIONS = ['Vanilla', 'Karamel', 'Fındık', 'Lavanta'];
const TEMP_OPTIONS = ['Sıcak', 'Ilık', 'Soğuk'];
const SUGAR_OPTIONS = ['%0', '%25', '%50', '%100'];

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const product = products.find(p => p.id === id);
  const addItem = useCartStore(s => s.addItem);

  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [size, setSize] = useState(product?.sizes[0]?.label ?? '');
  const [temperature, setTemperature] = useState('Sıcak');
  const [milk, setMilk] = useState('Normal');
  const [syrups, setSyrups] = useState<string[]>([]);
  const [sugarLevel, setSugarLevel] = useState('%50');
  const [allergenOpen, setAllergenOpen] = useState(false);
  const [adding, setAdding] = useState(false);

  if (!product) return null;

  const sizeAdd = product.sizes.find(s => s.label === size)?.priceAdd ?? 0;
  const milkAdd = ['Yulaf', 'Badem', 'Soya'].includes(milk) ? 10 : 0;
  const unitPrice = product.price + sizeAdd + milkAdd;
  const totalPrice = unitPrice * qty;

  const toggleSyrup = (s: string) => {
    setSyrups(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleAddToCart = async () => {
    setAdding(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const customization: CartCustomization = { size, temperature, milk, syrups, sugarLevel };
    for (let i = 0; i < qty; i++) addItem(product, customization);
    await new Promise(r => setTimeout(r, 600));
    setAdding(false);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FAF6EE' }} edges={['bottom']}>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: product.bgColor }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#F5ECD7" />
        </Pressable>
        <Pressable style={styles.likeBtn} onPress={() => setLiked(v => !v)}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? '#C0392B' : '#F5ECD7'} />
        </Pressable>
        <Text style={styles.heroEmoji}>{product.emoji}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
        {/* Product info */}
        <View style={styles.infoRow}>
          <View style={styles.catBadge}>
            <Text style={styles.catText}>{product.category.toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productDesc}>{product.description}</Text>
        <Text style={styles.basePrice}>₺{product.price}'dan başlayan fiyatlarla</Text>

        {product.customizable && (
          <>
            {/* Size */}
            {product.sizes.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Boyut</Text>
                <View style={styles.optRow}>
                  {product.sizes.map(s => (
                    <Pressable
                      key={s.label}
                      style={[styles.segmentBtn, size === s.label && styles.segmentBtnActive]}
                      onPress={() => setSize(s.label)}
                    >
                      <Text style={[styles.segmentText, size === s.label && styles.segmentTextActive]}>
                        {s.label}{s.priceAdd > 0 ? ` +₺${s.priceAdd}` : ''}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Temperature */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sıcaklık</Text>
              <View style={styles.optRow}>
                {TEMP_OPTIONS.map(t => (
                  <Pressable
                    key={t}
                    style={[styles.segmentBtn, temperature === t && styles.segmentBtnActive]}
                    onPress={() => setTemperature(t)}
                  >
                    <Text style={[styles.segmentText, temperature === t && styles.segmentTextActive]}>{t}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Milk */}
            {product.milkOptions.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Süt Seçimi</Text>
                <View style={styles.pillRow}>
                  {MILK_OPTIONS.filter(m => product.milkOptions.includes(m) || m === 'Normal' || m === 'Yok').map(m => (
                    <Pressable
                      key={m}
                      style={[styles.pill, milk === m && styles.pillActive]}
                      onPress={() => setMilk(m)}
                    >
                      <Text style={[styles.pillText, milk === m && styles.pillTextActive]}>
                        {m}{['Yulaf', 'Badem', 'Soya'].includes(m) ? ' +₺10' : ''}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Syrups */}
            {product.syrups.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Şurup (Çoklu Seçim)</Text>
                <View style={styles.pillRow}>
                  {SYRUP_OPTIONS.filter(s => product.syrups.includes(s)).map(s => (
                    <Pressable
                      key={s}
                      style={[styles.pill, syrups.includes(s) && styles.pillActive]}
                      onPress={() => toggleSyrup(s)}
                    >
                      <Text style={[styles.pillText, syrups.includes(s) && styles.pillTextActive]}>{s}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Sugar */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Şeker Seviyesi</Text>
              <View style={styles.optRow}>
                {SUGAR_OPTIONS.map(s => (
                  <Pressable
                    key={s}
                    style={[styles.segmentBtn, sugarLevel === s && styles.segmentBtnActive]}
                    onPress={() => setSugarLevel(s)}
                  >
                    <Text style={[styles.segmentText, sugarLevel === s && styles.segmentTextActive]}>{s}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        )}

        {/* Allergen */}
        <Pressable style={styles.allergenRow} onPress={() => setAllergenOpen(v => !v)}>
          <Ionicons name="information-circle-outline" size={20} color="#6B6B6B" />
          <Text style={styles.allergenLabel}>Alerji Bilgisi</Text>
          <Ionicons name={allergenOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#6B6B6B" />
        </Pressable>
        {allergenOpen && (
          <View style={styles.allergenContent}>
            <Text style={styles.allergenText}>
              Bu ürün gluten, süt ve fındık içerebilir. Alerjiniz varsa lütfen sipariş notuna ekleyin veya şubemizi arayın.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Sticky bottom */}
      <View style={styles.stickyBottom}>
        <QuantityStepper value={qty} onDecrement={() => setQty(v => Math.max(1, v - 1))} onIncrement={() => setQty(v => v + 1)} />
        <View style={{ flex: 1 }}>
        <Button onPress={handleAddToCart} loading={adding} size="lg" fullWidth>
          Sepete Ekle — ₺{totalPrice.toFixed(0)}
        </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: { height: 320, alignItems: 'center', justifyContent: 'center' },
  backBtn: { position: 'absolute', top: 52, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  likeBtn: { position: 'absolute', top: 52, right: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 90 },
  infoRow: { flexDirection: 'row', marginBottom: 8 },
  catBadge: { backgroundColor: '#C4622D22', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  catText: { fontFamily: 'DMSans_700Bold', fontSize: 11, color: '#C4622D', letterSpacing: 1 },
  productName: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 26, color: '#2C1810', marginBottom: 8, lineHeight: 34 },
  productDesc: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B', lineHeight: 22, marginBottom: 8 },
  basePrice: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#C4622D', marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionTitle: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#2C1810', marginBottom: 12 },
  optRow: { flexDirection: 'row', gap: 8 },
  segmentBtn: { flex: 1, height: 42, borderRadius: 10, borderWidth: 1.5, borderColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAF6EE' },
  segmentBtnActive: { backgroundColor: '#C4622D', borderColor: '#C4622D' },
  segmentText: { fontFamily: 'DMSans_500Medium', fontSize: 13, color: '#6B6B6B' },
  segmentTextActive: { color: '#F5ECD7' },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#E8DCC8', backgroundColor: '#FAF6EE' },
  pillActive: { backgroundColor: '#C4622D', borderColor: '#C4622D' },
  pillText: { fontFamily: 'DMSans_500Medium', fontSize: 13, color: '#6B6B6B' },
  pillTextActive: { color: '#F5ECD7' },
  allergenRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#E8DCC8' },
  allergenLabel: { flex: 1, fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#6B6B6B' },
  allergenContent: { backgroundColor: '#F5ECD7', borderRadius: 10, padding: 14, marginBottom: 12 },
  allergenText: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', lineHeight: 20 },
  stickyBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', gap: 16, padding: 20, paddingBottom: 32, borderTopWidth: 1, borderTopColor: '#E8DCC8' },
});
