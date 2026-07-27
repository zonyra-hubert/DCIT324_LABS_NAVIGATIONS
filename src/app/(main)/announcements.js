import { StyleSheet, Text, View, FlatList } from 'react-native';

const ANNOUNCEMENTS = [
  { id: '1', title: 'End of Semester Examination Timetable Published', date: 'July 25, 2026', text: 'The official timetable for the upcoming semester exams is now available on the portal.' },
  { id: '2', title: 'Campus Wi-Fi Maintenance Scheduled', date: 'July 28, 2026', text: 'Wi-Fi services across all halls will undergo routine maintenance from midnight to 4 AM.' },
  { id: '3', title: 'Annual Hackathon Registration Open', date: 'August 01, 2026', text: 'Register your teams now for the 2026 Campus Innovation Hackathon.' },
  { id: '4', title: 'Library Extended Hours During Revision Week', date: 'August 05, 2026', text: 'Main library will remain open 24/7 starting next Monday for exam revision.' },
  { id: '5', title: 'Guest Lecture: AI & Future of Mobile App Development', date: 'August 10, 2026', text: 'Join us at Auditorium A for an insightful session with industry engineering leads.' },
];

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Announcements</Text>
      <FlatList
        data={ANNOUNCEMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.text}>{item.text}</Text>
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
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    color: '#333333',
  },
});
