import { StyleSheet, Text, View, FlatList } from 'react-native';

const TIMETABLE = [
  { id: '1', day: 'Monday', time: '07:30 AM - 09:20 AM', course: 'DCIT 301 (Operating Systems)', venue: 'NNB Room 2' },
  { id: '2', day: 'Tuesday', time: '09:30 AM - 11:20 AM', course: 'DCIT 303 (Computer Networks)', venue: 'Maths Lab 1' },
  { id: '3', day: 'Wednesday', time: '11:30 AM - 01:20 PM', course: 'DCIT 305 (Database Systems)', venue: 'CS Lab 3' },
  { id: '4', day: 'Thursday', time: '01:30 PM - 03:20 PM', course: 'DCIT 307 (Mobile App Dev)', venue: 'Software Engineering Lab' },
  { id: '5', day: 'Friday', time: '03:30 PM - 05:20 PM', course: 'DCIT 309 (Embedded Systems)', venue: 'Physics Hall B' },
];

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Class Timetable</Text>
      <FlatList
        data={TIMETABLE}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.dayTime}>{item.day} | {item.time}</Text>
            <Text style={styles.course}>{item.course}</Text>
            <Text style={styles.venue}>Venue: {item.venue}</Text>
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
  dayTime: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 2,
  },
  course: {
    fontSize: 16,
    color: '#000000',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  venue: {
    fontSize: 13,
    color: '#333333',
  },
});
