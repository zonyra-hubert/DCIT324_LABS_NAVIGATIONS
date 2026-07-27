import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { ProfileProvider } from '../context/ProfileContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <ProfileProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" options={{ title: 'Welcome', headerShown: false }} />
          <Stack.Screen name="(main)" options={{ headerShown: false }} />
          <Stack.Screen
            name="edit-profile"
            options={{
              title: 'Edit Profile',
              presentation: 'modal',
              headerShown: true,
            }}
          />
        </Stack>
      </ProfileProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
