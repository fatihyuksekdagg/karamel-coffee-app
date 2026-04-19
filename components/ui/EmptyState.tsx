import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './Button';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon, title, description, actionLabel, onAction,
}) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 }}>
    <Ionicons name={icon} size={80} color="#D4A96A" style={{ marginBottom: 20 }} />
    <Text style={{ fontFamily: 'PlayfairDisplay_700Bold', fontSize: 20, color: '#2C1810', textAlign: 'center', marginBottom: 10 }}>
      {title}
    </Text>
    {description && (
      <Text style={{ fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B', textAlign: 'center', lineHeight: 22, marginBottom: 28 }}>
        {description}
      </Text>
    )}
    {actionLabel && onAction && (
      <Button onPress={onAction} fullWidth>{actionLabel}</Button>
    )}
  </View>
);
