import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';

type Tab = 'login' | 'register';

export default function Login() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [tab, setTab] = useState<Tab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleLogin = async () => {
    if (!email || !password) {
      setErrors({ email: !email ? 'E-posta gerekli' : '', password: !password ? 'Şifre gerekli' : '' });
      return;
    }
    const ok = await login(email, password);
    if (ok) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('Hata', 'E-posta veya şifre hatalı.\n\nİpucu: test@karamel.com / 123456');
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Hata', 'Şifreler eşleşmiyor.');
      return;
    }
    const ok = await login('test@karamel.com', '123456');
    if (ok) router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Karamel</Text>
          <Text style={styles.headerSub}>Her yudumda bir hikaye</Text>
        </View>

        <View style={styles.body}>
          {/* Tab switcher */}
          <View style={styles.tabRow}>
            {(['login', 'register'] as Tab[]).map(t => (
              <Pressable key={t} onPress={() => setTab(t)} style={styles.tabBtn}>
                <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                  {t === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                </Text>
                {tab === t && <View style={styles.tabUnderline} />}
              </Pressable>
            ))}
          </View>

          {tab === 'login' ? (
            <View style={{ gap: 0 }}>
              <Input label="E-posta" value={email} onChangeText={setEmail}
                keyboardType="email-address" autoCapitalize="none" error={errors.email} />
              <Input label="Şifre" value={password} onChangeText={setPassword}
                secureTextEntry error={errors.password} />
              <Pressable style={{ alignSelf: 'flex-end', marginBottom: 24 }}>
                <Text style={styles.forgotLink}>Şifremi Unuttum</Text>
              </Pressable>
              <Button onPress={handleLogin} loading={isLoading} fullWidth size="lg">
                Giriş Yap
              </Button>
            </View>
          ) : (
            <View style={{ gap: 0 }}>
              <Input label="Ad Soyad" value={name} onChangeText={setName} />
              <Input label="E-posta" value={email} onChangeText={setEmail}
                keyboardType="email-address" autoCapitalize="none" />
              <Input label="Şifre" value={password} onChangeText={setPassword} secureTextEntry />
              <Input label="Şifre Tekrar" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
              <Input label="Doğum Tarihi (GG/AA/YYYY)" value={birthdate} onChangeText={setBirthdate}
                keyboardType="numeric" />
              <View style={{ marginTop: 8 }}>
                <Button onPress={handleRegister} loading={isLoading} fullWidth size="lg">
                  Kayıt Ol
                </Button>
              </View>
            </View>
          )}

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>veya ile devam et</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <Pressable style={styles.socialBtn}>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialLabel}>Google</Text>
            </Pressable>
            <Pressable style={styles.socialBtn}>
              <Text style={styles.socialIcon}></Text>
              <Text style={styles.socialLabel}>Apple</Text>
            </Pressable>
          </View>

          <Text style={styles.hint}>
            {tab === 'login' ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
            <Text style={styles.hintLink} onPress={() => setTab(tab === 'login' ? 'register' : 'login')}>
              {tab === 'login' ? 'Kayıt ol' : 'Giriş yap'}
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2C1810', paddingTop: 48, paddingBottom: 48,
    alignItems: 'center', borderBottomLeftRadius: 32, borderBottomRightRadius: 32,
  },
  headerTitle: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 36, color: '#F5ECD7', letterSpacing: 2 },
  headerSub: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#D4A96A', marginTop: 6, fontStyle: 'italic' },
  body: { padding: 24 },
  tabRow: { flexDirection: 'row', marginBottom: 28, gap: 24 },
  tabBtn: { paddingBottom: 8 },
  tabText: { fontFamily: 'DMSans_500Medium', fontSize: 16, color: '#6B6B6B' },
  tabTextActive: { fontFamily: 'DMSans_700Bold', color: '#2C1810' },
  tabUnderline: { height: 2, backgroundColor: '#C4622D', borderRadius: 1, marginTop: 4 },
  forgotLink: { fontFamily: 'DMSans_500Medium', fontSize: 13, color: '#C4622D', marginBottom: 4 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 28 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E8DCC8' },
  dividerText: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B' },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  socialBtn: {
    flex: 1, height: 48, borderRadius: 12, borderWidth: 1.5, borderColor: '#E8DCC8',
    backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  socialIcon: { fontFamily: 'DMSans_700Bold', fontSize: 16, color: '#1A1A1A' },
  socialLabel: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: '#1A1A1A' },
  hint: { fontFamily: 'DMSans_400Regular', fontSize: 14, color: '#6B6B6B', textAlign: 'center' },
  hintLink: { color: '#C4622D', fontFamily: 'DMSans_700Bold' },
});
