import { Drawer } from 'expo-router/drawer';

export default function MainDrawerLayout() {
  return (
    <Drawer id="main-drawer">
      <Drawer.Screen
        name="(dashboard)"
        options={{
          drawerLabel: 'Dashboard',
          title: 'Dashboard',
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="announcements"
        options={{
          drawerLabel: 'Announcements',
          title: 'Announcements',
        }}
      />
      <Drawer.Screen
        name="about"
        options={{
          drawerLabel: 'About',
          title: 'About',
        }}
      />
      <Drawer.Screen
        name="help-support"
        options={{
          drawerLabel: 'Help & Support',
          title: 'Help & Support',
        }}
      />
    </Drawer>
  );
}
