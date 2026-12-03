import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { MainTabParamList } from './types';

const Tabs = createBottomTabNavigator<MainTabParamList>();

const INK = '#181722';
const GREEN = '#53b27b';

function EmptyTab() {
  return <View style={styles.emptyScreen} />;
}

function TabIcon({ name, color }: { name: keyof MainTabParamList; color: string }) {
  const stroke = { borderColor: color };

  if (name === 'Shop') {
    return (
      <View style={styles.storeIcon}>
        <View style={[styles.storeAwning, stroke]}>
          <View style={[styles.awningLine, stroke]} />
          <View style={[styles.awningLine, stroke]} />
        </View>
        <View style={[styles.storeBody, stroke]}>
          <View style={[styles.storeDoor, stroke]} />
          <View style={[styles.storeWindow, stroke]} />
        </View>
      </View>
    );
  }

  if (name === 'Explore') {
    return (
      <View style={styles.exploreIcon}>
        <View style={styles.searchLines}>
          <View style={[styles.searchLine, { backgroundColor: color }]} />
          <View style={[styles.searchLine, { backgroundColor: color }]} />
          <View style={[styles.searchLine, { backgroundColor: color }]} />
        </View>
        <View style={[styles.magnifier, stroke]}>
          <View style={[styles.magnifierHandle, { backgroundColor: color }]} />
        </View>
      </View>
    );
  }

  if (name === 'Cart') {
    return (
      <View style={styles.cartIcon}>
        <View style={[styles.cartHandle, { backgroundColor: color }]} />
        <View style={[styles.cartBasket, stroke]} />
        <View style={[styles.cartWheel, { backgroundColor: color }]} />
        <View style={[styles.cartWheel, styles.cartWheelRight, { backgroundColor: color }]} />
      </View>
    );
  }

  if (name === 'Favourite') {
    return <Text style={[styles.heartIcon, { color }]}>♡</Text>;
  }

  return (
    <View style={styles.accountIcon}>
      <View style={[styles.accountHead, stroke]} />
      <View style={[styles.accountBody, stroke]} />
    </View>
  );
}

function BottomNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs.Navigator
      initialRouteName="Shop"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: GREEN,
        tabBarInactiveTintColor: INK,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: true,
        tabBarLabel: ({ color, focused }) => (
          <Text
            numberOfLines={1}
            style={[
              styles.label,
              { color },
              focused && styles.activeLabel,
            ]}>
            {route.name}
          </Text>
        ),
        tabBarIcon: ({ color }) => <TabIcon name={route.name} color={color} />,
        tabBarItemStyle: styles.tabItem,
        tabBarStyle: [
          styles.tabBar,
          {
            height: 122,
            paddingBottom: Math.max(insets.bottom, 14),
          },
        ],
      })}>
      <Tabs.Screen name="Shop" component={EmptyTab} />
      <Tabs.Screen name="Explore" component={EmptyTab} />
      <Tabs.Screen name="Cart" component={EmptyTab} />
      <Tabs.Screen name="Favourite" component={EmptyTab} />
      <Tabs.Screen name="Account" component={EmptyTab} />
    </Tabs.Navigator>
  );
}

const styles = StyleSheet.create({
  emptyScreen: { flex: 1, backgroundColor: '#ffffff' },
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 122,
    paddingTop: 21,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: '#171621',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 16,
  },
  tabItem: { paddingTop: 0 },
  label: {
    marginTop: 6,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '500',
    letterSpacing: -0.35,
  },
  activeLabel: { fontWeight: '600' },
  storeIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'flex-end' },
  storeAwning: {
    width: 34,
    height: 11,
    borderWidth: 3,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  awningLine: { height: 8, borderLeftWidth: 2.5 },
  storeBody: {
    width: 29,
    height: 24,
    borderWidth: 3,
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
  },
  storeDoor: { width: 8, height: 15, borderWidth: 2.5, borderBottomWidth: 0, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  storeWindow: { width: 5, height: 8, marginBottom: 5, borderRadius: 1, borderWidth: 2.5 },
  exploreIcon: { width: 42, height: 38, flexDirection: 'row', alignItems: 'center' },
  searchLines: { height: 25, justifyContent: 'space-between', marginRight: 3 },
  searchLine: { width: 11, height: 3, borderRadius: 2 },
  magnifier: { width: 25, height: 25, borderWidth: 3, borderRadius: 13 },
  magnifierHandle: { position: 'absolute', width: 14, height: 3, borderRadius: 2, right: -10, bottom: -5, transform: [{ rotate: '48deg' }] },
  cartIcon: { width: 39, height: 38, position: 'relative' },
  cartHandle: { position: 'absolute', width: 12, height: 3, left: 0, top: 4, borderRadius: 2, transform: [{ rotate: '78deg' }] },
  cartBasket: { position: 'absolute', width: 28, height: 20, left: 7, top: 7, borderWidth: 3, borderTopWidth: 2, borderBottomLeftRadius: 5, borderBottomRightRadius: 5, borderTopRightRadius: 3, transform: [{ skewX: '-10deg' }] },
  cartWheel: { position: 'absolute', width: 6, height: 6, borderRadius: 3, left: 11, bottom: 0 },
  cartWheelRight: { left: 27 },
  heartIcon: { width: 42, height: 40, fontSize: 48, lineHeight: 43, textAlign: 'center', fontWeight: '300', includeFontPadding: false },
  accountIcon: { width: 34, height: 40, alignItems: 'center', justifyContent: 'space-between' },
  accountHead: { width: 14, height: 17, borderWidth: 3, borderRadius: 8 },
  accountBody: { width: 31, height: 21, borderWidth: 3, borderBottomWidth: 3, borderTopLeftRadius: 15, borderTopRightRadius: 15, borderBottomLeftRadius: 8, borderBottomRightRadius: 8 },
});

export default BottomNavigator;
