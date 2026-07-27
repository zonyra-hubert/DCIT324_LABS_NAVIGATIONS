import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Campus Connect</Text>
      <Text style={styles.description}>
        An intuitive mobile application designed for students to manage courses, view timetables, and stay updated with campus events.
      </Text>

      <Text style={styles.metaValue}>Developer Name: Hubert Mensah</Text>
      <Text style={styles.metaValue}>Student ID: 10987654</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 20,
    lineHeight: 22,
  },
  metaValue: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 6,
  },
});
