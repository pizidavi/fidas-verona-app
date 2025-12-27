// React
import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';

// Hooks
import useOnResume from './hooks/useOnResume';

// Api
import { QueryClientProvider } from '@tanstack/react-query';

// Components
import Navigation from './components/navigation/Navigation';

// Config
import { queryClient } from './config/clients';

// Others
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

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
