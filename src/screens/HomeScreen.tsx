import React, { useLayoutEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { stories } from '../lib/stories';
import { LEVELS, Level } from '../lib/types';
import { findLanguage } from '../lib/languages';
import { useLanguage } from '../lib/LanguageContext';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type Filter = 'All' | Level;

export default function HomeScreen({ navigation }: Props) {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Language')}>
          <Text style={styles.headerBtn}>{findLanguage(language)?.name ?? 'Language'}</Text>
        </Pressable>
      ),
    });
  }, [navigation, language]);

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories
      .map((story, index) => ({ story, index }))
      .filter(({ story }) => (filter === 'All' || story.level === filter) && (!q || story.title.toLowerCase().includes(q)));
  }, [filter, query]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search by title"
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />
      <View style={styles.chips}>
        {(['All', ...LEVELS] as Filter[]).map((f) => (
          <Pressable
            key={f}
            accessibilityRole="button"
            onPress={() => setFilter(f)}
            style={[styles.chip, filter === f && styles.chipOn]}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextOn]}>{f}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.index)}
        ListEmptyComponent={<Text style={styles.empty}>No stories found.</Text>}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            style={styles.row}
            onPress={() => navigation.navigate('Reader', { index: item.index })}
          >
            <Text style={styles.title}>{item.story.title}</Text>
            <Text style={styles.meta}>
              {item.story.author} · {item.story.level}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy, paddingHorizontal: 12 },
  headerBtn: { color: colors.yellow, fontSize: 16 },
  search: {
    backgroundColor: colors.card,
    color: colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 12,
    fontSize: 16,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, backgroundColor: colors.card, marginRight: 8, marginBottom: 6 },
  chipOn: { backgroundColor: colors.yellow },
  chipText: { color: colors.white, fontSize: 14 },
  chipTextOn: { color: colors.navy, fontWeight: '600' },
  row: { backgroundColor: colors.card, borderRadius: 8, padding: 16, marginBottom: 8 },
  title: { color: colors.white, fontSize: 18, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 14, marginTop: 4 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 32 },
});
