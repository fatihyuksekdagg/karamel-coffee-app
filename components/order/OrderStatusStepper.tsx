import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const STEPS = [
  { label: 'Sipariş Alındı', icon: 'checkmark-circle' as const },
  { label: 'Hazırlanıyor', icon: 'cafe' as const },
  { label: 'Hazır', icon: 'bag-check' as const },
  { label: 'Teslim Edildi', icon: 'home' as const },
];

interface OrderStatusStepperProps {
  currentStep: number;
  timestamps?: (string | null)[];
}

export const OrderStatusStepper: React.FC<OrderStatusStepperProps> = ({
  currentStep, timestamps = [],
}) => (
  <View style={styles.container}>
    {STEPS.map((step, i) => {
      const done = i < currentStep;
      const active = i === currentStep;
      return (
        <View key={i} style={styles.stepRow}>
          <View style={styles.leftCol}>
            <View style={[
              styles.circle,
              done && styles.circleDone,
              active && styles.circleActive,
            ]}>
              <Ionicons
                name={done ? 'checkmark' : step.icon}
                size={18}
                color={done || active ? '#F5ECD7' : '#D4A96A'}
              />
            </View>
            {i < STEPS.length - 1 && (
              <View style={[styles.line, done && styles.lineDone]} />
            )}
          </View>
          <View style={styles.stepInfo}>
            <Text style={[styles.stepLabel, active && styles.stepLabelActive, done && styles.stepLabelDone]}>
              {step.label}
            </Text>
            {timestamps[i] && (
              <Text style={styles.timestamp}>{timestamps[i]}</Text>
            )}
            {active && (
              <Text style={styles.activeHint}>Devam ediyor...</Text>
            )}
          </View>
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: { paddingHorizontal: 4 },
  stepRow: { flexDirection: 'row', gap: 16, marginBottom: 0 },
  leftCol: { alignItems: 'center', width: 40 },
  circle: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#E8DCC8', alignItems: 'center', justifyContent: 'center',
  },
  circleDone: { backgroundColor: '#7A8C6E' },
  circleActive: { backgroundColor: '#C4622D' },
  line: { width: 2, flex: 1, minHeight: 32, backgroundColor: '#E8DCC8', marginVertical: 4 },
  lineDone: { backgroundColor: '#7A8C6E' },
  stepInfo: { flex: 1, paddingBottom: 28 },
  stepLabel: { fontFamily: 'DMSans_400Regular', fontSize: 15, color: '#6B6B6B', marginTop: 10 },
  stepLabelActive: { fontFamily: 'DMSans_700Bold', color: '#C4622D' },
  stepLabelDone: { color: '#2C1810', fontFamily: 'DMSans_500Medium' },
  timestamp: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  activeHint: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#C4622D', marginTop: 2 },
});
