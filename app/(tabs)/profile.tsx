import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';

const MENU_ITEMS = [
  { icon: 'bag-outline', label: 'Geçmiş Siparişler', route: null },
  { icon: 'location-outline', label: 'Kayıtlı Adresler', route: null },
  { icon: 'card-outline', label: 'Ödeme Yöntemleri', route: null },
  { icon: 'notifications-outline', label: 'Bildirim Ayarları', route: null },
  { icon: 'storefront-outline', label: 'Mağazalarımız', route: '/store-finder' },
  { icon: 'help-circle-outline', label: 'Yardım & SSS', route: null },
] as const;

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const initials = user?.name.split(' ').map(n => n[0]).join('') ?? 'KA';

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabından çıkmak istediğine emin misin?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/login'); } },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5ECD7' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User card */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.initials}>{initials}</Text>
          </View>
          <Text style={styles.userName}>{user?.name ?? 'Kullanıcı'}</Text>
          <Text style={styles.memberSince}>Üye: {user?.memberSince ?? ''}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user?.totalOrders ?? 0}</Text>
              <Text style={styles.statLabel}>Sipariş</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user?.points ?? 0}</Text>
              <Text style={styles.statLabel}>Çekirdek</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text numberOfLines={1} style={[styles.statValue, { fontSize: 12 }]}>
                Latte
              </Text>
              <Text style={styles.statLabel}>Favorim</Text>
            </View>
          </View>
        </View>

        {/* Menu items */}
        <View style={{ padding: 20, gap: 8 }}>
          {MENU_ITEMS.map((item, i) => (
            <Pressable
              key={i}
              style={styles.menuItem}
              onPress={() => item.route ? router.push(item.route as any) : null}
            >
              <View style={styles.menuIconWrap}>
                <Ionicons name={item.icon} size={20} color="#C4622D" />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#6B6B6B" />
            </Pressable>
          ))}

          <View style={styles.divider} />

          <Pressable style={styles.menuItem} onPress={handleLogout}>
            <Text style={[styles.menuLabel, styles.dangerText]}>Çıkış Yap</Text>
          </Pressable>
        </View>

        <Text style={styles.version}>Karamel v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  userCard: { backgroundColor: '#FAF6EE', padding: 28, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E8DCC8' },
  avatarCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#C4622D', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  initials: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 26, color: '#F5ECD7' },
  userName: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 22, color: '#2C1810', marginBottom: 4 },
  memberSince: { fontFamily: 'DMSans_400Regular', fontSize: 13, color: '#6B6B6B', marginBottom: 24 },
  statsRow: { flexDirection: 'row', width: '100%' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: 'DMSans_700Bold', fontSize: 20, color: '#2C1810' },
  statLabel: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#E8DCC8' },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, gap: 12, minHeight: 56 },
  menuIconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#C4622D11', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontFamily: 'DMSans_500Medium', fontSize: 15, color: '#1A1A1A' },
  dangerText: { color: '#C0392B', fontFamily: 'DMSans_700Bold' },
  divider: { height: 1, backgroundColor: '#E8DCC8', marginVertical: 8 },
  version: { fontFamily: 'DMSans_400Regular', fontSize: 12, color: '#6B6B6B', textAlign: 'center', paddingVertical: 16 },
});
