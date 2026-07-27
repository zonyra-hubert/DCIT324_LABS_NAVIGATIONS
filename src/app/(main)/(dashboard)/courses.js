import { StyleSheet, Text, View, FlatList } from 'react-native';

const COURSES = [
  { id: '1', code: 'DCIT 301', title: 'Operating Systems', credits: '3 Credits' },
  { id: '2', code: 'DCIT 303', title: 'Computer Networks', credits: '3 Credits' },
  { id: '3', code: 'DCIT 305', title: 'Database Fundamentals', credits: '3 Credits' },
  { id: '4', code: 'DCIT 307', title: 'Mini-Project (Mobile App Dev)', credits: '3 Credits' },
  { id: '5', code: 'DCIT 309', title: 'Embedded Systems', credits: '3 Credits' },
];

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Enrolled Courses</Text>
      <FlatList
        data={COURSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.code}>{item.code} - {item.credits}</Text>
            <Text style={styles.title}>{item.title}</Text>
          </View>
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
  code: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    color: '#000000',
  },
});
