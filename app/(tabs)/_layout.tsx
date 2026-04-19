import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { useCartStore } from '../../store/cartStore';

function TabIcon({ name, focused, badge }: { name: any; focused: boolean; badge?: number }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Ionicons name={focused ? name.replace('-outline', '') : name} size={24} color={focused ? '#C4622D' : '#6B6B6B'} />
      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </View>
  );
}

export default function TabsLayout() {
  const itemCount = useCartStore(s => s.itemCount);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#E8DCC8', height: 80, paddingBottom: 16 },
        tabBarActiveTintColor: '#C4622D',
        tabBarInactiveTintColor: '#6B6B6B',
        tabBarLabelStyle: { fontFamily: 'DMSans_500Medium', fontSize: 11 },
      }}
    >
      <Tabs.Screen name="index" options={{
        title: 'Ana Sayfa',
        tabBarIcon: ({ focused }) => <TabIcon name="home-outline" focused={focused} />,
      }} />
      <Tabs.Screen name="menu" options={{
        title: 'Menü',
        tabBarIcon: ({ focused }) => <TabIcon name="cafe-outline" focused={focused} />,
      }} />
      <Tabs.Screen name="cart" options={{
        title: 'Sepet',
        tabBarIcon: ({ focused }) => <TabIcon name="bag-outline" focused={focused} badge={itemCount || undefined} />,
      }} />
      <Tabs.Screen name="loyalty" options={{
        title: 'Sadakat',
        tabBarIcon: ({ focused }) => <TabIcon name="star-outline" focused={focused} />,
      }} />
      <Tabs.Screen name="profile" options={{
        title: 'Profil',
        tabBarIcon: ({ focused }) => <TabIcon name="person-outline" focused={focused} />,
      }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute', top: -6, right: -10,
    backgroundColor: '#C4622D', borderRadius: 10, minWidth: 18, height: 18,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontFamily: 'DMSans_700Bold' },
});
