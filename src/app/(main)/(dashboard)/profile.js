import { StyleSheet, Text, View, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../../../context/ProfileContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile } = useProfile();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Profile</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{profile.name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Index Number:</Text>
          <Text style={styles.value}>{profile.studentId}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Programme:</Text>
          <Text style={styles.value}>{profile.programme}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Level:</Text>
          <Text style={styles.value}>{profile.level}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Bio:</Text>
          <Text style={styles.value}>{profile.bio}</Text>
        </View>
      </View>

      <Button
        title="Edit Profile"
        onPress={() => router.push('/edit-profile')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  card: {
    marginBottom: 20,
  },
  row: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  label: {
    fontSize: 12,
    color: '#666666',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    color: '#000000',
  },
});
