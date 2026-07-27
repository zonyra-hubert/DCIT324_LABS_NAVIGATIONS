import { Stack } from 'expo-router';
import { HamburgerButton } from '../../../../components/HamburgerButton';

export default function HomeStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Feed',
          headerLeft: () => <HamburgerButton tintColor="#000000" />,
        }}
      />
      <Stack.Screen
        name="event-details"
        options={{
          title: 'Event Details',
        }}
      />
    </Stack>
  );
}
