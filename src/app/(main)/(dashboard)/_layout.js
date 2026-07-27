import { Tabs } from 'expo-router';
import { HamburgerButton } from '../../../components/HamburgerButton';

export default function DashboardTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerLeft: () => <HamburgerButton tintColor="#000000" />,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: 'Courses',
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="timetable"
        options={{
          title: 'Timetable',
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="home/index"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="home/event-details"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
