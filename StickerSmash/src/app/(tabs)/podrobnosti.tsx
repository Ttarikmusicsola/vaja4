import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import ImageViewer from '@/components/image-viewer';

type Recept = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strInstructions: string;
  [key: string]: string | null;
};

export default function Podrobnosti() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  return <PodrobnostiRecepta key={id} id={id} />;
}

function PodrobnostiRecepta({ id }: { id?: string }) {
  const [recept, setRecept] = useState<Recept | null>(null);
  const [nalaganje, setNalaganje] = useState(!!id);
  const [napaka, setNapaka] = useState('');
  const [poskus, setPoskus] = useState(0);

  useEffect(() => {
    if (!id) return;
    let aktivno = true;

    const naloziRecept = async () => {
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`);
        if (!response.ok) {
          throw new Error('Napaka pri pridobivanju recepta.');
        }

        const data = await response.json();
        if (aktivno) setRecept(data.meals?.[0] ?? null);
      } catch {
        if (aktivno) setNapaka('Recepta ni mogoče naložiti. Preveri internetno povezavo in poskusi znova.');
      } finally {
        if (aktivno) setNalaganje(false);
      }
    };

    naloziRecept();
    return () => { aktivno = false; };
  }, [id, poskus]);

  const poskusiZnova = () => {
    if (nalaganje) return;
    setNapaka('');
    setNalaganje(true);
    setPoskus((prejsnji) => prejsnji + 1);
  };

  const sestavine = [];
  if (recept) {
    for (let i = 1; i <= 20; i++) {
      const ime = recept[`strIngredient${i}`]?.trim();
      const kolicina = recept[`strMeasure${i}`]?.trim() ?? '';
      if (ime) sestavine.push({ ime, kolicina });
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable
        style={({ pressed }) => [styles.back, pressed && { opacity: 0.5 }]}
        onPress={() => {
          if (router.canGoBack()) router.back();
          else router.replace('/');
        }}
      >
        <Ionicons name="arrow-back" size={23} color="#25292e" />
        <Text style={styles.backText}>Nazaj</Text>
      </Pressable>

      {nalaganje ? (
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
      ) : recept ? (
        <>
          <Text style={styles.title}>{recept.strMeal}</Text>
          <ImageViewer imgSource={{ uri: recept.strMealThumb }} style={styles.mainImage} />
          <Text style={styles.text}>{recept.strCategory}</Text>

          <View style={styles.section}>
            <Text style={styles.heading}>Sestavine</Text>
            {sestavine.map((sestavina, i) => (
              <Text key={i} style={styles.text}>
                {sestavina.ime}{sestavina.kolicina ? ` – ${sestavina.kolicina}` : ''}
              </Text>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.heading}>Priprava</Text>
            <Text style={styles.text}>{recept.strInstructions}</Text>
          </View>
        </>
      ) : (
        <Text style={styles.text}>
          {id ? 'Recept ni bil najden. Vrni se na seznam in izberi drug recept.' : 'Recept ni izbran. Vrni se na domači zaslon in izberi recept.'}
        </Text>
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
    flexGrow: 1,
    gap: 20,
    padding: 16,
    paddingBottom: 40,
  },
  back: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#ffd33d',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 8,
  },
  backText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: '#ffd33d',
    fontSize: 28,
    fontWeight: '700',
  },
  mainImage: {
    width: '100%',
    height: 220,
    borderRadius: 7,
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
