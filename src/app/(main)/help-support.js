import { StyleSheet, Text, View, ScrollView } from 'react-native';

const FAQS = [
  {
    q: 'How do I update my profile details?',
    a: 'Navigate to the Profile tab in the bottom menu and tap the "Edit Profile" button to update your name, bio, or programme.',
  },
  {
    q: 'Where can I find my course examination schedule?',
    a: 'Check the Announcements section in the side drawer or view your enrolled classes under the Timetable tab.',
  },
  {
    q: 'How do I contact student support?',
    a: 'You can visit the Dean of Students office at Student Center Block B or send an email to support@campus.edu.gh.',
  },
];

export default function HelpSupportScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>
      <Text style={styles.subheading}>Frequently Asked Questions</Text>

      {FAQS.map((faq, index) => (
        <View key={index} style={styles.faqCard}>
          <Text style={styles.question}>Q: {faq.q}</Text>
          <Text style={styles.answer}>{faq.a}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
  },
  faqCard: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  question: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
  },
  answer: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
});
