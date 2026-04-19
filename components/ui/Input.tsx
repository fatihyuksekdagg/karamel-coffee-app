import React, { useState, useRef } from 'react';
import { View, TextInput, Text, Pressable, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export const Input: React.FC<InputProps> = ({
  label, value, onChangeText, error, secureTextEntry, multiline, keyboardType = 'default', autoCapitalize = 'sentences',
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  const handleFocus = () => {
    setFocused(true);
    Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: false }).start();
  };

  const handleBlur = () => {
    setFocused(false);
    if (!value) {
      Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: false }).start();
    }
  };

  const labelTop = anim.interpolate({ inputRange: [0, 1], outputRange: [17, 6] });
  const labelSize = anim.interpolate({ inputRange: [0, 1], outputRange: [15, 11] });
  const labelColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#6B6B6B', error ? '#C0392B' : '#C4622D'],
  });

  return (
    <View style={{ marginBottom: 16 }}>
      <View style={[styles.container, focused && styles.focused, error ? styles.errored : null]}>
        <Animated.Text style={[styles.label, { top: labelTop, fontSize: labelSize, color: labelColor }]}>
          {label}
        </Animated.Text>
        <TextInput
          style={[styles.input, multiline && { height: 80, textAlignVertical: 'top', paddingTop: 28 }]}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !showPassword}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {secureTextEntry && (
          <Pressable onPress={() => setShowPassword(v => !v)} style={styles.eye}>
            <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6B6B6B" />
          </Pressable>
        )}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 58,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E8DCC8',
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  focused: { borderColor: '#C4622D' },
  errored: { borderColor: '#C0392B' },
  label: { position: 'absolute', left: 16, backgroundColor: 'transparent' },
  input: {
    fontSize: 15,
    color: '#1A1A1A',
    paddingTop: 18,
    paddingBottom: 4,
    paddingHorizontal: 0,
  },
  eye: { position: 'absolute', right: 14, top: 18 },
  errorText: { fontSize: 12, color: '#C0392B', marginTop: 4, marginLeft: 4 },
});
