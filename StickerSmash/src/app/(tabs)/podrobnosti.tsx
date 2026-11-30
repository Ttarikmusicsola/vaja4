import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Podrobnosti() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.heading}>Podrobnosti recepta</Text>
        <Text style={styles.text}>Izberi recept na domačem zaslonu.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  content: {
    flexGrow: 1,
    gap: 20,
    padding: 16,
  },
  section: {
    gap: 16,
    padding: 16,
    borderRadius: 24,
    backgroundColor: '#343a40',
  },
  heading: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
  },
  text: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 22,
  },
});
