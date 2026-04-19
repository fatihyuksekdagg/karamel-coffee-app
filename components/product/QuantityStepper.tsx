import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

interface QuantityStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  min?: number;
  max?: number;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value, onDecrement, onIncrement, min = 1, max = 10,
}) => (
  <View style={styles.row}>
    <Pressable
      onPress={onDecrement}
      disabled={value <= min}
      style={[styles.btn, value <= min && { opacity: 0.4 }]}
    >
      <Text style={styles.icon}>−</Text>
    </Pressable>
    <Text style={styles.value}>{value}</Text>
    <Pressable
      onPress={onIncrement}
      disabled={value >= max}
      style={[styles.btn, value >= max && { opacity: 0.4 }]}
    >
      <Text style={styles.icon}>+</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  btn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#F5ECD7', alignItems: 'center', justifyContent: 'center',
  },
  icon: { fontSize: 20, color: '#2C1810', lineHeight: 24 },
  value: { fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#2C1810', minWidth: 28, textAlign: 'center' },
});
