import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';

export function HamburgerButton({ tintColor = '#000000' }) {
  const navigation = useNavigation();

  const handleOpenDrawer = () => {
    const drawerNav = navigation.getParent('main-drawer');
    if (drawerNav && typeof drawerNav.openDrawer === 'function') {
      drawerNav.openDrawer();
      return;
    }

    let parent = navigation.getParent();
    while (parent) {
      if (typeof parent.openDrawer === 'function') {
        parent.openDrawer();
        return;
      }
      parent = parent.getParent ? parent.getParent() : null;
    }

    try {
      navigation.dispatch(DrawerActions.openDrawer());
    } catch (e) {
      console.warn('Unable to open drawer', e);
    }
  };

  return (
    <Pressable onPress={handleOpenDrawer} style={styles.button} hitSlop={12}>
      <Text style={[styles.icon, { color: tintColor }]}>☰</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
    fontWeight: '700',
  },
});
