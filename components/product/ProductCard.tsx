import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../../data/products';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
  variant?: 'list' | 'grid' | 'compact';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product, onPress, onAddToCart, variant = 'list',
}) => {
  if (variant === 'compact') {
    return (
      <Pressable onPress={onPress} style={styles.compact}>
        <View style={[styles.compactImg, { backgroundColor: product.bgColor }]}>
          <Text style={styles.compactEmoji}>{product.emoji}</Text>
        </View>
        <Text style={styles.compactName} numberOfLines={1}>{product.name}</Text>
        <View style={styles.compactBottom}>
          <Text style={styles.compactPrice}>₺{product.price}</Text>
          <Pressable onPress={onAddToCart} style={styles.addCircle}>
            <Text style={styles.addPlus}>+</Text>
          </Pressable>
        </View>
      </Pressable>
    );
  }

  if (variant === 'grid') {
    return (
      <Pressable onPress={onPress} style={styles.grid}>
        <View style={[styles.gridImg, { backgroundColor: product.bgColor }]}>
          <Text style={styles.gridEmoji}>{product.emoji}</Text>
        </View>
        <View style={styles.gridInfo}>
          <Text style={styles.gridName} numberOfLines={1}>{product.name}</Text>
          <View style={styles.gridBottom}>
            <Text style={styles.gridPrice}>₺{product.price}</Text>
            <Pressable onPress={onAddToCart} style={styles.addCircle}>
              <Text style={styles.addPlus}>+</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={styles.list}>
      <View style={[styles.listImg, { backgroundColor: product.bgColor }]}>
        <Text style={styles.listEmoji}>{product.emoji}</Text>
      </View>
      <View style={styles.listInfo}>
        <Text style={styles.listName}>{product.name}</Text>
        <Text style={styles.listDesc} numberOfLines={2}>{product.description}</Text>
        <Text style={styles.listPrice}>₺{product.price}</Text>
      </View>
      <Pressable onPress={onAddToCart} style={styles.addCircle}>
        <Text style={styles.addPlus}>+</Text>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAF6EE',
    borderRadius: 16, padding: 12, marginBottom: 10, gap: 12,
  },
  listImg: { width: 80, height: 80, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  listEmoji: { fontSize: 36 },
  listInfo: { flex: 1 },
  listName: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#1A1A1A', marginBottom: 4 },
  listDesc: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', lineHeight: 18, marginBottom: 6 },
  listPrice: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#C4622D' },

  grid: { flex: 1, backgroundColor: '#FAF6EE', borderRadius: 14, overflow: 'hidden', margin: 5 },
  gridImg: { height: 100, alignItems: 'center', justifyContent: 'center' },
  gridEmoji: { fontSize: 40 },
  gridInfo: { padding: 10 },
  gridName: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#1A1A1A', marginBottom: 6 },
  gridBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gridPrice: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#C4622D' },

  compact: { width: 140, backgroundColor: '#FAF6EE', borderRadius: 14, overflow: 'hidden', marginRight: 12 },
  compactImg: { height: 100, alignItems: 'center', justifyContent: 'center' },
  compactEmoji: { fontSize: 40 },
  compactName: { fontFamily: 'DMSans_700Bold', fontSize: 13, color: '#1A1A1A', paddingHorizontal: 10, paddingTop: 8 },
  compactBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10 },
  compactPrice: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#C4622D' },

  addCircle: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#C4622D', alignItems: 'center', justifyContent: 'center',
  },
  addPlus: { color: '#F5ECD7', fontSize: 20, lineHeight: 24 },
});
