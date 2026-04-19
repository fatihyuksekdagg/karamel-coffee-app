import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType } from '../../store/cartStore';
import { QuantityStepper } from '../product/QuantityStepper';

interface CartItemProps {
  item: CartItemType;
  onRemove: () => void;
  onQuantityChange: (qty: number) => void;
}

export const CartItemCard: React.FC<CartItemProps> = ({ item, onRemove, onQuantityChange }) => {
  const customSummary = [
    item.customization.size && `${item.customization.size} boy`,
    item.customization.temperature,
    item.customization.milk !== 'Normal' && `${item.customization.milk} süt`,
    item.customization.syrups.length > 0 && item.customization.syrups.join(', '),
  ].filter(Boolean).join(' · ');

  return (
    <View style={styles.container}>
      <View style={[styles.imgBox, { backgroundColor: item.product.bgColor }]}>
        <Text style={styles.emoji}>{item.product.emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.product.name}</Text>
        {customSummary ? (
          <Text style={styles.custom} numberOfLines={1}>{customSummary}</Text>
        ) : null}
        <Text style={styles.price}>₺{(item.unitPrice * item.quantity).toFixed(0)}</Text>
      </View>
      <View style={styles.right}>
        <Pressable onPress={onRemove} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={16} color="#C0392B" />
        </Pressable>
        <QuantityStepper
          value={item.quantity}
          onDecrement={() => onQuantityChange(item.quantity - 1)}
          onIncrement={() => onQuantityChange(item.quantity + 1)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FAF6EE', borderRadius: 14, padding: 12, marginBottom: 10,
  },
  imgBox: { width: 60, height: 60, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 28 },
  info: { flex: 1 },
  name: { fontFamily: 'DMSans_700Bold', fontSize: 14, color: '#1A1A1A', marginBottom: 3 },
  custom: { fontFamily: 'DMSans_400Regular', fontSize: 11, color: '#6B6B6B', marginBottom: 4 },
  price: { fontFamily: 'DMSans_700Bold', fontSize: 15, color: '#C4622D' },
  right: { alignItems: 'center', gap: 8 },
  deleteBtn: { padding: 4 },
});
