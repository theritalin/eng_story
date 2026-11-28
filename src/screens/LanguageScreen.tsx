import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { LANGUAGES } from '../lib/languages';
import { useLanguage } from '../lib/LanguageContext';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Language'>;

export default function LanguageScreen({ navigation, route }: Props) {
  const { language, setLanguage } = useLanguage();
  const first = route.params?.first;

  const choose = (code: string) => {
    setLanguage(code);
    if (first) navigation.replace('Home');
    else navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {first && <Text style={styles.intro}>Choose the language you want word translations in. You can change it later.</Text>}
      <FlatList
        data={LANGUAGES}
        keyExtractor={(l) => l.code}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => choose(item.code)}
            style={[styles.row, item.code === language && styles.selected]}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.native}>{item.native}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy, padding: 12 },
  intro: { color: colors.muted, fontSize: 15, marginBottom: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { borderColor: colors.yellow },
  name: { color: colors.white, fontSize: 18 },
  native: { color: colors.muted, fontSize: 18 },
});
