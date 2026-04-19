import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, withSequence,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';

export default function Splash() {
  const router = useRouter();
  const isLoggedIn = useAuthStore(s => s.isLoggedIn);

  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.7);
  const nameY = useSharedValue(30);
  const nameOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  const nameStyle = useAnimatedStyle(() => ({
    opacity: nameOpacity.value,
    transform: [{ translateY: nameY.value }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: taglineOpacity.value }));

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoScale.value = withTiming(1, { duration: 600 });
    nameOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    nameY.value = withDelay(400, withTiming(0, { duration: 500 }));
    taglineOpacity.value = withDelay(800, withTiming(1, { duration: 500 }));

    const timer = setTimeout(() => {
      router.replace(isLoggedIn ? '/(tabs)' : '/(auth)/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [isLoggedIn]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, logoStyle]}>
        <View style={styles.logoCircle}>
          <Ionicons name="cafe" size={52} color="#F5ECD7" />
        </View>
      </Animated.View>
      <Animated.Text style={[styles.name, nameStyle]}>Karamel</Animated.Text>
      <Animated.Text style={[styles.tagline, taglineStyle]}>
        Her yudumda bir hikaye
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2C1810', alignItems: 'center', justifyContent: 'center' },
  logoWrap: { marginBottom: 28 },
  logoCircle: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: 'rgba(196,98,45,0.25)', borderWidth: 1.5,
    borderColor: 'rgba(196,98,45,0.6)', alignItems: 'center', justifyContent: 'center',
  },
  name: {
    fontFamily: 'PlayfairDisplay_700Bold', fontSize: 40,
    color: '#F5ECD7', letterSpacing: 3, marginBottom: 12,
  },
  tagline: {
    fontFamily: 'DMSans_400Regular', fontSize: 15,
    color: '#D4A96A', letterSpacing: 1, fontStyle: 'italic',
  },
});
