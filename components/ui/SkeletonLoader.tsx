import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: object;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%', height = 20, borderRadius = 8, style,
}) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const opacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0.9] });

  return (
    <Animated.View
      style={[{ width: width as any, height, borderRadius, backgroundColor: '#E8DCC8', opacity }, style]}
    />
  );
};

export const ProductCardSkeleton = () => (
  <View style={{ padding: 16, backgroundColor: '#FAF6EE', borderRadius: 16, marginBottom: 12 }}>
    <Skeleton height={80} borderRadius={12} style={{ marginBottom: 10 }} />
    <Skeleton width="60%" height={16} style={{ marginBottom: 8 }} />
    <Skeleton width="40%" height={14} />
  </View>
);
