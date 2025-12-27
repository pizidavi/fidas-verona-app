import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Navigation from './components/navigation/Navigation';
import { queryClient } from './config/clients';
import useOnResume from './hooks/useOnResume';

function App() {
  // Hooks
  useOnResume();

  // Render
  return <Navigation />;
}

function Providers() {
  // Render
  return (
    <GestureHandlerRootView style={styles.main}>
      <QueryClientProvider client={queryClient}>
        <StatusBar translucent backgroundColor='transparent' />
        <SafeAreaProvider>
          <SafeAreaView edges={['left', 'right']} style={styles.main}>
            <App />
          </SafeAreaView>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1 },
});

export default Providers;
