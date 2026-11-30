import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import ImageViewer from '@/components/image-viewer';

type Recept = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
};

export default function Index() {
  const [recepti, setRecepti] = useState<Recept[]>([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState('');
  const [poskus, setPoskus] = useState(0);

  useEffect(() => {
    let aktivno = true;

    const naloziRecepte = async () => {
      try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
        if (!response.ok) {
          throw new Error('Napaka pri pridobivanju receptov.');
        }

        const data = await response.json();
        if (aktivno) setRecepti(data.meals ?? []);
      } catch {
        if (aktivno) setNapaka('Receptov ni mogoče naložiti. Preveri internetno povezavo in poskusi znova.');
      } finally {
        if (aktivno) setNalaganje(false);
      }
    };

    naloziRecepte();
    return () => { aktivno = false; };
  }, [poskus]);

  const poskusiZnova = () => {
    setNapaka('');
    setNalaganje(true);
    setPoskus(poskus + 1);
  };

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={recepti}
      keyExtractor={(recept) => recept.idMeal}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Recepti</Text>
          <Text style={styles.description}>
            Poišči idejo za kosilo in preglej sestavine ter pripravo jedi.
          </Text>
        </View>
      }
      ListEmptyComponent={
        nalaganje ? (
          <ActivityIndicator size="large" color="#ffd33d" style={styles.loading} />
        ) : napaka !== '' ? (
          <View style={styles.errorContainer}>
            <Text style={styles.error}>{napaka}</Text>
            <Pressable
              style={({ pressed }) => [styles.button, pressed && { opacity: 0.5 }]}
              onPress={poskusiZnova}
            >
              <Text style={styles.buttonText}>Poskusi znova</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.empty}>Trenutno ni prikazanih receptov.</Text>
        )
      }
      renderItem={({ item }) => (
        <Link href={{ pathname: '/podrobnosti', params: { id: item.idMeal } }} asChild>
          <Pressable style={({ pressed }) => [styles.card, pressed && { opacity: 0.55 }]}>
            <ImageViewer imgSource={{ uri: item.strMealThumb }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.strMeal}</Text>
              <Text style={styles.cardText}>{item.strCategory}</Text>
            </View>
          </Pressable>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 35,
  },
  header: {
    alignItems: 'center',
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
    textAlign: 'center',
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
  errorContainer: {
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#ffd33d',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#25292e',
    fontSize: 17,
    fontWeight: '700',
  },
  card: {
    width: '100%',
    backgroundColor: '#343a40',
    borderRadius: 9,
    padding: 16,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 7,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    color: '#ffd33d',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 7,
  },
  cardText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 3,
  },
});
