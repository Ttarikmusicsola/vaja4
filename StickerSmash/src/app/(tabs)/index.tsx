import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text } from 'react-native';

type Recept = {
  idMeal: string;
  strMeal: string;
};

export default function Index() {
  const [recepti, setRecepti] = useState<Recept[]>([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState('');

  useEffect(() => {
    const naloziRecepte = async () => {
      try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
        if (!response.ok) {
          throw new Error('Napaka pri pridobivanju receptov.');
        }

        const data = await response.json();
        setRecepti(data.meals ?? []);
      } catch {
        setNapaka('Receptov ni mogoče naložiti. Preveri internetno povezavo.');
      } finally {
        setNalaganje(false);
      }
    };

    naloziRecepte();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Recepti</Text>

      <Text style={styles.description}>
        Poišči idejo za kosilo in preglej sestavine ter pripravo jedi.
      </Text>

      {nalaganje ? (
        <ActivityIndicator size="large" color="#ffd33d" style={styles.loading} />
      ) : napaka !== '' ? (
        <Text style={styles.error}>{napaka}</Text>
      ) : recepti.length === 0 ? (
        <Text style={styles.empty}>Trenutno ni prikazanih receptov.</Text>
      ) : (
        recepti.map((recept) => (
          <Text key={recept.idMeal} style={styles.recipeTitle}>{recept.strMeal}</Text>
        ))
      )}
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
  loading: {
    marginVertical: 30,
  },
  error: {
    color: '#ff5858',
    fontSize: 17,
    textAlign: 'center',
    paddingVertical: 30,
  },
  recipeTitle: {
    width: '100%',
    color: '#ffd33d',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 13,
  },
});
