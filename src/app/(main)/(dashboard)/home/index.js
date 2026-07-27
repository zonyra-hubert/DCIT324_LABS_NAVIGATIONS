import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

const EVENTS = [
  {
    id: '1',
    title: 'Orientation for Freshers & Transfer Students',
    date: 'August 02, 2026',
    description: 'Welcome event hosted at the Great Hall. Meet your department heads, advisors, and student executives.',
  },
  {
    id: '2',
    title: 'Annual Campus Sports Tournament',
    date: 'August 08, 2026',
    description: 'Inter-hall athletics, football, and basketball matches taking place at the Sports Complex.',
  },
  {
    id: '3',
    title: 'Career Fair & Industry Networking Day',
    date: 'August 15, 2026',
    description: 'Connect with top tech companies, engineering firms, and finance institutions hiring interns.',
  },
  {
    id: '4',
    title: 'SRC General Student Assembly',
    date: 'August 22, 2026',
    description: 'Discussion on campus welfare, cafeteria subsidies, and hostel allocation policies.',
  },
  {
    id: '5',
    title: 'Tech Expo & Student Project Showcase',
    date: 'August 29, 2026',
    description: 'Final year students present innovative hardware, software, and AI capstone projects.',
  },
];

export default function FeedScreen() {
  const router = useRouter();

  const handlePress = (item) => {
    router.push({
      pathname: '/(main)/(dashboard)/home/event-details',
      params: {
        title: item.title,
        date: item.date,
        description: item.description,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Feed & Events</Text>

      <FlatList
        data={EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => handlePress(item)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.tapText}>Tap to view details →</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  card: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 4,
  },
  tapText: {
    fontSize: 12,
    color: '#000000',
  },
});
