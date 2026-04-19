import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onPress,
  children,
  fullWidth = false,
}) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = () => { scale.value = withSpring(0.96); };
  const handlePressOut = () => { scale.value = withSpring(1); };

  const variantStyle = {
    primary: { bg: '#C4622D', border: '#C4622D', text: '#F5ECD7' },
    secondary: { bg: 'transparent', border: '#C4622D', text: '#C4622D' },
    ghost: { bg: 'transparent', border: 'transparent', text: '#1A1A1A' },
    danger: { bg: 'transparent', border: '#C0392B', text: '#C0392B' },
  }[variant];

  const sizeStyle = {
    sm: { height: 36, px: 12, fontSize: 13, radius: 8 },
    md: { height: 48, px: 20, fontSize: 15, radius: 12 },
    lg: { height: 54, px: 24, fontSize: 16, radius: 14 },
  }[size];

  return (
    <AnimatedTouchable
      style={[
        animStyle,
        {
          height: sizeStyle.height,
          paddingHorizontal: sizeStyle.px,
          borderRadius: sizeStyle.radius,
          backgroundColor: variantStyle.bg,
          borderWidth: variantStyle.border !== 'transparent' ? 1.5 : 0,
          borderColor: variantStyle.border,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          opacity: disabled ? 0.4 : 1,
          width: fullWidth ? '100%' : undefined,
        },
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={1}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text} size="small" />
      ) : (
        <Text style={{ color: variantStyle.text, fontSize: sizeStyle.fontSize, fontWeight: '600' }}>
          {children}
        </Text>
      )}
    </AnimatedTouchable>
  );
};
