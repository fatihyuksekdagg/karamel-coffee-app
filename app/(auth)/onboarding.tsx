import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Pressable, Dimensions, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Button } from '../../components/ui/Button';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    key: '1', bg: '#F5ECD7', iconColor: '#C4622D',
    icon: 'options-outline' as const,
    title: 'Kahveni Kişiselleştir',
    desc: 'Sütünden şekerine, boyutundan şurubuna kadar kahveni tam istediğin gibi özelleştir.',
  },
  {
    key: '2', bg: '#FAF6EE', iconColor: '#D4A96A',
    icon: 'star-outline' as const,
    title: 'Puan Kazan, Ödül Kullan',
    desc: 'Her siparişte Çekirdek puan kazan. 6 kahvede bir bedava kahve seni bekliyor!',
  },
  {
    key: '3', bg: '#2C1810', iconColor: '#F5ECD7',
    icon: 'bag-check-outline' as const,
    title: 'Beklemeden Al',
    desc: 'Mobil sipariş ver, mağazaya geldiğinde kahven seni bekliyor olsun.',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const goNext = async () => {
    await Haptics.selectionAsync();
    if (index < SLIDES.length - 1) {
      flatRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      router.replace('/(auth)/login');
    }
  };

  const skip = () => router.replace('/(auth)/login');

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width, backgroundColor: item.bg }]}>
            <Pressable onPress={skip} style={styles.skipBtn}>
              <Text style={[styles.skipText, { color: item.bg === '#2C1810' ? '#F5ECD7' : '#6B6B6B' }]}>
                Geç
              </Text>
            </Pressable>
            <View style={styles.content}>
              <View style={[styles.iconCircle, { borderColor: `${item.iconColor}33`, backgroundColor: `${item.iconColor}22` }]}>
                <Ionicons name={item.icon} size={72} color={item.iconColor} />
              </View>
              <Text style={[styles.title, { color: item.bg === '#2C1810' ? '#F5ECD7' : '#2C1810' }]}>
                {item.title}
              </Text>
              <Text style={[styles.desc, { color: item.bg === '#2C1810' ? '#D4A96A' : '#6B6B6B' }]}>
                {item.desc}
              </Text>
            </View>
          </View>
        )}
        keyExtractor={i => i.key}
      />
      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>
        <Button onPress={goNext} fullWidth size="lg">
          {index === SLIDES.length - 1 ? 'Başlayalım 🎉' : 'Devam Et →'}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { flex: 1, position: 'relative' },
  skipBtn: { position: 'absolute', top: 56, right: 24, zIndex: 10 },
  skipText: { fontFamily: 'DMSans_500Medium', fontSize: 15 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  iconCircle: {
    width: 160, height: 160, borderRadius: 80,
    borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginBottom: 40,
  },
  title: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 28, textAlign: 'center', marginBottom: 16, lineHeight: 36 },
  desc: { fontFamily: 'DMSans_400Regular', fontSize: 16, textAlign: 'center', lineHeight: 26 },
  footer: { backgroundColor: '#FAF6EE', padding: 24, paddingBottom: 44, gap: 20 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E8DCC8' },
  dotActive: { width: 24, backgroundColor: '#C4622D' },
});
