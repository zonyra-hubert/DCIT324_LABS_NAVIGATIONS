import { StyleSheet, Text, View, Button, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function EventDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const title = params.title || 'Event Title';
  const date = params.date || 'Event Date';
  const description = params.description || 'No detailed description provided.';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>Date: {date}</Text>

      <Text style={styles.sectionLabel}>Description:</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.buttonRow}>
        <Button title="Back to Feed" onPress={() => router.back()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
  },
  date: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  description: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 22,
    marginBottom: 24,
  },
  buttonRow: {
    marginTop: 10,
  },
});
