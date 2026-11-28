import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageContext } from './src/lib/LanguageContext';
import { findLanguage } from './src/lib/languages';
import { loadLanguage, saveLanguage } from './src/lib/storage';
import { colors } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import ReaderScreen from './src/screens/ReaderScreen';

export type RootStackParamList = {
  Home: undefined;
  Language: { first?: boolean } | undefined;
  Reader: { index: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  dark: true,
  colors: { ...DefaultTheme.colors, background: colors.navy, card: colors.navy, text: colors.white, primary: colors.yellow },
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [language, setLanguageState] = useState<string | null>(null);

  useEffect(() => {
    loadLanguage().then((code) => {
      setLanguageState(findLanguage(code) ? code : null);
      setReady(true);
    });
  }, []);

  const setLanguage = useCallback((code: string) => {
    setLanguageState(code);
    saveLanguage(code);
  }, []);

  const ctx = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.navy, justifyContent: 'center' }}>
        <ActivityIndicator color={colors.yellow} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <LanguageContext.Provider value={ctx}>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName={language ? 'Home' : 'Language'}
            screenOptions={{ headerStyle: { backgroundColor: colors.navy }, headerTintColor: colors.white }}
          >
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'English Story' }} />
            <Stack.Screen
              name="Language"
              component={LanguageScreen}
              initialParams={{ first: !language }}
              options={{ title: 'Translate to' }}
            />
            <Stack.Screen name="Reader" component={ReaderScreen} options={{ title: '' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </LanguageContext.Provider>
    </SafeAreaProvider>
  );
}
