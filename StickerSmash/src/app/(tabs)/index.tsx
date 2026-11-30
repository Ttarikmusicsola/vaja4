import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Index() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Recepti</Text>

      <Text style={styles.description}>
        Poišči idejo za kosilo in preglej sestavine ter pripravo jedi.
      </Text>

      <Text style={styles.empty}>Trenutno ni prikazanih receptov.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 35,
  },
  title: {
    fontSize: 30,
    color: 'white',
    paddingVertical: 18,
    fontWeight: '700',
  },
  description: {
    fontSize: 19,
    color: 'white',
    paddingVertical: 14,
  },
  empty: {
    color: '#a0a0a0',
    fontSize: 16,
    paddingVertical: 30,
  },
});
