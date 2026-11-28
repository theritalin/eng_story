import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, PanResponder, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { stories } from '../lib/stories';
import { loadPage, savePage } from '../lib/storage';
import { stripPunctuation, tokenize } from '../lib/text';
import { translate } from '../lib/translate';
import { useLanguage } from '../lib/LanguageContext';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Reader'>;

interface Popup {
  word: string;
  status: 'loading' | 'ok' | 'error';
  text?: string;
}

const ERROR_TEXT = 'Could not translate. Check your internet connection.';

export default function ReaderScreen({ navigation, route }: Props) {
  const story = stories[route.params.index];
  const { language } = useLanguage();
  const pageCount = story?.body.length ?? 0;

  const [page, setPage] = useState(0);
  const [popup, setPopup] = useState<Popup | null>(null);
  const [pageTr, setPageTr] = useState<Popup | null>(null);
  const reqId = useRef(0);
  const pageRef = useRef(0);
  pageRef.current = page;

  useLayoutEffect(() => {
    navigation.setOptions({ title: story?.title ?? '' });
  }, [navigation, story]);

  useEffect(() => {
    if (!story) return;
    let cancelled = false;
    loadPage(story.title, pageCount).then((p) => {
      if (!cancelled) setPage(p);
    });
    return () => {
      cancelled = true;
    };
  }, [story, pageCount]);

  const goTo = useCallback(
    (p: number) => {
      if (!story || p < 0 || p >= pageCount) return;
      reqId.current++;
      setPopup(null);
      setPageTr(null);
      setPage(p);
      savePage(story.title, p);
    },
    [story, pageCount]
  );

  const run = useCallback(
    async (text: string, set: (p: Popup | null) => void, label: string) => {
      if (!language) {
        set({ word: label, status: 'error', text: 'Choose a language first.' });
        return;
      }
      const id = ++reqId.current;
      set({ word: label, status: 'loading' });
      try {
        const out = await translate(text, language);
        if (id === reqId.current) set({ word: label, status: 'ok', text: out });
      } catch {
        if (id === reqId.current) set({ word: label, status: 'error', text: ERROR_TEXT });
      }
    },
    [language]
  );

  const onWord = useCallback(
    (raw: string) => {
      const word = stripPunctuation(raw);
      if (!word) return;
      setPageTr(null);
      run(word, setPopup, word);
    },
    [run]
  );

  const onTranslatePage = useCallback(() => {
    if (!story) return;
    setPopup(null);
    run(story.body[pageRef.current], setPageTr, 'Page');
  }, [run, story]);

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 25 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
        onPanResponderRelease: (_, g) => {
          if (g.dx < -50) goTo(pageRef.current + 1);
          else if (g.dx > 50) goTo(pageRef.current - 1);
        },
      }),
    [goTo]
  );

  if (!story || pageCount === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.msg}>This story is not available.</Text>
      </View>
    );
  }

  const tokens = tokenize(story.body[page]);

  return (
    <View style={styles.container}>
      <View style={styles.flex} {...pan.panHandlers}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.text}>
            {tokens.map((t, i) =>
              t.isWord ? (
                <Text key={i} onPress={() => onWord(t.text)}>
                  {t.text}
                </Text>
              ) : (
                t.text
              )
            )}
          </Text>
          {pageTr && <PopupCard popup={pageTr} big />}
        </ScrollView>
      </View>

      {popup && (
        <View style={styles.popupWrap}>
          <PopupCard popup={popup} onClose={() => setPopup(null)} />
        </View>
      )}

      <View style={styles.bar}>
        <Pressable accessibilityRole="button" disabled={page === 0} onPress={() => goTo(page - 1)} style={[styles.btn, page === 0 && styles.off]}>
          <Text style={styles.btnText}>Previous</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onTranslatePage} style={styles.btnAlt}>
          <Text style={styles.btnText}>Translate page</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={page >= pageCount - 1}
          onPress={() => goTo(page + 1)}
          style={[styles.btn, page >= pageCount - 1 && styles.off]}
        >
          <Text style={styles.btnText}>Next</Text>
        </Pressable>
      </View>
      <Text style={styles.counter}>
        {page + 1} / {pageCount}
      </Text>
    </View>
  );
}

function PopupCard({ popup, big, onClose }: { popup: Popup; big?: boolean; onClose?: () => void }) {
  return (
    <Pressable onPress={onClose} style={[styles.popup, big && styles.popupBig]}>
      {!big && <Text style={styles.popupWord}>{popup.word}</Text>}
      {popup.status === 'loading' && <ActivityIndicator color={colors.yellow} />}
      {popup.status === 'ok' && <Text style={[styles.popupText, big && styles.popupTextBig]}>{popup.text}</Text>}
      {popup.status === 'error' && <Text style={styles.popupError}>{popup.text}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.navy },
  flex: { flex: 1 },
  content: { padding: 16 },
  text: { color: colors.white, fontSize: 21, lineHeight: 34 },
  msg: { color: colors.muted, textAlign: 'center', marginTop: 40 },
  popupWrap: { paddingHorizontal: 16, paddingBottom: 8 },
  popup: { backgroundColor: colors.cardAlt, borderRadius: 10, padding: 12, borderWidth: 1, borderColor: colors.yellow },
  popupBig: { marginTop: 20 },
  popupWord: { color: colors.muted, fontSize: 14, marginBottom: 4 },
  popupText: { color: colors.yellow, fontSize: 20 },
  popupTextBig: { fontSize: 18, lineHeight: 28 },
  popupError: { color: colors.error, fontSize: 15 },
  bar: { flexDirection: 'row', padding: 12, justifyContent: 'space-between' },
  btn: { backgroundColor: colors.card, paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8 },
  btnAlt: { backgroundColor: colors.orange, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 8 },
  off: { opacity: 0.35 },
  btnText: { color: colors.white, fontSize: 15, fontWeight: '600' },
  counter: { color: colors.muted, textAlign: 'center', paddingBottom: 12 },
});
